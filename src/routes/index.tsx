import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Index,
});

// Static SVG mini chart (candlesticks / sparkline) — decorative
function Candles({ className = "" }: { className?: string }) {
  const bars = [
    { x: 4, o: 60, c: 40, h: 30, l: 70, up: true },
    { x: 18, o: 45, c: 30, h: 20, l: 55, up: true },
    { x: 32, o: 35, c: 55, h: 55, l: 20, up: false },
    { x: 46, o: 50, c: 35, h: 25, l: 60, up: true },
    { x: 60, o: 40, c: 22, h: 15, l: 50, up: true },
    { x: 74, o: 28, c: 45, h: 45, l: 15, up: false },
    { x: 88, o: 40, c: 20, h: 12, l: 50, up: true },
    { x: 102, o: 25, c: 15, h: 8, l: 35, up: true },
    { x: 116, o: 18, c: 32, h: 32, l: 5, up: false },
    { x: 130, o: 26, c: 12, h: 5, l: 40, up: true },
  ];
  return (
    <svg viewBox="0 0 144 80" className={className} preserveAspectRatio="none">
      {bars.map((b, i) => (
        <g key={i}>
          <line
            x1={b.x + 4}
            x2={b.x + 4}
            y1={b.h}
            y2={b.l}
            stroke={b.up ? "var(--bull)" : "var(--bear)"}
            strokeWidth={1}
          />
          <rect
            x={b.x}
            y={Math.min(b.o, b.c)}
            width={8}
            height={Math.abs(b.o - b.c) || 2}
            fill={b.up ? "var(--bull)" : "var(--bear)"}
          />
        </g>
      ))}
    </svg>
  );
}

function Sparkline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 40" className={className} fill="none" preserveAspectRatio="none">
      <path
        d="M0 30 L14 26 L28 32 L42 20 L56 24 L70 14 L84 18 L98 10 L112 16 L126 6 L140 12 L160 2"
        stroke="var(--primary)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0 30 L14 26 L28 32 L42 20 L56 24 L70 14 L84 18 L98 10 L112 16 L126 6 L140 12 L160 2 L160 40 L0 40 Z"
        fill="url(#sg)"
        opacity="0.25"
      />
      <defs>
        <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function GridLines() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.12]"
    >
      <defs>
        <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
          <path d="M 80 0 L 0 0 0 80" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
    </svg>
  );
}

