/* =====================================================================
   WEDDING INVITATION · Aravind Raj & Priya
   =====================================================================

   ✏️  EDIT YOUR DETAILS HERE — everything guests see comes from CONFIG.
   You do not need to touch anything below the line that says
   "END OF CONFIG".

   Rules when editing:
   • Keep the quote marks "  " around text.
   • Keep the comma at the end of each line.
   • Times are written like "2027-02-11T07:30:00+05:30"
     (year-month-day, then T, then 24-hour time, then +05:30 for India).
   • Leave a value as "" (empty) to hide it from the site.
   ===================================================================== */

const CONFIG = {

  /* ---------- The couple ---------- */
  groom: {
    honorific: "Chi. Ry.",
    displayName: "Aravind Raj R",
    firstName: "Aravind Raj",
    degree: "B.C.A",
    profession: "Senior Analyst, Senoko Energy, Singapore",
    parents: "S/o Mr. M. Ramesh & Mrs. R. Saraswathi",
    grandparents: "G/S/o Late Mr. N. Mani & Mrs. Kuppammal and Late Mr. M. R. Balakrishnan & Mrs. Gandhimathiammal",
    address: "No. 113, J.R. Green Park Layout, Anekal Main Road, Chandapura, Bengaluru",
  },
  bride: {
    honorific: "Chi. Sou.",
    displayName: "Priya T",
    firstName: "Priya",
    degree: "B.E.",
    profession: "",
    parents: "D/o Mr. Thyagaraj N & Mrs. Kavitha T",
    grandparents: "",
    address: "No. 310, B.T.M. 6th Stage, 1st Block, B.D.A. Layout, Arekere, Bengaluru",
  },
  initials: "A&P",                       // shown on the wax seal

  /* Show the two family home addresses on the site? (true / false)
     They are on the printed card, but the website can be opened by anyone with the link. */
  showHomeAddresses: true,

  /* ---------- Wording from the card ---------- */
  blessing: "Sri Murugan Thunai",
  hosts: "Mr. M. Ramesh & Mrs. R. Saraswathi",
  inviteText: "We cordially invite you, along with your family and friends, to grace the auspicious occasion of our beloved elder son's wedding with your gracious presence and blessings.",
  compliments: "R. Malathi & R. Karthick",
  closingLine: "Your presence and blessings will make our day complete.",
  hashtag: "",                           // e.g. "#AravindWedsPriya"  (leave "" to hide)

  /* ---------- Main wedding moment (used by the countdown) ---------- */
  timeZone: "Asia/Kolkata",              // India Standard Time
  weddingStart: "2027-02-11T07:30:00+05:30",

  /* ---------- Venues ----------
     mapsLink: paste the "Share" link from Google Maps for the exact pin.
     If left "", the site searches Google Maps for name + address. */
  venues: [
    {
      id: "padmavathi",
      name: "Padmavathi Kalyana Mantapa",
      address: "Rajarajeshwari Nagar, Mysuru Road, Bengaluru, Karnataka – 560098",
      mapsLink: "",
    },
  ],

  /* ---------- Events (one card each) ---------- */
  events: [
    {
      name: "Reception",
      localName: "ಆರತಕ್ಷತೆ",
      icon: "assets/img/chairs.png",
      start: "2027-02-10T19:00:00+05:30",
      end: "2027-02-10T22:00:00+05:30",   // end time is not on the card: used only for calendars
      timeText: "7:00 p.m. onwards",
      venueId: "padmavathi",
      dressCode: "",                       // e.g. "Indian festive"  (leave "" to hide)
      note: "",
    },
    {
      name: "Muhurtham",
      localName: "ಮುಹೂರ್ತ",
      icon: "assets/img/couple.png",
      start: "2027-02-11T07:30:00+05:30",
      end: "2027-02-11T09:00:00+05:30",
      timeText: "7:30 a.m. to 9:00 a.m.",
      venueId: "padmavathi",
      dressCode: "",
      note: "Lagna: Kumba",
    },
  ],

  /* ---------- RSVP (no backend) ----------
     googleForm: full link to your Google Form, or ""
     whatsapp:   number with country code, digits only, e.g. "919876543210", or "" */
  rsvp: {
    googleForm: "",
    whatsapp: "",
    whatsappMessage: "Hello! We are happy to confirm our presence at Aravind Raj & Priya's wedding.",
    note: "We look forward to celebrating with you.",
  },

  /* ---------- Contacts for guests (section hidden while empty) ----------
     phone: with country code, e.g. "+91 98765 43210" */
  contacts: [
    // { name: "Name", role: "Groom's family", phone: "+91 90000 00000", whatsapp: true },
  ],

  /* ---------- Our story (section hidden while empty) ---------- */
  story: [
    // { date: "September 2026", title: "Engagement", text: "A short line about the day." },
  ],

  /* ---------- Photos (section hidden while empty) ----------
     Put the files in assets/photos/ (JPG, about 1600px wide, under 400 KB each). */
  photos: [
    // { src: "assets/photos/01.jpg", alt: "Aravind and Priya at the engagement" },
  ],

  /* ---------- Background music (button hidden while empty) ----------
     Put an MP3 in assets/music/ and write its path, e.g. "assets/music/song.mp3" */
  music: "",

  /* ---------- Printed card image (shown in the lightbox) ---------- */
  cardImage: "assets/img/invitation-card.jpg",

  /* ---------- Kannada invitation, as printed on the card ----------
     Each line is one paragraph. Lines starting with "##" are shown as names/headings. */
  kannada: [
    "॥ ಶ್ರೀ ಮುರುಗನ್ ತುಣೈ ॥",
    "## ಶ್ರೀಮತಿ ಆರ್. ಸರಸ್ವತಿ ಮತ್ತು ಶ್ರೀ ಎಂ. ರಮೇಶ್",
    "ನಂ. 113, ಜೆ.ಆರ್. ಗ್ರೀನ್ ಪಾರ್ಕ್ ಲೇಔಟ್, ಆನೇಕಲ್ ಮುಖ್ಯರಸ್ತೆ, ಚಂದಾಪುರ, ಬೆಂಗಳೂರು.",
    "ಇವರು ಮಾಡುವ ವಿಜ್ಞಾಪನೆಗಳು",
    "ಸ್ವಸ್ತಿಶ್ರೀ ವಿಜಯಾಭ್ಯುದಯ ಶಾಲಿವಾಹನ ಶಕ ವರ್ಷಂಗಳು 1948ಕ್ಕೆ ಸರಿಯಾಗಿ ಶ್ರೀ ಪರಾಭವನಾಮ ಸಂವತ್ಸರದ ತಾ॥ 11-02-2027ನೇ ಗುರುವಾರ ಈ ಶುಭದಿನ ಬೆಳಗ್ಗೆ 7-30 ರಿಂದ 9-00 ಗಂಟೆಯೊಳಗೆ ಸಲ್ಲುವ ಶುಭ ಕುಂಭ ಲಗ್ನದಲ್ಲಿ ನಮ್ಮ ಜ್ಯೇಷ್ಠ ಪುತ್ರ",
    "## ಚಿ॥ ರಾ॥ ಅರವಿಂದ್ ರಾಜ್ ಆರ್. B.C.A",
    "(Senior Analyst, Senoko Energy, Singapore)",
    "(ಶ್ರೀಮತಿ ಕುಪ್ಪಮ್ಮಾಳ್ ಮತ್ತು ಲೇಟ್ ಶ್ರೀ ಎನ್. ಮಣಿ ಹಾಗೂ ಶ್ರೀಮತಿ ಗಾಂಧಿಮತಿಯಮ್ಮಾಳ್ ಮತ್ತು ಲೇಟ್ ಶ್ರೀ ಎಂ.ಆರ್. ಬಾಲಕೃಷ್ಣನ್ ಇವರುಗಳ ಮೊಮ್ಮಗ)",
    "## ಚಿ॥ ಸೌ॥ ಪ್ರಿಯಾ ಟಿ. B.E.",
    "(ಶ್ರೀಮತಿ ಕವಿತ ಟಿ. ಮತ್ತು ಶ್ರೀ ತ್ಯಾಗರಾಜ್ ಎನ್. ಇವರ ಪುತ್ರಿ)",
    "ನಂ. 310, ಬಿ.ಟಿ.ಎಂ. 6ನೇ ಸ್ಟೇಜ್, 1ನೇ ಬ್ಲಾಕ್, ಬಿ.ಡಿ.ಎ. ಲೇಔಟ್, ಅರಕೆರೆ, ಬೆಂಗಳೂರು.",
    "ಇವರ ವಿವಾಹ ಮಹೋತ್ಸವವನ್ನು “ಪದ್ಮಾವತಿ ಕಲ್ಯಾಣ ಮಂಟಪ”, ರಾಜರಾಜೇಶ್ವರಿ ನಗರ, ಮೈಸೂರು ರಸ್ತೆ, ಬೆಂಗಳೂರು. ಇಲ್ಲಿ ನೆರವೇರಿಸಲು ಗುರುಹಿರಿಯರು ನಿಶ್ಚಯಿಸಿರುವುದರಿಂದ ತಾವುಗಳು ಸಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಿ ವಧೂ-ವರರನ್ನು ಆಶೀರ್ವದಿಸಬೇಕಾಗಿ ಕೋರುವ,",
    "ತಮ್ಮ ಆಗಮನಾಭಿಲಾಷಿಗಳು,",
    "## ಶ್ರೀಮತಿ ಆರ್. ಸರಸ್ವತಿ ಮತ್ತು ಶ್ರೀ ಎಂ. ರಮೇಶ್",
    "ಆರತಕ್ಷತೆ: 10-02-2027, ಬುಧವಾರ, ಸಂಜೆ 8-00 ರಿಂದ",
    "ಲಗ್ನ: ಕುಂಭ",
    "ಮುಹೂರ್ತ: 11-02-2027, ಗುರುವಾರ, ಬೆಳಗ್ಗೆ 7-30 ರಿಂದ 9-00 ಗಂಟೆ",
    "ತಮ್ಮ ಸುಖಾಗಮನವನ್ನು ಬಯಸುವವರು:",
    "## ಆರ್. ಮಾಲತಿ ಮತ್ತು ಆರ್. ಕಾರ್ತಿಕ್",
  ],
};

