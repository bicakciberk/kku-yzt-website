import { describe, expect, it } from "vitest";
import { filterAndSortEvents } from "../lib/event-list";

const upcoming = "Yaklaşan" as const;
const past = "Geçmiş" as const;
const events = [
  { id: "march", iso: "2027-03-10", status: upcoming },
  { id: "february", iso: "2027-02-12", status: upcoming },
  { id: "today", iso: "2027-01-02", status: upcoming },
  { id: "yesterday", iso: "2027-01-01", status: past },
  { id: "december", iso: "2026-12-24", status: past },
] as const;

describe("events page filters", () => {
  it("shows the nearest upcoming event first", () => {
    expect(filterAndSortEvents(events, upcoming).map((event) => event.id)).toEqual([
      "today",
      "february",
      "march",
    ]);
  });

  it("shows past events from newest to oldest", () => {
    expect(filterAndSortEvents(events, past).map((event) => event.id)).toEqual([
      "yesterday",
      "december",
    ]);
  });

  it("groups upcoming before past events even when the input is mixed", () => {
    const mixed = [events[4], events[0], events[3], events[2], events[1]];
    expect(filterAndSortEvents(mixed, "Tümü").map((event) => event.id)).toEqual([
      "today",
      "february",
      "march",
      "yesterday",
      "december",
    ]);
  });

  it("does not mutate the source array or change the existing status", () => {
    const snapshot = events.map((event) => ({ ...event }));
    const sorted = filterAndSortEvents(events, "Tümü");
    expect(events).toEqual(snapshot);
    expect(sorted[0]).toBe(events[2]);
  });

  it("keeps the input order for events sharing a calendar date", () => {
    const sameDay = [
      { id: "first", iso: "2027-01-02", status: upcoming },
      { id: "second", iso: "2027-01-02", status: upcoming },
    ] as const;
    expect(filterAndSortEvents(sameDay, "Tümü")).toEqual(sameDay);
  });

  it("returns an empty list for empty or nonmatching inputs", () => {
    expect(filterAndSortEvents([], "Tümü")).toEqual([]);
    expect(filterAndSortEvents([events[0]], past)).toEqual([]);
  });
});
