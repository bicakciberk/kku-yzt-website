import type { UiEvent } from "./site-data";

/** Preserve the existing status classification and order ISO calendar dates. */
export function filterAndSortEvents<T extends Pick<UiEvent, "iso" | "status">>(
  events: readonly T[],
  filter: "Tümü" | UiEvent["status"],
): T[] {
  return events
    .filter((event) => filter === "Tümü" || event.status === filter)
    .sort((a, b) => {
      if (a.status !== b.status) return a.status === "Yaklaşan" ? -1 : 1;

      return a.status === "Yaklaşan" ? a.iso.localeCompare(b.iso) : b.iso.localeCompare(a.iso);
    });
}
