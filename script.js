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
    firstName: "Aravind Raj R",
    degree: "B.C.A",
    profession: "Senior Analyst, Senoko Energy, Singapore",
    parents: "S/o Mr. M. Ramesh & Mrs. R. Saraswathi",
    grandparents: "",
    address: "",
    parentsPhoto: "assets/photos/groom-parents.jpg",   // shown in the family card (leave "" to hide)
  },
  bride: {
    honorific: "Chi. Sou.",
    displayName: "Priya T",
    firstName: "Priya T",
    degree: "B.E.",
    profession: "",
    parents: "D/o Mr. Thyagaraj N & Mrs. Kavitha T",
    grandparents: "",
    address: "",
    parentsPhoto: "assets/photos/bride-parents.jpg",
  },
  initials: "A&P",                       // shown on the wax seal

  /* Show the two family home addresses on the site? (true / false)
     They are on the printed card, but the website can be opened by anyone with the link. */
  showHomeAddresses: false,

  /* ---------- Wording from the card ---------- */
  blessing: "",                          // e.g. "Sri Murugan Thunai" (leave "" to hide)
  hosts: ["Mr. M. Ramesh & Mrs. R. Saraswathi", "Mr. Thyagaraj N & Mrs. Kavitha T"],   // shown under "Our Families"
  inviteText: "We cordially invite you, along with your family and friends, to grace the auspicious occasion of our beloved elder son's wedding with your gracious presence and blessings.",
  closingLine: "May this lamp keep glowing in our home, lit by your blessings.",
  heroLine: "With the blessings of our elders, we invite you to celebrate the wedding of",
  heroPlace: "Thursday · Padmavathi Kalyana Mantapa · Bengaluru",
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
      chapter: "Chapter One · The Evening",
      line: "As the lamps are lit, come share an evening of music, food and laughter with us.",
      sky: "night",                        // night or dawn: the sky behind this event
      icon: "moon",                        // moon or sun
      start: "2027-02-10T19:00:00+05:30",
      end: "2027-02-10T22:00:00+05:30",   // end time is not on the card: used only for calendars
      timeText: "7:00 p.m. onwards",
      venueId: "padmavathi",
      dressCode: "",                       // e.g. "Indian festive"  (leave "" to hide)
      note: "",
    },
    {
      name: "Muhurtham",
      chapter: "Chapter Two · The Dawn",
      line: "At first light, in the auspicious Kumba lagna, two families become one.",
      sky: "dawn",
      icon: "sun",
      start: "2027-02-11T07:30:00+05:30",
      end: "2027-02-11T09:00:00+05:30",
      timeText: "7:30 a.m. to 9:00 a.m.",
      venueId: "padmavathi",
      dressCode: "",
      note: "Lagna: Kumba",
    },
  ],

  /* Shown between the night and dawn chapters */
  interlude: "…and as the night gives way to dawn",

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
    { date: "July 2026", title: "A match, and a feeling", text: "Aravind was searching on Shaadi.com, hoping to find someone who felt right. Then he came across Priya's profile, and something just clicked. She matched his vibe in a way no one else had." },
    { date: "July 2026", title: "Our families, first", text: "Before anything else, Aravind spoke to Priya's mother. Soon our families were talking to each other, the horoscopes were matched, and the stars agreed. With everyone's blessings, we finally started talking." },
    { date: "29 July 2026", title: "The first hello", text: "Our first video call. It was a little nervous and full of smiles, and over far too soon. By the end of it, we both knew we wanted another one." },
    { date: "23 August 2026", title: "The day we met", text: "We met in person for the first time. One look was enough. We liked each other right away, and our families were just as happy as we were. That was the day our story really began." },
    { date: "30 October 2026", title: "Rings, and a promise", text: "Surrounded by family at Sri Sai Party Hall in Bengaluru, we exchanged rings and made it official." },
    { date: "Today", title: "Miles apart, hearts together", text: "Now we're in a long-distance relationship, Singapore and Bengaluru, and somehow it has only brought us closer. We understand each other a little better every day." },
    { date: "11 February 2027", title: "Forever, starting now", text: "And now we're heading towards our wedding, looking forward to a lifetime of surprises, happiness and smiles. Together." },
  ],

  /* ---------- Featured photo shown in "Our Story" (leave "" to hide) ---------- */
  storyPhoto: "assets/photos/couple-ring.jpg",

  /* ---------- Photos (section hidden while empty) ----------
     Put the files in assets/photos/ (JPG, about 1600px wide, under 400 KB each).
     wide: true makes a photo fill the whole row (good for landscape photos). */
  photos: [
    { src: "assets/photos/couple-garlands.jpg", alt: "Aravind and Priya exchanging garlands at the engagement", wide: true },
    { src: "assets/photos/couple-ring.jpg", alt: "Aravind placing the ring on Priya's finger" },
    { src: "assets/photos/couple-hands.jpg", alt: "Priya's hennaed hands in Aravind's" },
    // { src: "assets/photos/01.jpg", alt: "Aravind and Priya at the engagement" },
  ],

  /* ---------- Background music (button hidden while empty) ----------
     Put an MP3 in assets/music/ and write its path, e.g. "assets/music/song.mp3" */
  music: "",

  /* ---------- Q + A (section hidden while empty) ---------- */
  faq: [
    // { q: "Is there parking at the venue?", a: "Yes, ..." },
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
    const SVGNS = "http://www.w3.org/2000/svg";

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

    /* ----- Simple text slots ----- */
    const dateOpts = { day: "numeric", month: "long", year: "numeric" };
    const binds = {
      blessingLine: C.blessing ? "॥ " + C.blessing + " ॥" : "",
      couplePair: C.groom.firstName + " & " + C.bride.firstName,
      initials: C.initials,
      dotDate: formatInZone(C.weddingStart, C.timeZone, { day: "2-digit" }) + " · " +
        formatInZone(C.weddingStart, C.timeZone, { month: "2-digit" }) + " · " +
        formatInZone(C.weddingStart, C.timeZone, { year: "numeric" }),
      heroLine: C.heroLine,
      heroPlace: C.heroPlace,
      hostsLine: [].concat(C.hosts).join("\n"),
      inviteText: C.inviteText,
      closingLine: C.closingLine,
      hashtag: C.hashtag,
      "groom.firstName": C.groom.firstName,
      "bride.firstName": C.bride.firstName,
    };
    if (!C.blessing) document.querySelectorAll(".blessing").forEach((n) => { n.hidden = true; });
    document.querySelectorAll("[data-bind]").forEach((node) => {
      const value = binds[node.getAttribute("data-bind")];
      if (value) node.textContent = value;
      else node.hidden = true;
    });

    /* ----- Kolam dividers: a chain of loops around dots that draws itself ----- */
    function kolamSvg() {
      const svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("viewBox", "0 0 260 40");
      let top = "M10 20", bottom = "M10 20";
      for (let i = 0; i < 6; i++) {
        const x0 = 10 + i * 40, up = i % 2 === 0;
        top += ` Q${x0 + 20} ${up ? -4 : 44} ${x0 + 40} 20`;
        bottom += ` Q${x0 + 20} ${up ? 44 : -4} ${x0 + 40} 20`;
      }
      [top, bottom].forEach((d) => {
        const path = document.createElementNS(SVGNS, "path");
        path.setAttribute("d", d);
        path.setAttribute("pathLength", "1");
        path.setAttribute("class", "kolam__line");
        svg.appendChild(path);
      });
      for (let i = 0; i < 6; i++) {
        const dot = document.createElementNS(SVGNS, "circle");
        dot.setAttribute("cx", 30 + i * 40); dot.setAttribute("cy", 20); dot.setAttribute("r", 2.6);
        dot.setAttribute("class", "kolam__dot");
        dot.style.setProperty("--d", i * 0.12 + "s");
        svg.appendChild(dot);
      }
      [4, 256].forEach((cx) => {
        const end = document.createElementNS(SVGNS, "circle");
        end.setAttribute("cx", cx); end.setAttribute("cy", 20); end.setAttribute("r", 3);
        end.setAttribute("class", "kolam__dot");
        svg.appendChild(end);
      });
      return svg;
    }

    /* ----- Marigold garlands hanging over the hero ----- */
    function buildGarlands() {
      const box = $("#garlands");
      const count = window.innerWidth < 600 ? 9 : window.innerWidth < 1000 ? 13 : 19;
      for (let i = 0; i < count; i++) {
        const edge = Math.abs(i - (count - 1) / 2) / ((count - 1) / 2);   // 0 in the middle, 1 at the edges
        const flowers = Math.round((window.innerWidth < 600 ? 3 : 4) + edge * (window.innerWidth < 600 ? 4 : 7) + Math.random() * 2);
        const str = el("div", { class: "garland" + (i % 2 ? " garland--yellow" : "") });
        str.style.setProperty("--dur", 4 + Math.random() * 3 + "s");
        str.style.setProperty("--delay", -Math.random() * 5 + "s");
        for (let f = 0; f < flowers; f++) str.appendChild(el("span", { class: "garland__flower" }));
        str.appendChild(el("span", { class: "garland__leaf" }));
        box.appendChild(str);
      }
    }

    /* ----- Stars ----- */
    function makeStars(box, n) {
      for (let i = 0; i < n; i++) {
        const s = el("span", { class: "star" });
        s.style.left = Math.random() * 100 + "%";
        s.style.top = Math.random() * 100 + "%";
        s.style.setProperty("--s", (Math.random() * 1.8 + 0.6).toFixed(1) + "px");
        s.style.setProperty("--tw", 2 + Math.random() * 4 + "s");
        s.style.setProperty("--td", -Math.random() * 6 + "s");
        box.appendChild(s);
      }
    }
    makeStars($("#openerStars"), 70);
    makeStars($("#skyStars"), window.innerWidth < 600 ? 60 : 110);

    /* ----- Event chapters ----- */
    const chapters = $("#chapters");
    const iconSvg = {
      moon: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="moonG" cx=".4" cy=".4"><stop offset="0" stop-color="#FFF8E1"/><stop offset="1" stop-color="#E9C97A"/></radialGradient></defs><path d="M40 6a26 26 0 1 0 18 40A22 22 0 0 1 40 6z" fill="url(#moonG)"/></svg>',
      sun: '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><radialGradient id="sunG"><stop offset="0" stop-color="#FFF4C2"/><stop offset=".6" stop-color="#FFB43C"/><stop offset="1" stop-color="#F07A1A"/></radialGradient></defs><g stroke="#F6A532" stroke-width="2.4" stroke-linecap="round"><path d="M32 3v8M32 53v8M3 32h8M53 32h8M11.5 11.5l5.6 5.6M46.9 46.9l5.6 5.6M11.5 52.5l5.6-5.6M46.9 17.1l5.6-5.6"/></g><circle cx="32" cy="32" r="15" fill="url(#sunG)"/></svg>',
    };
    let interludeShown = false;
    C.events.forEach((ev) => {
      const venue = venueById(C, ev.venueId);
      const sky = ev.sky === "dawn" ? "dawn" : "night";
      if (sky === "dawn" && !interludeShown && C.interlude) {
        interludeShown = true;
        chapters.appendChild(el("section", { class: "interlude theme-dawn reveal", "data-sky": "dawn", "aria-hidden": "true" }, [
          el("p", { class: "interlude__text", text: C.interlude }),
        ]));
      }
      const dateText = formatInZone(ev.start, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
      const icsBtn = el("button", { class: "btn btn--ghost btn--small", type: "button", text: "Apple / Outlook" });
      icsBtn.addEventListener("click", () => {
        const blob = new Blob([buildIcs(C, ev, Date.now())], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = el("a", { href: url, download: ev.name.toLowerCase().replace(/\W+/g, "-") + "-aravind-priya.ics" });
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
      });
      const icon = el("div", { class: "chapter__icon chapter__icon--" + (ev.icon || "moon") });
      icon.innerHTML = iconSvg[ev.icon] || iconSvg.moon;
      const headingId = "ev-" + ev.name.toLowerCase().replace(/\W+/g, "-");
      chapters.appendChild(el("section", { class: "section chapter theme-" + sky + " reveal", "data-sky": sky, "aria-labelledby": headingId }, [
        icon,
        ev.chapter ? el("p", { class: "eyebrow", text: ev.chapter }) : null,
        el("h2", { class: "chapter__name", id: headingId, text: ev.name }),
        ev.line ? el("p", { class: "chapter__line", text: ev.line }) : null,
        el("div", { class: "chapter__card" }, [
          el("dl", { class: "chapter__facts" }, [
            el("div", {}, [el("dt", { text: "Date" }), el("dd", { text: dateText })]),
            el("div", {}, [el("dt", { text: "Time" }), el("dd", { text: ev.timeText + " (IST)" })]),
            ev.note ? el("div", {}, [el("dt", { text: "Lagna" }), el("dd", { text: ev.note.replace(/^Lagna:\s*/i, "") })]) : null,
            el("div", {}, [el("dt", { text: "Venue" }), el("dd", {}, [venue.name, el("br"), el("small", { text: venue.address })])]),
            ev.dressCode ? el("div", {}, [el("dt", { text: "Dress code" }), el("dd", { text: ev.dressCode })]) : null,
          ]),
          el("p", { class: "chapter__add", text: "Add to your calendar" }),
          el("div", { class: "btn-row btn-row--tight" }, [
            el("a", { class: "btn btn--small", href: googleCalendarUrl(C, ev), target: "_blank", rel: "noopener", text: "Google Calendar" }),
            icsBtn,
          ]),
        ]),
      ]));
    });

    /* ----- Families ----- */
    const families = $("#familiesList");
    [{ p: C.groom, side: "The Groom" }, { p: C.bride, side: "The Bride" }].forEach(({ p, side }) => {
      families.appendChild(el("article", { class: "family" }, [
        p.parentsPhoto ? el("figure", { class: "family__photo" }, [
          el("img", { src: p.parentsPhoto, alt: (p.parents || "Parents").replace(/^[SD]\/o\s*/i, ""), loading: "lazy", decoding: "async" }),
        ]) : null,
        el("p", { class: "family__side", text: side }),
        el("h3", { class: "family__name", text: p.displayName }),
        el("p", { class: "family__meta", text: [p.honorific, p.degree].filter(Boolean).join(" · ") }),
        p.profession ? el("p", { class: "family__role", text: p.profession }) : null,
        p.parents ? el("p", { class: "family__parents", text: p.parents }) : null,
        p.grandparents ? el("p", { class: "family__grand", text: p.grandparents }) : null,
        C.showHomeAddresses && p.address ? el("p", { class: "family__address", text: p.address }) : null,
      ]));
    });

    /* ----- Venues + maps ----- */
    C.venues.forEach((v) => {
      $("#venuesList").appendChild(el("article", { class: "venue" }, [
        el("h3", { class: "venue__name", text: v.name }),
        el("p", { class: "venue__address", text: v.address }),
        el("div", { class: "map" }, [
          el("iframe", {
            title: "Map showing " + v.name,
            src: "https://maps.google.com/maps?q=" + encodeURIComponent(mapsQuery(v)) + "&z=15&output=embed",
            loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: true,
          }),
        ]),
        el("a", { class: "btn btn--big", href: directionsUrl(v), target: "_blank", rel: "noopener" }, [
          el("span", { "aria-hidden": "true", text: "➤ " }), "Get Directions",
        ]),
      ]));
    });

    /* ----- Story ----- */
    if (C.storyPhoto) {
      $("#story").hidden = false;
      $("#storyPhoto").hidden = false;
      const img = $("#storyPhoto img");
      img.src = C.storyPhoto;
      img.alt = C.groom.firstName + " and " + C.bride.firstName;
    }
    if (C.story.length) {
      $("#story").hidden = false;
      C.story.forEach((s) => $("#storyList").appendChild(el("li", { class: "timeline__item" }, [
        el("p", { class: "timeline__date", text: s.date }),
        el("h3", { class: "timeline__title", text: s.title }),
        s.text ? el("p", { class: "timeline__text", text: s.text }) : null,
      ])));
    }

    /* ----- Lightbox ----- */
    const lightboxItems = [];
    let lbIndex = 0, lastFocus = null;
    const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCaption");
    function renderLightbox() {
      const item = lightboxItems[lbIndex];
      lbImg.src = item.src; lbImg.alt = item.alt || ""; lbCap.textContent = item.caption || "";
    }
    function showLightbox(items, index) {
      lightboxItems.length = 0; items.forEach((i) => lightboxItems.push(i));
      lbIndex = index;
      $("#lbPrev").hidden = $("#lbNext").hidden = lightboxItems.length < 2;
      renderLightbox();
      lastFocus = document.activeElement;
      lb.hidden = false;
      document.body.classList.add("is-locked");
      $("#lbClose").focus();
    }
    function closeLightbox() {
      lb.hidden = true; lbImg.src = "data:,";
      document.body.classList.remove("is-locked");
      if (lastFocus) lastFocus.focus();
    }
    function stepLightbox(d) { lbIndex = (lbIndex + d + lightboxItems.length) % lightboxItems.length; renderLightbox(); }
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
      C.photos.forEach((p, i) => {
        const btn = el("button", { class: "gallery__item" + (p.wide ? " gallery__item--wide" : ""), type: "button", "aria-label": "Open photo: " + (p.alt || i + 1) }, [
          el("img", { src: p.src, alt: p.alt || "", loading: "lazy", decoding: "async" }),
        ]);
        btn.addEventListener("click", () => showLightbox(C.photos.map((x) => ({ src: x.src, alt: x.alt, caption: x.alt })), i));
        $("#galleryGrid").appendChild(btn);
      });
    }

    /* ----- Q + A ----- */
    if (C.faq.length) {
      $("#faq").hidden = false;
      C.faq.forEach((item) => $("#faqList").appendChild(el("details", { class: "faq__item" }, [
        el("summary", { text: item.q }),
        el("p", { text: item.a }),
      ])));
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
    if (!rsvpButtons.children.length) $("#rsvp").hidden = true;   // no RSVP link or number: hide the whole section

    /* ----- Contacts ----- */
    if (C.contacts.length) {
      $("#contact").hidden = false;
      C.contacts.forEach((c) => {
        const digits = c.phone.replace(/[^\d+]/g, "");
        $("#contactsList").appendChild(el("article", { class: "contact" }, [
          c.name ? el("h3", { class: "contact__name", text: c.name }) : null,
          c.role ? el("p", { class: "contact__role", text: c.role }) : null,
          el("p", { class: "contact__phone", text: c.phone }),
          el("div", { class: "btn-row btn-row--tight" }, [
            el("a", { class: "btn btn--small", href: "tel:" + digits, text: "Call" }),
            c.whatsapp !== false ? el("a", {
              class: "btn btn--small btn--whatsapp", href: "https://wa.me/" + digits.replace(/\D/g, ""),
              target: "_blank", rel: "noopener", text: "WhatsApp",
            }) : null,
          ]),
        ]));
      });
    }

    /* ----- Footer lamp: a copy of the hero lamp ----- */
    const heroLamp = $("#lamp");
    if (heroLamp) {
      const copy = heroLamp.cloneNode(true);
      copy.removeAttribute("id"); copy.removeAttribute("role"); copy.removeAttribute("aria-label");
      copy.setAttribute("aria-hidden", "true");
      copy.querySelectorAll("[id]").forEach((n) => n.removeAttribute("id"));   // gradients are shared with the hero lamp
      copy.classList.add("is-lit");
      $("#footerLamp").appendChild(el("span", { class: "lamp-glow" }));
      $("#footerLamp").appendChild(copy);
    }

    document.querySelectorAll(".kolam").forEach((k) => k.appendChild(kolamSvg()));

    /* ----- Countdown ----- */
    const target = Date.parse(C.weddingStart);
    const pad = (n) => String(n).padStart(2, "0");
    $("#countdownWhen").textContent =
      formatInZone(C.weddingStart, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      " · " + formatInZone(C.weddingStart, C.timeZone, { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase() + " India time";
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
        $("#cd-title").textContent = "Two hearts, one lamp, one home";
        $("#heroCountdown").textContent = "We're married!";
        if (timer) clearInterval(timer);
        return;
      }
      $("#cdDays").textContent = t.days;
      $("#cdHours").textContent = pad(t.hours);
      $("#cdMinutes").textContent = pad(t.minutes);
      $("#cdSeconds").textContent = pad(t.seconds);
      $("#heroCountdown").textContent = t.days + (t.days === 1 ? " day" : " days") + " · " + pad(t.hours) + " hrs · " +
        pad(t.minutes) + " min · " + pad(t.seconds) + " sec to go";
    }
    tick();
    timer = setInterval(tick, 1000);

    /* ----- Download Invitation Card: drawn fresh on the guest's phone ----- */
    async function makeInvitationCard() {
      const W = 1080, H = 1920;
      const cv = document.createElement("canvas");
      cv.width = W; cv.height = H;
      const x = cv.getContext("2d");
      const cx = W / 2;
      const GOLD = ["#FFF3CF", "#F1C66E", "#C88E32"];

      if (document.fonts && document.fonts.load) {
        await Promise.all([
          document.fonts.load('150px "Pinyon Script"', "Aravind Priya"),
          document.fonts.load('40px "Cinzel"', "ABC"),
          document.fonts.load('italic 40px "Cormorant Garamond"', "abc"),
          document.fonts.load('600 40px "Cormorant Garamond"', "abc"),
          document.fonts.load('40px "Cormorant Garamond"', "abc"),
        ]).catch(() => {});
      }

      // Sky: deep night at the top, warming to dawn at the bottom
      const sky = x.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#05071A"); sky.addColorStop(.45, "#121640");
      sky.addColorStop(.78, "#2C1A4A"); sky.addColorStop(1, "#5A2A55");
      x.fillStyle = sky; x.fillRect(0, 0, W, H);
      const horizon = x.createRadialGradient(cx, H + 120, 40, cx, H + 120, 760);
      horizon.addColorStop(0, "rgba(255,190,110,.55)"); horizon.addColorStop(1, "rgba(255,150,80,0)");
      x.fillStyle = horizon; x.fillRect(0, 0, W, H);

      // Stars
      let seed = 7;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 140; i++) {
        const sx = rnd() * W, sy = rnd() * H * .72, r = rnd() * 1.8 + .4;
        x.fillStyle = `rgba(255,246,221,${.25 + rnd() * .6})`;
        x.beginPath(); x.arc(sx, sy, r, 0, Math.PI * 2); x.fill();
      }

      // Gold double frame
      x.strokeStyle = "rgba(233,184,90,.85)"; x.lineWidth = 3; x.strokeRect(34, 34, W - 68, H - 68);
      x.strokeStyle = "rgba(233,184,90,.45)"; x.lineWidth = 1.5; x.strokeRect(50, 50, W - 100, H - 100);
      [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]].forEach(([px, py]) => {
        x.save(); x.translate(px, py); x.rotate(Math.PI / 4);
        x.fillStyle = "#E9B85A"; x.fillRect(-9, -9, 18, 18);
        x.fillStyle = "#0B0E26"; x.fillRect(-4, -4, 8, 8);
        x.restore();
      });

      // Thoranam of mango leaves and marigold strings
      const top = 52;
      x.fillStyle = "#6B4A16"; x.fillRect(52, top, W - 104, 5);
      for (let lx = 66; lx < W - 60; lx += 30) {
        const lg = x.createLinearGradient(lx, top, lx, top + 40);
        lg.addColorStop(0, "#5B9C4C"); lg.addColorStop(1, "#2F6B3A");
        x.fillStyle = lg; x.beginPath(); x.ellipse(lx, top + 18, 10, 22, 0, 0, Math.PI * 2); x.fill();
      }
      const strings = 13;
      for (let i = 0; i < strings; i++) {
        const gx = 92 + i * ((W - 184) / (strings - 1));
        const edge = Math.abs(i - (strings - 1) / 2) / ((strings - 1) / 2);
        const n = Math.round(3 + edge * 6);
        x.strokeStyle = "rgba(255,220,150,.5)"; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(gx, top + 30); x.lineTo(gx, top + 40 + n * 26); x.stroke();
        for (let f = 0; f < n; f++) {
          const fy = top + 52 + f * 26, yellow = i % 2 === 1;
          const fg = x.createRadialGradient(gx, fy, 2, gx, fy, 14);
          fg.addColorStop(0, yellow ? "#FFF1B8" : "#FFE08A");
          fg.addColorStop(.35, yellow ? "#FFC300" : "#F48C06");
          fg.addColorStop(1, yellow ? "#E59400" : "#D2550A");
          x.fillStyle = fg; x.beginPath(); x.arc(gx, fy, 13.5, 0, Math.PI * 2); x.fill();
          x.fillStyle = "rgba(120,40,0,.25)";
          for (let k = 0; k < 10; k++) {
            const a = k / 10 * Math.PI * 2;
            x.beginPath(); x.arc(gx + Math.cos(a) * 9, fy + Math.sin(a) * 9, 1.6, 0, Math.PI * 2); x.fill();
          }
        }
        const ly = top + 44 + n * 26;
        x.save(); x.translate(gx, ly + 10); x.rotate(Math.PI / 4);
        x.fillStyle = "#3F7A3A"; x.beginPath(); x.ellipse(0, 0, 6, 11, 0, 0, Math.PI * 2); x.fill();
        x.restore();
      }

      // Text helpers
      const goldFill = (y0, y1) => {
        const g = x.createLinearGradient(0, y0, 0, y1);
        g.addColorStop(0, GOLD[0]); g.addColorStop(.55, GOLD[1]); g.addColorStop(1, GOLD[2]);
        return g;
      };
      const text = (str, y, font, fill, opts) => {
        x.font = font; x.fillStyle = fill; x.textAlign = (opts && opts.align) || "center"; x.textBaseline = "alphabetic";
        if (opts && opts.spacing && "letterSpacing" in x) x.letterSpacing = opts.spacing + "px";
        x.fillText(str, (opts && opts.x) || cx, y);
        if ("letterSpacing" in x) x.letterSpacing = "0px";
      };
      const glowText = (str, y, font, y0, y1) => {
        x.save(); x.shadowColor = "rgba(255,190,90,.55)"; x.shadowBlur = 34;
        text(str, y, font, goldFill(y0, y1)); x.restore();
        text(str, y, font, goldFill(y0, y1));
      };

      // Blessing
      if (C.blessing) text("॥  " + C.blessing + "  ॥", 395, '30px "Cinzel", serif', "rgba(255,243,220,.78)", { spacing: 5 });

      // The lamp, lit, with its glow
      const glow = x.createRadialGradient(cx, 520, 10, cx, 520, 330);
      glow.addColorStop(0, "rgba(255,196,110,.55)"); glow.addColorStop(.45, "rgba(255,150,60,.16)"); glow.addColorStop(1, "rgba(255,150,60,0)");
      x.fillStyle = glow; x.fillRect(0, 180, W, 700);
      if (heroLamp) {
        const svg = heroLamp.cloneNode(true);
        svg.removeAttribute("class"); svg.removeAttribute("style");
        svg.querySelectorAll(".ember").forEach((n) => n.remove());
        svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
        svg.setAttribute("width", "200"); svg.setAttribute("height", "360");
        const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
        try {
          const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
          x.drawImage(img, cx - 105, 430, 210, 378);
        } catch (e) { /* lamp is decoration only */ }
        URL.revokeObjectURL(url);
      }

      // Invitation line and names
      text("With the blessings of our elders,", 890, 'italic 40px "Cormorant Garamond", serif', "rgba(255,243,220,.8)");
      text("we invite you to celebrate the wedding of", 940, 'italic 40px "Cormorant Garamond", serif', "rgba(255,243,220,.8)");
      glowText(C.groom.firstName, 1090, '150px "Pinyon Script", cursive', 970, 1110);
      text("&", 1160, 'italic 300 64px "Cormorant Garamond", serif', "#E9B85A");
      glowText(C.bride.firstName, 1300, '150px "Pinyon Script", cursive', 1180, 1320);

      // Date flanked by diyas
      const dateStr = binds.dotDate;
      text(dateStr, 1415, '58px "Cinzel", serif', "#FFF3DC", { spacing: 10 });
      x.font = '58px "Cinzel", serif';
      const half = (x.measureText(dateStr).width + dateStr.length * 10) / 2;
      [cx - half - 60, cx + half + 50].forEach((dx) => {
        const bowl = x.createLinearGradient(0, 1392, 0, 1412);
        bowl.addColorStop(0, "#C2622D"); bowl.addColorStop(1, "#7A3414");
        x.fillStyle = bowl; x.beginPath(); x.ellipse(dx, 1396, 22, 14, 0, 0, Math.PI); x.fill();
        const fl = x.createRadialGradient(dx, 1386, 1, dx, 1380, 26);
        fl.addColorStop(0, "#FFF6C8"); fl.addColorStop(.4, "#FFC247"); fl.addColorStop(1, "rgba(255,122,26,0)");
        x.fillStyle = fl; x.beginPath();
        x.moveTo(dx, 1352); x.quadraticCurveTo(dx + 12, 1378, dx, 1394); x.quadraticCurveTo(dx - 12, 1378, dx, 1352); x.fill();
      });

      // Kolam divider
      x.save(); x.translate(cx - 195, 1432); x.scale(1.5, 1.5);
      x.strokeStyle = "#E9B85A"; x.lineWidth = 1.4; x.fillStyle = "#E9B85A";
      [true, false].forEach((first) => {
        x.beginPath(); x.moveTo(10, 20);
        for (let i = 0; i < 6; i++) { const x0 = 10 + i * 40, up = (i % 2 === 0) === first; x.quadraticCurveTo(x0 + 20, up ? -4 : 44, x0 + 40, 20); }
        x.stroke();
      });
      for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(30 + i * 40, 20, 2.6, 0, Math.PI * 2); x.fill(); }
      [4, 256].forEach((ex) => { x.beginPath(); x.arc(ex, 20, 3, 0, Math.PI * 2); x.fill(); });
      x.restore();

      // The two events, side by side
      const cols = C.events.slice(0, 2);
      cols.forEach((ev, i) => {
        const colX = cols.length === 1 ? cx : (i === 0 ? cx - 235 : cx + 235);
        const iy = 1528;
        if (ev.icon === "sun") {
          const sg = x.createRadialGradient(colX, iy, 2, colX, iy, 22);
          sg.addColorStop(0, "#FFF4C2"); sg.addColorStop(.6, "#FFB43C"); sg.addColorStop(1, "#F07A1A");
          x.fillStyle = sg; x.beginPath(); x.arc(colX, iy, 20, 0, Math.PI * 2); x.fill();
          x.strokeStyle = "#F6A532"; x.lineWidth = 3; x.lineCap = "round";
          for (let k = 0; k < 8; k++) {
            const a = k / 8 * Math.PI * 2;
            x.beginPath(); x.moveTo(colX + Math.cos(a) * 28, iy + Math.sin(a) * 28); x.lineTo(colX + Math.cos(a) * 38, iy + Math.sin(a) * 38); x.stroke();
          }
        } else {
          const m = document.createElement("canvas"); m.width = m.height = 80;
          const mx = m.getContext("2d");
          mx.fillStyle = "#F6E2A9"; mx.beginPath(); mx.arc(40, 40, 26, 0, Math.PI * 2); mx.fill();
          mx.globalCompositeOperation = "destination-out"; mx.beginPath(); mx.arc(54, 32, 23, 0, Math.PI * 2); mx.fill();
          x.save(); x.shadowColor = "rgba(246,226,169,.6)"; x.shadowBlur = 24; x.drawImage(m, colX - 40, iy - 40); x.restore();
        }
        text(ev.name.toUpperCase(), 1614, '600 34px "Cinzel", serif', "#E9B85A", { x: colX, spacing: 6 });
        text(formatInZone(ev.start, C.timeZone, { weekday: "long", day: "numeric", month: "short", year: "numeric" }),
          1666, '38px "Cormorant Garamond", serif', "#FFF3DC", { x: colX });
        text(ev.timeText, 1712, 'italic 38px "Cormorant Garamond", serif', "rgba(255,243,220,.85)", { x: colX });
      });
      if (cols.length === 2) { x.fillStyle = "rgba(233,184,90,.45)"; x.fillRect(cx - 1, 1500, 2, 236); }

      // Venue and hosts
      const venue = venueById(C, (C.events[0] || {}).venueId);
      text(venue.name, 1788, '600 44px "Cormorant Garamond", serif', "#FFE7A8");
      text(venue.address.replace(/,?\s*Karnataka.*$/, ""), 1830,
        '30px "Cormorant Garamond", serif', "rgba(255,243,220,.75)");
      return cv;
    }

    document.querySelectorAll(".js-download-card").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const label = btn.textContent;
        btn.textContent = "Preparing your card…"; btn.setAttribute("aria-busy", "true");
        try {
          const cv = await makeInvitationCard();
          const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.92));
          const name = "Aravind-Priya-Wedding-Invitation.jpg";
          const a = el("a", { href: URL.createObjectURL(blob), download: name });
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 8000);
        } catch (e) {
          alert("Sorry, the card could not be created on this device.");
        } finally {
          btn.textContent = label; btn.removeAttribute("aria-busy");
        }
      });
    });

    /* ----- Music ----- */
    const musicBtn = $("#musicBtn"), audio = $("#bgMusic");
    let startMusic = null;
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
      startMusic = () => audio.play().then(() => setState(true)).catch(() => setState(false));
    }

    /* ----- Sky: follows the section in the middle of the screen ----- */
    function setSky(sky) { if (document.body.dataset.sky !== sky) document.body.dataset.sky = sky; }
    if ("IntersectionObserver" in window) {
      const skyIo = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setSky(e.target.dataset.sky); });
      }, { rootMargin: "-45% 0px -45% 0px" });
      document.querySelectorAll("[data-sky]:not(body)").forEach((s) => skyIo.observe(s));
    }

    /* ----- Reveal on scroll ----- */
    const reveals = document.querySelectorAll(".reveal");
    if (reduceMotion || !("IntersectionObserver" in window)) {
      reveals.forEach((r) => r.classList.add("is-visible"));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
      reveals.forEach((r) => io.observe(r));
    }

    /* ----- Particles: rising embers at night, falling marigold petals by day ----- */
    function startParticles() {
      if (reduceMotion) return;
      const cv = $("#particles"), ctx = cv.getContext("2d");
      let W = 0, H = 0, dpr = 1;
      const resize = () => {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = cv.width = Math.round(innerWidth * dpr); H = cv.height = Math.round(innerHeight * dpr);
        cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px";
      };
      resize(); window.addEventListener("resize", resize);
      const N = innerWidth < 600 ? 26 : 44;
      const make = (fresh) => ({
        x: Math.random() * W, y: fresh ? Math.random() * H : null,
        r: (0.8 + Math.random() * 1.8) * dpr, s: (0.25 + Math.random() * 0.55) * dpr,
        w: Math.random() * Math.PI * 2, ws: 0.004 + Math.random() * 0.01,
        rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.03,
        hue: Math.random() < 0.6 ? "#F7A21B" : "#F06A12", a: 0.4 + Math.random() * 0.5,
      });
      const ps = Array.from({ length: N }, () => make(true));
      let running = true;
      document.addEventListener("visibilitychange", () => { running = !document.hidden; if (running) requestAnimationFrame(frame); });
      function frame() {
        if (!running) return;
        const night = document.body.dataset.sky !== "day";
        ctx.clearRect(0, 0, W, H);
        ps.forEach((p) => {
          p.w += p.ws;
          if (night) {
            if (p.y === null) p.y = H + 10;
            p.y -= p.s; p.x += Math.sin(p.w) * 0.35 * dpr;
            if (p.y < -10) { Object.assign(p, make(false)); p.y = H + 10; }
            const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
            g.addColorStop(0, `rgba(255,214,140,${p.a})`); g.addColorStop(1, "rgba(255,140,40,0)");
            ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2); ctx.fill();
          } else {
            if (p.y === null) p.y = -10;
            p.y += p.s * 1.4; p.x += Math.sin(p.w) * 0.6 * dpr; p.rot += p.vr;
            if (p.y > H + 12) { Object.assign(p, make(false)); p.y = -12; }
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
            ctx.globalAlpha = 0.75; ctx.fillStyle = p.hue;
            ctx.beginPath(); ctx.ellipse(0, 0, p.r * 2.6, p.r * 1.5, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore(); ctx.globalAlpha = 1;
          }
        });
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    /* ----- Gentle parallax on the garlands and lamp ----- */
    if (!reduceMotion) {
      const g = $("#garlands"), lampBox = $(".hero__lamp");
      let ticking = false;
      window.addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = Math.min(window.scrollY, window.innerHeight * 1.2);
          g.style.transform = "translate3d(0," + (y * -0.12) + "px,0)";
          if (lampBox) lampBox.style.transform = "translate3d(0," + (y * 0.08) + "px,0)";
          ticking = false;
        });
      }, { passive: true });
    }

    /* ----- Menu bar: hide links to hidden sections, show after the hero ----- */
    const nav = $("#topnav");
    nav.querySelectorAll(".topnav__links a").forEach((a) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (!target || target.hidden || !target.children.length) a.remove();
    });
    const hero = $("#top");
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => nav.classList.toggle("is-shown", !e.isIntersecting && document.body.classList.contains("is-open")),
        { threshold: 0.15 }).observe(hero);
    }
    const sectionLinks = [...nav.querySelectorAll(".topnav__links a")];
    if ("IntersectionObserver" in window) {
      const navIo = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          sectionLinks.forEach((l) => {
            const on = l.getAttribute("href") === "#" + e.target.id;
            l.classList.toggle("is-current", on);
            if (on) { const bar = l.parentElement; bar.scrollTo({ left: l.offsetLeft - bar.clientWidth / 2 + l.offsetWidth / 2, behavior: "smooth" }); }
          });
        });
      }, { rootMargin: "-45% 0px -50% 0px" });
      sectionLinks.forEach((l) => { const t = document.querySelector(l.getAttribute("href")); if (t) navIo.observe(t); });
    }

    buildGarlands();

    /* ----- Opening the envelope, then the lamp lights itself ----- */
    const opener = $("#opener"), seal = $("#seal"), site = $("#site");
    let opened = false;
    function openInvitation() {
      if (opened) return;
      opened = true;
      if (startMusic) startMusic();   // must start inside the tap for phones to allow sound
      opener.classList.add("is-opening");
      setTimeout(() => {
        opener.classList.add("is-gone");
        document.body.classList.remove("is-locked");
        site.removeAttribute("aria-hidden");
        document.body.classList.add("is-open");
        setTimeout(() => heroLamp && heroLamp.classList.add("is-lit"), reduceMotion ? 0 : 500);
        startParticles();
        setTimeout(() => opener.remove(), 1000);
      }, reduceMotion ? 150 : 2100);
    }
    seal.addEventListener("click", openInvitation);
    $("#envelope").addEventListener("click", openInvitation);
    setTimeout(() => seal.focus({ preventScroll: true }), 300);
  })();
}
