import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { containerClass, SloganMark, PageIntro, PhotoPlaceholder } from "@/components/site";
import { cn } from "@/lib/utils";
import { siteDataQuery, toTeam } from "@/lib/site-data";

type Member = { id: string; name: string; role: string; program: string; classYear: string; photo: string | null; linkedin: string | null };

// Keep portrait framing independent for each person, including repeated cards.
const portraitCrops: Record<string, { position: string; scale?: number; height?: string; origin?: string }> = {
  "Ceren Öz": { position: "center center" },
  "Bartu Bayram": { position: "center bottom" },
  "Efe Burulday": { position: "center 12%" },
  "Zehra Akyüz": { position: "center center" },
  "Naz Mermeroğlu": { position: "center 50%" },
  "Yahya Ay": { position: "center 85%" },
  "Utku Ilgaz": { position: "center 38%" },
  "Edanur Yıldırım": { position: "center 90%" },
  "Eray Taşpunar": { position: "center 55%" },
  "Fatma Nur Güzel": { position: "center bottom", scale: 1.15, height: "150%", origin: "bottom center" },
  "Şadan Aydoğan": { position: "center 45%" },
  "Yağmur Karasüleymanoğlu": { position: "center top" },
};

function MemberCard({ member, sub = false }: { member: Member; sub?: boolean }) {
  const Name = sub ? "h4" : "h3";
  const crop = portraitCrops[member.name] ?? { position: "center 35%" };
  return <article className="team-member-card min-w-0 rounded-lg bg-background p-3">
    {member.photo ? <div className="relative aspect-square overflow-hidden rounded-lg"><img src={member.photo} alt={`${member.name} portresi`} className="absolute inset-x-0 top-0 h-full w-full object-cover" style={{ objectPosition: crop.position, height: crop.height ?? "100%", transform: crop.scale ? `scale(${crop.scale})` : undefined, transformOrigin: crop.origin ?? "center" }} loading="lazy" /></div> : <PhotoPlaceholder label={`${member.name} portresi`} portrait className="aspect-square" />}
    <Name className="mt-3 break-words font-semibold leading-snug">{member.name}</Name>
    <p className="text-sm text-muted-foreground">{member.role}</p>
    <p className="text-sm text-muted-foreground">{[member.program, member.classYear].filter(Boolean).join(" · ")}</p>
    <LinkedInLink url={member.linkedin} name={member.name} />
  </article>;
}

const gridClass = "grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-4";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [{ title: "Takımımız — YZT · Geleceği Birlikte Şekillendirelim" }, { name: "description", content: "YZT departmanları ve ekip üyeleri." }, { property: "og:title", content: "Takımımız — YZT" }, { property: "og:description", content: "YZT'yi birlikte büyüten öğrenci ekibi." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  loader: ({ context }) => context.queryClient.ensureQueryData(siteDataQuery),
  component: Team,
});

function Team() {
  const { data } = useSuspenseQuery(siteDataQuery);
  const { leaders, deputies, groups } = toTeam(data.team, data.departments);
  return <><PageIntro eyebrow="Takımımız" title="Dört departman, ortak bir merak."><p>Dış ilişkilerden organizasyona, sosyal medyadan tanıtıma kadar her adımı gönüllü öğrenciler birlikte yürütüyor.</p></PageIntro>
    <div className={cn(containerClass, "pb-12 lg:pb-16")}>
      {(leaders.length > 0 || deputies.length > 0) && <section aria-labelledby="management-heading">
        <h2 id="management-heading" className="t-h1 border-b border-border pb-3">Yönetim</h2>
        {leaders.length > 0 && <div className="mt-6"><h3 className="mb-3 text-sm font-medium text-muted-foreground">Topluluk Başkanı</h3><div className={gridClass}>{leaders.map((m) => <MemberCard key={m.id} member={m} sub />)}</div></div>}
        {deputies.length > 0 && <div className="mt-8"><h3 className="mb-3 text-sm font-medium text-muted-foreground">Başkan Yardımcıları</h3><div className={gridClass}>{deputies.map((m) => <MemberCard key={m.id} member={m} sub />)}</div></div>}
      </section>}
      {groups.map((g) => <section key={g.group} className="mt-12">
        <h2 className="t-h1 border-b border-border pb-3">{g.group}</h2>
        <div className={cn(gridClass, "mt-6")}>{g.members.map((m) => <MemberCard key={m.id} member={m} />)}</div>
      </section>)}
    </div><SloganMark /></>;
}

function LinkedInLink({ url, name }: { url: string | null; name: string }) {
  if (!url || !/^https:\/\//i.test(url)) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} LinkedIn profili (yeni sekmede açılır)`} className="mt-1.5 -ml-1.5 inline-flex size-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
      <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3v-11Zm6.5 0h3.8v1.5h.06c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.77 2.65 4.77 6.1v5.45h-4v-4.83c0-1.15-.02-2.63-1.6-2.63-1.61 0-1.85 1.25-1.85 2.55v4.91h-4v-11Z"/></svg>
    </a>
  );
}