/* ======================== END OF CONFIG ==============================
   Nothing below needs editing.
   ===================================================================== */


/* ---------- Pure helpers (also used by the automated tests) ---------- */

/** Time left until `targetMs`, measured from `nowMs`. Never negative. */
function getCountdown(targetMs, nowMs) {
  const diff = targetMs - nowMs;
  if (!(diff > 0)) return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  const total = Math.floor(diff / 1000);
  return {
    done: false,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
  };
}

/** 2027-02-11T07:30:00+05:30 -> "20270211T020000Z" (UTC, for calendars). */
function toUtcStamp(iso) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function venueById(config, id) {
  return config.venues.find((v) => v.id === id) || config.venues[0];
}

function mapsQuery(venue) {
  return venue.name + ", " + venue.address;
}

function directionsUrl(venue) {
  return venue.mapsLink ||
    "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(mapsQuery(venue));
}

function eventTitle(config, ev) {
  return config.groom.firstName + " & " + config.bride.firstName + " · " + ev.name;
}

function eventDetails(config, ev) {
  const venue = venueById(config, ev.venueId);
  const parts = [
    "Wedding of " + config.groom.displayName + " & " + config.bride.displayName + ".",
    ev.timeText ? ev.name + ": " + ev.timeText + " (India time)." : "",
    ev.note || "",
    ev.dressCode ? "Dress code: " + ev.dressCode : "",
    "Directions: " + directionsUrl(venue),
  ];
  return parts.filter(Boolean).join("\n");
}

