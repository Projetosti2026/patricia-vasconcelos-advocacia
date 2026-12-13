import Image from "next/image";
import { TrackedWhatsAppLink } from "@/components/tracked-whatsapp-link";
import {
  EMAIL,
  INSTAGRAM_URL,
  institutionalText,
  previdenciaryGroups,
  WHATSAPP_URL,
} from "@/lib/site";
import { additionalPracticeAreas } from "@/lib/practice-areas";
import { CommitmentSection } from "@/components/commitment-section";
import {
  FadeIn,
  FloatingElement,
  Reveal,
  SlideIn,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion-animations";

const practiceCards = [
  {
    title: "Direito Previdenciário",
    icon: "calendar",
    description: "Análise individualizada de benefícios, contribuições e caminhos previdenciários.",
    href: "#previdencia",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Fraudes bancárias",
    icon: "bank",
    description: "Atuação informada em casos de fraudes bancárias.",
    href: "#direito-bancario",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Direito Civil",
    icon: "scales",
    description: "Atuação em demandas de Direito Civil, com análise adequada a cada caso.",
    href: "#direito-civil",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Direito do Consumidor",
    icon: "receipt",
    description:
      "Proteção dos direitos dos consumidores, reparação de prejuízos e resolução de conflitos nas relações de consumo.",
    href: "#direito-do-consumidor",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Direito Trabalhista",
    icon: "briefcase",
    description:
      "Atuação na defesa dos direitos de trabalhadores e na resolução de conflitos decorrentes das relações de trabalho.",
    href: "#direito-do-trabalho",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Outras Atuações Jurídicas",
    icon: "book",
    description: "Análise individualizada de demandas específicas de outros ramos do Direito.",
    href: "#outras-atuacoes-juridicas",
    action: "Conheça a atuação",
    category: "Atuação",
  },
  {
    title: "Atuação Judicial e Extrajudicial",
    icon: "gavel",
    description:
      "Atuação preventiva, extrajudicial e judicial conforme a demanda e a estratégia definida para cada caso.",
    href: "#atuacao-judicial-extrajudicial",
    action: "Conheça a atuação",
    category: "Atuação",
  },
];

const practiceIcons: Record<string, string> = {
  calendar:
    "M10 8h20a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V11a3 3 0 0 1 3-3ZM14 5v6M26 5v6M7 15h26M13 21h4M23 21h4M13 27h4",
  bank: "M5 15h30M8 15v16M16 15v16M24 15v16M32 15v16M5 32h30M20 5 4 13h32L20 5Z",
  scales: "M20 5v29M9 11h22M12 11l-7 13h14l-7-13ZM28 11l-7 13h14l-7-13ZM13 35h14",
  briefcase:
    "M5 14a3 3 0 0 1 3-3h24a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V14ZM15 11V8a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v3M5 21h30M17 21v3h6v-3",
  receipt: "M9 5h22v30l-5-3-5 3-5-3-7 3V5ZM14 13h12M14 19h12M14 25h8",
  book: "M20 9c-4-3-9-4-15-3v25c6-1 11 0 15 3 4-3 9-4 15-3V6c-6-1-11 0-15 3ZM20 9v25",
  gavel: "m12 8 7-7 8 8-7 7-8-8ZM8 12l20 20M5 34h30M22 5l5 3M9 8l7 7",
};

const experiences = [
  {
    acronym: "",
    name: "Advocacia Estratégica",
    description:
      "Atuação na advocacia em diferentes áreas do Direito, com atendimento em todo o território nacional e experiência na condução de demandas judiciais e extrajudiciais. A atuação abrange as áreas Previdenciária, Bancária, Cível, Trabalhista, de Família, Administrativa e Constitucional, com análise individualizada, planejamento jurídico e estratégias direcionadas às particularidades de cada demanda.",
  },
  {
    acronym: "TJDFT",
    name: "Tribunal de Justiça do Distrito Federal e dos Territórios",
    description:
      "Experiência como conciliadora e mediadora, com atuação na condução de audiências, negociação e construção de acordos, especialmente na busca por soluções consensuais e efetivas para a resolução de conflitos.",
  },
  {
    acronym: "CADE",
    name: "Conselho Administrativo de Defesa Econômica",
    description:
      "Experiência na área de contratos e gestão contratual, com participação em atividades de análise, acompanhamento e organização de instrumentos contratuais.",
  },
  {
    acronym: "AGU",
    name: "Advocacia-Geral da União",
    description:
      "Experiência em atividades de natureza jurídica, com apoio à análise de questões legais, pesquisa jurídica e exame de matérias relacionadas à atuação institucional da Advocacia-Geral da União.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero__watermark" aria-hidden="true">
          <Image
            src="/assets/emblema-metalico-leao-rosto-original.png"
            alt=""
            width={1239}
            height={1269}
            sizes="(max-width: 760px) 90vw, 60vw"
            className="hero__watermark-image"
          />
        </div>
        <FloatingElement className="hero__glow" aria-hidden="true" />
        <div className="hero__inner page-shell">
          <div className="hero__copy">
            <FadeIn as="p" className="hero__eyebrow" delay={0.08}>
              <span aria-hidden="true" />
              ATENDIMENTO ONLINE EM TODO O BRASIL
            </FadeIn>
            <SlideIn as="h1" id="hero-title" delay={0.14}>
              Advocacia <em>Estratégica</em>
            </SlideIn>
            <FadeIn as="p" className="hero__intro" delay={0.28}>
              Orientação jurídica com análise individualizada, planejamento e atenção aos interesses
              de cada cliente.
            </FadeIn>
            <SlideIn as="div" className="hero__actions" direction="right" delay={0.4}>
              <TrackedWhatsAppLink
                className="button button--gold hero__contact-button"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
              >
                Atendimento <span aria-hidden="true">↗</span>
              </TrackedWhatsAppLink>
              <a className="button button--outline hero__areas-button" href="#areas">
                Áreas de atuação <span aria-hidden="true">↓</span>
              </a>
            </SlideIn>
            <FadeIn as="div" className="hero__signature" delay={0.52}>
              <span className="hero__signature-line" aria-hidden="true" />
              <span>
                Patricia Vasconcelos <small>Advocacia</small>
              </span>
            </FadeIn>
          </div>
          <div className="hero__portrait-wrap">
            <div className="hero__portrait-frame" aria-hidden="true" />
            <Reveal as="div" className="hero__portrait" distance={0} scale={0.985} delay={0.18}>
              <Image
                src="/assets/foto-dra-patricia-original.jpeg"
                alt="Fotografia profissional da Dra. Patricia Vasconcelos"
                fill
                priority
                sizes="(max-width: 760px) 86vw, (max-width: 1100px) 42vw, 480px"
                className="hero__portrait-image"
              />
            </Reveal>
            <div className="hero__portrait-caption">
              <strong>Patrícia Vasconcelos | Advogada</strong>
              <span>Trabalhista • Previdenciário • Cível • Administrativo • Constitucional</span>
            </div>
          </div>
        </div>
        <a className="hero__scroll" href="#institucional">
          <span aria-hidden="true" /> Role para conhecer
        </a>
      </section>

      <section
        className="institutional section-light"
        id="institucional"
        aria-labelledby="institutional-title"
      >
        <div className="institutional__inner page-shell">
          <FadeIn as="p" className="eyebrow">Atuação jurídica</FadeIn>
          <SlideIn as="div" className="institutional__statement" direction="left">
            <h2 id="institutional-title">
              Uma atuação construída com <em>análise e estratégia</em>
            </h2>
            <p>{institutionalText}</p>
          </SlideIn>
          <span className="institutional__ornament" aria-hidden="true">
            §
          </span>
        </div>
      </section>

      <section className="about section-dark" id="sobre" aria-labelledby="about-title">
        <div className="page-shell about__inner">
          <SlideIn as="div" className="about__intro" direction="left">
            <p className="eyebrow eyebrow--gold">Sobre mim</p>
            <h2 id="about-title">
              Experiência que amplia <em>perspectivas</em>
            </h2>
            <p>
              Sou advogada e, desde 2019, desenvolvo minha atuação jurídica com foco em estratégias
              de defesa de direitos, prevenção e resolução de conflitos.
            </p>
            <p>
              A experiência com conciliação, mediação e negociação fortaleceu minha capacidade de
              construir soluções jurídicas estratégicas, sempre com análise individualizada,
              conhecimento técnico e compromisso com os interesses de cada cliente.
            </p>
            <div className="education">
              <span className="education__label">Especialista em:</span>
              <ul className="education__list">
                <li>Direito Trabalhista</li>
                <li>Direito Bancário</li>
                <li>Direito Previdenciário</li>
                <li>Direito Civil</li>
                <li>Direito Administrativo</li>
                <li>Direito Constitucional</li>
              </ul>
            </div>
          </SlideIn>
          <SlideIn as="div" className="experience-list" aria-label="Experiências profissionais" direction="right">
            {experiences.map((experience) => (
              <article className="experience-card" key={experience.name}>
                <div>
                  <h3>
                    {experience.name}
                    {experience.acronym && ` (${experience.acronym})`}
                  </h3>
                  <p>{experience.description}</p>
                </div>
                <span className="experience-card__rule" aria-hidden="true" />
              </article>
            ))}
          </SlideIn>
        </div>
      </section>

      <section className="practice section-light" id="areas" aria-labelledby="practice-title">
        <div className="page-shell">
          <FadeIn as="div" className="section-heading section-heading--split">
            <div>
              <p className="eyebrow">Frentes de atuação</p>
              <h2 id="practice-title">
                Direito em suas <em>múltiplas dimensões</em>
              </h2>
            </div>
          </FadeIn>
          <StaggerContainer className="practice-grid">
            {practiceCards.map((card) => (
              <StaggerItem as="a" className="practice-card" href={card.href} key={card.title}>
                <div className="practice-card__top">
                  <span className="practice-card__category">{card.category}</span>
                </div>
                <SlideIn as="span" className="practice-card__icon" aria-hidden="true" direction="left" distance={12}>
                  <svg viewBox="0 0 40 40" fill="none">
                    <path d={practiceIcons[card.icon]} />
                  </svg>
                </SlideIn>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                <span className="practice-card__action">
                  {card.action} <span aria-hidden="true">↗</span>
                </span>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <section
        className="previdencia section-mid"
        id="previdencia"
        aria-labelledby="previdencia-title"
      >
        <div className="page-shell previdencia__inner">
          <SlideIn as="div" className="section-heading section-heading--dark" direction="left">
            <p className="eyebrow eyebrow--gold">Área de atuação</p>
            <h2 id="previdencia-title">
              Direito <em>Previdenciário</em>
            </h2>
            <p>
              Atuação estratégica em todas as etapas do processo previdenciário, desde a análise do
              histórico contributivo e do requerimento administrativo até a defesa judicial dos
              direitos dos segurados, considerando as regras anteriores e posteriores à Reforma da
              Previdência, o direito adquirido e as regras de transição aplicáveis a cada caso.
            </p>
          </SlideIn>
          <StaggerContainer className="service-groups">
            {previdenciaryGroups.map((group, index) => (
              <StaggerItem as="details" className="service-group" key={group.title} open={index === 0}>
                <summary>
                  <span className="service-group__number">0{index + 1}</span>
                  <span className="service-group__title">{group.title}</span>
                  <span className="service-group__count">
                    {String(group.items.length).padStart(2, "0")} itens
                  </span>
                  <span className="service-group__toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {additionalPracticeAreas.map((area, areaIndex) => {
        const isDark = areaIndex % 2 === 1;

        return (
          <section
            className={`legal-area ${isDark ? "section-dark legal-area--dark" : "section-light legal-area--light"}`}
            id={area.id}
            aria-labelledby={`${area.id}-title`}
            key={area.id}
          >
            <div className="page-shell legal-area__inner">
              <SlideIn
                as="div"
                className={`legal-area__heading${isDark ? " legal-area__heading--dark" : ""}`}
                direction="left"
              >
                <p className={`eyebrow${isDark ? " eyebrow--gold" : ""}`}>Área de atuação</p>
                <h2 id={`${area.id}-title`}>{area.title}</h2>
                <p>{area.description}</p>
              </SlideIn>
              <StaggerContainer className="service-groups">
                {area.groups.map((group, groupIndex) => (
                  <StaggerItem as="details" className="service-group" key={group.title} open={groupIndex === 0}>
                    <summary>
                      <span className="service-group__number">
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="service-group__title">{group.title}</span>
                      <span className="service-group__count">
                        {String(group.items.length).padStart(2, "0")} itens
                      </span>
                      <span className="service-group__toggle" aria-hidden="true">
                        +
                      </span>
                    </summary>
                    <ul>
                      {group.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
          </section>
        );
      })}

      <section className="contact section-light" id="contato" aria-labelledby="contact-title">
        <div className="contact__watermark" aria-hidden="true">
          <Image
            src="/assets/emblema-metalico-leao-rosto-original.png"
            alt=""
            width={1239}
            height={1269}
            sizes="(max-width: 760px) 55vw, 25vw"
            className="contact__watermark-image"
          />
        </div>
        <div className="page-shell contact__inner">
          <SlideIn as="div" className="contact__copy" direction="left">
            <p className="eyebrow">Canais oficiais</p>
            <h2 id="contact-title">Vamos conversar?</h2>
            <p>Atendimento em todo o Brasil.</p>
            <TrackedWhatsAppLink
              className="button button--forest"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              Fale pelo WhatsApp <span aria-hidden="true">↗</span>
            </TrackedWhatsAppLink>
          </SlideIn>
          <SlideIn as="div" className="contact__details" direction="right">
            <TrackedWhatsAppLink
              className="contact-link"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-link__label">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <path d="M20.1 11.8a8.1 8.1 0 0 1-12 7.1L4 20l1.1-4a8.1 8.1 0 1 1 15-4.2Z" />
                  <path d="M8.8 8.1c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4 0 .6l-.5.7c-.2.2-.2.4 0 .6.4.7 1 1.3 1.7 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .4-.2 1.1-.7 1.5-.5.4-1.1.7-1.8.6-.6-.1-1.4-.3-2.5-.9-1.5-.8-2.5-1.9-3.2-2.9-.6-.8-.9-1.8-.9-2.4 0-.6.3-1.1.6-1.4Z" />
                </svg>
                WhatsApp
              </span>
              <span>+55 61 99158-7801</span>
              <span className="contact-link__arrow" aria-hidden="true">
                ↗
              </span>
            </TrackedWhatsAppLink>
            <a className="contact-link" href={`mailto:${EMAIL}`}>
              <span className="contact-link__label">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="3" />
                  <path d="m4 7 8 6 8-6" />
                </svg>
                E-mail
              </span>
              <span>{EMAIL}</span>
              <span className="contact-link__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <a className="contact-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">
              <span className="contact-link__label">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
                </svg>
                Instagram
              </span>
              <span>@patricia.vasconcelos.adv</span>
              <span className="contact-link__arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          </SlideIn>
        </div>
      </section>

      <CommitmentSection />

      <section className="security section-dark" aria-labelledby="security-title">
        <Reveal as="div" className="page-shell security__inner">
          <SlideIn as="span" className="security__icon" aria-hidden="true" direction="left" distance={14}>
            !
          </SlideIn>
          <div>
            <p className="eyebrow eyebrow--gold">Segurança</p>
            <h2 id="security-title">Atenção aos canais oficiais</h2>
            <p>
              A comunicação é realizada exclusivamente pelos canais oficiais de atendimento
              divulgados neste site. Não são solicitados pagamentos, transferências ou depósitos
              por meio de contatos de terceiros. Em caso de dúvida, confirme sempre a
              autenticidade do contato pelos canais oficiais.
            </p>
          </div>
        </Reveal>
      </section>
    </>
  );
}
