import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, LineChart, GraduationCap, Users, Sparkles, ShieldCheck, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={{ background: "var(--gradient-radial-gold)" }}
        />
        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-24 text-center md:pt-28 md:pb-32">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-gradient-gold" />
            Exclusive Trading Mentorship
          </div>

          <div className="mx-auto mt-10 flex max-w-md flex-col items-center">
            {/* Emblem */}
            <div className="relative">
              <div
                aria-hidden
                className="absolute -inset-10 rounded-full opacity-60 blur-3xl"
                style={{ background: "var(--gradient-gold)" }}
              />
              <div className="relative grid h-40 w-40 place-items-center rounded-full border border-[color:var(--gold)]/40 bg-card shadow-[var(--shadow-gold)]">
                <div className="grid h-32 w-32 place-items-center rounded-full border border-[color:var(--gold)]/30">
                  <div className="text-center">
                    <div className="font-display text-2xl font-bold tracking-wide text-gradient-gold leading-none">
                      4KASH
                    </div>
                    <div className="mt-1 text-[8px] uppercase tracking-[0.3em] text-muted-foreground">
                      Trade · Learn · Grow
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h1 className="mt-10 font-display text-4xl font-semibold leading-tight md:text-6xl">
              Trade like the <span className="text-gradient-gold">1%</span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              4kash brings you a curated collection of live classes, mentorship,
              and battle-tested strategies — built for serious traders who want
              real edge in the markets.
            </p>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
              <Link
                to="/enroll"
                className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-7 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition hover:opacity-95"
              >
                Enroll with us <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-3 text-sm font-medium text-foreground/90 hover:bg-accent"
              >
                Discover 4kash
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-4 border-y border-border/50 py-8">
            {[
              { k: "2,400+", v: "Students Mentored" },
              { k: "92%", v: "Strategy Win-Rate" },
              { k: "6 yrs", v: "Market Experience" },
            ].map((s) => (
              <div key={s.v} className="text-center">
                <div className="font-display text-2xl font-semibold text-gradient-gold md:text-3xl">
                  {s.k}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="mb-14 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gradient-gold">
            What we offer
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl">
            Everything you need to become a profitable trader
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              Icon: GraduationCap,
              title: "Live Online Classes",
              body: "Interactive sessions with real charts, real trades, and instant Q&A with expert mentors.",
            },
            {
              Icon: LineChart,
              title: "Proven Strategies",
              body: "Structured playbooks for intraday, swing, and options — refined over thousands of trades.",
            },
            {
              Icon: Users,
              title: "Private Community",
              body: "A curated circle of traders. Daily setups, weekly reviews, lifetime relationships.",
            },
            {
              Icon: TrendingUp,
              title: "Market Analysis",
              body: "Pre-market briefings and post-close reports so you never trade blind.",
            },
            {
              Icon: ShieldCheck,
              title: "Risk First Framework",
              body: "Position sizing, stop discipline and capital preservation baked into every module.",
            },
            {
              Icon: Sparkles,
              title: "1:1 Mentorship",
              body: "Personal reviews of your trades and psychology — the fastest path to consistency.",
            },
          ].map(({ Icon, title, body }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-border/70 bg-card p-6 transition hover:border-[color:var(--gold)]/50"
            >
              <div
                aria-hidden
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition group-hover:opacity-40"
                style={{ background: "var(--gradient-gold)" }}
              />
              <div className="relative">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-[color:var(--gold)]/40 bg-background">
                  <Icon className="h-5 w-5 text-[color:var(--gold)]" />
                </div>
                <h3 className="mt-5 font-display text-xl">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-3xl border border-[color:var(--gold)]/30 bg-card p-10 text-center md:p-16">
          <div
            aria-hidden
            className="absolute inset-0 opacity-50"
            style={{ background: "var(--gradient-radial-gold)" }}
          />
          <div className="relative">
            <h2 className="font-display text-3xl md:text-5xl">
              Ready to trade with <span className="text-gradient-gold">clarity</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Seats are limited to preserve the quality of mentorship. Reserve
              yours in the next cohort.
            </p>
            <Link
              to="/enroll"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gold-gradient px-8 py-3 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)]"
            >
              Enroll with us <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
