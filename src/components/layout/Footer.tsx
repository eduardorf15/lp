import { Clock, MapPin, MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/config/site-config";
import { whatsappLinks } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();
  const locationLabel = siteConfig.location.condoName || siteConfig.location.fallbackLabel;

  return (
    <footer className="bg-ink text-stone-300">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-display text-2xl font-bold text-paper">{siteConfig.business.name.toUpperCase()}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-stone-400">{siteConfig.business.tagline}</p>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>{locationLabel}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <span>{siteConfig.hours.display}</span>
            </div>
            <div className="flex items-start gap-2.5">
              <MessageCircle className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              <a href={whatsappLinks.main} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                Falar no WhatsApp
              </a>
            </div>
          </div>

          <div className="sm:text-right">
            <a
              href={whatsappLinks.main}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center rounded-full bg-accent px-6 text-sm font-medium text-ink transition-transform active:scale-95"
            >
              Agendar pelo WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-stone-400">
          <p>
            © {year} {siteConfig.business.fullName}. Todos os direitos reservados.
          </p>
        </div>
      </Container>
    </footer>
  );
}
