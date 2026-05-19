import { Reveal } from "../Reveal";

const modes = [
  {
    name: "Modo glaucoma",
    desc: "Reforça contraste no centro da visão, escurece periferia, narra cantos cegos.",
    swatch: "from-blue-700 to-blue-400",
  },
  {
    name: "Modo baixa visão",
    desc: "Tipografia maior, espaçamento generoso, foco visível e leitura automática.",
    swatch: "from-blue-500 to-cyan",
  },
  {
    name: "Modo leitura noturna",
    desc: "Reduz brilho, corta azul, prioriza voz suave. Pra ler na cama sem cansar a vista.",
    swatch: "from-blue-800 to-blue-500",
  },
  {
    name: "Modo foco",
    desc: "Esconde tudo que não é o essencial. Aurora te guia passo a passo no que importa.",
    swatch: "from-cyan to-blue-300",
  },
  {
    name: "Modo clínica",
    desc: "Pra oftalmos e equipes: termos médicos, exportar leituras, integrar com prontuários.",
    swatch: "from-blue-300 to-cyan",
  },
  {
    name: "Modo idoso",
    desc: "Comandos curtos, voz mais devagar, confirmação dupla. Sem terminologia técnica.",
    swatch: "from-blue-600 to-blue-300",
  },
];

export function Modes() {
  return (
    <section id="modos" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
                Modos
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl">
                Um modo pra cada tipo de dia.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-muted">
              Visão não é binária. Aurora se adapta. E você pode trocar de modo a qualquer momento, falando.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {modes.map((m, i) => (
            <Reveal key={m.name} delay={i * 60}>
              <article className="group relative h-full rounded-2xl border-aurora bg-bg-elev/60 p-6 hover:border-aurora-strong transition overflow-hidden">
                <div
                  className={`absolute -top-12 -right-12 size-32 rounded-full bg-gradient-to-br ${m.swatch} opacity-30 blur-2xl group-hover:opacity-50 transition`}
                  aria-hidden="true"
                />
                <div className="relative">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">
                    {m.name}
                  </h3>
                  <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                    {m.desc}
                  </p>
                  <p className="mt-5 text-[10px] font-mono uppercase tracking-widest text-ink-dim">
                    “Aurora, ativa {m.name.toLowerCase()}”
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-10 text-center text-sm text-ink-dim">
            E é só o começo. Modo de leitura para dislexia, modo escola, modo carro… vem aí.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
