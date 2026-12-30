#!/usr/bin/env python3
"""Collect newly linked competition announcements into a review queue."""

from __future__ import annotations

import json
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parent.parent
SOURCES_PATH = ROOT / "competition-sources.json"
STATE_PATH = ROOT / ".competition-source-state.json"
CANDIDATES_PATH = ROOT / "competition-candidates.json"
KEYWORDS = (
    "competition", "contest", "championship", "tournament", "olympiad", "challenge",
    "festival", "carnival", "karnival", "hackathon", "robotics", "robotik", "stem", "coding",
    "science", "mathematics", "math", "sains", "matematik", "debate", "debat", "quiz",
    "kuiz", "badminton", "chess", "catur", "football", "futsal", "athletics", "esports",
    "e-sports", "art", "seni", "music", "muzik", "dance", "tarian", "writing", "penulisan",
    "innovation",
    "pertandingan", "kejohanan", "peraduan", "olimpik", "inovasi", "sukan",
    "i-gen", "igen", "vecta", "kasukma",
)
MAX_NEW_PER_RUN = 200
MAX_SOURCE_BYTES = 5 * 1024 * 1024


class LinkParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.links: list[dict[str, str]] = []
        self.feed_urls: list[str] = []
        self.current: dict[str, object] | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = {key.lower(): value or "" for key, value in attrs}
        if tag.lower() == "a" and values.get("href"):
            self.current = {"href": values["href"], "title": values.get("title", ""), "parts": []}
        if tag.lower() == "link":
            rel = values.get("rel", "").lower().split()
            mime = values.get("type", "").lower()
            if "alternate" in rel and ("rss" in mime or "atom" in mime) and values.get("href"):
                self.feed_urls.append(values["href"])

    def handle_data(self, data: str) -> None:
        if self.current is not None:
            self.current["parts"].append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() == "a" and self.current is not None:
            self.links.append({
                "href": str(self.current["href"]),
                "title": str(self.current["title"]),
                "text": " ".join(str(part) for part in self.current["parts"]),
            })
            self.current = None


def related_hosts(host: str) -> set[str]:
    host = host.lower()
    if host.startswith("www."):
        return {host, host[4:]}
    return {host, f"www.{host}"}


class HTTPSRedirectHandler(urllib.request.HTTPRedirectHandler):
    def __init__(self, allowed_hosts: set[str]) -> None:
        super().__init__()
        self.allowed_hosts = allowed_hosts

    def redirect_request(self, req, fp, code, msg, headers, newurl):
        parsed = urllib.parse.urlsplit(newurl)
        try:
            valid_port = parsed.port in (None, 443)
        except ValueError:
            valid_port = False
        if (
            parsed.scheme != "https"
            or not parsed.hostname
            or parsed.hostname.lower() not in self.allowed_hosts
            or parsed.username
            or parsed.password
            or not valid_port
        ):
            raise urllib.error.HTTPError(newurl, code, "Redirect blocked", headers, fp)
        return super().redirect_request(req, fp, code, msg, headers, newurl)


def fetch(url: str) -> tuple[bytes, str]:
    parsed_url = urllib.parse.urlsplit(url)
    try:
        valid_port = parsed_url.port in (None, 443)
    except ValueError:
        valid_port = False
    if (
        parsed_url.scheme != "https"
        or not parsed_url.hostname
        or parsed_url.username
        or parsed_url.password
        or not valid_port
    ):
        raise ValueError("Only credential-free HTTPS sources on the standard port are allowed.")

    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": "CompeteMY-source-review/1.0 (+static school competition directory)",
            "Accept": "text/html,application/atom+xml,application/rss+xml,application/xml;q=0.9,*/*;q=0.8",
        },
    )
    opener = urllib.request.build_opener(HTTPSRedirectHandler(related_hosts(parsed_url.hostname)))
    with opener.open(request, timeout=30) as response:
        payload = response.read(MAX_SOURCE_BYTES + 1)
        if len(payload) > MAX_SOURCE_BYTES:
            raise ValueError("Source response exceeds the 5 MiB limit.")
        return payload, response.headers.get_content_charset() or "utf-8"


