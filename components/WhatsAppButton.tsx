"use client";

import { config } from "@/lib/config";
import { track } from "@/lib/analytics";
import type { Locale } from "@/lib/locale";
import Icon from "./Icon";

export default function WhatsAppButton({ locale, label }: { locale: Locale; label: string }) {
  return (
    <a
      href={config.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      onClick={() => track("whatsapp_click", { locale })}
      className="fixed bottom-20 end-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-gold text-ink transition-transform hover:scale-105 sm:bottom-8 sm:end-5 sm:h-14 sm:w-14"
    >
      <Icon name="whatsapp" className="h-6 w-6 sm:h-7 sm:w-7" />
    </a>
  );
}
