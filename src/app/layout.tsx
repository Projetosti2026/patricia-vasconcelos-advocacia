import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion-animations";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppButton } from "@/components/whatsapp-button";

export const metadata: Metadata = {
  title: "Patricia Vasconcelos Advocacia | Atuação jurídica estratégica",
  description:
    "Atuação em todo o Brasil em Direito Previdenciário, Direito Civil e fraudes bancárias. Conheça Patricia Vasconcelos Advocacia.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <a className="skip-link" href="#conteudo">
          Pular para o conteúdo
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="conteudo">{children}</main>
          <SiteFooter />
          <WhatsAppButton />
        </MotionProvider>
        <GoogleAnalytics gaId="G-8Y4F08W4MK" />
      </body>
    </html>
  );
}
