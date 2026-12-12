"use client";

import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CircleCheck, LoaderCircle, Mail, Send } from "lucide-react";
import { WhatsappIcon } from "@/components/ui/BrandIcons";
import { useRef, useState, type FormEvent } from "react";
import { LIMITS, validateContact, type ContactErrors } from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

const field =
  "peer w-full rounded-xl border bg-surface px-4 pb-2.5 pt-6 text-[0.95rem] text-fg outline-none transition-[border-color,box-shadow,background-color] placeholder:text-transparent focus:bg-surface-strong focus:shadow-[0_0_0_4px_rgb(109_139_255/0.15)]";
const label =
  "pointer-events-none absolute left-4 top-4 origin-left text-sm text-subtle transition-all peer-focus:top-2 peer-focus:text-[0.7rem] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[0.7rem]";

/**
 * With `direct`, the message is handed to WhatsApp or the visitor's email app
 * (works on static hosting with no server). Without it, it posts to /api/contact.
 */
export function ContactForm({ direct }: { direct?: { email: string; whatsapp: string } }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<ContactErrors>({});
  const startedAt = useRef<number>(0);

  function markStart() {
    if (!startedAt.current) startedAt.current = Date.now();
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const values = Object.fromEntries(fd.entries()) as Record<string, string>;
    const { errors: errs } = validateContact(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`);
      first?.focus();
      return;
    }
    if (direct) {
      const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email" ? "email" : "whatsapp";
      const text = `Hi Zahid,\n\n${values.message}\n\n— ${values.name} (${values.email})`;
      const url =
        via === "email"
          ? `mailto:${direct.email}?subject=${encodeURIComponent(values.subject || "Hello from your portfolio")}&body=${encodeURIComponent(text)}`
          : `${direct.whatsapp}?text=${encodeURIComponent(`*${values.subject || "Hello from your portfolio"}*\n\n${text}`)}`;
      window.open(url, via === "email" ? "_self" : "_blank", "noopener");
      setStatus({ kind: "sent" });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, startedAt: startedAt.current || Date.now() }),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; errors?: ContactErrors };
      if (res.ok && json.ok) {
        setStatus({ kind: "sent" });
        form.reset();
        startedAt.current = 0;
      } else {
        if (json.errors) setErrors(json.errors);
        setStatus({ kind: "error", message: json.error || "Please check the highlighted fields." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error — please check your connection and try again." });
    }
  }

  const err = (k: keyof ContactErrors) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-1.5 flex items-center gap-1 text-xs text-rose-400">
        <CircleAlert className="size-3.5" /> {errors[k]}
      </p>
    ) : null;
  const border = (k: keyof ContactErrors) => (errors[k] ? "border-rose-400/60" : "border-line focus:border-[color-mix(in_oklab,var(--accent)_60%,transparent)]");

  return (
    <form onSubmit={onSubmit} onFocus={markStart} noValidate className="card relative space-y-4 p-6 sm:p-8" aria-describedby="form-status">
      {/* Honeypot — hidden from people and screen readers */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <div className="relative">
            <input id="name" name="name" placeholder="Name" autoComplete="name" maxLength={LIMITS.name} className={cn(field, border("name"))} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} />
            <label htmlFor="name" className={label}>Name</label>
          </div>
          {err("name")}
        </div>
        <div>
          <div className="relative">
            <input id="email" name="email" type="email" placeholder="Email" autoComplete="email" maxLength={LIMITS.email} className={cn(field, border("email"))} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} />
            <label htmlFor="email" className={label}>Email</label>
          </div>
          {err("email")}
        </div>
      </div>
      <div>
        <div className="relative">
          <input id="subject" name="subject" placeholder="Subject" maxLength={LIMITS.subject} className={cn(field, border("subject"))} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? "subject-error" : undefined} />
          <label htmlFor="subject" className={label}>Subject</label>
        </div>
        {err("subject")}
      </div>
      <div>
        <div className="relative">
          <textarea id="message" name="message" placeholder="Message" rows={6} maxLength={LIMITS.message} className={cn(field, "resize-y", border("message"))} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
          <label htmlFor="message" className={label}>Message</label>
        </div>
        {err("message")}
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
        <div id="form-status" aria-live="polite" className="min-h-6 text-sm">
          <AnimatePresence mode="wait">
            {status.kind === "sent" && (
              <motion.p key="ok" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-center gap-2 text-emerald-400 light:text-emerald-700">
                <CircleCheck className="size-4" /> {direct ? "Opening your message — just press send there." : "Thanks — your message was sent. I'll get back to you soon."}
              </motion.p>
            )}
            {status.kind === "error" && (
              <motion.p key="err" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex items-start gap-2 text-rose-400">
                <CircleAlert className="mt-0.5 size-4 shrink-0" /> {status.message}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        {direct ? (
          <div className="flex shrink-0 flex-col gap-2 xs:flex-row">
            <button type="submit" value="whatsapp" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#25d366,#128c7e)] px-6 font-medium text-white shadow-[0_8px_30px_-8px_rgb(37_211_102/0.6)] transition-all hover:-translate-y-0.5">
              <WhatsappIcon className="size-4" /> Send on WhatsApp
            </button>
            <button type="submit" value="email" className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] px-6 font-medium text-white shadow-[0_8px_30px_-8px_var(--glow)] transition-all hover:-translate-y-0.5">
              <Mail className="size-4" /> Send by email
            </button>
          </div>
        ) : (
          <button
          type="submit"
          disabled={status.kind === "sending"}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--accent),var(--accent-2))] px-6 font-medium text-white shadow-[0_8px_30px_-8px_var(--glow)] transition-all hover:-translate-y-0.5 disabled:opacity-70"
        >
          {status.kind === "sending" ? (
            <>
              <LoaderCircle className="size-4 animate-spin" /> Sending…
            </>
          ) : (
            <>
              Send message <Send className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </>
          )}
        </button>
        )}
      </div>
    </form>
  );
}
