"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navigation = [
  { href: "#inicio", label: "Início" },
  { href: "#sobre", label: "Sobre" },
  { href: "#areas", label: "Áreas de atuação" },
  { href: "#contato", label: "Contato" },
];

const sectionToNavigation: Record<string, string> = {
  inicio: "#inicio",
  institucional: "#inicio",
  sobre: "#sobre",
  areas: "#areas",
  previdencia: "#areas",
  "direito-bancario": "#areas",
  "direito-civil": "#areas",
  "direito-do-consumidor": "#areas",
  "direito-do-trabalho": "#areas",
  "outras-atuacoes-juridicas": "#areas",
  "atuacao-judicial-extrajudicial": "#areas",
  contato: "#contato",
};

export function SiteNavigation() {
  const [activeHref, setActiveHref] = useState("#inicio");

  useEffect(() => {
    const sections = Object.keys(sectionToNavigation)
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        if (visibleSections.length === 0) return;

        const activationLine = window.innerHeight * 0.24;
        const currentSection = visibleSections.reduce((closest, entry) => {
          const closestDistance = Math.abs(closest.boundingClientRect.top - activationLine);
          const entryDistance = Math.abs(entry.boundingClientRect.top - activationLine);
          return entryDistance < closestDistance ? entry : closest;
        });

        setActiveHref(sectionToNavigation[currentSection.target.id] ?? "#inicio");
      },
      { rootMargin: "-18% 0px -70% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="site-nav" aria-label="Navegação principal">
      {navigation.map((item) => {
        const isActive = activeHref === item.href;

        return (
          <Link
            className={isActive ? "is-active" : undefined}
            key={item.href}
            href={item.href}
            aria-current={isActive ? "location" : undefined}
            onClick={() => setActiveHref(item.href)}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
