"use client";

import { useState } from "react";

export function EmailCapture({
  variant = "hero",
}: {
  variant?: "hero" | "cta";
}) {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    console.log("[Aurora waitlist]", email);
    setDone(true);
    setTimeout(() => {
      setDone(false);
      setEmail("");
    }, 4000);
  };

  if (done) {
    return (
      <div
        role="status"
        className={`flex items-center gap-2 text-sm text-blue-200 ${
          variant === "hero" ? "" : "justify-center"
        }`}
      >
        <span className="inline-block size-1.5 rounded-full bg-cyan animate-pulse" />
        Você está na lista. Em breve mandamos novidades.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row gap-2 ${
        variant === "hero" ? "" : "max-w-md mx-auto"
      }`}
    >
      <label htmlFor={`email-${variant}`} className="sr-only">
        Seu e-mail
      </label>
      <input
        id={`email-${variant}`}
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="voce@email.com"
        className="flex-1 min-w-0 rounded-lg border-aurora bg-bg-elev px-4 py-3 text-sm focus:border-blue-400 focus:outline-none transition"
      />
      <button
        type="submit"
        className="rounded-lg bg-ink text-bg px-5 py-3 text-sm font-semibold hover:bg-blue-200 transition whitespace-nowrap"
      >
        Entrar na lista
      </button>
    </form>
  );
}
