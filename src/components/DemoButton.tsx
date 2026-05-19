"use client";

import { useDemoModal } from "./DemoModalProvider";

export function DemoButton({
  variant = "primary",
  children,
  className = "",
}: {
  variant?: "primary" | "ghost";
  children: React.ReactNode;
  className?: string;
}) {
  const { openDemo } = useDemoModal();

  if (variant === "ghost") {
    return (
      <button
        type="button"
        onClick={openDemo}
        className={`inline-flex items-center gap-2 rounded-lg border-aurora bg-bg-elev/60 px-5 py-3 text-sm font-medium text-ink hover:border-aurora-strong transition ${className}`}
      >
        {children}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={openDemo}
      className={`inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan px-5 py-3 text-sm font-semibold text-white shadow-glow hover:shadow-glow-strong transition ${className}`}
    >
      {children}
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
