import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowRight, BookOpen, ChevronDown, CreditCard, Gamepad2, Handshake, HeartHandshake, HelpCircle, Instagram, Mail, MapPin, Menu, Route, Wrench, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { launchJoinConfetti } from "@/components/join-confetti";
import { cn } from "@/lib/utils";
import { useSiteText } from "@/lib/site-text";

/** Shared page container: one centred column, generous gutters. */
export const containerClass = "mx-auto w-full max-w-5xl px-5 lg:px-8";

export function SloganMark() {
  const { slogan } = useSiteText();
  return <div className="border-t border-border"><p className={cn(containerClass, "py-6 text-sm text-muted-foreground")}>{slogan}</p></div>;
}

const mainNav = [["/about", "Hakkımızda"], ["/team", "Takımımız"], ["/events", "Etkinlikler"], ["/resources", "Kaynaklar"], ["/contact", "İletişim"]] as const;
const moreNav = [["/games", "Mini Oyunlar"], ["/roadmaps", "Yol Haritaları"], ["/toolbox", "Araç Çantası"], ["/partners", "İş Ortakları"], ["/yzt-card", "YZT Kart"], ["/manifesto", "Manifesto"], ["/sponsor", "Destek Ol"], ["/faq", "SSS"]] as const;
const moreDetails = [
  { Icon: Gamepad2, description: "Günün kelimesini çöz." },
  { Icon: Route, description: "Bir patika seç, adımları sırayla bitir." },
  { Icon: Wrench, description: "Kurs değil, araç." },
  { Icon: Handshake, description: "Yerel destek, ortak değer." },
  { Icon: CreditCard, description: "Topluluğun avantajı cebinde." },
  { Icon: BookOpen, description: "Merak ederiz. Deneriz. Üretiriz." },
  { Icon: HeartHandshake, description: "Şirketlere yönelik sponsorluk seçeneklerimiz." },
  { Icon: HelpCircle, description: "Katılmadan önce en çok sorulanlar." },
] as const;
const mobileNav = [...mainNav.slice(0, 4), ...moreNav, mainNav[4]] as const;
const footerNav = [
  { title: "Topluluk", links: [["/about", "Hakkımızda"], ["/team", "Takımımız"], ["/events", "Etkinlikler"], ["/partners", "İş Ortakları"], ["/join", "Üyelik"]] },
  { title: "Keşfet", links: [["/resources", "Kaynaklar"], ["/roadmaps", "Yol Haritaları"], ["/toolbox", "Araç Çantası"], ["/games", "Mini Oyunlar"], ["/manifesto", "Manifesto"]] },
  { title: "Destek", links: [["/yzt-card", "YZT Kart"], ["/sponsor", "Destek Ol"], ["/faq", "SSS"], ["/contact", "İletişim"]] },
] as const;

const navLinkClass = "site-nav-link rounded-md px-2 py-1.5 text-sm font-medium transition-colors";

function MoreMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", close); };
  }, [open]);
  const active = moreNav.some(([to]) => to === pathname);
  return <div ref={ref} className="relative">
    <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="more-menu" aria-haspopup="true" data-active={active} className={cn(navLinkClass, "flex items-center gap-1 text-ink-secondary")}>Daha Fazla <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} /></button>
    <div id="more-menu" inert={!open} aria-hidden={!open} data-state={open ? "open" : "closed"} className="motion-menu absolute right-0 top-full mt-2 grid w-[520px] grid-cols-2 gap-1 rounded-lg border border-border bg-popover p-2">
      {moreNav.map(([to, label], i) => {
        const detail = moreDetails[i];
        if (!detail) return null;
        const { Icon, description } = detail;
        return <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined} data-active={pathname === to} className="site-nav-link flex min-w-0 items-start gap-3 rounded-md px-3 py-3">
          <Icon aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
          <span className="min-w-0"><span className="block text-sm font-medium">{label}</span><span className="mt-0.5 block truncate text-xs text-muted-foreground">{description}</span></span>
        </Link>;
      })}
    </div>
  </div>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const toggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  // Move focus into the mobile menu when it opens, and back to the toggle only after
  // it has been open, so keyboard and screen-reader users are never stranded outside
  // the navigation and focus is not stolen on initial load.
  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      mobileMenuRef.current?.querySelector<HTMLElement>('a[href], button')?.focus();
    } else if (wasOpen.current) {
      wasOpen.current = false;
      toggleRef.current?.focus();
    }
  }, [open]);
  const closeMobileMenu = () => {
    setOpen(false);
    toggleRef.current?.focus();
  };
  return <header data-scrolled={scrolled} className="site-header fixed inset-x-0 top-0 z-50 border-b bg-card">
    <div className={cn(containerClass, "flex h-[63px] items-center justify-between gap-3")}>
      <div className="flex min-w-0 items-center gap-3">
      <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="YZT ana sayfa">
        <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
        <span className="min-w-0 max-w-[9rem] text-xs font-semibold tracking-tight sm:max-w-none sm:text-sm">Yapay Zeka Topluluğu</span>
      </Link>
      <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Ana menü">
        {mainNav.slice(0, 4).map(([to, label]) => <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined} data-active={pathname === to} className={cn(navLinkClass, "text-ink-secondary")}>{label}</Link>)}
        <MoreMenu pathname={pathname} />
      </nav>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild variant="secondary" className="hidden lg:inline-flex"><Link to="/contact" aria-current={pathname === "/contact" ? "page" : undefined}>İletişim</Link></Button>
        <Button asChild size="sm" className="site-header-join"><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl</Link></Button>
        <Button ref={toggleRef} variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Menüyü kapat" : "Menüyü aç"}>{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    <div id="mobile-menu" ref={mobileMenuRef} inert={!open} aria-hidden={!open} data-state={open ? "open" : "closed"} onKeyDown={(event) => { if (event.key === "Escape") closeMobileMenu(); }} className="motion-mobile-menu lg:hidden">
      <div className="min-h-0 overflow-hidden"><div className="max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-border bg-card px-5 pb-6 pt-2">
      <nav className="flex flex-col" aria-label="Mobil menü">
        {mobileNav.map(([to, label]) => <Link key={to} to={to} aria-current={pathname === to ? "page" : undefined} data-active={pathname === to} className={cn(navLinkClass, "my-0.5 py-3 text-ink-secondary")}>{label}</Link>)}
        <Button asChild className="mt-5 w-full"><Link to="/join" onClick={(event) => launchJoinConfetti(event.currentTarget)}>Bize Katıl <ArrowRight /></Link></Button>
      </nav>
      </div></div>
    </div>
  </header>;
}

export function SiteFooter() {
  const t = useSiteText();
  return <footer className="border-t border-border bg-background text-ink-secondary">
    <div className={cn(containerClass, "grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-12")}>
      <div className="min-w-0 text-sm">
        <div className="flex items-center gap-2.5"><img src="/favicon.svg" alt="YZT logosu" width={28} height={28} loading="lazy" className="size-7 shrink-0" /><span className="font-semibold text-foreground">Yapay Zeka Topluluğu</span></div>
        <p className="mt-4 max-w-xs font-medium text-foreground">Kırıkkale Üniversitesi Yapay Zeka Topluluğu</p>
        <div className="mt-5 space-y-3">
          <a className="flex items-center gap-2.5 hover:text-primary" href={`mailto:${t.contact_email}`}><Mail className="size-4 shrink-0" /><span className="break-all">{t.contact_email}</span></a>
          <a className="flex items-center gap-2.5 hover:text-primary" href={t.instagramUrl} target="_blank" rel="noreferrer"><Instagram className="size-4 shrink-0" />@{t.instagram_handle}</a>
          <p className="flex gap-2.5"><MapPin className="mt-0.5 size-4 shrink-0" />{t.address}</p>
        </div>
      </div>
      {footerNav.map((group) => <div key={group.title}>
        <p className="text-sm font-semibold text-foreground">{group.title}</p>
        <div className="mt-4 flex flex-col gap-2.5 text-sm">{group.links.map(([to, label]) => <Link key={to} to={to} className="w-fit hover:text-primary">{label}</Link>)}</div>
      </div>)}
    </div>
    <div className="border-t border-border"><div className={cn(containerClass, "flex flex-col gap-1 py-5 text-sm text-muted-foreground sm:flex-row sm:justify-between")}><p>© 2026 YZT. Tüm hakları saklıdır.</p><p><a href="https://www.linkedin.com/in/berkbicakci" target="_blank" rel="noopener noreferrer" className="hover:underline">Berk Bıçakcı</a> tarafından geliştirildi</p></div></div>
  </footer>;
}

