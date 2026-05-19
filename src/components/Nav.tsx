"use client";

import { Logo } from "./Logo";
import { useDemoModal } from "./DemoModalProvider";

export function Nav() {
  const { openDemo } = useDemoModal();

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="mx-auto max-w-6xl px-5">
        <nav className="mt-4 flex items-center justify-between rounded-full border-aurora bg-bg/70 backdrop-blur-xl px-4 py-2.5">
          <a href="#top" className="rounded-full -m-1 p-1" aria-label="Aurora, ir para o início">
            <Logo size="sm" />
          </a>
          <ul className="hidden md:flex items-center gap-7 text-sm text-ink-muted">
            <li><a href="#mobile" className="hover:text-ink transition">Mobile</a></li>
            <li><a href="#desktop" className="hover:text-ink transition">Desktop</a></li>
            <li><a href="#modos" className="hover:text-ink transition">Modos</a></li>
            <li><a href="#planos" className="hover:text-ink transition">Planos</a></li>
          </ul>
          <div className="flex items-center gap-2">
            <a
              href="#planos"
              className="hidden sm:inline-flex text-sm text-ink-muted hover:text-ink transition px-3 py-1.5"
            >
              Entrar
            </a>
            <button
              type="button"
              onClick={openDemo}
              className="inline-flex items-center gap-2 rounded-full bg-ink text-bg px-3.5 py-1.5 text-sm font-medium hover:bg-blue-200 transition whitespace-nowrap"
            >
              <span className="hidden sm:inline">Agendar demo</span>
              <span className="sm:hidden">Demo</span>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
