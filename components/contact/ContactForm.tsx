"use client";

import { useState } from "react";
import { ArrowRight, Loader2, Send } from "lucide-react";

const topics = [
  "New product / MVP",
  "Platform rebuild",
  "Design system",
  "AI integration",
  "Other",
] as const;

type Topic = (typeof topics)[number];

const inputClass =
  "w-full rounded-xl bg-black/50 border border-white/10 px-4 py-3.5 text-sm text-white placeholder:text-white/25 outline-none transition-all focus:border-[#2F6BFF] focus:shadow-[0_0_0_3px_rgba(47,107,255,0.15)]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<Topic>("New product / MVP");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [err, setErr] = useState<string | null>(null);

  function onFieldChange() {
    if (status === "ok" || status === "err") setStatus("idle");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setStatus("loading");

    const body = `[${topic}]\n\n${message.trim()}`;

    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message: body }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setErr(data.error || "Something went wrong");
        setStatus("err");
        return;
      }
      setStatus("ok");
      setName("");
      setEmail("");
      setTopic("New product / MVP");
      setMessage("");
    } catch {
      setErr("Network error");
      setStatus("err");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 sm:p-8 shadow-[0_0_80px_rgba(47,107,255,0.1)]"
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,_rgba(47,107,255,0.35),_transparent_65%)] blur-3xl" />

      <div className="relative space-y-6">
        <div>
          <p className="text-xs uppercase tracking-widest text-white/40">Start a conversation</p>
          <h2 className="mt-2 text-xl font-bold text-white">Tell us what you&apos;re building</h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/45">
              Name
            </label>
            <input
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                onFieldChange();
              }}
              placeholder="Your name"
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/45">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                onFieldChange();
              }}
              placeholder="you@company.com"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-3 block text-xs font-medium uppercase tracking-wider text-white/45">
            Project type
          </label>
          <div className="flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setTopic(t);
                  onFieldChange();
                }}
                className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition-all ${
                  topic === t
                    ? "border-[#2F6BFF] bg-[#2F6BFF]/20 text-white shadow-[0_0_20px_rgba(47,107,255,0.2)]"
                    : "border-white/10 bg-black/30 text-white/50 hover:border-white/25 hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-white/45">
            Message
          </label>
          <textarea
            required
            rows={6}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              onFieldChange();
            }}
            placeholder="Goals, timeline, budget range, links to references — the more context, the better our reply."
            className={`${inputClass} min-h-[160px] resize-y`}
          />
        </div>

        {err && (
          <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {err}
          </p>
        )}
        {status === "ok" && (
          <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            Thanks — your message is saved. We&apos;ll get back to you within 24 hours.
          </p>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2F6BFF] px-8 py-4 text-sm font-semibold text-white shadow-[0_0_50px_rgba(47,107,255,0.4)] transition-all hover:brightness-110 disabled:opacity-50 sm:w-auto"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send message
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
