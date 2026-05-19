import { Reveal } from "../Reveal";
import { DemoButton } from "../DemoButton";
import { EmailCapture } from "../EmailCapture";

export function CTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="aurora-blob opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-noise opacity-[0.05] mix-blend-overlay" aria-hidden="true" />

      <div className="relative mx-auto max-w-3xl px-5 text-center">
        <Reveal>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-semibold tracking-tight">
            <span className="text-gradient-aurora">A tela é sua.</span>
            <br />
            Aurora ajuda a enxergá-la.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-ink-muted leading-relaxed">
            Cadastre seu e-mail pra receber a primeira leva de convites, ou agende uma demo guiada com o nosso time.
          </p>
        </Reveal>

        <Reveal delay={150}>
          <div className="mt-10 flex flex-col items-center gap-5">
            <EmailCapture variant="cta" />
            <div className="flex items-center gap-3 text-xs text-ink-dim">
              <span className="h-px w-8 bg-ink-dim/30" />
              ou
              <span className="h-px w-8 bg-ink-dim/30" />
            </div>
            <DemoButton>Agendar demo guiada</DemoButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
