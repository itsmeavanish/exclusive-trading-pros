import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl text-gradient-gold">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-gold-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold text-foreground">This page didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. Try refreshing.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="rounded-md bg-gold-gradient px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            Try again
          </button>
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
      { title: "4kash — Premium Trading Education & Mentorship" },
      {
        name: "description",
        content:
          "Learn to trade with 4kash. Live online classes, exclusive mentorship, and a proven strategy framework used by professional traders.",
      },
      { name: "author", content: "4kash" },
      { property: "og:title", content: "4kash — Premium Trading Education & Mentorship" },
      {
        property: "og:description",
        content:
          "Live online trading classes and mentorship. Master the markets with 4kash.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "4kash — Premium Trading Education & Mentorship" },
      { name: "description", content: "Learn to trade with 4kash. Live online classes, exclusive mentorship, and a proven strategy framework used by professional traders." },
      { property: "og:description", content: "Learn to trade with 4kash. Live online classes, exclusive mentorship, and a proven strategy framework used by professional traders." },
      { name: "twitter:description", content: "Learn to trade with 4kash. Live online classes, exclusive mentorship, and a proven strategy framework used by professional traders." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d38acf1e-8a0b-4188-ad6a-21a64f06e47a/id-preview-ce26bfa2--25f6702f-593b-4aa7-87c1-32125c64e041.lovable.app-1783344149603.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/d38acf1e-8a0b-4188-ad6a-21a64f06e47a/id-preview-ce26bfa2--25f6702f-593b-4aa7-87c1-32125c64e041.lovable.app-1783344149603.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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

const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/50 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-gradient font-display text-sm font-bold text-primary-foreground">
            4
          </span>
          <span className="font-display text-lg font-semibold tracking-wide">
            4<span className="text-gradient-gold">kash</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground" }}
              className="text-sm text-muted-foreground transition hover:text-foreground"
            >
              {n.label}
            </Link>
          ))}
          <Link
            to="/enroll"
            className="rounded-full bg-gold-gradient px-5 py-2 text-sm font-medium text-primary-foreground shadow-[0_10px_30px_-10px_oklch(0.82_0.13_85_/_0.6)] transition hover:opacity-90"
          >
            Enroll with us
          </Link>
        </nav>
        <button
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border/50 bg-background/95 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/enroll"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-gold-gradient px-5 py-2 text-center text-sm font-medium text-primary-foreground"
            >
              Enroll with us
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t border-border/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gold-gradient font-display text-sm font-bold text-primary-foreground">
              4
            </span>
            <span className="font-display text-lg font-semibold">
              4<span className="text-gradient-gold">kash</span>
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            Premium trading education for the next generation of market
            professionals.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gradient-gold">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/enroll" className="hover:text-foreground">
                Enroll
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gradient-gold">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>hello@4kash.co</li>
            <li>+91 98765 43210</li>
            <li>Bengaluru, India</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} 4kash. All rights reserved. Trading involves risk.
      </div>
    </footer>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster theme="dark" position="top-center" richColors />
    </QueryClientProvider>
  );
}
