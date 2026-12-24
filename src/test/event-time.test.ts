import { describe, expect, it } from "vitest";
import { upcomingEvent } from "../lib/event-time";

const at = (iso: string) => new Date(iso).getTime();

describe("next event on the home page", () => {
  it("is hidden once its date has passed, even when flagged as next", () => {
    const events = [{ iso: "2026-09-15", time: "19.00", isNext: true }];
    expect(upcomingEvent(events, at("2026-12-24T12:00:00+03:00"))).toBeNull();
  });

  it("falls back to the nearest future event when the flagged one is past", () => {
    const past = { iso: "2026-09-15", time: "19.00", isNext: true };
    const later = { iso: "2027-03-10", time: "", isNext: false };
    const sooner = { iso: "2027-01-12", time: "18:30", isNext: false };
    expect(upcomingEvent([past, later, sooner], at("2026-12-24T12:00:00+03:00"))).toBe(sooner);
  });

  it("shows an event without a clock time for the whole of its day", () => {
    const events = [{ iso: "2026-12-24", time: "", isNext: false }];
    expect(upcomingEvent(events, at("2026-12-24T20:00:00+03:00"))).toBe(events[0]);
    expect(upcomingEvent(events, at("2026-12-25T00:05:00+03:00"))).toBeNull();
  });
});
