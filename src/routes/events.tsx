import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, CalendarPlus, Download } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { containerClass, eventCategoryClass, PageIntro, SloganMark } from "@/components/site";
import { downloadIcs, googleCalendarUrl } from "@/lib/calendar";
import { filterAndSortEvents } from "@/lib/event-list";
import { siteDataQuery, toUiEvents, type UiEvent } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/events")({
  head: () => ({ meta: [{ title: "Etkinlikler — YZT · Geleceği Birlikte Şekillendirelim" }, { name: "description", content: "YZT yaklaşan ve geçmiş etkinlikleri." }, { property: "og:title", content: "Etkinlikler — YZT" }, { property: "og:description", content: "Seminer, atölye, söyleşi ve teknik geziler." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteDataQuery),
  component: Events,
});

function AddToCalendar({ event, compact = false }: { event: UiEvent; compact?: boolean }) {
  return <div className={`calendar-add ${compact ? "calendar-add-compact" : ""}`}>
    <span className="calendar-add-label"><CalendarPlus className="size-3.5" aria-hidden="true" />Takvime ekle</span>
    <div className="calendar-add-actions">
      <a href={googleCalendarUrl(event)} target="_blank" rel="noreferrer" className="calendar-add-btn">Google Takvim</a>
      <button type="button" onClick={() => downloadIcs(event)} className="calendar-add-btn">Apple / Outlook <Download className="size-3.5" aria-hidden="true" /></button>
    </div>
  </div>;
}

const FILTERS = ["Tümü", "Yaklaşan", "Geçmiş"] as const;
const ROW = "md:grid-cols-[8.5rem_minmax(0,1fr)_7.5rem_3.5rem]";

function Events() {
  const { data } = useSuspenseQuery(siteDataQuery);
  const events = toUiEvents(data.events);
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Tümü");
  const shown = filterAndSortEvents(events, filter);
  return <>
    <PageIntro eyebrow="Etkinlikler" title="Dinle, dene, birlikte üret."><p>Seminerlerden teknik gezilere kadar her buluşma yeni bir soru ve yeni bir bağlantı için.</p></PageIntro>
    <section className={cn(containerClass, "pb-12 lg:pb-16")}>
      <div className="flex gap-1 border-b border-border pb-2" role="group" aria-label="Etkinlik filtresi">
        {FILTERS.map((x) => <button key={x} type="button" aria-pressed={filter === x} onClick={() => setFilter(x)} className={cn("rounded-md px-2.5 py-1 text-sm transition-colors hover:bg-accent", filter === x ? "bg-accent font-medium text-foreground" : "text-muted-foreground")}>{x}</button>)}
      </div>
      <div className="mt-4 overflow-hidden rounded-lg border border-border">
        <div className={cn("hidden gap-4 border-b border-border px-4 py-2 text-[13px] text-muted-foreground md:grid", ROW)} aria-hidden="true"><span>Tarih</span><span>Etkinlik</span><span>Tür</span><span /></div>
        {shown.length === 0 && <p className="px-4 py-6 text-[15px] text-muted-foreground">Yeni etkinlik yakında</p>}
        <ul>
          {shown.map((e) => <li key={e.id} className={cn("motion-event-row grid gap-x-4 gap-y-1.5 border-b border-border px-4 py-3.5 last:border-b-0 md:items-start", ROW)}>
            <p className="text-sm text-muted-foreground md:pt-0.5">{e.date}</p>
            <div className="min-w-0">
              <h2 className="text-[15px] font-semibold">{e.title}</h2>
              <p className="mt-0.5 text-sm leading-6 text-muted-foreground">{e.desc}</p>
              {e.status === "Yaklaşan" && <AddToCalendar event={e} compact />}
            </div>
            <span className={cn("event-tag w-fit", eventCategoryClass(e.tag))}>{e.tag}</span>
            <Dialog>
              <DialogTrigger asChild><button type="button" className="inline-flex w-fit items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline md:justify-self-end">Detay<ArrowRight aria-hidden="true" className="motion-event-arrow size-3" /></button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle className="t-h2">{e.title}</DialogTitle>
                  <DialogDescription className="pt-1 leading-6">{e.date}{e.time ? ` · ${e.time}` : ""}{e.location ? ` · ${e.location}` : ""} · {e.tag}</DialogDescription>
                </DialogHeader>
                {e.image && <img src={e.image} alt={`${e.title} etkinliği`} className="aspect-[4/3] w-full rounded-lg object-cover" />}
                <p className="leading-7 text-muted-foreground">{e.desc} Program ve katılım bilgileri etkinlik tarihinden önce Instagram hesabımızda paylaşılacaktır.</p>
                {e.status === "Yaklaşan" && <AddToCalendar event={e} />}
              </DialogContent>
            </Dialog>
          </li>)}
        </ul>
      </div>
    </section>
    <SloganMark />
  </>;
}
