import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { ContactForm } from "@/components/forms";
import { PageIntro, SloganMark } from "@/components/site";
import { sponsorReasons, sponsorTiers } from "@/lib/extra-content";

export const Route = createFileRoute("/sponsor")({
  head: () => ({ meta: [
    { title: "Topluluğa Destek Ol — YZT · Geleceği Birlikte Şekillendirelim" },
    { name: "description", content: "Şirketler için YZT sponsorluk seviyeleri: Destekçi, Kurumsal Ortak ve Ana Sponsor. Genç yeteneklerle tanışın." },
    { property: "og:title", content: "Topluluğa Destek Ol — YZT" },
    { property: "og:description", content: "Kırıkkale Üniversitesi Yapay Zeka Topluluğu'na sponsor olun." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Sponsor,
});

function Sponsor() {
  return <>
    <PageIntro eyebrow="Destek Ol" title="Topluluğa destek ol."><p>Şirketlere yönelik sponsorluk seçeneklerimiz. Katkınız atölyelere, konuklara ve öğrencilerin ilk projelerine dönüşür.</p></PageIntro>
    <section className="mx-auto max-w-5xl px-5 py-10 lg:px-8 lg:py-14">
      <p className="section-kicker">Neden sponsor olmalı?</p>
      <div className="mt-10 grid overflow-hidden rounded-lg border border-border md:grid-cols-2">
        {sponsorReasons.map(([t, d], i) => <div key={t} className={`p-8 ${i % 2 === 0 ? "md:border-r" : ""} ${i < 2 ? "border-b" : i === 2 ? "border-b md:border-b-0" : ""} border-border`}>
          <h2 className="text-2xl font-semibold">{t}</h2><p className="mt-3 text-sm leading-6 text-muted-foreground">{d}</p>
        </div>)}
      </div>
    </section>
    <section className="bg-muted py-10 lg:py-14"><div className="mx-auto max-w-5xl px-5 lg:px-8">
      <div><p className="section-kicker">Destek seçenekleri</p><h2 className="mt-4 font-display text-2xl md:text-3xl">Size uyan katkı.</h2></div>
      <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-start">
        {sponsorTiers.map((t) => <article key={t.name} className={`relative rounded-lg border border-border p-8 ${t.featured ? "bg-background" : "bg-background"}`}>
          <span className={`mb-4 inline-block px-2 py-0.5 text-sm ${"rounded-xs bg-brand-pale text-foreground"}`}>{t.featured ? "Önerilen" : "Paket"}</span>
          <h3 className="text-2xl font-semibold">{t.name}</h3>
          <ul className="mt-6 space-y-3">{t.perks.map((p) => <li key={p} className="flex gap-3 text-sm leading-6"><Check className={`mt-0.5 size-4 shrink-0 ${"text-muted-foreground"}`} />{p}</li>)}</ul>
        </article>)}
      </div>
      <p className="mt-8 text-sm text-muted-foreground">Paket içerikleri ihtiyaca göre birlikte şekillendirilir; bütçe ve detaylar için bize yazın.</p>
    </div></section>
    <section className="mx-auto grid max-w-5xl gap-12 px-5 py-10 lg:grid-cols-[.7fr_1.3fr] lg:px-8 lg:py-14">
      <div className=""><p className="section-kicker">İletişim</p><h2 className="mt-4 font-display text-2xl">Konuşmaya başlayalım.</h2><p className="mt-4 text-sm leading-6 text-muted-foreground">Formu doldurun, Dış İlişkiler ekibimiz birkaç gün içinde size dönsün.</p></div>
      <ContactForm defaultSubject="Sponsorluk görüşmesi" />
    </section>
    <SloganMark />
  </>;
}
