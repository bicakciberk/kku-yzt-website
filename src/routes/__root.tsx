import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SiteFooter, SiteHeader } from "@/components/site";
import { JoinConfettiLayer } from "@/components/join-confetti";
import { PageLoadingBar, ScrollTopButton } from "@/components/site-extras";
import { CommandPalette } from "@/components/command-palette";
import { SiteMotion } from "@/components/site-motion";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center bg-background px-5 pt-16 lg:px-8">
      <div className="mx-auto w-full max-w-5xl py-20">
        <p className="eyebrow">404 · Sayfa bulunamadı</p>
        <h1 className="t-display mt-4 max-w-2xl">Bu sayfa henüz keşfedilmedi.</h1>
        <p className="mt-5 max-w-lg text-lg text-muted-foreground">Bu sayfayı henüz birlikte şekillendirmedik. Belki taşındı, belki hiç var olmadı — ana sayfadan yeniden başlayabilirsin.</p>
        <div className="mt-8"><Link to="/" className="inline-flex h-10 items-center rounded-md bg-primary px-4 font-medium text-primary-foreground transition-colors hover:bg-primary-hover">Ana sayfaya dön</Link></div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset?.();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "YZT — Kırıkkale Üniversitesi Yapay Zeka Topluluğu" },
      { name: "description", content: "Kırıkkale Üniversitesi Yapay Zeka Topluluğu resmi web sitesi." },
      { name: "author", content: "YZT" },
      { property: "og:title", content: "YZT — Yapay Zeka Topluluğu" },
      { property: "og:description", content: "Kırıkkale Üniversitesi Yapay Zeka Topluluğu" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#f6f5f4" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&subset=latin-ext&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <PageLoadingBar />
      <SiteHeader />
      <main><Outlet /></main>
      <SiteMotion />
      <SiteFooter />
      <JoinConfettiLayer />
      <ScrollTopButton />
      <CommandPalette />
    </QueryClientProvider>
  );
}
