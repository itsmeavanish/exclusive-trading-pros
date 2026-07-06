import { createFileRoute, Link } from "@tanstack/react-router";
import { Target, Compass, Award } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About 4kash — Our Story & Mission" },
      {
        name: "description",
        content:
          "Meet 4kash — a trading collective built to demystify the markets through disciplined mentorship and battle-tested strategies.",
      },
      { property: "og:title", content: "About 4kash" },
      {
        property: "og:description",
        content:
          "Our story, mission, and the philosophy that shapes every 4kash mentorship.",
      },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gradient-gold">
        About
      </p>
      <h1 className="mt-3 font-display text-4xl md:text-6xl">
        We built <span className="text-gradient-gold">4kash</span> for the
        serious trader.
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
        4kash is a boutique trading education house founded on a simple belief:
        the markets reward discipline, not noise. What began as a small group
        of professional traders sharing setups has grown into a curated
        mentorship program guiding thousands of students through the equity,
        options and derivatives markets.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        We don't sell shortcuts. We teach a framework — risk-first, evidence-
        based, and repeatable — that you can build a career around.
      </p>

      <div className="mt-16 grid gap-5 md:grid-cols-3">
        {[
          {
            Icon: Target,
            title: "Mission",
            body: "Turn ambitious learners into consistently profitable, risk-aware traders.",
          },
          {
            Icon: Compass,
            title: "Approach",
            body: "Live mentorship, real trades, and structured playbooks — no fluff, no theory-only lectures.",
          },
          {
            Icon: Award,
            title: "Standard",
            body: "Small cohorts, senior mentors, and lifetime access to our private strategy library.",
          },
        ].map(({ Icon, title, body }) => (
          <div
            key={title}
            className="rounded-2xl border border-border/70 bg-card p-6"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl border border-[color:var(--gold)]/40 bg-background">
              <Icon className="h-5 w-5 text-[color:var(--gold)]" />
            </div>
            <h3 className="mt-5 font-display text-xl">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {body}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-16 rounded-2xl border border-[color:var(--gold)]/30 bg-card p-8 text-center">
        <h2 className="font-display text-2xl md:text-3xl">
          Learn from traders who trade for a living.
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground">
          Every mentor at 4kash actively trades their own capital. What they
          teach in class is what they execute at the open.
        </p>
        <Link
          to="/enroll"
          className="mt-6 inline-flex rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground"
        >
          Enroll with us
        </Link>
      </div>
    </div>
  );
}
