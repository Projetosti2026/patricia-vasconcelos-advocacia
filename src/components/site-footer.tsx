import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/motion-animations";
import { TrackedWhatsAppLink } from "@/components/tracked-whatsapp-link";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <FadeIn as="footer" className="site-footer">
      <div className="site-footer__main page-shell">
        <Link href="#inicio" className="site-footer__logo-link" aria-label="Voltar ao início">
          <Image
            src="/assets/logo-patricia-rodape-original.png"
            alt="Patricia Vasconcelos Advocacia, logotipo original somente com o nome"
            width={1254}
            height={1254}
            sizes="(max-width: 760px) 150px, 190px"
          />
        </Link>
        <div className="site-footer__contact">
          <p className="eyebrow eyebrow--gold">Canais oficiais</p>
          <TrackedWhatsAppLink href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp · +55 61 99158-7801
          </TrackedWhatsAppLink>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a
            className="site-footer__instagram"
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
            </svg>
            Instagram · @patricia.vasconcelos.adv
          </a>
        </div>
        <a className="site-footer__top" href="#inicio">
          Voltar ao topo <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="site-footer__bottom page-shell">
        <span>Advocacia Patrícia Vasconcelos</span>
        <span>Atuação em todo o Brasil</span>
        <span>© 2026 Advocacia Patrícia Vasconcelos. Todos os direitos reservados.</span>
      </div>
    </FadeIn>
  );
}
