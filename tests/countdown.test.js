// Run with:  node tests/countdown.test.js
const assert = require("assert");
const { CONFIG, getCountdown, toUtcStamp, googleCalendarUrl, buildIcs, formatInZone } = require("../script.js");

const target = Date.parse(CONFIG.weddingStart);

// The wedding moment is 7:30 am India time = 02:00 UTC, whatever the guest's time zone.
assert.strictEqual(new Date(target).toISOString(), "2027-02-11T02:00:00.000Z");
assert.strictEqual(formatInZone(CONFIG.weddingStart, "Asia/Kolkata", { hour: "2-digit", minute: "2-digit", hour12: false }), "07:30");
assert.strictEqual(formatInZone(CONFIG.weddingStart, "Asia/Singapore", { hour: "2-digit", minute: "2-digit", hour12: false }), "10:00");

// Exactly one day, one hour, one minute and one second before.
let t = getCountdown(target, target - (86400 + 3600 + 60 + 1) * 1000);
assert.deepStrictEqual(t, { done: false, days: 1, hours: 1, minutes: 1, seconds: 1 });

// From 13 Dec 2026 00:00 IST: 60 days and 7.5 hours to go.
t = getCountdown(target, Date.parse("2026-12-13T00:00:00+05:30"));
assert.deepStrictEqual(t, { done: false, days: 60, hours: 7, minutes: 30, seconds: 0 });

// The same instant seen from Singapore gives the same answer (no time-zone drift).
t = getCountdown(target, Date.parse("2026-12-13T02:30:00+08:00"));
assert.strictEqual(t.days, 60); assert.strictEqual(t.hours, 7); assert.strictEqual(t.minutes, 30);

// One second before: still counting.
t = getCountdown(target, target - 1000);
assert.deepStrictEqual(t, { done: false, days: 0, hours: 0, minutes: 0, seconds: 1 });

// At the moment and afterwards: "We're married!", never negative numbers.
for (const after of [0, 1, 999, 3600e3, 365 * 86400e3]) {
  t = getCountdown(target, target + after);
  assert.strictEqual(t.done, true);
  assert.ok(t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0);
}

// Calendar times are converted correctly to UTC.
assert.strictEqual(toUtcStamp("2027-02-10T19:00:00+05:30"), "20270210T133000Z");
assert.strictEqual(toUtcStamp("2027-02-11T09:00:00+05:30"), "20270211T033000Z");

const muhurtham = CONFIG.events.find((e) => e.name === "Muhurtham");
const g = new URL(googleCalendarUrl(CONFIG, muhurtham));
assert.strictEqual(g.searchParams.get("dates"), "20270211T020000Z/20270211T033000Z");
assert.strictEqual(g.searchParams.get("ctz"), "Asia/Kolkata");

const ics = buildIcs(CONFIG, muhurtham, Date.parse("2026-12-13T00:00:00Z"));
assert.ok(ics.includes("DTSTART:20270211T020000Z\r\n"));
assert.ok(ics.includes("DTEND:20270211T033000Z\r\n"));
assert.ok(ics.startsWith("BEGIN:VCALENDAR\r\n") && ics.endsWith("END:VCALENDAR\r\n"));
assert.ok(ics.split("\r\n").every((line) => line.length <= 75), "ics lines folded");

// Every event ends after it starts.
CONFIG.events.forEach((e) => assert.ok(Date.parse(e.end) > Date.parse(e.start), e.name));

console.log("All countdown and calendar tests passed.");
