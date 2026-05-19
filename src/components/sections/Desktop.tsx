import { Reveal } from "../Reveal";

const prompts = [
  "Como está minha tela agora?",
  "Tem algum botão pra continuar?",
  "Lê esse documento pra mim.",
  "Resume essa página em 3 linhas.",
  "Me guia até o botão de enviar.",
  "Aumenta tudo, hoje tô com dificuldade.",
];

export function Desktop() {
  return (
    <section id="desktop" className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
            Aurora Desktop
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl">
            Um sistema operacional{" "}
            <span className="text-gradient-aurora">assistido por IA</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-ink-muted leading-relaxed">
            Aurora não substitui o VoiceOver, o Narrador ou a lupa. Ela{" "}
            <span className="text-ink">conversa com eles</span>. É a primeira camada
            inteligente que entende a sua tela inteira, em qualquer app.
          </p>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Mac window mock */}
          <Reveal>
            <div className="rounded-2xl border-aurora-strong bg-surface/80 backdrop-blur-xl glow-blue overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-aurora">
                <span className="size-3 rounded-full bg-red-500/70" />
                <span className="size-3 rounded-full bg-yellow-500/70" />
                <span className="size-3 rounded-full bg-green-500/70" />
                <span className="ml-3 text-xs font-mono text-ink-dim">Aurora · macOS / Windows</span>
                <span className="ml-auto text-[10px] font-mono text-blue-300 inline-flex items-center gap-1.5">
                  <span className="size-1.5 rounded-full bg-cyan animate-pulse" />
                  ouvindo
                </span>
              </div>

              <div className="p-5 md:p-7 space-y-4">
                <Bubble role="user">“Aurora, resume essa página.”</Bubble>
                <Bubble role="aurora">
                  É um artigo da Folha sobre acessibilidade digital. Três pontos:
                  <ul className="mt-2 space-y-1 pl-4 list-disc text-ink-muted">
                    <li>78% dos sites brasileiros falham na WCAG.</li>
                    <li>Lei Brasileira de Inclusão exige conformidade desde 2015.</li>
                    <li>Custo médio de adequação caiu 40% com IA.</li>
                  </ul>
                </Bubble>
                <Bubble role="user">“Me leva pro botão de comentar.”</Bubble>
                <Bubble role="aurora">
                  Foco movido. Está no fim do artigo, à esquerda. Quer que eu leia em voz alta o que você digitar?
                </Bubble>
              </div>

              <div className="border-t border-aurora p-3 flex items-center gap-2">
                <div className="flex-1 rounded-lg bg-bg-elev px-3 py-2 text-xs text-ink-dim">
                  Pergunta qualquer coisa…
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-gradient-to-r from-blue-500 to-cyan p-2 text-white"
                  aria-label="Falar com Aurora"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="9" y="3" width="6" height="12" rx="3" stroke="currentColor" strokeWidth="2" />
                    <path d="M5 11a7 7 0 0 0 14 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Prompt list */}
          <Reveal delay={150}>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-ink-dim mb-4">
                Coisas que você já pode pedir
              </p>
              <ul className="space-y-2">
                {prompts.map((p) => (
                  <li
                    key={p}
                    className="group flex items-center gap-3 rounded-lg border-aurora bg-bg-elev/50 px-4 py-3 hover:border-aurora-strong transition"
                  >
                    <span className="font-mono text-[10px] text-blue-300">{">"}</span>
                    <span className="text-sm text-ink-muted group-hover:text-ink transition">
                      “{p}”
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-ink-dim leading-relaxed">
                E também tudo o que você não imaginou ainda. Aurora aprende seu jeito.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Bubble({
  role,
  children,
}: {
  role: "user" | "aurora";
  children: React.ReactNode;
}) {
  const isAurora = role === "aurora";
  return (
    <div className={`flex ${isAurora ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isAurora
            ? "bg-gradient-to-br from-blue-500/15 to-cyan/10 border-aurora text-ink"
            : "bg-bg-elev border-aurora text-ink-muted"
        }`}
      >
        {isAurora && (
          <p className="text-[10px] font-mono uppercase tracking-widest text-blue-300 mb-1">
            Aurora
          </p>
        )}
        {children}
      </div>
    </div>
  );
}
