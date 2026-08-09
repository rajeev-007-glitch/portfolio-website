import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { z } from "zod";
import { profile } from "@/lib/portfolio-data";
import { Reveal } from "./Reveal";

const FORMSPREE_ID =
  (import.meta.env["VITE_FORMSPREE_FORM_ID"] as string | undefined) || "xjybybzy";
const ENDPOINT = `https://formspree.io/f/${FORMSPREE_ID}`;

const schema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  company: z.string().trim().max(120).optional(),
  subject: z.string().trim().min(1, "Add a subject or project type").max(150),
  message: z.string().trim().min(10, "A little more detail helps").max(2000),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    const parsed = schema.safeParse(data);

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});

    setStatus("sending");
    setFormError(null);
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...parsed.data, _subject: `Portfolio enquiry: ${parsed.data.subject}` }),
      });
      if (!res.ok) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setFormError("Something went wrong sending that. Please email me directly instead.");
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <div className="grid-field pointer-events-none absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_100%,black,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
                <span className="mono-label text-primary/90">contact</span>
              </div>
              <h2 className="mt-4 text-3xl leading-[1.1] font-semibold sm:text-4xl">
                Have an infrastructure problem
                <br />
                <span className="text-signal">worth solving?</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                Platform builds, Kubernetes migrations, observability cost problems or internal tooling — tell me what you&apos;re
                dealing with.
              </p>

              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-md border border-border bg-surface/60 px-4 py-3 text-sm transition-colors hover:border-primary/40 hover:text-primary"
              >
                <Mail className="size-4" aria-hidden="true" />
                {profile.email}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="panel p-5 sm:p-7">
              {status === "sent" ? (
                <div className="flex min-h-[22rem] flex-col items-center justify-center text-center">
                  <span className="inline-flex size-14 items-center justify-center rounded-full border border-primary/40 bg-primary/12 text-primary">
                    <CheckCircle2 className="size-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-semibold">Message sent</h3>
                  <p className="mt-2 max-w-xs text-sm text-muted-foreground">
                    Thanks for reaching out — I&apos;ll get back to you at the email you provided.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm text-primary underline-offset-4 hover:underline"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field name="name" label="Name" error={errors.name} />
                    <Field name="email" label="Email" type="email" error={errors.email} />
                  </div>
                  <Field name="company" label="Company / Organization" optional error={errors.company} />
                  <Field name="subject" label="Subject / Project type" error={errors.subject} />
                  <div>
                    <Label name="message" label="Message" />
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={2000}
                      aria-invalid={!!errors.message}
                      className="mt-2 w-full resize-none rounded-md border border-input bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary/60"
                    />
                    {errors.message ? <p className="mt-1.5 text-xs text-destructive">{errors.message}</p> : null}
                  </div>

                  {formError ? (
                    <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-xs leading-relaxed text-foreground/90">
                      {formError}
                    </p>
                  ) : null}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-70 sm:w-auto"
                  >
                    {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : null}
                    {status === "sending" ? "Sending" : "Send message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Label({ name, label, optional }: { name: string; label: string; optional?: boolean | undefined }) {
  return (
    <label htmlFor={name} className="mono-label block">
      {label}
      {optional ? <span className="ml-1.5 normal-case opacity-60">(optional)</span> : null}
    </label>
  );
}

function Field({
  name,
  label,
  type = "text",
  optional,
  error,
}: {
  name: string;
  label: string;
  type?: string | undefined;
  optional?: boolean | undefined;
  error?: string | undefined;
}) {
  return (
    <div>
      <Label name={name} label={label} optional={optional} />
      <input
        id={name}
        name={name}
        type={type}
        maxLength={255}
        aria-invalid={!!error}
        className="mt-2 w-full rounded-md border border-input bg-background/60 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-primary/60"
      />
      {error ? <p className="mt-1.5 text-xs text-destructive">{error}</p> : null}
    </div>
  );
}