def clean_text(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", value)
    value = re.sub(r"\s+", " ", value)
    return value.strip()


def canonical_url(value: str, base: str) -> str:
    try:
        joined = urllib.parse.urljoin(base, value.strip())
        parsed = urllib.parse.urlsplit(joined)
        valid_port = parsed.port in (None, 443)
    except ValueError:
        return ""
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password or not valid_port:
        return ""
    return urllib.parse.urlunsplit((parsed.scheme, parsed.netloc.lower(), parsed.path.rstrip("/"), parsed.query, ""))


def child_text(element: ET.Element, name: str) -> str:
    child = element.find(f"./{{*}}{name}")
    if child is None:
        child = element.find(f"./{name}")
    return "" if child is None else clean_text("".join(child.itertext()))


def feed_entries(payload: bytes, base_url: str) -> list[dict[str, str]]:
    root = ET.fromstring(payload)
    entries = root.findall(".//item") or root.findall(".//{*}entry")
    result: list[dict[str, str]] = []
    for item in entries:
        title = child_text(item, "title")
        link = child_text(item, "link")
        if not link:
            link_element = item.find("./{*}link")
            link = "" if link_element is None else link_element.attrib.get("href", "")
        date = child_text(item, "pubDate") or child_text(item, "published") or child_text(item, "updated")
        excerpt = child_text(item, "description") or child_text(item, "summary")
        result.append({"title": title, "url": canonical_url(link, base_url), "published": date, "excerpt": excerpt})
    return result


def source_entries(source: dict[str, str]) -> list[dict[str, str]]:
    payload, encoding = fetch(source["url"])
    try:
        return feed_entries(payload, source["url"])
    except ET.ParseError:
        parser = LinkParser()
        parser.feed(payload.decode(encoding, errors="replace"))
        for feed_url in parser.feed_urls[:2]:
            resolved = canonical_url(feed_url, source["url"])
            source_host = urllib.parse.urlsplit(source["url"]).hostname
            feed_host = urllib.parse.urlsplit(resolved).hostname if resolved else None
            if not resolved or not source_host or not feed_host or feed_host.lower() not in related_hosts(source_host):
                continue
            try:
                feed_payload, _ = fetch(resolved)
                return feed_entries(feed_payload, resolved)
            except (urllib.error.URLError, TimeoutError, ET.ParseError):
                continue
        return [
            {
                "title": clean_text(link["text"]) or clean_text(link["title"]) or urllib.parse.unquote(Path(urllib.parse.urlsplit(link["href"]).path).name.replace("-", " ")),
                "url": canonical_url(link["href"], source["url"]),
                "published": "",
                "excerpt": "",
            }
            for link in parser.links
        ]


def looks_relevant(entry: dict[str, str]) -> bool:
    text = f"{entry.get('title', '')} {entry.get('url', '')}".lower()
    return any(keyword in text for keyword in KEYWORDS) and bool(entry.get("title")) and bool(entry.get("url"))


def load_json(path: Path, default: object) -> object:
    if not path.exists():
        return default
    return json.loads(path.read_text(encoding="utf-8"))


def known_listing_urls() -> set[str]:
    path = ROOT / "competitions.js"
    if not path.exists():
        return set()
    values = re.findall(r'sourceUrl\s*:\s*"([^"]+)"', path.read_text(encoding="utf-8"))
    return {canonical_url(value, value) for value in values}


def main() -> int:
    config = load_json(SOURCES_PATH, {"sources": []})
    state = load_json(STATE_PATH, {"seen_urls": []})
    candidates = load_json(CANDIDATES_PATH, [])
    previous_seen = set(state.get("seen_urls", []))
    seen = set(previous_seen)
    queued = {item.get("url") for item in candidates}
    known = known_listing_urls()
    discovered = 0
    failures = 0
    checked_at = datetime.now(timezone.utc).isoformat(timespec="seconds")

    for source in config.get("sources", []):
        try:
            entries = source_entries(source)
            print(f"Checked {source['name']}: {len(entries)} links/items")
        except (KeyError, urllib.error.URLError, TimeoutError, OSError, ValueError) as error:
            failures += 1
            print(f"Could not check {source.get('name', 'unnamed source')}: {type(error).__name__}.", file=sys.stderr)
            continue

        for entry in entries:
            if not looks_relevant(entry):
                continue
            url = entry["url"]
            if url == canonical_url(source["url"], source["url"]):
                continue
            is_new = url not in seen
            seen.add(url)
            if not is_new or url in queued or url in known:
                continue
            candidates.append({
                "title": entry["title"][:240],
                "url": url,
                "sourceName": source["name"],
                "sourcePage": source["url"],
                "publishedAt": entry.get("published", ""),
                "excerpt": entry.get("excerpt", "")[:600],
                "foundAt": checked_at,
                "status": "needs-review",
                "reviewNote": "Confirm this is a current Malaysian competition for secondary students aged 13–17, then add verified dates and eligibility to competitions.js.",
            })
            queued.add(url)
            discovered += 1
            if discovered >= MAX_NEW_PER_RUN:
                break
        if discovered >= MAX_NEW_PER_RUN:
            break

    candidates.sort(key=lambda item: (item.get("foundAt", ""), item.get("title", "")), reverse=True)
    CANDIDATES_PATH.write_text(json.dumps(candidates, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    state_to_save = {"seen_urls": sorted(seen)}
    if seen != previous_seen or not STATE_PATH.exists():
        state_to_save["lastCheckedAt"] = checked_at
    elif state.get("lastCheckedAt"):
        state_to_save["lastCheckedAt"] = state["lastCheckedAt"]
    STATE_PATH.write_text(json.dumps(state_to_save, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Added {discovered} new announcement candidate(s); {failures} source(s) could not be checked.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
