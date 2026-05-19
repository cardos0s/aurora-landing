# Aurora — Landing Page

Landing page do [Aurora](https://aurora.app), o ecossistema de acessibilidade visual e auditiva.

Aurora é um assistente inteligente, contínuo e bonito para pessoas cegas, com baixa visão, ou em perda progressiva de visão. E para quem cuida.

- **Aurora Mobile** (.NET MAUI, Android/iOS): câmera + narração em tempo real, reconhecimento de pessoas, chamada de tutor.
- **Aurora Desktop** (macOS/Windows): uma camada de IA sobre o sistema operacional. Não substitui VoiceOver, Narrador ou lupa, conversa com eles.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [React 19](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com) (configuração via `@theme` em CSS)
- TypeScript
- [Inter](https://rsms.me/inter/) via `next/font`

## Rodando localmente

Requer Node 20+.

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Atalhos:

- `?splash=hold` trava o splash screen visível (debug).
- Limpe `sessionStorage` no DevTools pra ver o splash novamente.

## Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | Dev server com Turbopack |
| `npm run build` | Build de produção |
| `npm run start` | Sobe o build em modo produção |
| `npm run lint` | ESLint |

## Estrutura

```
src/
├── app/
│   ├── layout.tsx        # Root layout (fonts, providers, splash)
│   ├── page.tsx          # Compõe as seções da landing
│   └── globals.css       # Design tokens (Tailwind v4 @theme) + animações
└── components/
    ├── Logo.tsx          # SVG do olho com blink animation
    ├── SplashScreen.tsx  # Intro estilo Disney+ (uma vez por sessão)
    ├── DemoModalProvider.tsx
    ├── Nav.tsx
    ├── EmailCapture.tsx
    ├── Reveal.tsx        # Scroll-triggered fade-in
    └── sections/         # Hero, Problem, Mobile, Desktop, Modes, Pricing, CTA, Footer
```

## Acessibilidade

A landing de um produto de acessibilidade precisa ser, ela mesma, acessível:

- `lang="pt-BR"`, skip-link para conteúdo principal.
- Foco visível (`:focus-visible`) em todos os controles interativos.
- Modal de demo com `role="dialog"`, `aria-modal`, fechamento por Escape, focus management.
- `prefers-reduced-motion` corta animações pesadas (splash, blob, scroll-reveal, marquee).
- Contraste WCAG AA em todo texto.
- Imagens decorativas com `aria-hidden`; SVGs informativos com `aria-label`.

## Deploy

Otimizado para Vercel. `npm run build` gera saída estática para todas as rotas.

## Licença

Apache 2.0. Veja [LICENSE](LICENSE).
