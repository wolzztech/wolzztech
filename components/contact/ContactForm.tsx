"use client";

import { useState } from "react";
import { ArrowRight, Loader2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">(
    "idle",
  );
  const [err, setErr] = useState<string | null>(null);

  function onFieldChange() {
    if (status === "ok" || status === "err") setStatus("idle");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErr(null);
    setStatus("loading");
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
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
      setMessage("");
    } catch {
      setErr("Network error");
      setStatus("err");
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="max-w-xl rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-8 space-y-5 shadow-[0_0_60px_rgba(47,107,255,0.08)]"
    >
      <div>
        <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">
          Name
        </label>
        <input
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            onFieldChange();
          }}
          className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#2F6BFF] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">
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
          className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#2F6BFF] transition-colors"
        />
      </div>
      <div>
        <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">
          Message
        </label>
        <textarea
          required
          rows={5}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            onFieldChange();
          }}
          className="w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 outline-none focus:border-[#2F6BFF] transition-colors resize-y min-h-[140px]"
        />
      </div>
      {err && <p className="text-sm text-red-400">{err}</p>}
      {status === "ok" && (
        <p className="text-sm text-emerald-400">
          Thanks — your message is saved. We&apos;ll get back to you shortly.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "loading"}
        className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-2xl bg-[#2F6BFF] px-8 py-3.5 text-sm font-semibold shadow-[0_0_40px_rgba(47,107,255,0.35)] hover:brightness-110 disabled:opacity-50 transition-all"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Sending
          </>
        ) : (
          <>
            Send message
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </>
        )}
      </button>
    </form>
  );
}
