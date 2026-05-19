import { Reveal } from "../Reveal";

const items = [
  {
    title: "Texto maior, cores invertidas, contraste no talo.",
    body: "O Windows e o macOS já fazem isso há anos. Funciona, mas resolve só metade do problema.",
  },
  {
    title: "Leitores de tela falam, não entendem.",
    body: "Eles narram o que está lá. Aurora interpreta: contexto, intenção, próximo passo.",
  },
  {
    title: "Cada app inventa a própria acessibilidade.",
    body: "Aurora é uma camada acima do sistema. Funciona em qualquer tela, em qualquer app.",
  },
];

export function Problem() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
            Por que existimos
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-3xl">
            Acessibilidade nativa não é{" "}
            <span className="text-ink-muted">suficiente</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-ink-muted leading-relaxed">
            O sistema operacional te dá ferramentas. Aurora te dá um{" "}
            <span className="text-ink">assistente</span>, que vê com você, fala com você,
            e se adapta a cada dia que sua visão exigir algo diferente.
          </p>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-3 gap-4">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100}>
              <article className="h-full rounded-xl border-aurora bg-bg-elev/60 backdrop-blur p-6 hover:border-aurora-strong transition">
                <div className="font-mono text-xs text-ink-dim mb-4">
                  0{i + 1}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">
                  {it.title}
                </h3>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {it.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
