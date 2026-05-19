import { DemoButton } from "../DemoButton";
import { EmailCapture } from "../EmailCapture";

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32"
    >
      <div className="aurora-blob" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.07] mix-blend-overlay" aria-hidden="true" />

      <div className="relative mx-auto max-w-5xl px-5 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border-aurora bg-bg-elev/60 backdrop-blur px-3 py-1 text-xs text-ink-muted">
          <span className="inline-block size-1.5 rounded-full bg-cyan animate-pulse" />
          <span className="font-mono uppercase tracking-widest">Aurora 1.0 • Mobile & Desktop</span>
        </div>

        <h1 className="mt-7 text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05]">
          A camada inteligente
          <br />
          <span className="text-gradient-aurora">sobre o seu sistema.</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-ink-muted leading-relaxed">
          Aurora é um ecossistema de acessibilidade visual e auditiva.
          Pra quem é cego, tem baixa visão ou está em perda progressiva de visão.
          E pra quem cuida.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center items-center">
          <DemoButton>Agendar demo</DemoButton>
          <a
            href="#desktop"
            className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink transition px-5 py-3"
          >
            Ver como funciona
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M6 13l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>

        <div className="mt-12 mx-auto max-w-md">
          <p className="text-xs font-mono uppercase tracking-widest text-ink-dim mb-3">
            ou entre na lista de espera
          </p>
          <EmailCapture variant="hero" />
        </div>
      </div>

      {/* Floating mock chat */}
      <div className="relative mx-auto max-w-4xl mt-16 md:mt-20 px-5">
        <div className="relative rounded-2xl border-aurora-strong bg-surface/70 backdrop-blur-xl glow-blue overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-aurora">
            <span className="size-2.5 rounded-full bg-blue-400/40" />
            <span className="size-2.5 rounded-full bg-blue-400/60" />
            <span className="size-2.5 rounded-full bg-blue-400/80" />
            <span className="ml-3 text-xs font-mono text-ink-dim">aurora · desktop</span>
          </div>
          <div className="p-6 md:p-8 space-y-4 text-left">
            <ChatBubble role="user" text='"Aurora, o que está na minha tela?"' />
            <ChatBubble
              role="aurora"
              text="Você está numa videochamada do Meet com a Carolina. Há um botão azul escrito ‘Levantar a mão' no canto inferior direito. Quer que eu clique?"
            />
            <ChatBubble role="user" text='"Sim, e me avisa se ela responder."' />
            <ChatBubble role="aurora" text="Feito. Te aviso quando ela falar de novo." />
          </div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({ role, text }: { role: "user" | "aurora"; text: string }) {
  const isAurora = role === "aurora";
  return (
    <div className={`flex ${isAurora ? "justify-start" : "justify-end"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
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
        {text}
      </div>
    </div>
  );
}
