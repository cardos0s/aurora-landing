import { Reveal } from "../Reveal";
import { DemoButton } from "../DemoButton";

const plans = [
  {
    name: "Pessoal",
    price: "Grátis",
    sub: "para sempre",
    desc: "Aurora Mobile com narração ilimitada, 3 modos, modelos básicos.",
    bullets: [
      "Aurora Mobile (Android + iOS)",
      "Narração por voz ilimitada",
      "Modo baixa visão, leitura noturna e foco",
      "Reconhecer até 5 pessoas",
    ],
    cta: "Entrar na lista",
    accent: false,
  },
  {
    name: "Pro",
    price: "R$ 29",
    sub: "/mês",
    desc: "Mobile + Desktop. Todos os modos. Modelos avançados de visão.",
    bullets: [
      "Tudo do Pessoal",
      "Aurora Desktop (macOS + Windows)",
      "Todos os modos, inclusive idoso e clínica",
      "Reconhecimento ilimitado de pessoas",
      "Tutor humano sob demanda",
    ],
    cta: "Agendar demo",
    accent: true,
  },
  {
    name: "Clínicas & Org.",
    price: "Sob consulta",
    sub: "",
    desc: "Pra hospitais, oftalmos, ONGs e empresas que querem dar Aurora pros seus.",
    bullets: [
      "Tudo do Pro, por usuário",
      "Painel de gestão e relatórios",
      "Integração com prontuários",
      "Onboarding guiado e treinamento",
      "SLA dedicado",
    ],
    cta: "Falar com vendas",
    accent: false,
  },
];

export function Pricing() {
  return (
    <section id="planos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="text-center">
            <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
              Planos
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight">
              Comece grátis. Cresça com a Aurora.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-ink-muted leading-relaxed">
              Acessibilidade não pode ser luxo. Aurora Pessoal é grátis pra sempre.
              Os planos pagos sustentam o desenvolvimento e o suporte humano.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 80}>
              <article
                className={`relative h-full rounded-2xl p-6 md:p-7 flex flex-col ${
                  p.accent
                    ? "bg-gradient-to-b from-blue-500/15 to-bg-elev border-aurora-strong glow-blue"
                    : "border-aurora bg-bg-elev/60"
                }`}
              >
                {p.accent && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 inline-flex items-center rounded-full bg-gradient-to-r from-blue-500 to-cyan px-3 py-0.5 text-[10px] font-mono uppercase tracking-widest text-white">
                    Mais popular
                  </span>
                )}
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {p.name}
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-ink">
                    {p.price}
                  </span>
                  <span className="text-sm text-ink-muted">{p.sub}</span>
                </div>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {p.desc}
                </p>
                <ul className="mt-6 space-y-2.5 text-sm">
                  {p.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-ink-muted">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 shrink-0 text-blue-300">
                        <path d="M5 12l5 5L20 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  {p.accent ? (
                    <DemoButton className="w-full justify-center">{p.cta}</DemoButton>
                  ) : (
                    <DemoButton variant="ghost" className="w-full justify-center">
                      {p.cta}
                    </DemoButton>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
