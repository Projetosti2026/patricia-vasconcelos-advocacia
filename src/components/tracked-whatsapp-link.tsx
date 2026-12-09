"use client";

import { sendGAEvent } from "@next/third-parties/google";
import type { ComponentPropsWithoutRef } from "react";

type TrackedWhatsAppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
};

export function TrackedWhatsAppLink({
  href,
  children,
  ...anchorProps
}: TrackedWhatsAppLinkProps) {
  function trackWhatsAppClick() {
    sendGAEvent("event", "whatsapp_click", {
      event_category: "contact",
      event_label: "whatsapp",
      page_location: window.location.href,
      link_url: href,
    });
  }

  return (
    <a {...anchorProps} href={href} onClick={trackWhatsAppClick}>
      {children}
    </a>
  );
}
