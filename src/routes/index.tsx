import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, BookOpen, Bus, Instagram, Lightbulb, Mic2, Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { FaqList, SponsorCta } from "@/components/extra-blocks";
import { InstaPulse } from "@/components/insta-pulse";
import { launchJoinConfetti } from "@/components/join-confetti";
import { ArrowLink, containerClass, eventCategoryClass, SectionHeading } from "@/components/site";
import { eventTimeMs, upcomingEvent } from "@/lib/event-time";
import { dailyFactIndex, formatTrDate, istanbulDateKey, siteDataQuery, toUiEvents } from "@/lib/site-data";
import { useSiteText } from "@/lib/site-text";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "YZT — Geleceği Birlikte Şekillendirelim" },
      { name: "description", content: "Geleceği birlikte şekillendirelim — merak eden, üreten ve paylaşan Kırıkkale Üniversitesi öğrencileri." },
      { property: "og:title", content: "YZT — Yapay Zeka Topluluğu" },
      { property: "og:description", content: "Geleceği birlikte şekillendirelim — Kırıkkale Üniversitesi Yapay Zeka Topluluğu." },
      { property: "og:image", content: "https://kkuyzt.lovable.app/og-image.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://kkuyzt.lovable.app/og-image.jpg" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteDataQuery),
  component: Home,
});

declare module "react" { namespace JSX { interface IntrinsicElements { "behold-widget": { ["feed-id"]: string } } } }

function BeholdFeed() {
  useEffect(() => {
    const w = window as unknown as { __bhldScript?: boolean };
    if (w.__bhldScript) return;
    w.__bhldScript = true;
    const s = document.createElement("script");
    s.type = "module";
    s.src = "https://w.behold.so/widget.js";
    document.head.append(s);
  }, []);
  return <behold-widget feed-id="0ljmPNpOP6GlRdpiHIXz" />;
}

const HALL_PHOTO_URL = "https://behold.pictures/e42fda05890b7ab741a73f3410de8175c9123086d33f71f9978aeabaabda5a9c/eyJ0IjoxLCJ1IjoiVmJTa3lZTld2U2JyaXphbWlzemk1emNPTUhFMyIsImYiOiIwbGptUE5wT1A2R2xSZHBpSElYeiIsInAiOiIxODA5MDQwMzQwMDcwNjg3NSIsImgiOiIxOTFrZGI3In0.jpg?class=squareMedium";

const COUNTDOWN_LABELS = ["Gün", "Saat", "Dakika", "Saniye"] as const;

function Countdown({ target }: { target: number }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const run = () => setLeft(Math.max(0, target - Date.now()));
    run();
    const id = setInterval(run, 1000);
    return () => clearInterval(id);
  }, [target]);
  if (left === 0) return <p className="t-h2">Bugün</p>;
  const x = left ?? 0;
  const parts = [Math.floor(x / 86400000), Math.floor(x / 3600000) % 24, Math.floor(x / 60000) % 60, Math.floor(x / 1000) % 60];
  return <div className="grid grid-cols-4 gap-2 sm:gap-3" role="timer" aria-label="Etkinliğe kalan süre">
    {parts.map((value, i) => <div key={COUNTDOWN_LABELS[i]} className="rounded-md border border-border px-1 py-3 text-center">
      <p className="text-2xl font-bold tabular-nums tracking-tight">{left === null ? "–" : String(value).padStart(2, "0")}</p>
      <p className="mt-1 text-xs text-muted-foreground">{COUNTDOWN_LABELS[i]}</p>
    </div>)}
  </div>;
}

