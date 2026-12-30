(() => {
  const directory = window.COMPETITION_DIRECTORY;
  if (!directory) return;

  const copy = {
    en: {
      documentTitle: "Compete MY — Find your next challenge",
      metaDescription: "Find Malaysian competitions for secondary students aged 13–17.",
      languageLabel: "Choose language",
      navCompetitions: "Competitions", navHow: "How it works",
      heroEyebrow: "MALAYSIA · SECONDARY SCHOOL", heroTitle: "Find your next<br><em>big challenge.</em>",
      heroLede: "A hand-picked guide to competitions for Malaysian secondary students aged 13–17.",
      heroButton: "Explore competitions", heroNote: "Ages 13–17 · Malaysia-wide listings",
      pauseBackground: "Pause slideshow", playBackground: "Resume slideshow",
      heroCardLabel: "YOUR NEXT WIN", heroCardTitle: "Starts with<br>showing up.", heroCardFoot: "Curiosity is a superpower.",
      season: "SEASON", goForIt: "GO FOR IT", heroStep1: "01 / DISCOVER", heroStep2: "02 / PREPARE", heroStep3: "03 / COMPETE",
      monday: "Mon", tuesday: "Tue", wednesday: "Wed", thursday: "Thu", friday: "Fri", saturday: "Sat", sunday: "Sun",
      overview: "Competition overview", activeListings: "active listings", competitionCategories: "competition categories", ageRange: "student age range", listingsChecked: "Listings checked",
      directoryKicker: "THE 2027 DIRECTORY", directoryTitle: "Pick your arena.",
      directoryIntro: "Find something that fits your interests, then check the organiser’s latest rules and dates.",
      yearLabel: "Competition year", yearFilterLabel: "Filter by competition year", allYears: "All years",
      categoryAll: "All competitions", categoryAcademic: "Academic", categoryKokurikulum: "Kokurikulum", categorySports: "Sports", categoriesLabel: "Competition categories",
      searchPlaceholder: "Search competitions, subjects, or locations…", searchLabel: "Search competitions for Malaysian secondary students aged 13 to 17",
      sortLabel: "Sort by", sortDeadline: "Nearest deadline", sortDate: "Competition date", sortName: "Name A–Z",
      loading: "Loading competitions…", mytHint: "Dates shown in Malaysia time (MYT)", displayLabel: "Competition display", viewList: "List", viewCalendar: "Calendar",
      datesAtGlance: "DATES AT A GLANCE", calendarLabel: "Competition calendar", previousMonth: "Previous month", nextMonth: "Next month", today: "Today",
      starts: "Starts", ends: "Ends", continues: "Continues through month", startEnd: "Start + end", continuesShort: "CONT.",
      markerStart: "START", markerEnd: "END", markerBoth: "S/E", moreEvents: (n) => `${n} more`,
      thisMonth: "THIS MONTH", competitionDates: "Competition dates", rangeIntro: "Each listing shows the first and last day of the competition.",
      eventCount: (n) => `${n} ${n === 1 ? "event" : "events"}`,
      rangeStarts: "Starts", rangeEnds: "Ends", noMonthEvents: "No listed competitions overlap this month. Use the arrows to browse other months.",
      emptyTitle: "No competitions found", emptyMessage: "Try another keyword or switch to a different category.", resetFilters: "Show all competitions",
      headsUp: "A QUICK HEADS-UP", beforeSignup: "Before you sign up.",
      signupIntro: "Competition details can change. Use this directory to find opportunities, then confirm the final details with the organiser and a teacher or parent.",
      stepCategory: "Check your category", stepCategoryText: "Age groups, school year, team size, and location rules vary by event.",
      stepDeadline: "Watch the deadline", stepDeadlineText: "Cards show the registration deadline or when registration is expected to open.",
      stepSource: "Open the organiser link", stepSourceText: "Confirm fees, requirements, dates, and any travel arrangements at the official source.",
      footerMadeFor: "Made for curious students across Malaysia.",
      footerAutoHide: "Closed registrations and ended competitions disappear automatically.", footerUpdates: "New listings are added during regular reviews.",
      registrationOpen: "Registration open", opensSoon: "Opens soon", registrationClosed: "Registration closed", checkRegistration: "Check registration",
      registrationOpens: "Registration opens", registration: "Registration", registerBy: "Register by", closed: "Closed", seeOrganiser: "See organiser",
      closesToday: "Closes today", daysLeft: (n) => `${n} ${n === 1 ? "day" : "days"} left`,
      viewDetails: "View details", organiserDetails: "Organizer details", viewListing: "View listing", register: "Register",
      competitionDate: "Competition date", whoCanJoin: "Who can join", focus: "Focus", format: "Format", earlyBird: "Early bird to",
      communityCalendar: "Community calendar", academic: "Academic", kokurikulum: "Kokurikulum", sports: "Sports",
      results: (n) => `${n} competition${n === 1 ? "" : "s"} to explore`
    },
    ms: {
      documentTitle: "Compete MY — Cari pertandingan seterusnya",
      metaDescription: "Cari pertandingan di Malaysia untuk pelajar sekolah menengah berumur 13–17 tahun.",
      languageLabel: "Pilih bahasa",
      navCompetitions: "Pertandingan", navHow: "Cara guna",
      heroEyebrow: "MALAYSIA · SEKOLAH MENENGAH", heroTitle: "Cari cabaran<br><em>hebat anda.</em>",
      heroLede: "Panduan pilihan pertandingan untuk pelajar sekolah menengah di Malaysia berumur 13–17 tahun.",
      heroButton: "Jelajahi pertandingan", heroNote: "Umur 13–17 · Senarai seluruh Malaysia",
      pauseBackground: "Jeda tayangan", playBackground: "Sambung tayangan",
      heroCardLabel: "KEMENANGAN SETERUSNYA", heroCardTitle: "Bermula dengan<br>berani mencuba.", heroCardFoot: "Rasa ingin tahu ialah kuasa anda.",
      season: "MUSIM", goForIt: "TERUSKAN", heroStep1: "01 / TEROKA", heroStep2: "02 / BERSEDIA", heroStep3: "03 / BERTANDING",
      monday: "Isn", tuesday: "Sel", wednesday: "Rab", thursday: "Kha", friday: "Jum", saturday: "Sab", sunday: "Ahd",
      overview: "Ringkasan pertandingan", activeListings: "senarai aktif", competitionCategories: "kategori pertandingan", ageRange: "julat umur pelajar", listingsChecked: "Senarai disemak",
      directoryKicker: "DIREKTORI 2027", directoryTitle: "Pilih gelanggang anda.",
      directoryIntro: "Cari acara yang sesuai dengan minat anda, kemudian semak syarat dan tarikh terkini daripada penganjur.",
      yearLabel: "Tahun pertandingan", yearFilterLabel: "Tapis mengikut tahun pertandingan", allYears: "Semua tahun",
      categoryAll: "Semua pertandingan", categoryAcademic: "Akademik", categoryKokurikulum: "Kokurikulum", categorySports: "Sukan", categoriesLabel: "Kategori pertandingan",
      searchPlaceholder: "Cari pertandingan, subjek atau lokasi…", searchLabel: "Cari pertandingan untuk pelajar sekolah menengah di Malaysia berumur 13 hingga 17 tahun",
      sortLabel: "Susun ikut", sortDeadline: "Tarikh tutup terdekat", sortDate: "Tarikh pertandingan", sortName: "Nama A–Z",
      loading: "Sedang memuatkan pertandingan…", mytHint: "Tarikh mengikut waktu Malaysia (MYT)", displayLabel: "Paparan pertandingan", viewList: "Senarai", viewCalendar: "Kalendar",
      datesAtGlance: "TARIKH SEKALI IMBAS", calendarLabel: "Kalendar pertandingan", previousMonth: "Bulan sebelumnya", nextMonth: "Bulan seterusnya", today: "Hari ini",
      starts: "Bermula", ends: "Tamat", continues: "Berterusan sepanjang bulan", startEnd: "Mula + tamat", continuesShort: "SAMB.",
      markerStart: "MULA", markerEnd: "TAMAT", markerBoth: "M/T", moreEvents: (n) => `${n} lagi`,
      thisMonth: "BULAN INI", competitionDates: "Tarikh pertandingan", rangeIntro: "Setiap acara menunjukkan hari pertama dan hari terakhir pertandingan.",
      eventCount: (n) => `${n} acara`,
      rangeStarts: "Mula", rangeEnds: "Tamat", noMonthEvents: "Tiada pertandingan tersenarai pada bulan ini. Gunakan anak panah untuk melihat bulan lain.",
      emptyTitle: "Tiada pertandingan ditemui", emptyMessage: "Cuba kata kunci lain atau pilih kategori yang berbeza.", resetFilters: "Papar semua pertandingan",
      headsUp: "PERKARA UNTUK DIINGAT", beforeSignup: "Sebelum mendaftar.",
      signupIntro: "Butiran pertandingan boleh berubah. Gunakan direktori ini untuk mencari peluang, kemudian sahkan butiran terkini dengan penganjur dan guru atau ibu bapa.",
      stepCategory: "Semak kategori anda", stepCategoryText: "Had umur, tingkatan, saiz pasukan dan syarat lokasi berbeza mengikut acara.",
      stepDeadline: "Perhatikan tarikh tutup", stepDeadlineText: "Kad menunjukkan tarikh tutup pendaftaran atau tarikh pendaftaran dijangka dibuka.",
      stepSource: "Buka pautan penganjur", stepSourceText: "Sahkan yuran, syarat, tarikh dan urusan perjalanan melalui sumber rasmi.",
      footerMadeFor: "Dihasilkan untuk pelajar yang ingin tahu di seluruh Malaysia.",
      footerAutoHide: "Pendaftaran yang ditutup dan pertandingan yang tamat akan hilang secara automatik.", footerUpdates: "Senarai baharu ditambah semasa semakan berkala.",
      registrationOpen: "Pendaftaran dibuka", opensSoon: "Akan dibuka", registrationClosed: "Pendaftaran ditutup", checkRegistration: "Semak pendaftaran",
      registrationOpens: "Pendaftaran dibuka pada", registration: "Pendaftaran", registerBy: "Daftar sebelum", closed: "Ditutup", seeOrganiser: "Lihat penganjur",
      closesToday: "Tutup hari ini", daysLeft: (n) => `${n} hari lagi`,
      viewDetails: "Lihat butiran", organiserDetails: "Butiran penganjur", viewListing: "Lihat senarai", register: "Daftar",
      competitionDate: "Tarikh pertandingan", whoCanJoin: "Kelayakan", focus: "Bidang", format: "Format", earlyBird: "Harga awal hingga",
      communityCalendar: "Kalendar komuniti", academic: "Akademik", kokurikulum: "Kokurikulum", sports: "Sukan",
      results: (n) => `${n} pertandingan untuk diterokai`
    }
  };

  const malayEvents = {
    "kangaroo-math-2027": { summary: "Cabaran penyelesaian masalah matematik dengan kategori Tingkatan 1–5 dan pusingan bertulis di sekolah.", subject: "Matematik", eligibility: "Tingkatan 1–5 (umur 13–17)", format: "Di sekolah", eventDate: "13 April 2027" },
    "kancil-science-2027": { summary: "Pertandingan sains kebangsaan dengan kategori Gamma dan Delta untuk pelajar sekolah menengah.", subject: "Sains", eligibility: "Sekolah menengah · umur 13–18 (termasuk 13–17)", format: "Bertulis di sekolah", eventDate: "15 Jun 2027" },
    "beaver-2027": { summary: "Cabaran logik dan penyelesaian masalah dalam talian. Pengalaman pengaturcaraan tidak diperlukan.", subject: "Pemikiran komputasional", eligibility: "Kategori Tingkatan 1–5", format: "Dalam talian", eventDate: "11 Mei 2027" },
    "teeneagle-2027": { summary: "Laluan Bahasa Inggeris dan matematik dengan kelayakan Malaysia serta pusingan akhir secara bersemuka.", subject: "Bahasa Inggeris · Matematik", eligibility: "Umur 7–18 (termasuk 13–17)", format: "Kelayakan di sekolah/rumah · akhir di Kuala Lumpur", eventDate: "17–21 Februari; 27–28 Mac 2027" },
    "young-scholar-2027": { summary: "Pertandingan pengetahuan am dengan pusingan awal bertulis atau dalam talian dan pusingan temu duga.", subject: "Pengetahuan am · Bahasa Inggeris", eligibility: "Pelajar sekolah menengah berumur 12–17 tahun", format: "Sekolah atau dalam talian · akhir antarabangsa di London", eventDate: "Pusingan 1: 20 Mac 2027 · akhir: 22–31 Oktober" },
    "miix-2027": { summary: "Projek inovasi berkumpulan dalam bidang seperti robotik, AI, kelestarian dan reka bentuk praktikal.", subject: "Inovasi · STEM · Reka bentuk", eligibility: "Kategori sekolah menengah · umur 13–17/18", format: "Dalam talian · pasukan sehingga 8 orang", eventDate: "Hantar sebelum 30 April · anugerah 25 Mei 2027" },
    "igen-2027": { summary: "Pertandingan inovasi antarabangsa dalam talian untuk pelajar sekolah, dengan tema seperti AI, pembelajaran digital, kelestarian dan inovasi sosial.", subject: "AI · Teknologi pintar · Pendidikan · Kelestarian · Inovasi sosial", eligibility: "Pelajar sekolah menengah; sahkan had umur dan tingkatan dengan penganjur", format: "Dalam talian · penghantaran dan penilaian projek", eventDate: "Akhir penghantaran: 20 Februari · keputusan: 25 Mac 2027" },
    "driic-2027": { summary: "Bentangkan ciptaan atau idea melalui video pendek; penyertaan pelajar sekolah diterima.", subject: "Ciptaan · Inovasi", eligibility: "Pelajar sekolah · sahkan syarat umur/tingkatan dengan penganjur", format: "Penghantaran video dalam talian", eventDate: "Pendaftaran 25 Jan–30 Apr · anugerah 16 Jun 2027" },
    "national-junior-chess-2027": { summary: "Kejohanan catur junior kebangsaan yang dinilai FIDE. Penyertaan lewat tertakluk pada budi bicara penganjur.", subject: "Catur", eligibility: "Bawah 20 tahun (termasuk 13–17) · warganegara Malaysia · perlu ID MCF", format: "Bersemuka · KL Gateway, Kuala Lumpur", eventDate: "1–3 Januari 2027" },
    "national-youth-chess-2027": { summary: "Kejohanan catur belia kebangsaan dengan kategori U14, U16 dan U18.", subject: "Catur", eligibility: "Kategori U14, U16 dan U18 · pelajar 13–17 tahun sesuai", format: "Bersemuka · UTP, Seri Iskandar, Perak", eventDate: "30–31 Januari 2027" },
    "aeroone-younique-2027": { summary: "Kejohanan badminton junior di Kuala Lumpur. Sahkan butiran penyertaan akhir dengan Aeroone sebelum mendaftar.", subject: "Badminton", eligibility: "Perseorangan dan beregu lelaki bawah 16 tahun (umur 13–16)", format: "Bersemuka · Younique Sports, Sungai Besi, Kuala Lumpur", eventDate: "23 Januari 2027", verificationNote: "Senarai kalendar pihak ketiga; butiran belum disahkan oleh penganjur pada halaman ini." },
    "ymba-badminton-2027": { summary: "Acara badminton junior tempatan di Klang dengan beberapa kategori umur, termasuk bawah 16 tahun.", subject: "Badminton", eligibility: "Perseorangan dan beregu lelaki bawah 16 tahun; perseorangan perempuan bawah 16 tahun disenaraikan", format: "Bersemuka · Arena 89, Klang, Selangor", eventDate: "31 Januari 2027", verificationNote: "Senarai kalendar pihak ketiga; butiran belum disahkan oleh penganjur pada halaman ini." }
  };

  const grid = document.querySelector("#competitionGrid");
  const searchInput = document.querySelector("#searchInput");
  const yearFilter = document.querySelector("#yearFilter");
  const sortSelect = document.querySelector("#sortSelect");
  const emptyState = document.querySelector("#emptyState");
  const resultsText = document.querySelector("#resultsText");
  const calendarPanel = document.querySelector("#calendarPanel");
  const calendarGrid = document.querySelector("#calendarGrid");
  const calendarRangeList = document.querySelector("#calendarRangeList");
  const listViewButton = document.querySelector("#listViewButton");
  const calendarViewButton = document.querySelector("#calendarViewButton");
  const languageSelect = document.querySelector("#languageSelect");
  const categoryButtons = [...document.querySelectorAll(".category-tab")];
  const backgroundToggle = document.querySelector("#backgroundToggle");
  const backgroundToggleLabel = backgroundToggle.querySelector(".background-toggle-label");
  const backgroundToggleIcon = backgroundToggle.querySelector(".background-toggle-icon");
  const heroSlides = [...document.querySelectorAll(".hero-slide")];
  const today = malaysiaToday();
  let language = initialLanguage();
  let selectedCategory = "all";
  let currentView = "list";
  let heroSlideIndex = Math.max(0, heroSlides.findIndex((slide) => slide.classList.contains("is-active")));
  let heroSlideTimer = null;
  let backgroundIsPlaying = heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const available = directory.competitions.filter((event) => !hasEnded(event, today) && !registrationHasClosed(event, today));
  const years = [...new Set(available.map((event) => event.year || Number(event.eventStart.slice(0, 4))))].sort((a, b) => b - a);
  let calendarMonth = initialCalendarMonth(available, today);
  applyLanguage();
  renderYearOptions();

  document.querySelector("#lastChecked").textContent = directory.lastReviewed;
  document.querySelector("#activeCount").textContent = String(available.length).padStart(2, "0");
  updateCategoryCounts(available);
  render();
  if (backgroundIsPlaying) startBackgroundSlideshow();
  else updateBackgroundToggle();

  function initialLanguage() {
    try { return localStorage.getItem("compete-my-language") === "ms" ? "ms" : "en"; }
    catch { return "en"; }
  }

  function t(key, ...args) {
    const value = copy[language][key] ?? copy.en[key] ?? key;
    return typeof value === "function" ? value(...args) : value;
  }

  function applyLanguage() {
    const words = copy[language];
    document.documentElement.lang = language;
    document.title = words.documentTitle;
    document.querySelector('meta[name="description"]').content = words.metaDescription;
    languageSelect.value = language;
    languageSelect.setAttribute("aria-label", words.languageLabel);
    document.querySelector(".language-picker").setAttribute("aria-label", words.languageLabel);
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (words[key] !== undefined && typeof words[key] !== "function") element.textContent = words[key];
    });
    document.querySelector("#heroTitle").innerHTML = words.heroTitle;
    document.querySelector("#heroCardTitle").innerHTML = words.heroCardTitle;
    document.querySelector("#mainNavigation").setAttribute("aria-label", language === "ms" ? "Navigasi utama" : "Main navigation");
    document.querySelector("#overviewStats").setAttribute("aria-label", words.overview);
    document.querySelector("#yearFilter").setAttribute("aria-label", words.yearFilterLabel);
    document.querySelector(".category-tabs").setAttribute("aria-label", words.categoriesLabel);
    document.querySelector("#searchInput").placeholder = words.searchPlaceholder;
    document.querySelector("#searchInput").setAttribute("aria-label", words.searchLabel);
    document.querySelector(".view-switch").setAttribute("aria-label", words.displayLabel);
    document.querySelector("#calendarPanel").setAttribute("aria-label", words.calendarLabel);
    document.querySelector("#previousMonth").setAttribute("aria-label", words.previousMonth);
    document.querySelector("#nextMonth").setAttribute("aria-label", words.nextMonth);
    updateBackgroundToggle();
    renderYearOptions();
  }

  function updateBackgroundToggle() {
    const label = t(backgroundIsPlaying ? "pauseBackground" : "playBackground");
    backgroundToggleLabel.textContent = label;
    backgroundToggleIcon.textContent = backgroundIsPlaying ? "Ⅱ" : "▶";
    backgroundToggle.setAttribute("aria-label", label);
    backgroundToggle.setAttribute("aria-pressed", String(!backgroundIsPlaying));
  }

  function startBackgroundSlideshow() {
    if (heroSlides.length < 2) return;
    if (heroSlideTimer) window.clearInterval(heroSlideTimer);
    backgroundIsPlaying = true;
    heroSlideTimer = window.setInterval(showNextBackgroundSlide, 6200);
    updateBackgroundToggle();
  }

  function pauseBackgroundSlideshow() {
    if (heroSlideTimer) window.clearInterval(heroSlideTimer);
    heroSlideTimer = null;
    backgroundIsPlaying = false;
    updateBackgroundToggle();
  }

  function showNextBackgroundSlide() {
    if (heroSlides.length < 2) return;
    const outgoing = heroSlides[heroSlideIndex];
    const nextIndex = (heroSlideIndex + 1) % heroSlides.length;
    const incoming = heroSlides[nextIndex];
    outgoing.classList.remove("is-active", "is-leaving");
    outgoing.classList.add("is-leaving");
    incoming.classList.remove("is-leaving");
    incoming.classList.add("is-active");
    heroSlideIndex = nextIndex;
    window.setTimeout(() => outgoing.classList.remove("is-leaving"), 1250);
  }

  function renderYearOptions() {
    const selected = yearFilter.value || "all";
    yearFilter.innerHTML = `<option value="all">${escapeHtml(t("allYears"))}</option>${years.map((year) => `<option value="${year}">${year}</option>`).join("")}`;
    yearFilter.value = years.includes(Number(selected)) ? selected : "all";
  }

  languageSelect.addEventListener("change", () => {
    language = languageSelect.value === "ms" ? "ms" : "en";
    try { localStorage.setItem("compete-my-language", language); } catch { /* Preference storage is optional. */ }
    applyLanguage();
    renderYearOptions();
    render();
  });
  backgroundToggle.addEventListener("click", () => {
    if (backgroundIsPlaying) pauseBackgroundSlideshow();
    else startBackgroundSlideshow();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.category;
      categoryButtons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle("selected", isSelected);
        item.setAttribute("aria-selected", String(isSelected));
      });
      render();
    });
  });
  searchInput.addEventListener("input", render);
  yearFilter.addEventListener("change", render);
  sortSelect.addEventListener("change", render);
  listViewButton.addEventListener("click", () => setView("list"));
  calendarViewButton.addEventListener("click", () => setView("calendar"));
  document.querySelector("#previousMonth").addEventListener("click", () => {
    calendarMonth = shiftMonth(calendarMonth, -1);
    render();
  });
  document.querySelector("#nextMonth").addEventListener("click", () => {
    calendarMonth = shiftMonth(calendarMonth, 1);
    render();
  });
  document.querySelector("#todayMonth").addEventListener("click", () => {
    calendarMonth = today.slice(0, 7);
    render();
  });
  document.querySelector("#resetFilters").addEventListener("click", () => {
    selectedCategory = "all";
    searchInput.value = "";
    yearFilter.value = "all";
    categoryButtons.forEach((button) => {
      const isSelected = button.dataset.category === "all";
      button.classList.toggle("selected", isSelected);
      button.setAttribute("aria-selected", String(isSelected));
    });
    render();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });

  function render() {
    const query = searchInput.value.trim().toLowerCase();
    const year = yearFilter.value;
    let filtered = available.filter((event) => {
      const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
      const eventYear = event.year || Number(event.eventStart.slice(0, 4));
      const matchesYear = year === "all" || Number(year) === eventYear;
      const translated = malayEvents[event.id] || {};
      const haystack = [event.title, event.summary, event.subject, event.eligibility, event.format, event.organizer,
        translated.summary, translated.subject, translated.eligibility, translated.format, categoryName(event.category)].join(" ").toLowerCase();
      return matchesCategory && matchesYear && (!query || haystack.includes(query));
    });
    filtered.sort(sorter(sortSelect.value));

    emptyState.hidden = filtered.length > 0;
    if (!filtered.length) {
      grid.hidden = true;
      calendarPanel.hidden = true;
    } else if (currentView === "calendar") {
      grid.hidden = true;
      calendarPanel.hidden = false;
      renderCalendar(filtered);
    } else {
      calendarPanel.hidden = true;
      grid.hidden = false;
      grid.innerHTML = filtered.map(renderCard).join("");
    }
    resultsText.textContent = t("results", filtered.length);
  }

  function setView(view) {
    currentView = view;
    const isList = view === "list";
    listViewButton.classList.toggle("active", isList);
    calendarViewButton.classList.toggle("active", !isList);
    listViewButton.setAttribute("aria-pressed", String(isList));
    calendarViewButton.setAttribute("aria-pressed", String(!isList));
    render();
  }

  function renderCalendar(events) {
    const [year, month] = calendarMonth.split("-").map(Number);
    const monthStart = `${calendarMonth}-01`;
    const monthEnd = isoDate(new Date(Date.UTC(year, month, 0)));
    const firstDay = new Date(Date.UTC(year, month - 1, 1));
    const mondayOffset = (firstDay.getUTCDay() + 6) % 7;
    const gridStart = new Date(Date.UTC(year, month - 1, 1 - mondayOffset));
    document.querySelector("#calendarMonth").textContent = new Intl.DateTimeFormat(language === "ms" ? "ms-MY" : "en-MY", {
      timeZone: "UTC", month: "long", year: "numeric"
    }).format(firstDay);

    const cells = [];
    for (let index = 0; index < 42; index += 1) {
      const cellDate = new Date(gridStart.getTime() + index * 86400000);
      const iso = isoDate(cellDate);
      const dayEvents = events.filter((event) => event.eventStart <= iso && event.endDate >= iso);
      const starts = dayEvents.filter((event) => event.eventStart === iso);
      const ends = dayEvents.filter((event) => event.endDate === iso && event.eventStart !== iso);
      const markers = [
        ...starts.map((event) => ({ event, type: event.endDate === iso ? "both" : "start" })),
        ...ends.map((event) => ({ event, type: "end" }))
      ];
      if (iso === monthStart) {
        dayEvents.filter((event) => event.eventStart < monthStart && event.endDate > iso)
          .forEach((event) => markers.push({ event, type: "continues" }));
      }
      if (iso === monthEnd) {
        dayEvents.filter((event) => event.eventStart < iso && event.endDate > monthEnd)
          .forEach((event) => markers.push({ event, type: "continues" }));
      }
      const visibleMarkers = markers.slice(0, 2).map(({ event, type }) => {
        const label = type === "both" ? t("startEnd") : type === "start" ? t("starts") : type === "end" ? t("ends") : t("continues");
        const shortTitle = shortEventName(event.title);
        const marker = type === "both" ? t("markerBoth") : type === "start" ? t("markerStart") : type === "end" ? t("markerEnd") : t("continuesShort");
        return `<span class="calendar-mark ${type}" title="${escapeHtml(event.title)} · ${escapeHtml(label)} ${formatDate(iso)}"><span class="mark-label">${escapeHtml(marker)}</span> ${escapeHtml(shortTitle)}</span>`;
      }).join("");
      const hiddenCount = markers.length - 2;
      const classes = [
        "calendar-day",
        cellDate.getUTCMonth() !== month - 1 ? "outside-month" : "",
        iso === today ? "today" : ""
      ].filter(Boolean).join(" ");
      const markerNames = markers.map(({ event, type }) => `${event.title}: ${type === "both" ? t("startEnd") : type === "start" ? t("starts") : type === "end" ? t("ends") : t("continues")}`).join("; ");
      cells.push(`<div class="${classes}" role="gridcell" aria-label="${escapeHtml(formatDate(iso))}${markerNames ? `, ${escapeHtml(markerNames)}` : ""}"><span class="day-number">${cellDate.getUTCDate()}</span>${visibleMarkers}${hiddenCount > 0 ? `<div class="calendar-more">+${escapeHtml(t("moreEvents", hiddenCount))}</div>` : ""}</div>`);
    }
    calendarGrid.innerHTML = cells.join("");

    const monthlyEvents = events
      .filter((event) => event.eventStart <= monthEnd && event.endDate >= monthStart)
      .sort((a, b) => a.eventStart.localeCompare(b.eventStart));
    document.querySelector("#calendarEventCount").textContent = t("eventCount", monthlyEvents.length);
    calendarRangeList.innerHTML = monthlyEvents.length
      ? monthlyEvents.map((event) => `<article class="calendar-range-item"><span class="range-category-dot ${event.category}" aria-hidden="true"></span><div><strong class="range-event-title">${escapeHtml(event.title)}</strong><span class="range-event-dates">${escapeHtml(t("rangeStarts"))} ${escapeHtml(formatDate(event.eventStart))}<br />${escapeHtml(t("rangeEnds"))} ${escapeHtml(formatDate(event.endDate))}</span></div></article>`).join("")
      : `<div class="range-empty">${escapeHtml(t("noMonthEvents"))}</div>`;
  }

  function renderCard(event) {
    const status = registrationStatus(event, today);
    const category = categoryName(event.category);
    const statusClass = status.state === "upcoming" ? "status-upcoming" : status.state === "closed" ? "status-closed" : "";
    const deadlineClass = status.state === "upcoming" ? "deadline-soon" : status.state === "closed" ? "deadline-closed" : status.daysLeft !== null && status.daysLeft <= 7 ? "deadline-soon" : "";
    const destination = status.state === "closed" ? event.sourceUrl : (event.registerUrl || event.sourceUrl);
    const actionLabel = status.state === "upcoming" ? t("viewDetails") : status.state === "closed" ? t("organiserDetails") : event.sourceKind === "Community calendar" ? t("viewListing") : t("register");
    const deadlineLabel = status.state === "upcoming" ? t("registrationOpens") : status.state === "closed" ? t("registration") : t("registerBy");
    const deadlineValue = status.state === "upcoming" ? status.opensLabel : status.state === "closed" ? t("closed") : status.deadlineLabel;
    const earlyBird = event.earlyBirdDeadline && today <= event.earlyBirdDeadline ? `${t("earlyBird")} ${formatDate(event.earlyBirdDeadline)}` : "";
    const verificationNote = eventText(event, "verificationNote");
    const verification = verificationNote ? `<p class="verification-note">${escapeHtml(verificationNote)}</p>` : "";
    const openDate = eventText(event, "eventDate") || (event.eventStart && event.endDate && event.eventStart !== event.endDate
      ? `${formatDate(event.eventStart)} – ${formatDate(event.endDate)}`
      : formatDate(event.eventStart));
    const sourceKind = language === "ms" ? ({ "Official organiser": "Penganjur rasmi", "Official Malaysia partner": "Rakan rasmi Malaysia", "Official event platform": "Platform acara rasmi", "Community calendar": t("communityCalendar") }[event.sourceKind] || event.sourceKind) : event.sourceKind;

    return `
      <article class="competition-card">
        <div class="card-top">
          <span class="category-badge badge-${event.category}"><span aria-hidden="true">${categoryIcon(event.category)}</span>${escapeHtml(category)}</span>
          <span class="status-badge ${statusClass}">${escapeHtml(status.label)}</span>
        </div>
        <h3>${escapeHtml(event.title)}</h3>
        <p class="card-description">${escapeHtml(eventText(event, "summary"))}</p>
        <div class="card-details">
          <div class="detail"><span class="detail-label">${escapeHtml(t("competitionDate"))}</span><span class="detail-value">${escapeHtml(openDate)}</span></div>
          <div class="detail"><span class="detail-label">${escapeHtml(t("whoCanJoin"))}</span><span class="detail-value">${escapeHtml(eventText(event, "eligibility"))}</span></div>
          <div class="detail"><span class="detail-label">${escapeHtml(t("focus"))}</span><span class="detail-value">${escapeHtml(eventText(event, "subject"))}</span></div>
          <div class="detail"><span class="detail-label">${escapeHtml(t("format"))}</span><span class="detail-value">${escapeHtml(eventText(event, "format"))}</span></div>
        </div>
        <div class="deadline-box ${deadlineClass}"><span>${escapeHtml(deadlineLabel)}</span><strong>${escapeHtml(deadlineValue)}</strong></div>
        ${earlyBird ? `<div class="early-bird">✦ ${escapeHtml(earlyBird)}</div>` : ""}
        ${verification}
        <div class="card-actions">
          <a class="source-link" href="${safeUrl(event.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(sourceKind)} ↗</a>
          <a class="register-link ${status.state === "closed" ? "disabled" : ""}" href="${safeUrl(destination)}" target="_blank" rel="noopener noreferrer">${escapeHtml(actionLabel)} <span aria-hidden="true">↗</span></a>
        </div>
      </article>`;
  }

  function registrationStatus(event, currentDate) {
    if (event.registrationOpens && currentDate < event.registrationOpens) {
      return { state: "upcoming", label: t("opensSoon"), opensLabel: formatDate(event.registrationOpens), daysLeft: null };
    }
    if (event.registrationDeadline && currentDate > event.registrationDeadline) {
      return { state: "closed", label: t("registrationClosed"), deadlineLabel: t("closed"), daysLeft: null };
    }
    if (!event.registrationDeadline) {
      return { state: "open", label: t("checkRegistration"), deadlineLabel: t("seeOrganiser"), daysLeft: null };
    }
    const daysLeft = daysBetween(currentDate, event.registrationDeadline);
    const deadlineLabel = event.deadlineNote && daysLeft === 0
      ? t("closesToday")
      : daysLeft === 0
        ? t("closesToday")
        : daysLeft <= 7
          ? t("daysLeft", daysLeft)
          : formatDate(event.registrationDeadline);
    return { state: "open", label: t("registrationOpen"), deadlineLabel, daysLeft };
  }

  function sorter(mode) {
    return (a, b) => {
      if (mode === "name") return a.title.localeCompare(b.title);
      if (mode === "date") return a.eventStart.localeCompare(b.eventStart);
      const aDate = a.registrationOpens && today < a.registrationOpens ? a.registrationOpens : (a.registrationDeadline || a.eventStart);
      const bDate = b.registrationOpens && today < b.registrationOpens ? b.registrationOpens : (b.registrationDeadline || b.eventStart);
      return aDate.localeCompare(bDate);
    };
  }

  function updateCategoryCounts(events) {
    document.querySelector("#count-all").textContent = events.length;
    ["academic", "kokurikulum", "sports"].forEach((category) => {
      document.querySelector(`#count-${category}`).textContent = events.filter((event) => event.category === category).length;
    });
  }

  function hasEnded(event, currentDate) {
    return Boolean(event.endDate && currentDate > event.endDate);
  }

  function registrationHasClosed(event, currentDate) {
    return Boolean(event.registrationDeadline && currentDate > event.registrationDeadline);
  }

  function initialCalendarMonth(events, currentDate) {
    const nextEvent = events
      .filter((event) => event.eventStart >= currentDate)
      .sort((a, b) => a.eventStart.localeCompare(b.eventStart))[0];
    return (nextEvent?.eventStart || currentDate).slice(0, 7);
  }

  function shiftMonth(monthKey, change) {
    const [year, month] = monthKey.split("-").map(Number);
    const shifted = new Date(Date.UTC(year, month - 1 + change, 1));
    return `${shifted.getUTCFullYear()}-${String(shifted.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  function isoDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function shortEventName(name) {
    return name
      .replace("Competition", "Comp.")
      .replace("Championship", "Champs")
      .replace("Tournament", "Tourney")
      .replace("Malaysia ", "MY ");
  }

  function malaysiaToday() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kuala_Lumpur",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return `${values.year}-${values.month}-${values.day}`;
  }

  function daysBetween(start, end) {
    const first = new Date(`${start}T00:00:00Z`).getTime();
    const last = new Date(`${end}T00:00:00Z`).getTime();
    return Math.max(0, Math.round((last - first) / 86400000));
  }

  function formatDate(date) {
    const parsed = new Date(`${date}T00:00:00Z`);
    return new Intl.DateTimeFormat(language === "ms" ? "ms-MY" : "en-MY", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" }).format(parsed);
  }

  function categoryName(category) {
    return { academic: t("academic"), kokurikulum: t("kokurikulum"), sports: t("sports") }[category] || category;
  }

  function eventText(event, field) {
    if (language === "ms" && malayEvents[event.id]?.[field]) return malayEvents[event.id][field];
    return event[field] || "";
  }

  function categoryIcon(category) {
    return { academic: "📖", kokurikulum: "🧩", sports: "⚽" }[category] || "✦";
  }

  function safeUrl(url) {
    try {
      const parsed = new URL(url, window.location.href);
      return parsed.protocol === "https:" && !parsed.username && !parsed.password ? escapeHtml(parsed.href) : "#";
    } catch {
      return "#";
    }
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
  }
})();
