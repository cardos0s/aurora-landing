import { Reveal } from "../Reveal";

const features = [
  {
    icon: "camera",
    title: "Tira foto, narra tudo",
    body: "Aponta a câmera. Aurora descreve cenas, pessoas, objetos, textos, em segundos.",
  },
  {
    icon: "voice",
    title: '"Aurora, o que estou vendo?"',
    body: "Comando por voz, sem precisar achar botão. Continua escutando enquanto você se move.",
  },
  {
    icon: "people",
    title: "Reconhece pessoas",
    body: "Cadastra quem é importante. Aurora avisa quando alguém familiar aparece no enquadramento.",
  },
  {
    icon: "repeat",
    title: "Repetir narração",
    body: "Não pegou? Pede pra repetir, devagar, em outro idioma, ou só a parte que interessa.",
  },
  {
    icon: "tutor",
    title: "Chamar tutor",
    body: "Em uma situação difícil, conecta com um humano de confiança em segundos.",
  },
  {
    icon: "offline",
    title: "Funciona com pouca rede",
    body: "Modelos locais para o essencial. Sem conexão? Aurora ainda responde o básico.",
  },
];

export function Mobile() {
  return (
    <section id="mobile" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-blue-300">
                Aurora Mobile
              </p>
              <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight max-w-2xl">
                Os olhos da Aurora,
                <br />
                no seu bolso.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-ink-muted">
              App em .NET MAUI (Android e iOS), desenhado pra ser usado{" "}
              <span className="text-ink">sem olhar pra tela</span>.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center">
          <div className="grid sm:grid-cols-2 gap-3 order-2 lg:order-1">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 50}>
                <article className="h-full rounded-xl border-aurora bg-bg-elev/60 p-5 hover:border-aurora-strong transition">
                  <div className="mb-3">
                    <FeatureIcon name={f.icon} />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm text-ink-muted leading-relaxed">
                    {f.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="order-1 lg:order-2 mx-auto">
            <PhoneMock />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PhoneMock() {
  return (
    <div className="relative w-[260px] md:w-[300px] aspect-[9/19.5] rounded-[2.5rem] border-aurora-strong bg-bg-elev p-2 glow-blue">
      <div className="relative h-full rounded-[2rem] bg-bg overflow-hidden">
        <div className="absolute top-2 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-black" />
        <div className="absolute inset-0 p-5 pt-10 flex flex-col">
          <div className="text-[10px] font-mono uppercase tracking-widest text-ink-dim">
            Aurora · narrando
          </div>
          <div className="mt-4 flex-1 space-y-3">
            <Bubble>
              “Estamos numa rua larga, calçada à direita. Cerca de 4 metros à frente há um poste.”
            </Bubble>
            <Bubble muted>
              “Pessoa familiar à frente: Maria. Sorrindo, vindo na sua direção.”
            </Bubble>
            <Bubble>“Travessia 12 metros à frente. Sinal vermelho pra pedestre.”</Bubble>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2">
            <button className="aspect-square rounded-xl bg-blue-500/15 border-aurora flex items-center justify-center text-blue-300 text-[10px] font-mono">
              FOTO
            </button>
            <button className="aspect-square rounded-xl bg-cyan/15 border-aurora flex items-center justify-center text-cyan text-[10px] font-mono">
              ESCUTAR
            </button>
            <button className="aspect-square rounded-xl bg-bg-elev border-aurora flex items-center justify-center text-ink-muted text-[10px] font-mono">
              TUTOR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Bubble({
  children,
  muted = false,
}: {
  children: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <div
      className={`rounded-xl px-3 py-2 text-[11px] leading-relaxed ${
        muted
          ? "bg-bg-elev border-aurora text-ink-muted"
          : "bg-gradient-to-br from-blue-500/20 to-cyan/10 border-aurora-strong text-ink"
      }`}
    >
      {children}
    </div>
  );
}

function FeatureIcon({ name }: { name: string }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  const cls = "text-blue-300";
  switch (name) {
    case "camera":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h2L9 4h6l1.5 2h2A2.5 2.5 0 0 1 21 8.5v9A2.5 2.5 0 0 1 18.5 20h-13A2.5 2.5 0 0 1 3 17.5z" />
          <circle cx="12" cy="13" r="3.5" />
        </svg>
      );
    case "voice":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <rect x="9" y="3" width="6" height="12" rx="3" />
          <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
        </svg>
      );
    case "people":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <circle cx="9" cy="9" r="3.5" />
          <path d="M2.5 20c.5-3.5 3-5.5 6.5-5.5s6 2 6.5 5.5M17 11a3 3 0 1 0 0-6M21.5 20c-.3-2.5-2-4.2-4.5-4.7" />
        </svg>
      );
    case "repeat":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <path d="M3 12a9 9 0 0 1 16-5.5L21 4v5h-5M21 12a9 9 0 0 1-16 5.5L3 20v-5h5" />
        </svg>
      );
    case "tutor":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <path d="M21 12a8 8 0 1 1-3-6.2M21 5v4h-4" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "offline":
      return (
        <svg {...common} className={cls} aria-hidden="true">
          <path d="M5 13a10 10 0 0 1 14 0M8.5 16.5a5 5 0 0 1 7 0M12 20h.01M3 3l18 18" />
        </svg>
      );
    default:
      return null;
  }
}