function googleCalendarUrl(config, ev) {
  const venue = venueById(config, ev.venueId);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: eventTitle(config, ev),
    dates: toUtcStamp(ev.start) + "/" + toUtcStamp(ev.end),
    details: eventDetails(config, ev),
    location: mapsQuery(venue),
    ctz: config.timeZone,
  });
  return "https://calendar.google.com/calendar/render?" + params.toString();
}

function icsEscape(text) {
  return String(text).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

/** Fold long lines at 74 characters, as the calendar file format requires. */
function icsFold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 74) { out.push(rest.slice(0, 74)); rest = " " + rest.slice(74); }
  out.push(rest);
  return out.join("\r\n");
}

function buildIcs(config, ev, nowMs) {
  const venue = venueById(config, ev.venueId);
  const stamp = toUtcStamp(new Date(nowMs).toISOString());
  const uid = toUtcStamp(ev.start) + "-" + ev.name.toLowerCase().replace(/\W+/g, "-") + "@ar-pt-wedding";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//AR-PT//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:" + uid,
    "DTSTAMP:" + stamp,
    "DTSTART:" + toUtcStamp(ev.start),
    "DTEND:" + toUtcStamp(ev.end),
    "SUMMARY:" + icsEscape(eventTitle(config, ev)),
    "DESCRIPTION:" + icsEscape(eventDetails(config, ev)),
    "LOCATION:" + icsEscape(mapsQuery(venue)),
    "BEGIN:VALARM",
    "TRIGGER:-PT3H",
    "ACTION:DISPLAY",
    "DESCRIPTION:" + icsEscape(eventTitle(config, ev)),
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.map(icsFold).join("\r\n") + "\r\n";
}

