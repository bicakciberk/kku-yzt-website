/** Event timing rules shared by the home page; kept free of imports so it can be unit tested. */
export type TimedEvent = { iso: string; time: string; isNext: boolean };

const ISTANBUL_OFFSET = "+03:00";

/** Start of the event in ms. Events without a clock time use `fallback` (HH:MM, Istanbul). */
export function eventTimeMs(event: Pick<TimedEvent, "iso" | "time">, fallback: string) {
  const clock = /^\d{1,2}[:.]\d{2}$/.test(event.time) ? event.time.replace(".", ":").padStart(5, "0") : fallback;
  return new Date(`${event.iso}T${clock}:00${ISTANBUL_OFFSET}`).getTime();
}

/**
 * The event to announce as "next": never one whose date has passed.
 * A timed event counts until it starts; an untimed one until the end of its day.
 * The panel's "next" flag wins among those still ahead, otherwise the nearest one.
 */
export function upcomingEvent<T extends TimedEvent>(events: readonly T[], now: number): T | null {
  const ahead = events.filter((e) => eventTimeMs(e, "23:59") > now);
  return ahead.find((e) => e.isNext) ?? [...ahead].sort((a, b) => a.iso.localeCompare(b.iso))[0] ?? null;
}
