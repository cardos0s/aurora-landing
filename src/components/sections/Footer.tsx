import { Logo } from "../Logo";

export function Footer() {
  return (
    <footer className="relative border-t border-aurora mt-10">
      <div className="mx-auto max-w-6xl px-5 py-12 grid md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10">
        <div>
          <Logo size="md" />
          <p className="mt-4 text-sm text-ink-muted max-w-xs leading-relaxed">
            Ecossistema de acessibilidade visual e auditiva. Feito no Brasil.
          </p>
        </div>

        <FooterCol
          title="Produto"
          links={[
            ["Mobile", "#mobile"],
            ["Desktop", "#desktop"],
            ["Modos", "#modos"],
            ["Planos", "#planos"],
          ]}
        />
        <FooterCol
          title="Empresa"
          links={[
            ["Sobre", "#"],
            ["Manifesto", "#"],
            ["Imprensa", "#"],
            ["Trabalhe conosco", "#"],
          ]}
        />
        <FooterCol
          title="Suporte"
          links={[
            ["Contato", "mailto:contato@aurora.app"],
            ["Comunidade", "#"],
            ["Privacidade", "#"],
            ["Acessibilidade", "#"],
          ]}
        />
      </div>
      <div className="border-t border-aurora">
        <div className="mx-auto max-w-6xl px-5 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ink-dim">
          <p>© {new Date().getFullYear()} Aurora. Todos os direitos reservados.</p>
          <p className="font-mono uppercase tracking-widest">v1.0 · pt-BR</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: [string, string][];
}) {
  return (
    <div>
      <p className="text-xs font-mono uppercase tracking-widest text-ink-dim">
        {title}
      </p>
      <ul className="mt-3 space-y-2">
        {links.map(([label, href]) => (
          <li key={label}>
            <a
              href={href}
              className="text-sm text-ink-muted hover:text-ink transition"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
