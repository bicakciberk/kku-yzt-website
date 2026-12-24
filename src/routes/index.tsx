import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowRight, Instagram } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { FaqList, SponsorCta } from "@/components/extra-blocks";
import { InstaPulse } from "@/components/insta-pulse";
import { launchJoinConfetti } from "@/components/join-confetti";
import { ArrowLink, containerClass, SectionHeading } from "@/components/site";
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
    {parts.map((value, i) => <div key={COUNTDOWN_LABELS[i]} className="rounded-lg bg-background px-1 py-4 text-center">
      <p className="text-2xl font-bold tabular-nums tracking-tight sm:text-3xl">{left === null ? "–" : String(value).padStart(2, "0")}</p>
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
  return <section aria-labelledby="daily-fact-title" className={cn(containerClass, "pb-16 lg:pb-24")}>
    <div className="rounded-lg border border-border bg-card p-5 md:p-6">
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
  const explore = [
    ["/about", "Hakkımızda", t.home_feat_about],
    ["/team", "Takımımız", t.home_feat_team],
    ["/events", "Etkinlikler", t.home_feat_events],
    ["/partners", "İş Ortakları", t.home_feat_partners],
    ["/yzt-card", "YZT Kart", "Anlaşmalı iş ortaklarındaki güncel öğrenci indirimlerinden yararlan; kartını buradan iste."],
    ["/games", "Mini Oyunlar", "Günün kelimesini çöz, yapay zekâyı evrimleştir veya insanla makineyi ayırt etmeyi dene."],
    ["/manifesto", "Manifesto", "Merak ederiz. Deneriz. Üretiriz. Paylaşırız. Birlikte büyürüz."],
  ] as const;

  return <>
    <section className={cn(containerClass, "pb-16 pt-32 md:pb-20 md:pt-40")}>
      <p className="badge-pill">Kırıkkale Üniversitesi · Öğrenci Topluluğu</p>
      <h1 className="t-display mt-6 max-w-3xl">{t.home_hero_title}</h1>
      <p className="mt-6 max-w-xl text-lg leading-7 text-muted-foreground">{t.home_hero_text}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button asChild size="lg"><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl <ArrowRight /></Link></Button>
        <Button asChild variant="outline" size="lg"><a href={t.instagramUrl} target="_blank" rel="noreferrer"><Instagram />Instagram'da Takip Et</a></Button>
      </div>
    </section>

    {next && <section className={cn(containerClass, "pb-16 lg:pb-24")}>
      <div className="grid gap-8 rounded-xl border border-border bg-card p-6 shadow-soft md:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] md:items-center md:gap-12 md:p-10">
        <div className="min-w-0">
          <p className="eyebrow">Sıradaki etkinlik</p>
          <h2 className="t-h1 mt-3">{next.title}</h2>
          <p className="mt-4 font-medium">{next.date}{next.time ? ` · ${next.time}` : ""}</p>
          {next.location && <p className="mt-1 text-muted-foreground">{next.location}</p>}
          <div className="mt-7"><Button asChild variant="outline"><Link to="/events">Etkinliği incele <ArrowRight /></Link></Button></div>
        </div>
        <Countdown target={eventTimeMs(next, "00:00")} />
      </div>
    </section>}

    {past.length > 0 && <section className={cn(containerClass, "pb-16 lg:pb-24")}>
      <SectionHeading title="Masadan, sahneden, yoldan." copy="Topluluğun son buluşmalarından kısa notlar." />
      <ul className="mt-10 border-t border-border">
        {past.map((e) => <li key={e.id} className="border-b border-border">
          <Link to="/events" className="group grid gap-x-8 gap-y-2 py-5 md:grid-cols-[9.5rem_minmax(0,1fr)_auto] md:items-baseline">
            <p className="text-sm text-muted-foreground">{e.date}</p>
            <div className="min-w-0">
              <h3 className="t-title transition-colors group-hover:text-primary">{e.title}</h3>
              <p className="mt-1 line-clamp-2 text-[15px] leading-6 text-muted-foreground">{e.desc}</p>
            </div>
            <span className="badge-pill w-fit">{e.tag}</span>
          </Link>
        </li>)}
      </ul>
      <div className="mt-6"><ArrowLink to="/events">Detay</ArrowLink></div>
    </section>}

    <section className={cn(containerClass, "pb-16 lg:pb-24")}>
      <div className="rounded-xl bg-secondary px-6 py-12 text-secondary-foreground md:px-12 md:py-16">
        <h2 className="t-display max-w-2xl">{t.home_features_title}</h2>
        <p className="mt-5 max-w-xl text-lg leading-7 text-secondary-foreground/80">{t.footer_tagline} {t.about_stat4_note}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg"><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl <ArrowRight /></Link></Button>
          <Button asChild variant="outline" size="lg" className="border-transparent"><Link to="/contact">İletişim</Link></Button>
        </div>
      </div>
    </section>

    <section className={cn(containerClass, "pb-16 lg:pb-24")}>
      <SectionHeading title="Katılmadan önce." />
      <div className="mt-8 max-w-3xl"><FaqList limit={4} /></div>
      <div className="mt-6"><Link to="/faq" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-primary underline-offset-4 hover:underline">Tüm soruları gör <ArrowRight className="size-4" /></Link></div>
    </section>

    <DailyFact facts={data.facts} />

    <section className={cn(containerClass, "pb-16 lg:pb-24")}>
      <SectionHeading title="Biraz daha yakından." />
      <div className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {explore.map(([to, label, text]) => <Link key={to} to={to} className="group block border-t border-border py-5">
          <h3 className="flex items-center gap-1.5 font-semibold">{label}<ArrowRight aria-hidden="true" className="size-4 text-ink-faint transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-primary" /></h3>
          <p className="mt-1 text-[15px] leading-6 text-muted-foreground">{text}</p>
        </Link>)}
      </div>
    </section>

    <section className={cn(containerClass, "pb-16 lg:pb-24")}>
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
