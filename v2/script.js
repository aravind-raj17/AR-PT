/* =====================================================================
   WEDDING INVITATION · Aravind Raj & Priya  (v2: Shiva–Shakti design)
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
    parentsPhoto: "../assets/photos/groom-parents.jpg",   // shown in the family card (leave "" to hide)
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
    parentsPhoto: "../assets/photos/bride-parents.jpg",
  },
  initials: "A&P",                       // shown on the wax seal

  /* Show the two family home addresses on the site? (true / false)
     They are on the printed card, but the website can be opened by anyone with the link. */
  showHomeAddresses: false,

  /* ---------- Wording from the card ---------- */
  blessing: "",                          // e.g. "Sri Murugan Thunai" (leave "" to hide)
  hosts: ["Mr. M. Ramesh & Mrs. R. Saraswathi", "Mr. Thyagaraj N & Mrs. Kavitha T"],   // shown under "Our Families"
  inviteText: "We cordially invite you, along with your family and friends, to grace the auspicious occasion of our beloved elder son's wedding with your gracious presence and blessings.",
  closingLine: "With the blessings of Shiva and Shakti, and of all of you.",
  heroLine: "Like Shiva and Shakti, two halves of one whole. With the blessings of our elders, we invite you to the wedding of",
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
      line: "An evening of music, food and laughter with our loved ones.",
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
  storyPhoto: "../assets/photos/couple-ring.jpg",

  /* ---------- Photo on the downloadable invitation card ----------
     cardPhotoFocus: 0 = keep the top of the photo, 1 = keep the bottom. */
  cardPhoto: "../assets/photos/couple-ring.jpg",
  cardPhotoFocus: 0.35,

  /* ---------- Photos (section hidden while empty) ----------
     Put the files in assets/photos/ (JPG, about 1600px wide, under 400 KB each).
     wide: true makes a photo fill the whole row (good for landscape photos). */
  photos: [
    { src: "../assets/photos/couple-garlands.jpg", alt: "Aravind and Priya exchanging garlands at the engagement", wide: true },
    { src: "../assets/photos/couple-ring.jpg", alt: "Aravind placing the ring on Priya's finger" },
    { src: "../assets/photos/couple-hands.jpg", alt: "Priya's hennaed hands in Aravind's" },
    // { src: "../assets/photos/01.jpg", alt: "Aravind and Priya at the engagement" },
  ],

  /* ---------- Background music (button hidden while empty) ----------
     Put an MP3 in assets/music/ and write its path, e.g. "../assets/music/song.mp3" */
  // "Sri Nilotpala Nayike", Muthuswami Dikshitar's kriti to Goddess Nilotpalamba (Parvati, Shiva's consort at Tiruvarur),
  // played on the veena by L. Ramakrishnan. CC0 public domain (Wikimedia Commons). Starts when the guest opens the card.
  // Used only when `song` below is empty. To switch back to the veena, set song.youtubeId to "".
  music: "../assets/music/sri-nilotpala-nayike-veena.mp3",

  /* ---------- Our song (played from YouTube in the background; the round button plays/pauses) ----------
     youtubeId: the part after "watch?v=" in the YouTube link. Leave "" to use `music` instead. */
  song: {
    youtubeId: "aaALeJ8RNDA",
    title: "Mangalyam",
    artist: "Srinivas",
  },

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


/* ---------- Sikku kolam: one line weaving around a dot grid ---------- */

/** Trace the kolam lines on an m×n dot grid. Mirrors are points between dots where the line turns back. */
function sikku(m, n, mirrors) {
  const W = 2 * m, H = 2 * n, mir = new Set((mirrors || []).map((p) => p.join(",")));
  const seen = new Set(), edges = new Set(), loops = [];
  const key = (x, y, dx, dy) => x + "," + y + "," + dx + "," + dy;
  const edge = (a, b) => (a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]) ? a + "|" + b : b + "|" + a);
  const turn = (x, y, dx, dy) => {
    const wall = mir.has(x + "," + y);
    if ((x === 0 && dx < 0) || (x === W && dx > 0) || (wall && x % 2 === 0)) dx = -dx;
    if ((y === 0 && dy < 0) || (y === H && dy > 0) || (wall && y % 2 === 0)) dy = -dy;
    return [dx, dy];
  };
  for (let sx = 0; sx <= W; sx++) for (let sy = 0; sy <= H; sy++) {
    if ((sx + sy) % 2 === 0) continue;
    for (const [ddx, ddy] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      let [dx, dy] = turn(sx, sy, ddx, ddy);
      if (seen.has(key(sx, sy, dx, dy))) continue;
      const pts = []; let x = sx, y = sy;
      while (!seen.has(key(x, y, dx, dy))) {
        seen.add(key(x, y, dx, dy)); pts.push([x, y]);
        x += dx; y += dy; [dx, dy] = turn(x, y, dx, dy);
      }
      if (pts.length > 2 && !edges.has(edge(pts[0], pts[1]))) {
        pts.forEach((p, i) => edges.add(edge(p, pts[(i + 1) % pts.length])));
        loops.push(pts);
      }
    }
  }
  return loops;
}

/** Mirrors with eight-fold symmetry, chosen by a seed, for a square grid. */
function symmetricMirrors(m, seed, density) {
  let s = seed; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const W = 2 * m, out = new Set();
  for (let x = 1; x < W; x++) for (let y = 1; y < W; y++) {
    if ((x + y) % 2 === 0 || x > W / 2 || y > x) continue;
    if (rnd() < density) [[x, y], [y, x], [W - x, y], [W - y, x], [x, W - y], [y, W - x], [W - x, W - y], [W - y, W - x]]
      .forEach((p) => out.add(p.join(",")));
  }
  return [...out].map((k) => k.split(",").map(Number));
}

if (typeof module !== "undefined") module.exports.sikku = sikku;

/* ---------- Page behaviour (browser only) ---------- */

