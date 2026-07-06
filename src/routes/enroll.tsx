import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Lock, Check } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/enroll")({
  head: () => ({
    meta: [
      { title: "Enroll — 4kash Trading Desk" },
      {
        name: "description",
        content: "Reserve your seat in the next 4kash cohort. Foundation, Pro Trader and Inner Circle mentorships.",
      },
      { property: "og:title", content: "Enroll — 4kash Trading Desk" },
      { property: "og:description", content: "Pick a program. Reserve your seat." },
    ],
  }),
  component: Enroll,
});

type PlanId = "foundation" | "pro" | "circle";

const PLANS: {
  id: PlanId;
  n: string;
  code: string;
  tag: string;
  price: number;
  duration: string;
  perks: string[];
  featured?: boolean;
}[] = [
  {
    id: "foundation",
    n: "Foundation",
    code: "FDN·6W",
    tag: "For those entering the markets",
    price: 9999,
    duration: "6-week cohort",
    perks: [
      "12 live online sessions",
      "Charting & technical basics",
      "Risk framework starter kit",
      "Community access · 6 months",
      "Recordings · 3 months",
    ],
  },
  {
    id: "pro",
    n: "Pro Trader",
    code: "PRO·12W",
    tag: "For active traders building an edge",
    price: 24999,
    duration: "3-month program",
    featured: true,
    perks: [
      "Everything in Foundation",
      "Options & derivatives playbooks",
      "Weekly live trading floor",
      "Trade-journal reviews",
      "1 × 1:1 strategy call",
      "Lifetime recordings",
    ],
  },
  {
    id: "circle",
    n: "Inner Circle",
    code: "CIR·24W",
    tag: "Exclusive · limited to 20 seats",
    price: 59999,
    duration: "6-month mentorship",
    perks: [
      "Everything in Pro Trader",
      "4 × 1:1 mentorship calls",
      "Direct chat with head mentor",
      "Portfolio & psychology reviews",
      "Priority seat in future cohorts",
    ],
  },
];

const formSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z.string().trim().min(7, "Enter a valid phone").max(20).regex(/^[+()\d\s-]+$/, "Digits only"),
  city: z.string().trim().min(2).max(80),
  experience: z.string().min(1, "Select experience"),
  notes: z.string().trim().max(500).optional(),
});

const inr = (n: number) => "₹" + n.toLocaleString("en-IN");