/** Small arrow kept under its old name for pages that still import it. */
export function SketchArrow({ className }: { className?: string }) { return <ArrowRight aria-hidden="true" className={cn("size-4 shrink-0", className)} />; }
export const detailLinkClass = "group inline-flex items-center gap-1.5 text-[15px] font-medium text-primary underline-offset-4 hover:underline";
export function eventCategoryClass(tag: string) { return `event-category-${tag.toLocaleLowerCase("tr-TR").replaceAll("ı", "i").replaceAll("ö", "o").replaceAll("ş", "s").replaceAll("ü", "u").replaceAll("ğ", "g").replaceAll("ç", "c").replaceAll(" ", "-")}`; }

type MotifProps = { variant: "neuron" | "star" | "arrow" | "dots"; tone?: "blue" | "cream"; position?: "left" | "right" | "footer"; size?: "large" | "small"; speed?: number };
/** Decorative line motifs were retired with the calmer design; pages that still mount one render nothing. */
export function DecorativeMotif(_props: MotifProps) { return null; }

export function PageIntro({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  const label = eyebrow.split(" · ")[0] ?? eyebrow;
  return <section className="pb-6 pt-24 md:pb-8 md:pt-28">
    <div className={containerClass}>
      <p className="eyebrow">{label}</p>
      <h1 className="t-display mt-4 max-w-3xl">{title}</h1>
      <div className="mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">{children}</div>
    </div>
  </section>;
}

/** Quiet image well shown while a real photo is missing: no labels, no decoration. */
export function PhotoPlaceholder({ label, className, portrait = false }: { label: string; className?: string; portrait?: boolean; index?: number; framed?: boolean; showTicket?: boolean }) {
  const initials = label.replace(/ portresi$/, "").split(/\s+/).slice(0, 2).map((word) => word.charAt(0).toLocaleUpperCase("tr-TR")).join("");
  return <div role="img" aria-label={label} className={cn("grid place-items-center rounded-lg bg-accent", portrait ? "aspect-[4/5]" : "aspect-[16/10]", className)}>
    {portrait && <span aria-hidden="true" className="text-2xl font-semibold tracking-tight text-ink-faint">{initials}</span>}
  </div>;
}

export function SectionHeading({ eyebrow, title, copy }: { eyebrow?: string; title: string; copy?: string; align?: "left" | "right"; marker?: string }) {
  return <div>
    {eyebrow && <p className="section-kicker">{eyebrow}</p>}
    <h2 className={cn("t-h1 max-w-2xl", eyebrow && "mt-3")}>{title}</h2>
    {copy && <p className="mt-2 max-w-2xl leading-7 text-muted-foreground">{copy}</p>}
  </div>;
}

export function ArrowLink({ to, children }: { to: "/about" | "/team" | "/events" | "/partners" | "/join" | "/contact"; children: ReactNode }) {
  return <Link to={to} className={detailLinkClass}>{children}<ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" /></Link>;
}