function DailyFact({ facts }: { facts: { id: string; content: string }[] }) {
  const [day, setDay] = useState<string | null>(null);
  useEffect(() => {
    const refresh = () => setDay(istanbulDateKey());
    refresh();
    const timer = window.setInterval(refresh, 30000);
    return () => window.clearInterval(timer);
  }, []);
  const fact = facts[day ? dailyFactIndex(day, facts.length) : -1];
  if (!fact) return null;
  return <section aria-labelledby="daily-fact-title" className={cn(containerClass, "pb-12 lg:pb-16")}>
    <div className="rounded-lg border border-border p-5">
      <h2 id="daily-fact-title" className="eyebrow">Günün bilgisi</h2>
      <p className="mt-2 max-w-3xl leading-7">{fact.content}</p>
    </div>
  </section>;
}

function Home() {
  const { data } = useSuspenseQuery(siteDataQuery);
  const t = useSiteText();
  const events = toUiEvents(data.events);
  const next = upcomingEvent(events, Date.now());
  const past = events.filter((e) => e.status === "Geçmiş" && e.id !== next?.id).sort((a, b) => b.iso.localeCompare(a.iso)).slice(0, 4);
  const [hqCategory, setHqCategory] = useState<string | null>(null);
  const hqEvents = events.filter((e) => !hqCategory || e.tag === hqCategory).slice(0, 4);


  return <>
    <section className={cn(containerClass, "grid gap-10 pb-12 pt-24 md:pt-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:items-start lg:gap-14 lg:pb-16")}>
      <div className="min-w-0">
        <p className="text-sm text-muted-foreground">Kırıkkale Üniversitesi · Öğrenci Topluluğu</p>
        <h1 className="t-display mt-4">{t.home_hero_title}</h1>
        <p className="mt-5 max-w-xl text-lg leading-7 text-muted-foreground">{t.home_hero_text}</p>
        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <Button asChild><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><a href={t.instagramUrl} target="_blank" rel="noreferrer"><Instagram />Instagram'da Takip Et</a></Button>
        </div>
      </div>
      <aside className="yzt-hq-scene min-w-0" aria-labelledby="yzt-hq-title">
        <div className="yzt-hq-card overflow-hidden rounded-lg border border-border bg-background">
          <img src={HALL_PHOTO_URL} alt="YZT etkinliğinde dolu salon" width={700} height={700} fetchPriority="high" className="aspect-[2/1] w-full object-cover" />
          <div className="p-4 md:p-5">
            <h2 id="yzt-hq-title" className="t-h2">YZT HQ</h2>
            <div className="mt-4 flex gap-1 border-b border-border pb-2" role="group" aria-label="YZT HQ etkinlik türleri">
              {[["Atölye", "Atölye"], ["Seminer", "Seminer"], ["Gezi", "Teknik Gezi"]].map(([label, category]) => <button key={label} type="button" aria-pressed={hqCategory === category} onClick={() => setHqCategory(hqCategory === category ? null : category ?? null)} className={cn("rounded-md px-2.5 py-1 text-sm hover:bg-accent", hqCategory === category ? "bg-accent font-medium" : "text-muted-foreground")}>{label}</button>)}
            </div>
            <table className="mt-1 w-full text-left text-[13px]" aria-label="YZT HQ etkinlikleri">
              <tbody>{hqEvents.map((e) => <tr key={e.id} className="border-b border-border last:border-0">
                <td className="py-3 pr-2 font-medium"><Link to="/events" className="hover:underline">{e.title}</Link></td>
                <td className="py-3 text-right"><span className={cn("event-tag", eventCategoryClass(e.tag))}>{e.tag}</span></td>
              </tr>)}</tbody>
            </table>
            {hqEvents.length === 0 && <p className="py-3 text-sm text-muted-foreground">Yeni etkinlik yakında</p>}
          </div>
        </div>
        <div aria-hidden="true" className="yzt-hq-icons">
          {[Lightbulb, Wrench, Mic2, Bus].map((Icon, i) => <span key={i} className={`yzt-hq-icon yzt-hq-icon-${i + 1}`}><Icon className="size-4" strokeWidth={1.5} /></span>)}
        </div>
        <div className="yzt-hq-note"><BookOpen aria-hidden="true" className="size-3.5 text-muted-foreground" /><p>Merak ederiz.<br />Deneriz. Üretiriz.</p></div>
        {next && <div className="mt-5 rounded-lg border border-border bg-background p-4">
          <p className="eyebrow">Sıradaki etkinlik</p>
          <h3 className="mt-2 font-semibold">{next.title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{next.date}{next.time ? ` · ${next.time}` : ""}</p>
          <div className="mt-4"><Countdown target={eventTimeMs(next, "00:00")} /></div>
        </div>}
      </aside>
    </section>

    {past.length > 0 && <section className={cn(containerClass, "pb-12 lg:pb-16")}>
      <SectionHeading title="Masadan, sahneden, yoldan." copy="Topluluğun son buluşmalarından kısa notlar." />
      <ul className="mt-6 border-t border-border">
        {past.map((e) => <li key={e.id} className="border-b border-border">
          <Link to="/events" className="motion-event-row group grid gap-x-8 gap-y-1.5 py-4 md:grid-cols-[9.5rem_minmax(0,1fr)_auto] md:items-start">
            <p className="text-sm text-muted-foreground">{e.date}</p>
            <div className="min-w-0">
              <h3 className="t-title transition-colors group-hover:text-primary">{e.title}</h3>
              <p className="mt-1 line-clamp-2 text-[15px] leading-6 text-muted-foreground">{e.desc}</p>
            </div>
            <span className={cn("event-tag w-fit", eventCategoryClass(e.tag))}>{e.tag}</span>
          </Link>
        </li>)}
      </ul>
      <div className="mt-6"><ArrowLink to="/events">Detay</ArrowLink></div>
    </section>}

    <section className={cn(containerClass, "pb-12 lg:pb-16")}>
      <div className="rounded-lg border border-border p-6 md:p-8">
        <h2 className="t-h1">{t.home_features_title}</h2>
        <p className="mt-3 max-w-xl leading-7 text-muted-foreground">{t.footer_tagline} {t.about_stat4_note}</p>
        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Button asChild><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl <ArrowRight /></Link></Button>
          <Button asChild variant="outline"><Link to="/contact">İletişim</Link></Button>
        </div>
      </div>
    </section>

    <section className={cn(containerClass, "pb-12 lg:pb-16")}>
      <SectionHeading title="Katılmadan önce." />
      <div className="mt-8 max-w-3xl"><FaqList limit={4} /></div>
      <div className="mt-6"><Link to="/faq" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-primary underline-offset-4 hover:underline">Tüm soruları gör <ArrowRight className="size-4" /></Link></div>
    </section>

    <DailyFact facts={data.facts} />


    <section className={cn(containerClass, "pb-12 lg:pb-16")}>
      <SectionHeading eyebrow={`@${t.instagram_handle}`} title="Topluluğun içinden." copy="Etkinlik anları, duyurular ve kampüsten notlar için bizi Instagram’da takip et." />
      <div className="mt-8"><InstaPulse /></div>
      <div className="mt-4">
        {data.posts.length ? <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {data.posts.map((p) => {
            const inner = <>
              <img src={p.image_url} alt={p.caption || "Instagram paylaşımı"} className="aspect-square w-full rounded-lg border border-border object-cover" loading="lazy" />
              <p className="mt-2 line-clamp-1 text-sm font-medium">{p.caption}</p>
              <p className="text-sm text-muted-foreground">{formatTrDate(p.post_date)}</p>
            </>;
            return p.link_url ? <a key={p.id} href={p.link_url} target="_blank" rel="noreferrer" className="block min-w-0">{inner}</a> : <div key={p.id} className="min-w-0">{inner}</div>;
          })}
        </div> : <BeholdFeed />}
      </div>
      <div className="mt-8"><Button asChild variant="outline"><a href={t.instagramUrl} target="_blank" rel="noreferrer"><Instagram />@{t.instagram_handle} hesabını takip et</a></Button></div>
    </section>

    <SponsorCta />
  </>;
}
