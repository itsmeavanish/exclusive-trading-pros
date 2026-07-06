import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, Send } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact 4kash — Get in Touch" },
      {
        name: "description",
        content:
          "Questions about our trading programs? Reach the 4kash team by email, phone, or the contact form.",
      },
      { property: "og:title", content: "Contact 4kash" },
      {
        property: "og:description",
        content: "Reach the 4kash team about mentorship, classes, and enrollment.",
      },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Message received. We'll be in touch shortly.");
    }, 700);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gradient-gold">
        Contact
      </p>
      <h1 className="mt-3 font-display text-4xl md:text-5xl">
        Let's <span className="text-gradient-gold">talk</span>.
      </h1>
      <p className="mt-4 max-w-xl text-muted-foreground">
        Whether you're new to trading or looking to sharpen your edge, the
        4kash team is one message away.
      </p>

      <div className="mt-12 grid gap-8 md:grid-cols-5">
        <div className="space-y-4 md:col-span-2">
          {[
            { Icon: Mail, label: "Email", value: "hello@4kash.co" },
            { Icon: Phone, label: "Phone", value: "+91 98765 43210" },
            { Icon: MapPin, label: "Studio", value: "Indiranagar, Bengaluru" },
          ].map(({ Icon, label, value }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-border/70 bg-card p-5"
            >
              <div className="grid h-10 w-10 place-items-center rounded-xl border border-[color:var(--gold)]/40 bg-background">
                <Icon className="h-4 w-4 text-[color:var(--gold)]" />
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-widest text-muted-foreground">
                  {label}
                </div>
                <div className="mt-1 text-sm font-medium">{value}</div>
              </div>
            </div>
          ))}
          <div className="flex gap-3 pt-2">
            <a
              href="#"
              aria-label="Instagram"
              className="grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-card text-muted-foreground transition hover:border-[color:var(--gold)]/50 hover:text-[color:var(--gold)]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="grid h-10 w-10 place-items-center rounded-full border border-border/70 bg-card text-muted-foreground transition hover:border-[color:var(--gold)]/50 hover:text-[color:var(--gold)]"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="space-y-4 rounded-2xl border border-border/70 bg-card p-6 md:col-span-3"
        >
          <Field label="Full name" name="name" required maxLength={80} />
          <Field label="Email" name="email" type="email" required maxLength={120} />
          <Field label="Subject" name="subject" maxLength={120} />
          <div>
            <label className="text-[11px] uppercase tracking-widest text-muted-foreground">
              Message
            </label>
            <textarea
              name="message"
              required
              rows={5}
              maxLength={1000}
              className="mt-2 w-full resize-none rounded-lg border border-input bg-background/60 px-3 py-2.5 text-sm outline-none transition focus:border-[color:var(--gold)]/60 focus:ring-2 focus:ring-[color:var(--gold)]/20"
            />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-gold)] transition disabled:opacity-60"
          >
            {sending ? "Sending..." : "Send message"} <Send className="h-4 w-4" />
          </button>
        </form>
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