function Index() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b hairline">
        <GridLines />
        <div className="relative mx-auto max-w-[1400px] px-6 pt-16 pb-24 md:pt-24 md:pb-32">
          <div className="grid gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[color:var(--bull)] [animation:pulse_1.8s_ease-in-out_infinite]" />
                <span className="mono text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
                  Cohort 07 · Open now
                </span>
              </div>
              <h1 className="mt-6 font-display text-[13vw] leading-[0.92] md:text-[8.5rem]">
                Trade the
                <br />
                <span className="italic text-acid">tape</span>,{" "}
                <span className="relative inline-block">
                  not
                  <span className="absolute -bottom-1 left-0 h-[3px] w-full bg-[color:var(--bear)]" />
                </span>
                <br />
                the <em className="not-italic underline decoration-primary decoration-[6px] underline-offset-[10px]">
                  noise
                </em>.
              </h1>
              <p className="mt-8 max-w-xl text-base text-muted-foreground md:text-lg">
                4kash is a private trading desk. We teach a small circle of
                operators how to read order flow, structure risk, and build a
                career from the markets — through live classes and hands-on
                mentorship.
              </p>
              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link
                  to="/enroll"
                  className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
                >
                  Reserve your seat
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  to="/about"
                  className="mono text-xs uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground border-b hairline pb-1"
                >
                  → How the desk works
                </Link>
              </div>
            </div>

            {/* Right rail — quote card */}
            <div className="md:col-span-4">
              <div className="relative border hairline bg-[color:var(--surface)] p-6">
                <div className="flex items-center justify-between">
                  <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    § Live Session
                  </div>
                  <div className="mono text-[10px] text-[color:var(--bull)]">
                    ● REC
                  </div>
                </div>
                <div className="mt-4 flex items-baseline justify-between">
                  <div className="font-display text-3xl">4KASH·IDX</div>
                  <div className="text-right">
                    <div className="mono text-2xl">+18.42<span className="text-sm">%</span></div>
                    <div className="mono text-[10px] text-muted-foreground">30-day mentor P&L</div>
                  </div>
                </div>
                <div className="mt-6 h-16">
                  <Sparkline className="h-full w-full" />
                </div>
                <div className="mt-6 border-t hairline pt-4">
                  <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Next cohort begins
                  </div>
                  <div className="mt-1 font-display text-xl">
                    Mon · 15 Jul <span className="text-muted-foreground">·</span> 07:30 IST
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <div className="h-1 flex-1 bg-muted">
                    <div className="h-full w-[68%] bg-primary" />
                  </div>
                  <span className="mono text-[10px] text-muted-foreground">32 / 100</span>
                </div>
                <div className="mono mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                  Seats remaining
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-24 grid grid-cols-2 gap-y-8 border-y hairline py-8 md:grid-cols-4">
            {[
              ["2,412", "Students mentored"],
              ["6 yrs", "In the markets"],
              ["18.4%", "Avg. 30-day return"],
              ["4.9/5", "Cohort rating"],
            ].map(([k, v]) => (
              <div key={v} className="px-4">
                <div className="font-display text-4xl md:text-5xl">{k}</div>
                <div className="mono mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                  {v}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER — asymmetric bento */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="mb-14 flex items-end justify-between gap-6">
            <div>
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                § 01 / The Playbook
              </div>
              <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
                A curriculum built the <em className="not-italic text-acid">way traders think</em>.
              </h2>
            </div>
            <p className="hidden max-w-xs text-sm text-muted-foreground md:block">
              Six modules. Twelve weeks. One trading system you can defend on
              any chart, in any market condition.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-[color:var(--line)] md:grid-cols-6 md:grid-rows-[repeat(3,minmax(180px,auto))]">
            {/* Featured tile */}
            <div className="relative overflow-hidden bg-background p-8 md:col-span-4 md:row-span-2">
              <div className="flex items-start justify-between">
                <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  01 · Signature
                </div>
                <div className="mono text-[10px] text-[color:var(--bull)]">Live daily</div>
              </div>
              <h3 className="mt-6 max-w-lg font-display text-4xl md:text-5xl">
                The 4kash Trading Floor.
              </h3>
              <p className="mt-4 max-w-md text-sm text-muted-foreground">
                Every market open, our mentors run a live desk. You watch real
                setups, real position sizing, real losses cut. Ask questions
                in real time.
              </p>
              <div className="mt-10 flex items-end justify-between">
                <div className="grid grid-cols-2 gap-x-8 gap-y-3">
                  <div>
                    <div className="mono text-[10px] uppercase text-muted-foreground">Duration</div>
                    <div className="mono mt-1 text-sm">09:00 – 15:30</div>
                  </div>
                  <div>
                    <div className="mono text-[10px] uppercase text-muted-foreground">Format</div>
                    <div className="mono mt-1 text-sm">Zoom + Chat</div>
                  </div>
                  <div>
                    <div className="mono text-[10px] uppercase text-muted-foreground">Instruments</div>
                    <div className="mono mt-1 text-sm">Equity · F&O</div>
                  </div>
                  <div>
                    <div className="mono text-[10px] uppercase text-muted-foreground">Recordings</div>
                    <div className="mono mt-1 text-sm">Lifetime</div>
                  </div>
                </div>
                <div className="h-20 w-40 opacity-90">
                  <Candles className="h-full w-full" />
                </div>
              </div>
            </div>

            {/* Right column tiles */}
            <div className="bg-background p-6 md:col-span-2">
              <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">02</div>
              <h3 className="mt-4 font-display text-2xl">Risk-first framework</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Position sizing tables, stop discipline, R-multiples. The math
                that keeps you in the game.
              </p>
            </div>

            <div className="bg-background p-6 md:col-span-2">
              <div className="flex items-center justify-between">
                <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">03</div>
                <span className="mono text-[10px] text-[color:var(--bear)]">↓ 0.6R avg loss</span>
              </div>
              <h3 className="mt-4 font-display text-2xl">Options playbooks</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Iron condors, calendars, ratio spreads — mapped to volatility
                regimes, not guesswork.
              </p>
            </div>

            {/* Bottom row */}
            <div className="bg-background p-6 md:col-span-2">
              <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">04</div>
              <h3 className="mt-4 font-display text-2xl">1:1 Mentorship</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Every student paired with a working mentor. Trade reviews and
                psychology audits, weekly.
              </p>
            </div>

            <div className="bg-background p-6 md:col-span-2">
              <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">05</div>
              <h3 className="mt-4 font-display text-2xl">Private community</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                A curated Discord of 400+ operators. Setups, journals, cold
                takes. No pump groups. Ever.
              </p>
            </div>

            <div className="bg-background p-6 md:col-span-2">
              <div className="flex items-start justify-between">
                <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">06</div>
                <span className="mono text-[10px] text-[color:var(--bull)]">↑ 82% pass</span>
              </div>
              <h3 className="mt-4 font-display text-2xl">Certification</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Graduate with a scoring rubric that measures process — not
                lucky trades. Signed by the head desk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY / TESTIMONIAL */}
      <section className="relative border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-24">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                § 02 / Philosophy
              </div>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                We're not <span className="italic">gurus</span>.
                We're <em className="not-italic text-acid">traders who teach</em>.
              </h2>
            </div>
            <div className="space-y-10 md:col-span-8">
              <p className="font-display text-2xl leading-snug md:text-3xl">
                "The best traders I've met all do the same three things: they
                cut losses at 1R, they journal every trade, and they stop
                trying to predict — they react."
              </p>
              <div className="flex items-center gap-4 border-t hairline pt-6">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                  A
                </div>
                <div>
                  <div className="font-medium">Akash Verma</div>
                  <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Founder · Head of Desk
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6 border-t hairline pt-10 md:grid-cols-3">
                {[
                  ["Discipline", "over conviction"],
                  ["Process", "over prediction"],
                  ["Community", "over content"],
                ].map(([a, b]) => (
                  <div key={a}>
                    <div className="font-display text-2xl">
                      {a}<span className="text-muted-foreground/40">.</span>
                    </div>
                    <div className="mono mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
                      {b}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="relative overflow-hidden border hairline bg-[color:var(--surface)] p-10 md:p-16">
          <GridLines />
          <div className="relative grid gap-10 md:grid-cols-12">
            <div className="md:col-span-8">
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                § 03 / Enrollment
              </div>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-6xl">
                Cohort 07 closes in <em className="not-italic text-acid">14 days</em>.
              </h2>
              <p className="mt-4 max-w-lg text-muted-foreground">
                100 seats. 32 taken. We cap every cohort to keep the mentor-to-student
                ratio honest.
              </p>
            </div>
            <div className="flex md:col-span-4 md:justify-end md:items-end">
              <Link
                to="/enroll"
                className="group inline-flex items-center gap-3 bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
              >
                Enroll now
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