if (typeof document !== "undefined") {
  (function () {
    "use strict";
    const C = CONFIG;
    const $ = (sel, root) => (root || document).querySelector(sel);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SVGNS = "http://www.w3.org/2000/svg";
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

    /* ----- Kolam drawing ----- */
    function kolam(m, n, mirrors, opts) {
      const o = Object.assign({ unit: 24, rotate: 45, stroke: 2.4, dot: 2.8 }, opts);
      const loops = sikku(m, n, mirrors), W = 2 * m, H = 2 * n, S = o.unit / 2;
      const mirSet = new Set((mirrors || []).map((q) => q.join(",")));
      const turning = (p) => p[0] === 0 || p[1] === 0 || p[0] === W || p[1] === H || mirSet.has(p.join(","));
      const svg = document.createElementNS(SVGNS, "svg");
      const w = W * S, h = H * S, pad = o.unit;
      const side = o.rotate ? (w + h) / Math.SQRT2 + 2 * pad : 0;
      svg.setAttribute("viewBox", o.rotate ? `${-side / 2} ${-side / 2} ${side} ${side}` : `${-pad} ${-pad} ${w + 2 * pad} ${h + 2 * pad}`);
      svg.setAttribute("class", "kolam");
      const g = document.createElementNS(SVGNS, "g");
      if (o.rotate) g.setAttribute("transform", `rotate(${o.rotate}) translate(${-w / 2} ${-h / 2})`);
      svg.appendChild(g);
      for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
        const c = document.createElementNS(SVGNS, "circle");
        c.setAttribute("cx", (2 * i + 1) * S); c.setAttribute("cy", (2 * j + 1) * S); c.setAttribute("r", o.dot);
        c.setAttribute("class", "kolam__dot");
        c.style.setProperty("--d", ((i + j) * 0.05).toFixed(2) + "s");
        g.appendChild(c);
      }
      loops.forEach((pts, li) => {
        let d = "";
        pts.forEach((A, i) => {
          const B = pts[(i + 1) % pts.length];
          const D = A[0] % 2 ? [A[0], B[1]] : [B[0], A[1]];
          const v = [B[0] - A[0], B[1] - A[1]];
          const tan = (P) => {
            const wgt = turning(P) ? 1 : 0.12;
            let t = [-(P[1] - D[1]), P[0] - D[0]];
            if (t[0] * v[0] + t[1] * v[1] < 0) t = [-t[0], -t[1]];
            const mix = [t[0] * wgt + v[0] / Math.SQRT2 * (1 - wgt), t[1] * wgt + v[1] / Math.SQRT2 * (1 - wgt)];
            const len = Math.hypot(mix[0], mix[1]); return [mix[0] / len, mix[1] / len];
          };
          const L = 0.62, tA = tan(A), tB = tan(B);
          const f = (p) => (p[0] * S).toFixed(1) + " " + (p[1] * S).toFixed(1);
          if (i === 0) d = "M" + f(A);
          d += " C" + f([A[0] + tA[0] * L, A[1] + tA[1] * L]) + " " + f([B[0] - tB[0] * L, B[1] - tB[1] * L]) + " " + f(B);
        });
        const path = document.createElementNS(SVGNS, "path");
        path.setAttribute("d", d + "Z");
        path.setAttribute("pathLength", "1");
        path.setAttribute("class", "kolam__line");
        path.setAttribute("stroke-width", o.stroke);
        path.style.setProperty("--d", (0.6 + li * 0.18).toFixed(2) + "s");
        g.appendChild(path);
      });
      return svg;
    }
    $("#floorKolam").appendChild(kolam(7, 7, symmetricMirrors(7, 7919, 0.3), { unit: 30, stroke: 2.6, dot: 3 }));
    $("#insideKolam").appendChild(kolam(3, 3, [], { unit: 22, stroke: 1.6, dot: 2.2 }));
    $("#heroKolam").appendChild(kolam(5, 5, symmetricMirrors(5, 104729, 0.4), { unit: 40, stroke: 2, dot: 3.4 }));
    $("#footerKolam").appendChild(kolam(5, 5, symmetricMirrors(5, 3 * 104729, 0.4), { unit: 40, stroke: 2.2, dot: 3.4 }));
    document.querySelectorAll(".strip").forEach((s) => s.appendChild(kolam(9, 1, [], { unit: 22, rotate: 0, stroke: 1.6, dot: 2.4 })));

    /* ----- Text slots ----- */
    const binds = {
      blessingLine: C.blessing ? "॥ " + C.blessing + " ॥" : "",
      initials: C.initials,
      dotDate: formatInZone(C.weddingStart, C.timeZone, { day: "2-digit" }) + " · " +
        formatInZone(C.weddingStart, C.timeZone, { month: "2-digit" }) + " · " +
        formatInZone(C.weddingStart, C.timeZone, { year: "numeric" }),
      heroLine: C.heroLine, heroPlace: C.heroPlace,
      hostsLine: [].concat(C.hosts).join("\n"), inviteText: C.inviteText,
      closingLine: C.closingLine, hashtag: C.hashtag,
      "groom.displayName": C.groom.displayName, "bride.displayName": C.bride.displayName,
    };
    document.querySelectorAll("[data-bind]").forEach((node) => {
      const value = binds[node.getAttribute("data-bind")];
      if (value) node.textContent = value; else node.hidden = true;
    });

    /* ----- Story + photos + lightbox ----- */
    if (C.storyPhoto) {
      $("#story").hidden = false; $("#storyPhoto").hidden = false;
      $("#storyPhoto img").src = C.storyPhoto; $("#storyPhoto img").alt = C.groom.firstName + " and " + C.bride.firstName;
    }
    if (C.story.length) {
      $("#story").hidden = false;
      C.story.forEach((s) => $("#storyList").appendChild(el("li", { class: "timeline__item" }, [
        el("p", { class: "timeline__date", text: s.date }),
        el("h3", { class: "timeline__title", text: s.title }),
        s.text ? el("p", { class: "timeline__text", text: s.text }) : null,
      ])));
    }
    const lbItems = []; let lbIndex = 0, lastFocus = null;
    const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCaption");
    const lbRender = () => { const it = lbItems[lbIndex]; lbImg.src = it.src; lbImg.alt = it.alt || ""; lbCap.textContent = it.alt || ""; };
    const lbOpen = (items, i) => {
      lbItems.length = 0; items.forEach((x) => lbItems.push(x)); lbIndex = i;
      $("#lbPrev").hidden = $("#lbNext").hidden = lbItems.length < 2;
      lbRender(); lastFocus = document.activeElement; lb.hidden = false;
      document.body.classList.add("is-locked"); $("#lbClose").focus();
    };
    const lbClose = () => { lb.hidden = true; lbImg.src = "data:,"; document.body.classList.remove("is-locked"); if (lastFocus) lastFocus.focus(); };
    const lbStep = (d) => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; lbRender(); };
    $("#lbClose").addEventListener("click", lbClose);
    $("#lbPrev").addEventListener("click", () => lbStep(-1));
    $("#lbNext").addEventListener("click", () => lbStep(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lbClose(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") lbClose();
      if (e.key === "ArrowLeft" && lbItems.length > 1) lbStep(-1);
      if (e.key === "ArrowRight" && lbItems.length > 1) lbStep(1);
    });
    let touchX = null;
    lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (touchX === null || lbItems.length < 2) return;
      const dx = e.changedTouches[0].clientX - touchX; if (Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1); touchX = null;
    });
    if (C.photos.length) {
      $("#gallery").hidden = false;
      C.photos.forEach((p, i) => {
        const b = el("button", { class: "gallery__item" + (p.wide ? " gallery__item--wide" : ""), type: "button", "aria-label": "Open photo: " + (p.alt || i + 1) },
          [el("img", { src: p.src, alt: p.alt || "", loading: "lazy", decoding: "async" })]);
        b.addEventListener("click", () => lbOpen(C.photos.map((x) => ({ src: x.src, alt: x.alt })), i));
        $("#galleryGrid").appendChild(b);
      });
    }

    /* ----- Events ----- */
    const icons = {
      moon: '<svg viewBox="0 0 64 64" aria-hidden="true"><g transform="translate(32 32) scale(1.3)"><circle r="20" fill="#F3E3B0" mask="url(#mMoon)"/></g></svg>',
      sun: '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#F7DE9A" stroke-width="2.6" stroke-linecap="round"><path d="M32 3v8M32 53v8M3 32h8M53 32h8M11.5 11.5l5.6 5.6M46.9 46.9l5.6 5.6M11.5 52.5l5.6-5.6M46.9 17.1l5.6-5.6"/></g><circle cx="32" cy="32" r="14" fill="#F7DE9A"/></svg>',
    };
    C.events.forEach((ev) => {
      const venue = venueById(C, ev.venueId);
      const theme = ev.sky === "dawn" ? "shakti" : "shiva";
      const ics = el("button", { class: "btn btn--ghost btn--small", type: "button", text: "Apple / Outlook" });
      ics.addEventListener("click", () => {
        const url = URL.createObjectURL(new Blob([buildIcs(C, ev, Date.now())], { type: "text/calendar;charset=utf-8" }));
        const a = el("a", { href: url, download: ev.name.toLowerCase().replace(/\W+/g, "-") + "-aravind-priya.ics" });
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
      });
      const icon = el("div", { class: "event__icon" }); icon.innerHTML = icons[ev.icon] || icons.moon;
      const corner = () => { const k = el("div", { class: "event__corner", "aria-hidden": "true" }); k.appendChild(kolam(2, 2, [], { unit: 16, stroke: 1.4, dot: 1.8 })); return k; };
      $("#eventsList").appendChild(el("article", { class: "event event--" + theme }, [
        corner(), corner(),
        icon,
        ev.chapter ? el("p", { class: "event__chapter", text: ev.chapter }) : null,
        el("h3", { class: "event__name", text: ev.name }),
        ev.line ? el("p", { class: "event__line", text: ev.line }) : null,
        el("dl", { class: "event__facts" }, [
          el("div", {}, [el("dt", { text: "Date" }), el("dd", { text: formatInZone(ev.start, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) })]),
          el("div", {}, [el("dt", { text: "Time" }), el("dd", { text: ev.timeText + " (IST)" })]),
          ev.note ? el("div", {}, [el("dt", { text: "Lagna" }), el("dd", { text: ev.note.replace(/^Lagna:\s*/i, "") })]) : null,
          el("div", {}, [el("dt", { text: "Venue" }), el("dd", { text: venue.name })]),
          ev.dressCode ? el("div", {}, [el("dt", { text: "Dress" }), el("dd", { text: ev.dressCode })]) : null,
        ]),
        el("div", { class: "btn-row" }, [
          el("a", { class: "btn btn--small", href: googleCalendarUrl(C, ev), target: "_blank", rel: "noopener", text: "Google Calendar" }), ics,
        ]),
      ]));
    });

    /* ----- Families ----- */
    [{ p: C.groom, side: "The Groom", t: "shiva" }, { p: C.bride, side: "The Bride", t: "shakti" }].forEach(({ p, side, t }) => {
      $("#familiesList").appendChild(el("article", { class: "family family--" + t }, [
        p.parentsPhoto ? el("figure", { class: "family__photo" }, [el("img", { src: p.parentsPhoto, alt: (p.parents || "").replace(/^[SD]\/o\s*/i, ""), loading: "lazy", decoding: "async" })]) : null,
        el("p", { class: "family__side", text: side }),
        el("h3", { class: "family__name", text: p.displayName }),
        el("p", { class: "family__meta", text: [p.honorific, p.degree].filter(Boolean).join(" · ") }),
        p.profession ? el("p", { class: "family__role", text: p.profession }) : null,
        p.parents ? el("p", { class: "family__parents", text: p.parents }) : null,
        p.grandparents ? el("p", { class: "family__grand", text: p.grandparents }) : null,
        C.showHomeAddresses && p.address ? el("p", { class: "family__address", text: p.address }) : null,
      ]));
    });

    /* ----- Venue ----- */
    C.venues.forEach((v) => {
      $("#venuesList").appendChild(el("article", { class: "venue" }, [
        el("h3", { class: "venue__name", text: v.name }),
        el("p", { class: "venue__address", text: v.address }),
        el("div", { class: "map" }, [el("iframe", { title: "Map showing " + v.name, src: "https://maps.google.com/maps?q=" + encodeURIComponent(mapsQuery(v)) + "&z=15&output=embed", loading: "lazy", referrerpolicy: "no-referrer-when-downgrade", allowfullscreen: true })]),
        el("a", { class: "btn btn--big", href: directionsUrl(v), target: "_blank", rel: "noopener" }, [el("span", { "aria-hidden": "true", text: "➤ " }), "Get Directions"]),
      ]));
    });

    /* ----- Q + A ----- */
    if (C.faq.length) {
      $("#faq").hidden = false;
      C.faq.forEach((it) => $("#faqList").appendChild(el("details", { class: "faq__item" }, [el("summary", { text: it.q }), el("p", { text: it.a })])));
    }

    /* ----- Countdown ----- */
    const target = Date.parse(C.weddingStart), pad = (n) => String(n).padStart(2, "0");
    $("#countdownWhen").textContent = formatInZone(C.weddingStart, C.timeZone, { weekday: "long", day: "numeric", month: "long", year: "numeric" }) +
      " · " + formatInZone(C.weddingStart, C.timeZone, { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase() + " India time";
    try {
      const gz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const off = (z) => new Intl.DateTimeFormat("en-US", { timeZone: z, timeZoneName: "longOffset" }).formatToParts(new Date(target)).find((p) => p.type === "timeZoneName").value;
      if (gz && off(gz) !== off(C.timeZone)) {
        $("#countdownLocal").textContent = "That is " + formatInZone(C.weddingStart, gz, { weekday: "short", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true }) + " where you are (" + gz.replace(/_/g, " ") + ").";
      }
    } catch (e) { /* skip */ }
    if (!$("#countdownLocal").textContent) $("#countdownLocal").hidden = true;
    let timer = null;
    function tick() {
      const t = getCountdown(target, now());
      if (t.done) {
        $("#countdownBoxes").hidden = true; $("#countdownDone").hidden = false;
        $("#cd-title").textContent = "Shiva and Shakti, now one";
        $("#heroCountdown").textContent = "We're married!";
        if (timer) clearInterval(timer); return;
      }
      $("#cdDays").textContent = t.days; $("#cdHours").textContent = pad(t.hours);
      $("#cdMinutes").textContent = pad(t.minutes); $("#cdSeconds").textContent = pad(t.seconds);
      $("#heroCountdown").textContent = t.days + (t.days === 1 ? " day" : " days") + " · " + pad(t.hours) + " hrs · " + pad(t.minutes) + " min · " + pad(t.seconds) + " sec to go";
    }
    tick(); timer = setInterval(tick, 1000);

    /* ----- Reveal on scroll (also draws the kolams inside) ----- */
    const reveals = document.querySelectorAll(".reveal, .hero, .footer");
    if (reduceMotion || !("IntersectionObserver" in window)) reveals.forEach((r) => r.classList.add("is-visible"));
    else {
      const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }),
        { rootMargin: "0px 0px -12% 0px", threshold: 0.1 });
      reveals.forEach((r) => { if (!r.classList.contains("hero")) io.observe(r); });
    }

    /* ----- Menu bar ----- */
    const nav = $("#topnav");
    nav.querySelectorAll(".topnav__links a").forEach((a) => { const t = document.querySelector(a.getAttribute("href")); if (!t || t.hidden) a.remove(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => nav.classList.toggle("is-shown", !e.isIntersecting && document.body.classList.contains("is-open")), { threshold: 0.15 }).observe($("#top"));
      const links = [...nav.querySelectorAll(".topnav__links a")];
      const nio = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((l) => {
          const on = l.getAttribute("href") === "#" + e.target.id; l.classList.toggle("is-current", on);
          if (on) { const bar = l.parentElement; bar.scrollTo({ left: l.offsetLeft - bar.clientWidth / 2 + l.offsetWidth / 2, behavior: "smooth" }); }
        });
      }), { rootMargin: "-45% 0px -50% 0px" });
      links.forEach((l) => { const t = document.querySelector(l.getAttribute("href")); if (t) nio.observe(t); });
    }

    /* ----- Falling jasmine and rose petals ----- */
    function startPetals() {
      if (reduceMotion) return;
      const cv = $("#petals"), ctx = cv.getContext("2d");
      let W = 0, H = 0, dpr = 1;
      const resize = () => { dpr = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; cv.style.width = innerWidth + "px"; cv.style.height = innerHeight + "px"; };
      resize(); addEventListener("resize", resize);
      const make = (fresh) => ({ x: Math.random() * W, y: fresh ? Math.random() * H : -20, r: (3 + Math.random() * 3) * dpr, s: (0.35 + Math.random() * 0.5) * dpr,
        w: Math.random() * 6, ws: 0.01 + Math.random() * 0.015, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.04, jas: Math.random() < 0.6 });
      const ps = Array.from({ length: innerWidth < 600 ? 16 : 26 }, () => make(true));
      let run = true;
      document.addEventListener("visibilitychange", () => { run = !document.hidden; if (run) requestAnimationFrame(frame); });
      function frame() {
        if (!run) return;
        ctx.clearRect(0, 0, W, H);
        ps.forEach((p) => {
          p.w += p.ws; p.y += p.s; p.x += Math.sin(p.w) * 0.6 * dpr; p.rot += p.vr;
          if (p.y > H + 20) Object.assign(p, make(false));
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.globalAlpha = 0.85;
          ctx.fillStyle = p.jas ? "#FFFDF6" : "#C8283E";
          ctx.shadowColor = "rgba(0,0,0,.15)"; ctx.shadowBlur = 3 * dpr;
          ctx.beginPath(); ctx.ellipse(0, 0, p.r * 1.6, p.r, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        });
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    /* ----- Download Invitation Card: drawn fresh on the guest's phone ----- */
    const svgImage = (svg, w, h) => new Promise((res, rej) => {
      svg.setAttribute("xmlns", SVGNS); svg.setAttribute("width", w); svg.setAttribute("height", h);
      const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: "image/svg+xml" }));
      const img = new Image();
      img.onload = () => { URL.revokeObjectURL(url); res(img); };
      img.onerror = (e) => { URL.revokeObjectURL(url); rej(e); };
      img.src = url;
    });
    // A kolam as a plain, fully drawn picture (no page CSS, no animation)
    const kolamImage = (m, n, mirrors, opts, color, w, h) => {
      const svg = kolam(m, n, mirrors, opts);
      svg.querySelectorAll("path").forEach((p) => { p.setAttribute("fill", "none"); p.setAttribute("stroke", color); p.setAttribute("stroke-linecap", "round"); p.removeAttribute("class"); p.removeAttribute("style"); });
      svg.querySelectorAll("circle").forEach((c) => { c.setAttribute("fill", color); c.removeAttribute("class"); c.removeAttribute("style"); });
      return svgImage(svg, w, h);
    };
    const medallionImage = (size) => {
      const svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("viewBox", "0 0 120 120");
      svg.appendChild(document.querySelector("defs").cloneNode(true));
      const use = document.createElementNS(SVGNS, "use"); use.setAttribute("href", "#medallion");
      svg.appendChild(use);
      return svgImage(svg, size, size);
    };

    async function makeInvitationCard() {
      const W = 1080, H = 2620, cx = W / 2;
      const cv = document.createElement("canvas"); cv.width = W; cv.height = H;
      const x = cv.getContext("2d");
      const IVORY = "#FFF4E4", SOFT_IVORY = "rgba(255,244,228,.82)", GOLD = "#E2B865";

      if (document.fonts && document.fonts.load) {
        await Promise.all([
          document.fonts.load('130px "Great Vibes"', "Aravind Priya"),
          document.fonts.load('40px "Cinzel"', "ABC"), document.fonts.load('600 40px "Cinzel"', "ABC"),
          document.fonts.load('40px "Cormorant Garamond"', "abc"), document.fonts.load('italic 40px "Cormorant Garamond"', "abc"),
          document.fonts.load('600 40px "Cormorant Garamond"', "abc"),
        ]).catch(() => {});
      }
      const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });

      // ---- helpers ----
      const foil = (x0, y0, x1, y1) => {   // metallic gold: light catching across the surface
        const g = x.createLinearGradient(x0, y0, x1, y1);
        g.addColorStop(0, "#A87A2C"); g.addColorStop(.22, "#F7E3A1"); g.addColorStop(.45, "#C9973A");
        g.addColorStop(.62, "#FFF0C2"); g.addColorStop(.82, "#B8862F"); g.addColorStop(1, "#E9C77A");
        return g;
      };
      const text = (str, y, font, fill, o) => {
        o = o || {};
        x.font = font; x.fillStyle = fill; x.textAlign = o.align || "center"; x.textBaseline = "alphabetic";
        if ("letterSpacing" in x) x.letterSpacing = (o.spacing || 0) + "px";
        x.fillText(str, o.x == null ? cx : o.x, y, o.max || W - 180);
        if ("letterSpacing" in x) x.letterSpacing = "0px";
      };
      const glow = (fn, color, blur) => { x.save(); x.shadowColor = color; x.shadowBlur = blur; fn(); x.restore(); fn(); };
      const round = (rx, ry, rw, rh, r) => { x.beginPath(); x.moveTo(rx + r, ry); x.arcTo(rx + rw, ry, rx + rw, ry + rh, r); x.arcTo(rx + rw, ry + rh, rx, ry + rh, r); x.arcTo(rx, ry + rh, rx, ry, r); x.arcTo(rx, ry, rx + rw, ry, r); x.closePath(); };
      const lotus = (px, py, s, rot, fill) => {
        x.save(); x.translate(px, py); x.rotate(rot || 0); x.scale(s, s); x.fillStyle = fill;
        [-85, -45, 0, 45, 85].forEach((a, i) => {
          x.save(); x.rotate(a * Math.PI / 180); x.globalAlpha = i % 4 === 0 ? .75 : 1;
          x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(-5, -7, -4, -16, 0, -20); x.bezierCurveTo(4, -16, 5, -7, 0, 0); x.fill(); x.restore();
        });
        x.restore();
      };

      // ---- 1. Night to dawn: Shiva's blue sky melting into Shakti's kumkum red ----
      const sky = x.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#0B1430"); sky.addColorStop(.3, "#1A2C56"); sky.addColorStop(.58, "#3A1A48");
      sky.addColorStop(.8, "#6A1230"); sky.addColorStop(1, "#7E0C20");
      x.fillStyle = sky; x.fillRect(0, 0, W, H);
      const halo = x.createRadialGradient(cx, 720, 60, cx, 720, 760);
      halo.addColorStop(0, "rgba(255,214,140,.28)"); halo.addColorStop(1, "rgba(255,214,140,0)");
      x.fillStyle = halo; x.fillRect(0, 0, W, 1500);
      // a quiet pulli-kolam dot grid over everything
      x.fillStyle = "rgba(243,212,138,.07)";
      for (let gy = 30; gy < H; gy += 40) for (let gx = (gy / 40) % 2 ? 30 : 50; gx < W; gx += 40) { x.beginPath(); x.arc(gx, gy, 1.6, 0, Math.PI * 2); x.fill(); }
      // stars
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 110; i++) {
        const sx = rnd() * W, sy = 60 + rnd() * 1100;
        if (Math.abs(sx - cx) < 380 && sy > 220) continue;
        x.fillStyle = `rgba(255,246,221,${.25 + rnd() * .6})`; x.beginPath(); x.arc(sx, sy, rnd() * 1.8 + .4, 0, Math.PI * 2); x.fill();
      }
      // faint kolam behind the names
      try {
        const big = await kolamImage(5, 5, symmetricMirrors(5, 104729, 0.4), { unit: 40, stroke: 2, dot: 3.4 }, "#F3D48A", 1000, 1000);
        x.save(); x.globalAlpha = .07; x.drawImage(big, cx - 500, 1120); x.restore();
      } catch (e) { /* decoration only */ }

      // ---- 2. Gold frame with lotus corners ----
      x.strokeStyle = foil(0, 0, W, H); x.lineWidth = 3; x.strokeRect(34, 34, W - 68, H - 68);
      x.strokeStyle = "rgba(226,184,101,.45)"; x.lineWidth = 1.2; x.strokeRect(48, 48, W - 96, H - 96);
      [[34, 34, 135], [W - 34, 34, 225], [34, H - 34, 45], [W - 34, H - 34, -45]].forEach(([px, py, a]) => {
        x.fillStyle = "#0B1430"; x.beginPath(); x.arc(px, py, 22, 0, Math.PI * 2); x.fill();
        lotus(px, py + 0, 1.5, a * Math.PI / 180, foil(px - 30, py - 30, px + 30, py + 30));
      });

      // ---- 3. Thoranam: mango leaves, jasmine strands with roses and little bells ----
      const ropeY = 56;
      x.fillStyle = "#6B4A16"; x.fillRect(52, ropeY - 3, W - 104, 5);
      for (let lx = 66; lx < W - 56; lx += 28) {
        const lg = x.createLinearGradient(lx, ropeY, lx, ropeY + 40); lg.addColorStop(0, "#5B9C4C"); lg.addColorStop(1, "#24563A");
        x.fillStyle = lg; x.beginPath(); x.ellipse(lx, ropeY + 18, 9, 21, 0, 0, Math.PI * 2); x.fill();
      }
      const strand = (sx, len) => {
        x.strokeStyle = "rgba(255,240,210,.4)"; x.lineWidth = 1.2; x.beginPath(); x.moveTo(sx, ropeY + 30); x.lineTo(sx, ropeY + 30 + len); x.stroke();
        for (let jy = ropeY + 44; jy < ropeY + 30 + len - 16; jy += 13) {
          [-1, 1].forEach((sd) => {
            x.save(); x.translate(sx + sd * 4, jy); x.rotate(sd * .5);
            const jg = x.createLinearGradient(0, -7, 0, 7); jg.addColorStop(0, "#FFFFFF"); jg.addColorStop(1, "#E9E2D0");
            x.fillStyle = jg; x.beginPath(); x.ellipse(0, 0, 4.2, 7.5, 0, 0, Math.PI * 2); x.fill(); x.restore();
          });
        }
        const ry = ropeY + 30 + len;
        const rg = x.createRadialGradient(sx - 3, ry - 3, 1, sx, ry, 13); rg.addColorStop(0, "#E0405A"); rg.addColorStop(1, "#8E0E22");
        x.fillStyle = rg; x.beginPath(); x.arc(sx, ry, 12, 0, Math.PI * 2); x.fill();
        x.strokeStyle = "rgba(60,0,10,.45)"; x.lineWidth = 1.4; x.beginPath(); x.arc(sx, ry, 6, 0.4, 5.2); x.stroke();
        x.fillStyle = foil(sx - 8, ry + 10, sx + 8, ry + 30);
        x.beginPath(); x.moveTo(sx - 8, ry + 28); x.quadraticCurveTo(sx - 8, ry + 12, sx, ry + 12); x.quadraticCurveTo(sx + 8, ry + 12, sx + 8, ry + 28); x.closePath(); x.fill();
      };
      const nStr = 19;
      for (let i = 0; i < nStr; i++) {
        const sx = 84 + i * ((W - 168) / (nStr - 1)), edge = Math.abs(i - (nStr - 1) / 2) / ((nStr - 1) / 2);
        strand(sx, 60 + Math.pow(edge, 2.2) * 260);
      }

      // ---- 4. The photo, inside a temple arch ----
      const aw = 680, ah = 790, ax = cx - aw / 2, ay = 236, R = aw / 2;
      const archPath = (inset) => {
        const r = R - inset;
        x.beginPath(); x.moveTo(ax + inset, ay + ah - inset);
        x.lineTo(ax + inset, ay + R); x.arc(cx, ay + R, r, Math.PI, 0); x.lineTo(ax + aw - inset, ay + ah - inset); x.closePath();
      };
      // outer glow and the arch of kolam dots
      x.save(); x.shadowColor = "rgba(255,200,110,.45)"; x.shadowBlur = 60; archPath(-6); x.fillStyle = "#1A2C56"; x.fill(); x.restore();
      const dotR = R + 30;
      x.fillStyle = GOLD;
      for (let a = Math.PI; a <= 2 * Math.PI + .001; a += Math.PI / 22) { x.beginPath(); x.arc(cx + Math.cos(a) * dotR, ay + R + Math.sin(a) * dotR, 3.4, 0, Math.PI * 2); x.fill(); }
      for (let yy = ay + R + 34; yy < ay + ah + 10; yy += 34) [ax - 30, ax + aw + 30].forEach((dx) => { x.beginPath(); x.arc(dx, yy, 3.4, 0, Math.PI * 2); x.fill(); });
      // the photo
      try {
        const img = await loadImg(C.cardPhoto || C.storyPhoto);
        x.save(); archPath(10); x.clip();
        const boxW = aw - 20, boxH = ah - 20, sc = Math.max(boxW / img.width, boxH / img.height);
        const dw = img.width * sc, dh = img.height * sc, focus = C.cardPhotoFocus == null ? .35 : C.cardPhotoFocus;
        x.drawImage(img, cx - dw / 2, ay + 10 - (dh - boxH) * focus, dw, dh);
        const fade = x.createLinearGradient(0, ay + ah - 260, 0, ay + ah);
        fade.addColorStop(0, "rgba(11,20,48,0)"); fade.addColorStop(1, "rgba(11,20,48,.55)");
        x.fillStyle = fade; x.fillRect(ax, ay + ah - 260, aw, 260);
        x.restore();
      } catch (e) {
        archPath(10); x.fillStyle = "#24386A"; x.fill();
      }
      archPath(0); x.strokeStyle = foil(ax, ay, ax + aw, ay + ah); x.lineWidth = 7; x.stroke();
      archPath(14); x.strokeStyle = "rgba(255,240,200,.55)"; x.lineWidth = 1.5; x.stroke();
      // the seal of Shiva and Shakti, resting on the arch
      try {
        const med = await medallionImage(170);
        x.save(); x.shadowColor = "rgba(0,0,0,.45)"; x.shadowBlur = 30; x.shadowOffsetY = 10; x.drawImage(med, cx - 85, ay + ah - 85); x.restore();
      } catch (e) { /* decoration only */ }
      // crescent moon and the sun in the corners of the sky
      const moon = document.createElement("canvas"); moon.width = moon.height = 90;
      const mc = moon.getContext("2d");
      mc.fillStyle = "#F6E2A9"; mc.beginPath(); mc.arc(45, 45, 30, 0, Math.PI * 2); mc.fill();
      mc.globalCompositeOperation = "destination-out"; mc.beginPath(); mc.arc(60, 35, 26, 0, Math.PI * 2); mc.fill();
      glow(() => x.drawImage(moon, 92, 470), "rgba(246,226,169,.7)", 30);

      // ---- 5. Invitation and names ----
      let y = ay + ah + 150;
      text("WITH THE BLESSINGS OF OUR ELDERS", y, '30px "Cinzel", serif', GOLD, { spacing: 6 });
      text("we joyfully invite you to the wedding of", y + 50, 'italic 38px "Cormorant Garamond", serif', SOFT_IVORY);
      const person = (p, by) => {
        glow(() => text(p.displayName, by, '140px "Great Vibes", cursive', foil(cx - 360, by - 120, cx + 360, by + 20)), "rgba(255,200,110,.45)", 34);
        text([p.degree, p.profession].filter(Boolean).join("  ·  "), by + 74, '600 30px "Cormorant Garamond", serif', IVORY);
        if (p.parents) text(p.parents.replace(/^S\/o\s*/i, "Son of ").replace(/^D\/o\s*/i, "Daughter of "), by + 116, 'italic 34px "Cormorant Garamond", serif', SOFT_IVORY);
      };
      person(C.groom, y + 200);
      text("&", y + 385, 'italic 300 76px "Cormorant Garamond", serif', GOLD);
      person(C.bride, y + 520);

      // ---- 6. The two celebrations ----
      y += 690;
      try { const strip = await kolamImage(9, 1, [], { unit: 22, rotate: 0, stroke: 1.6, dot: 2.4 }, GOLD, 480, 96); x.drawImage(strip, cx - 240, y - 48); } catch (e) { /* decoration only */ }
      const evs = C.events.slice(0, 2), colW = 420;
      evs.forEach((ev, i) => {
        const mid = evs.length === 1 ? cx : (i === 0 ? cx - 235 : cx + 235), top = y + 80;
        if (ev.icon === "sun") {
          const sg = x.createRadialGradient(mid, top, 2, mid, top, 22); sg.addColorStop(0, "#FFF4C2"); sg.addColorStop(.6, "#FFB43C"); sg.addColorStop(1, "#F07A1A");
          glow(() => { x.fillStyle = sg; x.beginPath(); x.arc(mid, top, 19, 0, Math.PI * 2); x.fill(); }, "rgba(255,180,60,.7)", 24);
          x.strokeStyle = "#F6A532"; x.lineWidth = 3; x.lineCap = "round";
          for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; x.beginPath(); x.moveTo(mid + Math.cos(a) * 27, top + Math.sin(a) * 27); x.lineTo(mid + Math.cos(a) * 36, top + Math.sin(a) * 36); x.stroke(); }
        } else {
          glow(() => x.drawImage(moon, mid - 45, top - 45, 90, 90), "rgba(246,226,169,.6)", 20);
        }
        text(ev.name.toUpperCase(), top + 96, '600 40px "Cinzel", serif', foil(mid - 150, top + 60, mid + 150, top + 100), { x: mid, spacing: 6, max: colW });
        text(formatInZone(ev.start, C.timeZone, { weekday: "long" }), top + 150, '36px "Cormorant Garamond", serif', IVORY, { x: mid, max: colW });
        text(formatInZone(ev.start, C.timeZone, { day: "numeric", month: "long", year: "numeric" }), top + 196, '600 38px "Cormorant Garamond", serif', IVORY, { x: mid, max: colW });
        text(ev.timeText, top + 244, 'italic 35px "Cormorant Garamond", serif', SOFT_IVORY, { x: mid, max: colW });
        if (ev.note) text(ev.note.replace(/^Lagna:\s*/i, "") + " Lagna", top + 290, '24px "Cinzel", serif', GOLD, { x: mid, spacing: 4, max: colW });
      });
      if (evs.length === 2) { x.fillStyle = foil(cx, y + 50, cx, y + 380); x.fillRect(cx - 1, y + 50, 2, 300); lotus(cx, y + 60, 1.1, 0, GOLD); }

      // ---- 7. Venue, with a QR code that opens Google Maps directions ----
      y += 400;
      const venue = venueById(C, (C.events[0] || {}).venueId), hasQr = !!window.qrcode;
      round(84, y, W - 168, 280, 26); x.fillStyle = "rgba(255,244,228,.08)"; x.fill();
      x.strokeStyle = "rgba(226,184,101,.6)"; x.lineWidth = 1.5; x.stroke();
      const vx = hasQr ? 124 : cx, vAlign = hasQr ? "left" : "center", vMax = hasQr ? 560 : W - 240;
      const addr = venue.address.split(/,\s*/), cut = Math.ceil(addr.length / 2);
      text("THE VENUE", y + 66, '26px "Cinzel", serif', GOLD, { x: vx, align: vAlign, spacing: 6, max: vMax });
      text(venue.name, y + 122, '600 44px "Cormorant Garamond", serif', IVORY, { x: vx, align: vAlign, max: vMax });
      text(addr.slice(0, cut).join(", ") + ",", y + 170, '33px "Cormorant Garamond", serif', SOFT_IVORY, { x: vx, align: vAlign, max: vMax });
      text(addr.slice(cut).join(", "), y + 210, '33px "Cormorant Garamond", serif', SOFT_IVORY, { x: vx, align: vAlign, max: vMax });
      if (hasQr) {
        const qr = window.qrcode(0, "M"); qr.addData(directionsUrl(venue)); qr.make();
        const n = qr.getModuleCount(), size = 186, cell = size / n, qx = W - 124 - size, qy = y + 26;
        x.fillStyle = "#FFFDF8"; round(qx - 12, qy - 12, size + 24, size + 24, 12); x.fill();
        x.strokeStyle = foil(qx, qy, qx + size, qy + size); x.lineWidth = 3; x.stroke();
        x.fillStyle = "#14213F";
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) x.fillRect(qx + c * cell, qy + r * cell, cell + .5, cell + .5);
        text("Scan for directions", qy + size + 50, 'italic 27px "Cormorant Garamond", serif', SOFT_IVORY, { x: qx + size / 2 });
      }

      return cv;
    }

    document.querySelectorAll(".js-download-card").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const label = btn.textContent;
        btn.textContent = "Preparing your card…"; btn.setAttribute("aria-busy", "true");
        try {
          const cv = await makeInvitationCard();
          const blob = await new Promise((res) => cv.toBlob(res, "image/jpeg", 0.92));
          const a = el("a", { href: URL.createObjectURL(blob), download: "Aravind-Priya-Wedding-Invitation.jpg" });
          document.body.appendChild(a); a.click(); a.remove();
          setTimeout(() => URL.revokeObjectURL(a.href), 8000);
        } catch (e) {
          alert("Sorry, the card could not be created on this device.");
        } finally {
          btn.textContent = label; btn.removeAttribute("aria-busy");
        }
      });
    });

    /* ----- Music: starts softly when the card is opened, button to pause ----- */
    const musicBtn = $("#musicBtn"), audio = $("#bgMusic");
    let startMusic = null;
    const song = C.song && C.song.youtubeId ? C.song : null;
    if (song) {
      // The song plays from YouTube in a player kept off-screen; the round button plays and pauses it.
      const holder = el("div", { class: "yt-hidden", "aria-hidden": "true" }, [el("div", { id: "ytPlayer" })]);
      document.body.appendChild(holder);
      let yt = null, ytReady = false, wantPlay = false;
      const setState = (playing) => {
        musicBtn.classList.toggle("is-playing", playing);
        musicBtn.setAttribute("aria-pressed", String(playing));
        musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      };
      musicBtn.hidden = false;
      window.onYouTubeIframeAPIReady = () => {
        yt = new YT.Player("ytPlayer", {
          videoId: song.youtubeId, width: 200, height: 200,
          playerVars: { playsinline: 1, rel: 0, controls: 0, loop: 1, playlist: song.youtubeId },
          events: {
            onReady: () => { ytReady = true; yt.setVolume(80); if (wantPlay) yt.playVideo(); },
            onStateChange: (e) => setState(e.data === YT.PlayerState.PLAYING || e.data === YT.PlayerState.BUFFERING),
          },
        });
      };
      const tag = document.createElement("script"); tag.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(tag);
      startMusic = () => { wantPlay = true; if (ytReady) yt.playVideo(); };
      musicBtn.addEventListener("click", () => {
        if (!ytReady) { wantPlay = !wantPlay; return; }
        if (yt.getPlayerState() === YT.PlayerState.PLAYING || yt.getPlayerState() === YT.PlayerState.BUFFERING) { wantPlay = false; yt.pauseVideo(); }
        else { wantPlay = true; yt.playVideo(); }
      });
    } else if (C.music) {
      audio.src = C.music; musicBtn.hidden = false;
      const setState = (playing) => {
        musicBtn.classList.toggle("is-playing", playing);
        musicBtn.setAttribute("aria-pressed", String(playing));
        musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
      };
      const play = () => {
        audio.volume = 0;
        const p = audio.play();
        let v = 0; const fade = setInterval(() => { v = Math.min(0.8, v + 0.04); audio.volume = v; if (v >= 0.8) clearInterval(fade); }, 120);
        return (p || Promise.resolve()).then(() => setState(true)).catch(() => { clearInterval(fade); setState(false); });
      };
      musicBtn.addEventListener("click", () => { if (audio.paused) play(); else { audio.pause(); setState(false); } });
      startMusic = play;
    }

    /* ----- Opening: the seal parts, Shiva and Shakti open the doors ----- */
    const opener = $("#opener"), site = $("#site"); let opened = false;
    requestAnimationFrame(() => opener.classList.add("is-visible"));
    function openInvitation() {
      if (opened) return; opened = true;
      if (startMusic) startMusic();   // must start inside the tap so phones allow sound
      opener.classList.add("is-opening");
      setTimeout(() => {
        opener.classList.add("is-gone");
        document.body.classList.remove("is-locked"); document.body.classList.add("is-open");
        site.removeAttribute("aria-hidden");
        $("#top").classList.add("is-visible");
        startPetals();
        setTimeout(() => opener.remove(), 1000);
      }, reduceMotion ? 150 : 3000);
    }
    $("#seal").addEventListener("click", openInvitation);
    $("#gatefold").addEventListener("click", openInvitation);
    setTimeout(() => $("#seal").focus({ preventScroll: true }), 300);
  })();
}
