"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { FadeIn, Reveal, StaggerContainer, StaggerItem } from "@/components/motion-animations";

const principles = [
  {
    title: "Confiança",
    text: "Atendimento pautado pela transparência, responsabilidade e dedicação em cada etapa.",
    icon: (
      <>
        <path d="M24 5 38 10v11c0 9-5.9 15-14 19-8.1-4-14-10-14-19V10l14-5Z" />
        <path d="m17.5 22 4.3 4.3 8.7-9" />
      </>
    ),
  },
  {
    title: "Compromisso",
    text: "Cada demanda recebe atenção individualizada, com seriedade e acompanhamento responsável.",
    icon: (
      <>
        <path d="m8 25 8-8a5 5 0 0 1 7 0l1 1 1-1a5 5 0 0 1 7 0l8 8-12 13a5 5 0 0 1-7 0L8 25Z" />
        <path d="m17 26 4-4a4 4 0 0 1 6 0l1 1-7 7M8 25l-4 4 7 10M40 25l4 4-7 10" />
      </>
    ),
  },
  {
    title: "Ética",
    text: "Atuação orientada pela ética profissional, respeito e compromisso com a advocacia.",
    icon: (
      <>
        <path d="M24 7v31M14 39h20M18 12h12M24 7l-3 3h6l-3-3Z" />
        <path d="m12 15-7 13h14l-7-13ZM36 15l-7 13h14l-7-13ZM5 28c1 4 4 6 7 6s6-2 7-6M29 28c1 4 4 6 7 6s6-2 7-6" />
      </>
    ),
  },
];

const REVIEWS_URL =
  "https://www.google.com/maps/place//@-15.7759057,-47.8306966,10z/data=!3m1!4b1!4m3!3m2!1s0x6ab89a93c38d1105:0xdea9f17002e2c130!12e1?entry=ttu&g_ep=EgoyMDI2MTIwNi4wIKXMDSoASAFQAw%3D%3D";

export function CommitmentSection() {
  const [selected, setSelected] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  function select(index: number, focus = false) {
    const next = (index + principles.length) % principles.length;
    setSelected(next);
    if (focus) document.getElementById(`commitment-tab-${next}`)?.focus();
  }

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      select(selected + 1, true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      select(selected - 1, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      select(0, true);
    } else if (event.key === "End") {
      event.preventDefault();
      select(principles.length - 1, true);
    }
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    swipeStart.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!swipeStart.current) return;
    const dx = event.clientX - swipeStart.current.x;
    const dy = event.clientY - swipeStart.current.y;
    swipeStart.current = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) select(selected + (dx < 0 ? 1 : -1));
  }

  return (
    <section className="commitment section-light" aria-labelledby="commitment-title">
      <div className="page-shell commitment__inner">
        <FadeIn as="header" className="commitment__heading">
          <p className="eyebrow">Princípios do escritório</p>
          <h2 id="commitment-title">Nosso compromisso com você</h2>
          <p>Conheça os princípios que orientam nosso atendimento.</p>
        </FadeIn>

        <StaggerContainer className="commitment__tabs" role="tablist" aria-label="Princípios do atendimento">
          {principles.map((principle, index) => (
            <StaggerItem
              as="button"
              aria-controls="commitment-panel"
              aria-selected={selected === index}
              className={`commitment__tab${selected === index ? " is-selected" : ""}`}
              id={`commitment-tab-${index}`}
              key={principle.title}
              onClick={() => select(index)}
              onKeyDown={onTabKeyDown}
              role="tab"
              tabIndex={selected === index ? 0 : -1}
              type="button"
            >
              <span className="commitment__circle">
                <svg aria-hidden="true" viewBox="0 0 48 48" fill="none">
                  {principle.icon}
                </svg>
              </span>
              <span>{principle.title}</span>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal
          as="div"
          aria-labelledby={`commitment-tab-${selected}`}
          className="commitment__panel"
          id="commitment-panel"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          role="tabpanel"
          tabIndex={0}
        >
          <p className="eyebrow eyebrow--gold">{principles[selected].title}</p>
          <p>{principles[selected].text}</p>
          <span className="commitment__position" aria-live="polite">
            {selected + 1} / {principles.length}
          </span>
        </Reveal>

        <FadeIn
          as="a"
          className="commitment__review"
          href={REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="commitment__review-brand" aria-hidden="true">
            <Image
              alt=""
              className="commitment__review-google"
              height={28}
              src="/assets/google-g-icon-google-official.png"
              width={28}
            />
          </span>
          <span className="commitment__review-content">
            <strong>Avalie nosso atendimento no Google</strong>
            <small>Sua opinião é importante para nós</small>
            <span className="commitment__review-stars" role="img" aria-label="Cinco estrelas">
              ★★★★★
            </span>
          </span>
          <span className="commitment__review-spacer" aria-hidden="true" />
        </FadeIn>
      </div>
    </section>
  );
}
