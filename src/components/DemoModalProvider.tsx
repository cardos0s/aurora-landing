"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

type Ctx = {
  open: boolean;
  openDemo: () => void;
  closeDemo: () => void;
};

const DemoModalCtx = createContext<Ctx | null>(null);

export function useDemoModal() {
  const ctx = useContext(DemoModalCtx);
  if (!ctx) throw new Error("useDemoModal must be used inside DemoModalProvider");
  return ctx;
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  const openDemo = useCallback(() => setOpen(true), []);
  const closeDemo = useCallback(() => {
    setOpen(false);
    setTimeout(() => setSubmitted(false), 250);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDemo();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => firstFieldRef.current?.focus(), 50);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, closeDemo]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    console.log("[Aurora demo request]", payload);
    setSubmitted(true);
  };

  return (
    <DemoModalCtx.Provider value={{ open, openDemo, closeDemo }}>
      {children}

      {open && (
        <div
          className="fixed inset-0 z-[200] grid place-items-center px-4 py-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <button
            type="button"
            aria-label="Fechar modal"
            onClick={closeDemo}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <div className="relative w-full max-w-lg rounded-2xl border-aurora-strong bg-surface/90 backdrop-blur-xl shadow-glow-strong overflow-hidden animate-in">
            <div className="aurora-blob opacity-40" aria-hidden="true" />
            <div className="relative p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
                    Agendar demo
                  </p>
                  <h2
                    id="demo-modal-title"
                    className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight"
                  >
                    {submitted ? "Recebido!" : "Veja a Aurora ao vivo"}
                  </h2>
                  <p className="mt-2 text-sm text-ink-muted">
                    {submitted
                      ? "Nosso time vai entrar em contato em até 1 dia útil."
                      : "Conta um pouco sobre o seu uso e a gente prepara uma demo guiada."}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeDemo}
                  aria-label="Fechar"
                  className="shrink-0 rounded-lg border-aurora p-2 text-ink-muted hover:text-ink hover:border-aurora-strong transition"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M6 6l12 12M6 18L18 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
                  <Field label="Nome" name="name" type="text" required inputRef={firstFieldRef} />
                  <Field label="E-mail" name="email" type="email" required />
                  <Field label="Organização" name="company" type="text" placeholder="ONG, hospital, escola, empresa…" />
                  <div>
                    <label
                      htmlFor="role"
                      className="text-xs font-mono uppercase tracking-widest text-ink-muted"
                    >
                      Como usaria a Aurora?
                    </label>
                    <select
                      id="role"
                      name="role"
                      className="mt-1.5 w-full rounded-lg bg-bg-elev border-aurora px-3 py-2.5 text-sm focus:border-blue-400 focus:outline-none transition"
                      defaultValue=""
                    >
                      <option value="" disabled>Selecione…</option>
                      <option value="pessoal">Uso pessoal</option>
                      <option value="familia">Pra alguém da família</option>
                      <option value="clinica">Clínica oftalmológica</option>
                      <option value="instituicao">Instituição / ONG</option>
                      <option value="empresa">Empresa / a11y team</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs font-mono uppercase tracking-widest text-ink-muted"
                    >
                      Mensagem (opcional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="mt-1.5 w-full rounded-lg bg-bg-elev border-aurora px-3 py-2.5 text-sm focus:border-blue-400 focus:outline-none transition resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-cyan px-5 py-3 text-sm font-semibold text-white shadow-glow hover:shadow-glow-strong transition"
                  >
                    Solicitar demo
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <p className="text-xs text-ink-dim">
                    Não enviamos spam. Seus dados ficam só com a gente.
                  </p>
                </form>
              ) : (
                <div className="mt-6 rounded-lg border-aurora bg-bg-elev p-4 text-sm text-ink-muted">
                  Em breve você receberá um e-mail com o convite e um link rápido pra escolher o melhor horário.
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </DemoModalCtx.Provider>
  );
}

function Field({
  label,
  name,
  type,
  required,
  placeholder,
  inputRef,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
  placeholder?: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-xs font-mono uppercase tracking-widest text-ink-muted"
      >
        {label} {required && <span className="text-blue-300">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        ref={inputRef}
        className="mt-1.5 w-full rounded-lg bg-bg-elev border-aurora px-3 py-2.5 text-sm focus:border-blue-400 focus:outline-none transition"
      />
    </div>
  );
}