function Enroll() {
  const [selected, setSelected] = useState<PlanId>("pro");
  const [submitting, setSubmitting] = useState(false);
  const plan = PLANS.find((p) => p.id === selected)!;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const raw = Object.fromEntries(new FormData(e.currentTarget).entries());
    const parsed = formSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    // Razorpay integration placeholder — wire keys via Lovable Cloud later.
    setTimeout(() => {
      setSubmitting(false);
      toast.success(`Enrollment for ${plan.n} received. Redirecting to Razorpay…`);
    }, 900);
  };

  return (
    <div>
      {/* HERO */}
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-14">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[color:var(--bull)] [animation:pulse_1.8s_ease-in-out_infinite]" />
            <span className="mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              Cohort 07 · 32 / 100 seats filled
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[0.95] md:text-8xl">
            Pick a <em className="not-italic text-acid">seat</em>.
          </h1>
        </div>
      </section>

      {/* PLANS */}
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 py-16">
          <div className="grid gap-px bg-[color:var(--line)] md:grid-cols-3">
            {PLANS.map((p) => {
              const isSel = selected === p.id;
              return (
                <button
                  type="button"
                  key={p.id}
                  onClick={() => setSelected(p.id)}
                  className={`group relative bg-background p-8 text-left transition ${
                    isSel ? "ring-2 ring-primary ring-inset z-10" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="mono text-[10px] uppercase tracking-widest text-primary">
                      {p.code}
                    </div>
                    {p.featured && (
                      <div className="mono bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
                        Popular
                      </div>
                    )}
                  </div>
                  <h3 className="mt-6 font-display text-4xl">{p.n}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.tag}</p>

                  <div className="mt-8 flex items-baseline gap-2 border-t hairline pt-6">
                    <span className="font-display text-5xl">{inr(p.price)}</span>
                    <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      / {p.duration}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {p.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2.5 text-sm text-foreground/90">
                        <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-primary" />
                        {perk}
                      </li>
                    ))}
                  </ul>

                  <div
                    className={`mono mt-8 inline-flex items-center gap-2 border-b-2 pb-1 text-[10px] uppercase tracking-widest transition ${
                      isSel ? "border-primary text-primary" : "border-transparent text-muted-foreground"
                    }`}
                  >
                    {isSel ? "Selected →" : "Select this seat"}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM + SUMMARY */}
      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-px bg-[color:var(--line)] md:grid-cols-12">
          <form onSubmit={onSubmit} className="bg-background p-8 md:col-span-8">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
              § Applicant
            </div>
            <h2 className="mt-4 font-display text-3xl md:text-4xl">Your details</h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Field label="Full name" name="name" required maxLength={80} />
              <Field label="Email" name="email" type="email" required maxLength={120} />
              <Field label="Phone" name="phone" type="tel" required maxLength={20} />
              <Field label="City" name="city" required maxLength={80} />
            </div>

            <div className="mt-6">
              <label className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Trading experience
              </label>
              <select
                name="experience"
                required
                defaultValue=""
                className="mt-2 w-full appearance-none border-0 border-b-2 border-line bg-transparent px-0 py-2 text-sm outline-none transition focus:border-primary"
              >
                <option value="" disabled>Select…</option>
                <option value="new">Brand new to trading</option>
                <option value="basic">Some basics, no consistency</option>
                <option value="intermediate">1–3 years, growing</option>
                <option value="advanced">Advanced, want an edge</option>
              </select>
            </div>

            <div className="mt-6">
              <label className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Anything we should know? (optional)
              </label>
              <textarea
                name="notes"
                rows={3}
                maxLength={500}
                className="mt-2 w-full resize-none border-0 border-b-2 border-line bg-transparent px-0 py-2 text-sm outline-none transition focus:border-primary"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-10 group inline-flex w-full items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition disabled:opacity-60"
            >
              <Lock className="h-4 w-4" />
              {submitting ? "Processing…" : `Pay ${inr(plan.price)} · Razorpay`}
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
            <p className="mono mt-3 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
              Secured by Razorpay · UPI · Cards · Netbanking
            </p>
          </form>

          {/* Summary */}
          <aside className="bg-[color:var(--surface)] p-8 md:col-span-4">
            <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
              § Order · {plan.code}
            </div>
            <h3 className="mt-4 font-display text-3xl">{plan.n}</h3>
            <p className="mono mt-1 text-[10px] uppercase tracking-widest text-muted-foreground">
              {plan.duration}
            </p>

            <div className="my-8 border-t hairline" />

            <ul className="space-y-3 text-sm">
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">Program fee</span>
                <span className="mono">{inr(plan.price)}</span>
              </li>
              <li className="flex items-center justify-between">
                <span className="text-muted-foreground">GST (18%)</span>
                <span className="mono text-muted-foreground">Included</span>
              </li>
            </ul>

            <div className="mt-8 flex items-baseline justify-between border-t hairline pt-6">
              <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground">Total due</span>
              <span className="font-display text-4xl text-acid">{inr(plan.price)}</span>
            </div>

            <ul className="mt-8 space-y-2 mono text-[11px] text-muted-foreground">
              <li>· 7-day refund from cohort start</li>
              <li>· Lifetime community access</li>
              <li>· Certificate on completion</li>
            </ul>
          </aside>
        </div>
      </section>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  maxLength,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  maxLength?: number;
}) {
  return (
    <div>
      <label className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full border-0 border-b-2 border-line bg-transparent px-0 py-2 text-sm outline-none transition focus:border-primary"
      />
    </div>
  );
}
