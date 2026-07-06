import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Lock, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { z } from "zod";

export const Route = createFileRoute("/enroll")({
  head: () => ({
    meta: [
      { title: "Enroll with 4kash — Choose Your Trading Program" },
      {
        name: "description",
        content:
          "Reserve your seat in the next 4kash cohort. Foundation, Pro Trader and Inner Circle mentorships available.",
      },
      { property: "og:title", content: "Enroll with 4kash" },
      {
        property: "og:description",
        content:
          "Choose a mentorship program and secure your seat with a Razorpay checkout.",
      },
    ],
  }),
  component: Enroll,
});

type PlanId = "foundation" | "pro" | "circle";

const PLANS: {
  id: PlanId;
  name: string;
  tagline: string;
  price: number;
  duration: string;
  featured?: boolean;
  perks: string[];
}[] = [
  {
    id: "foundation",
    name: "Foundation",
    tagline: "For beginners entering the markets",
    price: 9999,
    duration: "6-week cohort",
    perks: [
      "Live online classes (12 sessions)",
      "Charting & technical analysis basics",
      "Risk & position sizing framework",
      "Private student community",
      "Recording access for 3 months",
    ],
  },
  {
    id: "pro",
    name: "Pro Trader",
    tagline: "For active traders seeking real edge",
    price: 24999,
    duration: "3-month program",
    featured: true,
    perks: [
      "Everything in Foundation",
      "Options & derivatives playbooks",
      "Weekly live trading floor sessions",
      "Trade journal review by mentors",
      "1 × 1:1 strategy call",
      "Lifetime recording access",
    ],
  },
  {
    id: "circle",
    name: "Inner Circle",
    tagline: "Exclusive mentorship, limited seats",
    price: 59999,
    duration: "6-month mentorship",
    perks: [
      "Everything in Pro Trader",
      "4 × 1:1 mentorship calls",
      "Direct chat with head mentor",
      "Portfolio & psychology reviews",
      "Priority seat in all future cohorts",
    ],
  },
];

const formSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80),
  email: z.string().trim().email("Enter a valid email").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone")
    .max(20)
    .regex(/^[+()\d\s-]+$/, "Digits only"),
  city: z.string().trim().min(2).max(80),
  experience: z.string().min(1, "Select experience"),
  notes: z.string().trim().max(500).optional(),
});

function inr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function Enroll() {
  const [selected, setSelected] = useState<PlanId>("pro");
  const [submitting, setSubmitting] = useState(false);
  const plan = PLANS.find((p) => p.id === selected)!;

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const raw = Object.fromEntries(formData.entries());
    const parsed = formSchema.safeParse(raw);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    // Razorpay integration placeholder — wire keys via Lovable Cloud later.
    setTimeout(() => {
      setSubmitting(false);
      toast.success(
        `Enrollment received for ${plan.name}. Redirecting to secure Razorpay checkout…`,
      );
    }, 900);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 text-[color:var(--gold)]" />
          Cohort seats fill up fast
        </div>
        <h1 className="mt-6 font-display text-4xl md:text-6xl">
          Enroll with <span className="text-gradient-gold">4kash</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Pick a program, fill in your details, and secure your seat with a
          Razorpay checkout.
        </p>
      </div>

      {/* PLANS */}
      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {PLANS.map((p) => {
          const isSelected = selected === p.id;
          return (
            <button
              type="button"
              key={p.id}
              onClick={() => setSelected(p.id)}
              className={`group relative overflow-hidden rounded-2xl border p-6 text-left transition ${
                isSelected
                  ? "border-[color:var(--gold)] bg-card shadow-[var(--shadow-gold)]"
                  : "border-border/70 bg-card hover:border-[color:var(--gold)]/50"
              }`}
            >
              {p.featured && (
                <div className="absolute right-4 top-4 rounded-full bg-gold-gradient px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-primary-foreground">
                  Most Popular
                </div>
              )}
              <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                {p.duration}
              </div>
              <h3 className="mt-2 font-display text-2xl">{p.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl text-gradient-gold">
                  {inr(p.price)}
                </span>
              </div>
              <ul className="mt-5 space-y-2">
                {p.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2 text-sm text-foreground/85">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-[color:var(--gold)]" />
                    {perk}
                  </li>
                ))}
              </ul>
              <div
                className={`mt-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium ${
                  isSelected
                    ? "bg-gold-gradient text-primary-foreground"
                    : "border border-border text-muted-foreground"
                }`}
              >
                {isSelected ? "Selected" : "Select plan"}
              </div>
            </button>
          );
        })}
      </div>

      {/* FORM */}
      <div className="mt-14 grid gap-8 md:grid-cols-5">
        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-border/70 bg-card p-6 md:col-span-3"
        >
          <h2 className="font-display text-2xl">Your details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" required maxLength={80} />
            <Field label="Email" name="email" type="email" required maxLength={120} />
            <Field label="Phone" name="phone" type="tel" required maxLength={20} />
            <Field label="City" name="city" required maxLength={80} />
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Trading experience
            </label>
            <select
              name="experience"
              required
              defaultValue=""
              className="mt-2 w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--gold)]/60 focus:ring-2 focus:ring-[color:var(--gold)]/20"
            >
              <option value="" disabled>
                Select…
              </option>
              <option value="new">Brand new to trading</option>
              <option value="basic">Some basics, no consistency</option>
              <option value="intermediate">1–3 years, growing</option>
              <option value="advanced">Advanced, want an edge</option>
            </select>
          </div>
          <div>
            <label className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Anything we should know? (optional)
            </label>
            <textarea
              name="notes"
              rows={3}
              maxLength={500}
              className="mt-2 w-full resize-none rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--gold)]/60 focus:ring-2 focus:ring-[color:var(--gold)]/20"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-gold)] transition disabled:opacity-60"
          >
            <Lock className="h-4 w-4" />
            {submitting
              ? "Processing…"
              : `Pay ${inr(plan.price)} via Razorpay`}
          </button>
          <p className="text-center text-[11px] text-muted-foreground">
            Secured by Razorpay · UPI, Cards, Netbanking supported
          </p>
        </form>

        {/* Summary */}
        <aside className="rounded-2xl border border-[color:var(--gold)]/30 bg-card p-6 md:col-span-2">
          <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
            Order summary
          </div>
          <h3 className="mt-2 font-display text-2xl">{plan.name}</h3>
          <p className="text-sm text-muted-foreground">{plan.duration}</p>
          <div className="my-6 h-px bg-border" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Program fee</span>
            <span>{inr(plan.price)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">GST (18%)</span>
            <span>Included</span>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-border pt-6">
            <span className="text-sm text-muted-foreground">Total due</span>
            <span className="font-display text-2xl text-gradient-gold">
              {inr(plan.price)}
            </span>
          </div>
          <div className="mt-6 space-y-2 text-xs text-muted-foreground">
            <p>· Refundable within 7 days of cohort start</p>
            <p>· Lifetime access to community</p>
            <p>· Certificate on completion</p>
          </div>
        </aside>
      </div>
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
      <label className="text-[11px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        maxLength={maxLength}
        className="mt-2 w-full rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--gold)]/60 focus:ring-2 focus:ring-[color:var(--gold)]/20"
      />
    </div>
  );
}
