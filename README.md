# Compete MY

A small static website listing competitions for Malaysian secondary-school students aged 13–17. It separates entries into Academic, Kokurikulum, and Sports, and lets visitors search, filter, sort, and switch between list and calendar views. The calendar marks event start and end dates and lists full date ranges for competitions that span multiple months.

Visitors can switch between English and Bahasa Melayu from the language menu in the header. The choice is saved in that browser, and the site remembers it when opened again. Competition titles and organiser names stay in their official wording; summaries, eligibility, formats, controls, dates, and calendar labels are translated.

## Open the website

Open `index.html` in a browser. The site uses plain HTML, CSS, and JavaScript; it does not need a build step or package installation.

## How listings disappear

Each entry in `competitions.js` has an `endDate` and, when published, a `registrationDeadline`, both in `YYYY-MM-DD` format. `app.js` compares them with the current date in Malaysia time (Asia/Kuala_Lumpur) and omits an entry after whichever comes first: its registration deadline or competition end date. The final deadline day remains listed through that day.

## Updating the listings

The current entries were checked on 30 December 2026. This review includes i-GEN 2027, announced by the Innovation Unit at Kolej Poly-Tech MARA Alor Setar. To add or update an event, edit `competitions.js` and include:

- a category: `academic`, `kokurikulum`, or `sports`
- the age and school eligibility
- the registration deadline (and opening date if it is not open yet)
- the competition `eventDate` and `endDate`
- an organiser or source link, plus a registration link when available

## Checking for new competitions

The project includes a scheduled source checker for a starter set of official organiser, ministry, federation, and event pages. Once the project is in a GitHub repository with Actions enabled, it checks those pages daily and saves newly found announcement links to `competition-candidates.json`. This is a review queue: check that each event is current, open to Malaysian secondary students aged 13–17, and has correct dates before adding it to `competitions.js`. There is no single feed covering every Malaysian organiser, so add useful source pages to `competition-sources.json` as you find them.

To enable the checker after uploading the project:

1. Upload the whole project folder, including `.github/workflows` and `tools`. Because `.github` is hidden on some computers, GitHub Desktop is the easiest way to make sure that workflow file is included.
2. In GitHub, open **Settings → Actions → General** and allow workflow read/write permissions so the checker can save new candidates.
3. Open **Actions → Check competition sources**. Run it manually once, then inspect `competition-candidates.json`. It also runs daily at 10:17 a.m. Malaysia time.

The checker doesn’t publish candidate links as live listings by itself. The site still hides approved listings after their registration deadline or competition end date. Scheduled checking only runs after the project is uploaded to GitHub; opening the local HTML file won’t run it in the background.

Some local badminton events are included from a community calendar rather than an organiser page; those cards are labelled and tell students to confirm details before registering.

## Notes

- Dates and eligibility can change. Check each organiser’s official information before registering.
- Use `endDate` as the final day of the competition, not the registration deadline.
- The site is a front-end prototype. It does not collect student information or process registrations.
