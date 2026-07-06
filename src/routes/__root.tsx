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
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mono text-xs uppercase tracking-[0.3em] text-muted-foreground">Error 404</div>
        <h1 className="mt-4 font-display text-7xl">Off the tape.</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          This route isn't part of our current session.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-sm font-medium text-primary"
        >
          Return to home <ArrowUpRight className="h-4 w-4" />
        </Link>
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
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="max-w-md text-center">
        <div className="mono text-xs uppercase tracking-[0.3em] text-[color:var(--bear)]">Halt</div>
        <h1 className="mt-4 font-display text-4xl">Trade session interrupted.</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Something went wrong on our end.
        </p>
        <button
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="mt-8 border-b-2 border-primary pb-1 text-sm font-medium text-primary"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "4kash — Trading Desk & Mentorship" },
      {
        name: "description",
        content:
          "4kash is a private trading desk that teaches disciplined market operators. Live classes, mentorship and a proven playbook.",
      },
      { name: "author", content: "4kash" },
      { property: "og:title", content: "4kash — Trading Desk & Mentorship" },
      {
        property: "og:description",
        content: "A private trading desk that teaches disciplined market operators.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap",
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
  { to: "/", label: "Index", num: "01" },
  { to: "/about", label: "About", num: "02" },
  { to: "/contact", label: "Contact", num: "03" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b hairline bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <span className="grid h-7 w-7 place-items-center bg-primary font-display text-sm font-bold text-primary-foreground">
            4
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-lg font-semibold tracking-tight">
              4kash
            </span>
            <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
              /desk
            </span>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: true }}
              activeProps={{ className: "text-foreground [&_.dot]:bg-primary" }}
              className="group flex items-center gap-2 px-3 py-2 text-sm text-muted-foreground transition hover:text-foreground"
            >
              <span className="mono text-[10px] text-muted-foreground/60">{n.num}</span>
              <span>{n.label}</span>
              <span className="dot h-1 w-1 rounded-full bg-transparent" />
            </Link>
          ))}
          <Link
            to="/enroll"
            className="ml-3 group inline-flex items-center gap-2 bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            Enroll
            <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </nav>
        <button className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Toggle menu">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t hairline bg-background md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col px-6 py-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 border-b hairline py-3 text-sm text-muted-foreground"
              >
                <span className="mono text-[10px] text-primary">{n.num}</span>
                <span>{n.label}</span>
              </Link>
            ))}
            <Link
              to="/enroll"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
            >
              Enroll <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Ticker() {
  const items = [
    ["NIFTY 50", "24,318.15", "+0.42%", true],
    ["BANKNIFTY", "52,104.60", "-0.18%", false],
    ["SENSEX", "80,206.30", "+0.31%", true],
    ["RELIANCE", "2,984.20", "+1.24%", true],
    ["INFY", "1,842.10", "-0.55%", false],
    ["HDFCBANK", "1,712.85", "+0.09%", true],
    ["TCS", "4,201.00", "+0.67%", true],
    ["USDINR", "83.94", "-0.03%", false],
    ["GOLD MCX", "72,410", "+0.88%", true],
    ["BTCINR", "56,12,400", "+2.11%", true],
  ] as const;
  const row = (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {items.map(([sym, px, chg, up], i) => (
        <div key={i} className="flex items-center gap-2 mono text-xs">
          <span className="text-muted-foreground">{sym}</span>
          <span>{px}</span>
          <span className={up ? "text-[color:var(--bull)]" : "text-[color:var(--bear)]"}>
            {chg}
          </span>
        </div>
      ))}
    </div>
  );
  return (
    <div className="overflow-hidden border-y hairline bg-[color:var(--surface)]/60">
      <div className="ticker-track flex whitespace-nowrap py-2.5">
        {row}
        {row}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="mt-24 border-t hairline">
      <div className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center bg-primary font-display text-sm font-bold text-primary-foreground">
                4
              </span>
              <span className="font-display text-xl">4kash</span>
            </div>
            <h3 className="mt-6 max-w-md font-display text-3xl leading-tight">
              A trading desk that <em className="text-acid not-italic">teaches</em>.
            </h3>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Mentorship for operators who treat the market as a craft, not a lottery.
            </p>
          </div>
          <div className="md:col-span-3">
            <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">§ Navigate</div>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="hover:text-acid transition">{n.label}</Link>
                </li>
              ))}
              <li><Link to="/enroll" className="hover:text-acid transition">Enroll</Link></li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">§ Desk</div>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>hello@4kash.co</li>
              <li>+91 98765 43210</li>
              <li>Indiranagar, Bengaluru</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t hairline pt-6 md:flex-row md:items-center">
          <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
            © {new Date().getFullYear()} · 4kash Trading Collective
          </div>
          <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
            Trading involves risk of capital loss.
          </div>
        </div>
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
        <Ticker />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <Toaster theme="dark" position="top-center" richColors />
    </QueryClientProvider>
  );
}
