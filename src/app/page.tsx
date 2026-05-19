import { Nav } from "@/components/Nav";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Mobile } from "@/components/sections/Mobile";
import { Desktop } from "@/components/sections/Desktop";
import { Modes } from "@/components/sections/Modes";
import { Pricing } from "@/components/sections/Pricing";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <a
        href="#top"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[300] focus:rounded-md focus:bg-bg focus:px-3 focus:py-2 focus:text-sm focus:text-ink focus:border-aurora-strong"
      >
        Pular para o conteúdo
      </a>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Mobile />
        <Desktop />
        <Modes />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
