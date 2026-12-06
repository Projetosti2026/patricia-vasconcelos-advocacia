import Image from "next/image";
import Link from "next/link";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="site-footer">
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
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
            WhatsApp · +55 61 99158-7801
          </a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
            Instagram · @adv_vasconcelos
          </a>
        </div>
        <a className="site-footer__top" href="#inicio">
          Voltar ao topo <span aria-hidden="true">↑</span>
        </a>
      </div>
      <div className="site-footer__bottom page-shell">
        <span>Patricia Vasconcelos Advocacia</span>
        <span>Atuação em todo o Brasil</span>
      </div>
    </footer>
  );
}
