import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — 4kash Trading Desk" },
      {
        name: "description",
        content:
          "4kash is a private trading desk teaching operators how to read order flow, structure risk and trade for a living.",
      },
      { property: "og:title", content: "About — 4kash Trading Desk" },
      {
        property: "og:description",
        content:
          "A trading desk that teaches — the philosophy, the mentors, the method.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div>
      {/* HERO */}
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-16">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
            § 01 / The Desk
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl">
            Built by traders who <em className="not-italic text-acid">still show up at 9:15</em>.
          </h1>
          <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
            4kash started as a group chat between four working traders in
            Bengaluru who were tired of the guru economy. Six years and 2,400
            students later, we're still small, still opinionated, and still on
            the desk every morning.
          </p>
        </div>
      </section>

      {/* MANIFESTO / NUMBERED */}
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
                § 02 / Manifesto
              </div>
              <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
                What we <em className="not-italic text-acid">believe</em>.
              </h2>
            </div>
            <div className="md:col-span-8">
              <ol className="divide-y hairline border-y hairline">
                {[
                  {
                    n: "01",
                    t: "The market is a discovery process, not a prediction game.",
                    d: "Every trade is a hypothesis with a stop attached. Nothing more.",
                  },
                  {
                    n: "02",
                    t: "Risk is the only thing you fully control.",
                    d: "Position sizing decides your career. Not entries.",
                  },
                  {
                    n: "03",
                    t: "A journal beats a subscription.",
                    d: "You get better by studying your own trades — not someone else's calls.",
                  },
                  {
                    n: "04",
                    t: "Community over content.",
                    d: "You'll learn more from four honest peers than from four hundred YouTube videos.",
                  },
                  {
                    n: "05",
                    t: "Small edges, compounded, are enough.",
                    d: "We don't chase 10x months. We build 20-year careers.",
                  },
                ].map((item) => (
                  <li key={item.n} className="grid grid-cols-12 gap-6 py-8">
                    <div className="col-span-2 mono text-sm text-primary">§ {item.n}</div>
                    <div className="col-span-10">
                      <h3 className="font-display text-2xl md:text-3xl">{item.t}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{item.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* MENTORS */}
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-20">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
            § 03 / The Mentors
          </div>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-6xl">
            Every mentor <em className="not-italic text-acid">trades their own capital</em>.
          </h2>

          <div className="mt-14 grid gap-px bg-[color:var(--line)] md:grid-cols-3">
            {[
              { i: "A", n: "Akash Verma", r: "Head of Desk", y: "12 yrs", f: "Equity · Options" },
              { i: "R", n: "Riya Menon", r: "Options Lead", y: "8 yrs", f: "Volatility · Spreads" },
              { i: "S", n: "Siddharth Rao", r: "Systems", y: "10 yrs", f: "Quant · Backtest" },
            ].map((m) => (
              <div key={m.n} className="bg-background p-8">
                <div className="grid h-14 w-14 place-items-center bg-primary font-display text-xl font-bold text-primary-foreground">
                  {m.i}
                </div>
                <div className="mt-6 font-display text-2xl">{m.n}</div>
                <div className="mono mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">{m.r}</div>
                <div className="mt-6 flex items-center justify-between border-t hairline pt-4 mono text-xs">
                  <span className="text-muted-foreground">{m.y}</span>
                  <span>{m.f}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1400px] px-6 py-24">
        <div className="border hairline bg-[color:var(--surface)] p-10 md:p-14">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="max-w-xl font-display text-4xl leading-tight md:text-5xl">
              Come sit at the <em className="not-italic text-acid">desk</em>.
            </h2>
            <Link
              to="/enroll"
              className="group inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground"
            >
              See enrollment
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
