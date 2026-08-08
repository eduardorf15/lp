import { siteConfig } from "@/config/site-config";

/** Monta um link wa.me com mensagem pré-preenchida e codificada corretamente. */
export function buildWhatsAppUrl(message: string): string {
  const params = new URLSearchParams({ text: message });
  return `https://wa.me/${siteConfig.whatsapp.number}?${params.toString()}`;
}

export const whatsappLinks = {
  main: buildWhatsAppUrl(siteConfig.whatsapp.messages.main),
  finalCta: buildWhatsAppUrl(siteConfig.whatsapp.messages.finalCta),
  gallery: buildWhatsAppUrl(siteConfig.whatsapp.messages.gallery),
  service: (serviceName: string) =>
    buildWhatsAppUrl(siteConfig.whatsapp.messages.service(serviceName)),
};
