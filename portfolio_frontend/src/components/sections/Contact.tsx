import { useEffect, useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { profile } from "../../data/portfolio";
import type { ContactResult } from "../../hooks/useStreamlit";
import { GitHubIcon, LinkedInIcon } from "../ui/Icons";
import { Reveal, Section, btn } from "../ui/primitives";

type Field = "name" | "email" | "subject" | "message";
type Form = Record<Field | "website", string>;
type Status = { kind: "idle" | "sending" } | { kind: "ok" | "error"; message: string };
const EMPTY: Form = { name: "", email: "", subject: "", message: "", website: "" };

function validate(f: Form) {
  const e: Partial<Record<Field, string>> = {};
  if (!f.name.trim()) e.name = "Enter your name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.trim())) e.email = "Enter a valid email address.";
  if (!f.subject.trim()) e.subject = "Add a subject.";
  if (f.message.trim().length < 10) e.message = "Write at least 10 characters.";
  return e;
}
const uid = () => (crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`);

export default function Contact({ result, send }: { result: ContactResult; send: (v: unknown) => void }) {
  const [form, setForm] = useState<Form>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const pending = useRef<string | null>(null);

  useEffect(() => {
    if (!result || result.id !== pending.current) return;
    pending.current = null;
    setStatus({ kind: result.ok ? "ok" : "error", message: result.message });
    if (result.ok) setForm(EMPTY);
  }, [result]);

  useEffect(() => {
    if (status.kind !== "sending") return;
    const t = setTimeout(() => {
      if (!pending.current) return;
      pending.current = null;
      setStatus({ kind: "error", message: "No response from the server. Try again, or use the email link." });
    }, 25000);
    return () => clearTimeout(t);
  }, [status.kind]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length) return;
    const id = uid();
    pending.current = id;
    setStatus({ kind: "sending" });
    send({ type: "contact", id, payload: form });
  };

  const field = (name: Field, label: string, type = "text") => (
    <label className="block">
      <span className="text-sm text-muted">{label}</span>
      {name === "message" ? (
        <textarea rows={5} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} aria-invalid={!!errors[name]}
          className="mt-2 w-full resize-y rounded-xl border border-line bg-bg2 px-4 py-3 outline-none transition-colors focus:border-blue aria-[invalid=true]:border-red-400/70" />
      ) : (
        <input type={type} value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })} aria-invalid={!!errors[name]}
          autoComplete={name === "subject" ? "off" : name}
          className="mt-2 w-full rounded-xl border border-line bg-bg2 px-4 py-3 outline-none transition-colors focus:border-blue aria-[invalid=true]:border-red-400/70" />
      )}
      {errors[name] && <span className="mt-1.5 block text-sm text-red-300">{errors[name]}</span>}
    </label>
  );

  const channels = [
    profile.email && { href: `mailto:${profile.email}`, label: profile.email, icon: <Mail className="size-5" /> },
    { href: profile.github, label: "github.com/Namyashah", icon: <GitHubIcon /> },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", icon: <LinkedInIcon /> },
  ].filter(Boolean) as { href: string; label: string; icon: JSX.Element }[];

  return (
    <Section id="contact" title="Let's build something" intro="Open to roles, collaborations and conversations about AI, ML and data.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
        <Reveal className="space-y-3">
          {channels.map((c) => (
            <a key={c.href} href={c.href} target={c.href.startsWith("mailto") ? undefined : "_blank"} rel="noopener noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-line p-5 transition-colors hover:border-cyan/50 hover:text-cyan">
              {c.icon}<span className="truncate">{c.label}</span>
            </a>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-5 rounded-2xl p-6 md:p-8">
            <div className="grid gap-5 sm:grid-cols-2">{field("name", "Name")}{field("email", "Email", "email")}</div>
            {field("subject", "Subject")}
            {field("message", "Message")}
            <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })} />
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status.kind === "sending"} className={`${btn.primary} disabled:opacity-60`}>
                {status.kind === "sending" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                {status.kind === "sending" ? "Sending…" : "Send message"}
              </button>
              <div aria-live="polite" className="text-sm">
                {status.kind === "ok" && <span className="inline-flex items-center gap-2 text-emerald-300"><CheckCircle2 className="size-4" />{status.message}</span>}
                {status.kind === "error" && <span className="inline-flex items-center gap-2 text-red-300"><AlertCircle className="size-4" />{status.message}</span>}
              </div>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
