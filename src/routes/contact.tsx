import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — 4kash Trading Desk" },
      {
        name: "description",
        content: "Reach the 4kash desk about mentorship, classes, and enrollment.",
      },
      { property: "og:title", content: "Contact — 4kash Trading Desk" },
      { property: "og:description", content: "Reach the 4kash desk." },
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
      toast.success("Message received. We'll respond within a session.");
    }, 700);
  };

  return (
    <div>
      <section className="border-b hairline">
        <div className="mx-auto max-w-[1400px] px-6 pt-20 pb-14">
          <div className="mono text-[10px] uppercase tracking-[0.3em] text-primary">
            § Talk to the desk
          </div>
          <h1 className="mt-6 max-w-4xl font-display text-6xl leading-[0.95] md:text-8xl">
            Open <em className="not-italic text-acid">line</em>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Questions about programs, mentors, or fit — write us. Someone from
            the desk will get back before the next open.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-6 py-16">
        <div className="grid gap-px bg-[color:var(--line)] md:grid-cols-12">
          {/* Details */}
          <div className="bg-background p-8 md:col-span-5">
            <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Channels
            </div>
            <ul className="mt-6 divide-y hairline border-y hairline">
              {[
                { Icon: Mail, l: "Email", v: "hello@4kash.co" },
                { Icon: Phone, l: "Phone", v: "+91 98765 43210" },
                { Icon: MapPin, l: "Studio", v: "Indiranagar, Bengaluru" },
              ].map(({ Icon, l, v }) => (
                <li key={l} className="flex items-center justify-between py-4">
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 text-primary" />
                    <span className="mono text-[10px] uppercase tracking-widest text-muted-foreground">{l}</span>
                  </div>
                  <span className="text-sm font-medium">{v}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">Follow</div>
              <div className="mt-4 flex gap-2">
                {[Instagram, Facebook].map((I, i) => (
                  <a
                    key={i}
                    href="#"
                    className="grid h-10 w-10 place-items-center border hairline text-muted-foreground transition hover:border-primary hover:text-primary"
                  >
                    <I className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-10 border-t hairline pt-6">
              <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">Hours</div>
              <div className="mt-4 space-y-1 mono text-xs">
                <div className="flex justify-between"><span>Mon – Fri</span><span>08:30 – 18:00</span></div>
                <div className="flex justify-between"><span>Sat</span><span>10:00 – 14:00</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Sun</span><span className="text-muted-foreground">Closed</span></div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={onSubmit} className="bg-background p-8 md:col-span-7">
            <div className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Send a message
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Field label="Name" name="name" required maxLength={80} />
              <Field label="Email" name="email" type="email" required maxLength={120} />
              <Field label="Phone" name="phone" type="tel" maxLength={20} />
              <div>
                <label className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Regarding
                </label>
                <select
                  name="topic"
                  defaultValue=""
                  required
                  className="mt-2 w-full appearance-none border-0 border-b-2 border-line bg-transparent px-0 py-2 text-sm outline-none transition focus:border-primary"
                >
                  <option value="" disabled>Choose…</option>
                  <option>Enrollment / Programs</option>
                  <option>Mentorship fit</option>
                  <option>Partnerships</option>
                  <option>Press</option>
                </select>
              </div>
            </div>
            <div className="mt-6">
              <label className="mono text-[10px] uppercase tracking-widest text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                required
                rows={5}
                maxLength={1000}
                className="mt-2 w-full resize-none border-0 border-b-2 border-line bg-transparent px-0 py-2 text-sm outline-none transition focus:border-primary"
              />
            </div>
            <button
              type="submit"
              disabled={sending}
              className="mt-10 group inline-flex items-center gap-2 bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition disabled:opacity-60"
            >
              {sending ? "Sending…" : "Send message"}
              <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </form>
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
