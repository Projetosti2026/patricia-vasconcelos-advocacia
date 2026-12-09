import Image from "next/image";
import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";
import { TrackedWhatsAppLink } from "@/components/tracked-whatsapp-link";
import { WHATSAPP_URL } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          className="site-header__brand"
          href="#inicio"
          aria-label="Patricia Vasconcelos Advocacia — início"
        >
          <Image
            src="/assets/logo-patricia-cabecalho-metalico-original.png"
            alt="Logotipo metálico original de Patricia Vasconcelos Advocacia, com símbolo feminino"
            width={1536}
            height={1024}
            priority
            sizes="(max-width: 760px) 104px, 124px"
          />
        </Link>
        <SiteNavigation />
        <TrackedWhatsAppLink
          className="button button--gold site-header__contact"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Atendimento pelo WhatsApp"
        >
          <span>WhatsApp</span>
          <svg aria-hidden="true" className="whatsapp-icon" viewBox="0 0 24 24" fill="none">
            <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" />
            <path d="M8.8 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.4-1.1.7-1.8.6-.6-.1-1.4-.3-2.5-.9-1.5-.8-2.5-1.9-3.2-2.9-.6-.8-.9-1.8-.9-2.4 0-.6.3-1.1.6-1.4Z" />
          </svg>
        </TrackedWhatsAppLink>
      </div>
    </header>
  );
}
