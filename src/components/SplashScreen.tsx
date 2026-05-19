"use client";

import { useEffect, useState } from "react";
import { Logo } from "./Logo";

const SESSION_KEY = "aurora.splash.shown";

const STARS = Array.from({ length: 30 }, (_, i) => {
  const left = (i * 53 + 13) % 100;
  const top = (i * 79 + 23) % 100;
  const delay = ((i * 37) % 24) / 10;
  const size = i % 7 === 0 ? 3 : 2;
  return { id: i, left, top, delay, size };
});

function readHold(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return new URLSearchParams(window.location.search).get("splash") === "hold";
  } catch {
    return false;
  }
}

function readInitialShow(hold: boolean): boolean | null {
  if (typeof window === "undefined") return null;
  if (hold) return true;
  try {
    return sessionStorage.getItem(SESSION_KEY) ? false : true;
  } catch {
    return false;
  }
}

export function SplashScreen() {
  const [hold] = useState(readHold);
  const [show, setShow] = useState<boolean | null>(() => readInitialShow(hold));

  useEffect(() => {
    if (hold || show !== true) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timeout = reduced ? 1400 : 4200;
    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, "1");
      } catch {}
      setShow(false);
    }, timeout);
    return () => clearTimeout(timer);
  }, [hold, show]);

  if (show === null || show === false) return null;

  return (
    <div
      className="splash"
      data-hold={hold ? "true" : undefined}
      role="status"
      aria-live="polite"
      aria-label="Aurora carregando"
    >
      <div className="splash-stars" aria-hidden="true">
        {STARS.map((s) => (
          <span
            key={s.id}
            className="splash-star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="splash-arc" aria-hidden="true" />
      <div className="splash-arc-trail" aria-hidden="true" />

      <div className="relative flex flex-col items-center text-center px-6">
        <div className="splash-logo relative">
          <div className="splash-logo-glow" aria-hidden="true" />
          <Logo size="2xl" orientation="vertical" />
        </div>
        <p className="splash-tagline mt-8 text-ink-muted text-base md:text-lg tracking-wide italic">
          olhar com seus olhos de graça e amor
        </p>
      </div>
    </div>
  );
}