/** Format a moment in a given time zone, e.g. "Thursday, 11 February 2027". */
function formatInZone(iso, timeZone, options) {
  return new Intl.DateTimeFormat("en-GB", Object.assign({ timeZone }, options)).format(new Date(iso));
}

if (typeof module !== "undefined") {
  module.exports = { CONFIG, getCountdown, toUtcStamp, googleCalendarUrl, buildIcs, directionsUrl, formatInZone };
}


/* ---------- Page behaviour (browser only) ---------- */

if (typeof document !== "undefined") {
  (function () {
    "use strict";

    const C = CONFIG;
    const $ = (sel, root) => (root || document).querySelector(sel);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // For testing only: add ?now=2027-02-12T00:00:00%2B05:30 to the address to pretend it is another moment.
    const nowParam = new URLSearchParams(location.search).get("now");
    const timeShift = nowParam && !isNaN(Date.parse(nowParam)) ? Date.parse(nowParam) - Date.now() : 0;
    const now = () => Date.now() + timeShift;

    function el(tag, attrs, children) {
      const node = document.createElement(tag);
      Object.entries(attrs || {}).forEach(([k, v]) => {
        if (v === undefined || v === null || v === false) return;
        if (k === "text") node.textContent = v;
        else if (k === "class") node.className = v;
        else node.setAttribute(k, v === true ? "" : v);
      });
      (children || []).forEach((c) => c && node.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
      return node;
    }

    /* ----- Fill simple text slots ----- */
    const mainVenue = venueById(C, C.events.length ? C.events[C.events.length - 1].venueId : "");
    const binds = {
      blessingLine: C.blessing ? "॥ " + C.blessing + " ॥" : "",
      couplePair: C.groom.firstName + " & " + C.bride.firstName,
      initials: C.initials,
      shortDate: formatInZone(C.weddingStart, C.timeZone, { day: "numeric", month: "long", year: "numeric" }),
      longDate: "On " + formatInZone(C.weddingStart, C.timeZone, { weekday: "long" }) + ", " +
        formatInZone(C.weddingStart, C.timeZone, { day: "numeric", month: "long", year: "numeric" }),
      mainVenueLine: mainVenue ? "at “" + mainVenue.name + "”, Bengaluru" : "",
      hostsLine: C.hosts,
      hostsName: C.hosts,
      inviteText: C.inviteText,
      closingLine: C.closingLine,
      hashtag: C.hashtag,
      compliments: C.compliments,
      "groom.honorific": C.groom.honorific,
      "groom.displayName": C.groom.displayName,
      "groom.degree": C.groom.degree ? ", " + C.groom.degree : "",
      "bride.honorific": C.bride.honorific,
      "bride.displayName": C.bride.displayName,
      "bride.degree": C.bride.degree ? ", " + C.bride.degree : "",
    };
    document.querySelectorAll("[data-bind]").forEach((node) => {
      const value = binds[node.getAttribute("data-bind")];
      if (value) node.textContent = value;
      else node.hidden = true;
    });

    /* ----- Families ----- */
    const families = $("#familiesList");
    [C.groom, C.bride].forEach((p) => {
      families.appendChild(el("article", { class: "family" }, [
        el("h3", { class: "family__name", text: p.honorific + " " + p.displayName + (p.degree ? ", " + p.degree : "") }),
        p.profession ? el("p", { class: "family__role", text: p.profession }) : null,
        p.parents ? el("p", { class: "family__parents", text: p.parents }) : null,
        p.grandparents ? el("p", { class: "family__grand", text: p.grandparents }) : null,
        C.showHomeAddresses && p.address ? el("p", { class: "family__address", text: p.address }) : null,
      ]));
    });

    /* ----- Events ----- */
    const eventsList = $("#eventsList");
    C.events.forEach((ev) => {
      const venue = venueById(C, ev.venueId);
      const dateText = formatInZone(ev.start, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      const icsBtn = el("button", { class: "btn btn--ghost btn--small", type: "button", text: "Apple / Outlook (.ics)" });
      icsBtn.addEventListener("click", () => {
        const blob = new Blob([buildIcs(C, ev, Date.now())], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = el("a", { href: url, download: ev.name.toLowerCase().replace(/\W+/g, "-") + "-" + C.groom.firstName.split(" ")[0].toLowerCase() + "-" + C.bride.firstName.toLowerCase() + ".ics" });
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      });
      eventsList.appendChild(el("article", { class: "event" }, [
        ev.icon ? el("img", { class: "event__icon", src: ev.icon, alt: "", loading: "lazy", width: "112", height: "92" }) : null,
        el("h3", { class: "event__name", text: ev.name }),
        ev.localName ? el("p", { class: "event__local", lang: "kn", text: ev.localName }) : null,
        el("p", { class: "event__date", text: dateText }),
        el("p", { class: "event__time", text: ev.timeText }),
        ev.note ? el("p", { class: "event__note", text: ev.note }) : null,
        el("p", { class: "event__venue" }, [el("strong", { text: venue.name }), el("br"), venue.address]),
        ev.dressCode ? el("p", { class: "event__dress" }, [el("span", { text: "Dress code: " }), ev.dressCode]) : null,
        el("div", { class: "event__actions" }, [
          el("a", { class: "btn btn--small", href: googleCalendarUrl(C, ev), target: "_blank", rel: "noopener", text: "Google Calendar" }),
          icsBtn,
        ]),
      ]));
    });

    /* ----- Venues + maps ----- */
    const venuesList = $("#venuesList");
    C.venues.forEach((v) => {
      const mapWrap = el("div", { class: "map" }, [
        el("iframe", {
          title: "Map showing " + v.name,
          src: "https://maps.google.com/maps?q=" + encodeURIComponent(mapsQuery(v)) + "&z=15&output=embed",
          loading: "lazy",
          referrerpolicy: "no-referrer-when-downgrade",
          allowfullscreen: true,
        }),
      ]);
      venuesList.appendChild(el("article", { class: "venue" }, [
        el("h3", { class: "venue__name", text: v.name }),
        el("p", { class: "venue__address", text: v.address }),
        mapWrap,
        el("a", { class: "btn btn--big", href: directionsUrl(v), target: "_blank", rel: "noopener" }, [
          el("span", { "aria-hidden": "true", text: "➤ " }), "Get Directions",
        ]),
      ]));
    });

    /* ----- Story ----- */
    if (C.story.length) {
      $("#story").hidden = false;
      C.story.forEach((s) => $("#storyList").appendChild(el("li", { class: "timeline__item" }, [
        el("p", { class: "timeline__date", text: s.date }),
        el("h3", { class: "timeline__title", text: s.title }),
        s.text ? el("p", { class: "timeline__text", text: s.text }) : null,
      ])));
    }

    /* ----- Gallery + lightbox ----- */
    const lightboxItems = [];
    let lbIndex = 0;
    const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCaption");
    let lastFocus = null;

    function showLightbox(items, index) {
      lightboxItems.length = 0;
      items.forEach((i) => lightboxItems.push(i));
      lbIndex = index;
      const many = lightboxItems.length > 1;
      $("#lbPrev").hidden = !many;
      $("#lbNext").hidden = !many;
      renderLightbox();
      lastFocus = document.activeElement;
      lb.hidden = false;
      document.body.classList.add("is-locked");
      $("#lbClose").focus();
    }
    function renderLightbox() {
      const item = lightboxItems[lbIndex];
      lbImg.src = item.src;
      lbImg.alt = item.alt || "";
      lbCap.textContent = item.caption || "";
    }
    function closeLightbox() {
      lb.hidden = true;
      lbImg.src = "data:,";
      document.body.classList.remove("is-locked");
      if (lastFocus) lastFocus.focus();
    }
    function stepLightbox(d) {
      lbIndex = (lbIndex + d + lightboxItems.length) % lightboxItems.length;
      renderLightbox();
    }
    $("#lbClose").addEventListener("click", closeLightbox);
    $("#lbPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lbNext").addEventListener("click", () => stepLightbox(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && lightboxItems.length > 1) stepLightbox(-1);
      if (e.key === "ArrowRight" && lightboxItems.length > 1) stepLightbox(1);
    });
    let touchX = null;
    lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX === null || lightboxItems.length < 2) return;
      const dx = e.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) > 50) stepLightbox(dx < 0 ? 1 : -1);
      touchX = null;
    });

    if (C.photos.length) {
      $("#gallery").hidden = false;
      const grid = $("#galleryGrid");
      C.photos.forEach((p, i) => {
        const btn = el("button", { class: "gallery__item", type: "button", "aria-label": "Open photo: " + (p.alt || i + 1) }, [
          el("img", { src: p.src, alt: p.alt || "", loading: "lazy", decoding: "async" }),
        ]);
        btn.addEventListener("click", () => showLightbox(C.photos.map((x) => ({ src: x.src, alt: x.alt, caption: x.alt })), i));
        grid.appendChild(btn);
      });
    }

    /* ----- Kannada card text ----- */
    const kn = $("#kannadaCard");
    C.kannada.forEach((line) => {
      if (line.startsWith("## ")) kn.appendChild(el("p", { class: "kn-card__name", text: line.slice(3) }));
      else kn.appendChild(el("p", { text: line }));
    });
    if (C.cardImage) {
      $("#viewCardBtn").addEventListener("click", () =>
        showLightbox([{ src: C.cardImage, alt: "Printed wedding invitation card in English and Kannada", caption: "" }], 0));
    } else {
      $("#viewCardBtn").hidden = true;
    }

    /* ----- RSVP ----- */
    const rsvpButtons = $("#rsvpButtons");
    if (C.rsvp.note) $("#rsvpNote").textContent = C.rsvp.note; else $("#rsvpNote").hidden = true;
    if (C.rsvp.googleForm) {
      rsvpButtons.appendChild(el("a", { class: "btn btn--big", href: C.rsvp.googleForm, target: "_blank", rel: "noopener", text: "RSVP Online" }));
    }
    if (C.rsvp.whatsapp) {
      rsvpButtons.appendChild(el("a", {
        class: "btn btn--big btn--whatsapp",
        href: "https://wa.me/" + C.rsvp.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(C.rsvp.whatsappMessage || ""),
        target: "_blank", rel: "noopener", text: "RSVP on WhatsApp",
      }));
    }
    if (!rsvpButtons.children.length) rsvpButtons.hidden = true;

    /* ----- Contacts ----- */
    if (C.contacts.length) {
      $("#contact").hidden = false;
      C.contacts.forEach((c) => {
        const digits = c.phone.replace(/[^\d+]/g, "");
        $("#contactsList").appendChild(el("article", { class: "contact" }, [
          el("h3", { class: "contact__name", text: c.name }),
          c.role ? el("p", { class: "contact__role", text: c.role }) : null,
          el("p", { class: "contact__phone", text: c.phone }),
          el("div", { class: "btn-row" }, [
            el("a", { class: "btn btn--small", href: "tel:" + digits, text: "Call" }),
            c.whatsapp !== false ? el("a", {
              class: "btn btn--small btn--whatsapp", href: "https://wa.me/" + digits.replace(/\D/g, ""),
              target: "_blank", rel: "noopener", text: "WhatsApp",
            }) : null,
          ]),
        ]));
      });
    }

    /* ----- Countdown ----- */
    const target = Date.parse(C.weddingStart);
    const pad = (n) => String(n).padStart(2, "0");
    $("#countdownWhen").textContent =
      formatInZone(C.weddingStart, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      " · " + formatInZone(C.weddingStart, C.timeZone, { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase() + " India time";

    // If the guest is in another time zone (for example Singapore), show the moment in their time too.
    try {
      const guestZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const offsetName = (zone) => new Intl.DateTimeFormat("en-US", { timeZone: zone, timeZoneName: "longOffset" })
        .formatToParts(new Date(target)).find((p) => p.type === "timeZoneName").value;
      if (guestZone && offsetName(guestZone) !== offsetName(C.timeZone)) {
        $("#countdownLocal").textContent = "That is " +
          formatInZone(C.weddingStart, guestZone, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true }) +
          " where you are (" + guestZone.replace(/_/g, " ") + ").";
      }
    } catch (e) { /* older browsers: skip the local-time line */ }
    if (!$("#countdownLocal").textContent) $("#countdownLocal").hidden = true;

    let timer = null;
    function tick() {
      const t = getCountdown(target, now());
      if (t.done) {
        $("#countdownBoxes").hidden = true;
        $("#countdownDone").hidden = false;
        $("#cd-title").textContent = "Two hearts, one journey";
        if (timer) clearInterval(timer);
        return;
      }
      $("#cdDays").textContent = t.days;
      $("#cdHours").textContent = pad(t.hours);
      $("#cdMinutes").textContent = pad(t.minutes);
      $("#cdSeconds").textContent = pad(t.seconds);
    }
    tick();
    timer = setInterval(tick, 1000);

    /* ----- Music ----- */
    const musicBtn = $("#musicBtn"), audio = $("#bgMusic");
    let musicWanted = false;
    if (C.music) {
      audio.src = C.music;
      musicBtn.hidden = false;
      const setState = (playing) => {
        musicBtn.classList.toggle("is-playing", playing);
        musicBtn.setAttribute("aria-pressed", String(playing));
        musicBtn.setAttribute("aria-label", playing ? "Mute music" : "Play music");
      };
      musicBtn.addEventListener("click", () => {
        if (audio.paused) audio.play().then(() => setState(true)).catch(() => setState(false));
        else { audio.pause(); setState(false); }
      });
      musicWanted = () => audio.play().then(() => setState(true)).catch(() => setState(false));
    }

    /* ----- Falling petals ----- */
    function startPetals() {
      if (reduceMotion) return;
      const box = $("#petals");
      const count = window.innerWidth < 600 ? 10 : 16;
      for (let i = 0; i < count; i++) {
        const p = el("span", { class: "petal" });
        const size = 9 + Math.random() * 10;
        p.style.setProperty("--x", Math.random() * 100 + "vw");
        p.style.setProperty("--size", size + "px");
        p.style.setProperty("--dur", 11 + Math.random() * 10 + "s");
        p.style.setProperty("--delay", -Math.random() * 20 + "s");
        p.style.setProperty("--drift", (Math.random() * 120 - 60) + "px");
        p.style.setProperty("--spin", (Math.random() > 0.5 ? 1 : -1) * (180 + Math.random() * 360) + "deg");
        p.style.setProperty("--hue", Math.random() > 0.35 ? "var(--petal-pink)" : "var(--petal-white)");
        box.appendChild(p);
      }
    }

    /* ----- Reveal sections on scroll ----- */
    const reveals = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((r) => r.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
      reveals.forEach((r) => io.observe(r));
    }

    /* ----- Gentle parallax on the hero ornaments ----- */
    if (!reduceMotion) {
      const layers = document.querySelectorAll(".parallax");
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, window.innerHeight * 1.2);
          layers.forEach((l) => { l.style.transform = "translate3d(0," + (y * parseFloat(l.dataset.speed || 0.05)) + "px,0)"; });
          ticking = false;
        });
      }, { passive: true });
    }

    /* ----- Opening the envelope ----- */
    const opener = $("#opener"), seal = $("#seal"), site = $("#site");
    let opened = false;
    function openInvitation() {
      if (opened) return;
      opened = true;
      if (musicWanted) musicWanted();   // must start inside the tap for phones to allow sound
      opener.classList.add("is-opening");
      const finish = () => {
        opener.classList.add("is-gone");
        document.body.classList.remove("is-locked");
        site.removeAttribute("aria-hidden");
        startPetals();
        setTimeout(() => { opener.remove(); }, 900);
        const firstHeading = $(".title-invite");
        if (firstHeading) { firstHeading.setAttribute("tabindex", "-1"); firstHeading.focus({ preventScroll: true }); }
      };
      setTimeout(finish, reduceMotion ? 150 : 2100);
    }
    seal.addEventListener("click", openInvitation);
    $("#envelope").addEventListener("click", openInvitation);
    setTimeout(() => seal.focus({ preventScroll: true }), 300);
  })();
}
