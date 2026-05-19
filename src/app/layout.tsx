import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { DemoModalProvider } from "@/components/DemoModalProvider";
import { SplashScreen } from "@/components/SplashScreen";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurora, acessibilidade visual assistida por IA",
  description:
    "Aurora é o ecossistema de acessibilidade visual. Um assistente inteligente, contínuo e bonito para pessoas cegas, com baixa visão ou em perda progressiva de visão.",
  metadataBase: new URL("https://aurora.app"),
  openGraph: {
    title: "Aurora, acessibilidade visual assistida por IA",
    description:
      "A camada inteligente sobre o seu sistema. No celular e no desktop.",
    type: "website",
    locale: "pt_BR",
  },
};

export const viewport: Viewport = {
  themeColor: "#03060f",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full`}>
      <body className="min-h-dvh flex flex-col text-ink">
        <DemoModalProvider>
          <SplashScreen />
          {children}
        </DemoModalProvider>
      </body>
    </html>
  );
}
