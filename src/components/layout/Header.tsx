"use client";

import { AnimatePresence, motion } from "framer-motion";
import { clsx } from "clsx";
import { Menu, MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/config/site-config";
import { whatsappLinks } from "@/lib/whatsapp";
import { useScrollState } from "@/hooks/useScrollState";

const NAV_LINKS = [
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#processo", label: "Como funciona" },
  { href: "#galeria", label: "Galeria" },
  { href: "#faq", label: "Perguntas" },
];

export function Header() {
  const { scrolled, progress } = useScrollState();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={clsx(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
          scrolled || menuOpen ? "bg-ink/85 backdrop-blur-md shadow-[0_1px_0_0_rgba(255,255,255,0.06)]" : "bg-transparent"
        )}
      >
        <div className="h-0.5 w-full bg-white/10">
          <div className="h-full bg-accent transition-[width] duration-150 ease-out" style={{ width: `${progress * 100}%` }} />
        </div>

        <Container className="flex h-16 items-center justify-between sm:h-18">
          <a href="#top" className="flex items-baseline gap-2 font-display text-xl font-bold tracking-tight text-paper">
            {siteConfig.business.name.toUpperCase()}
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-accent sm:inline">
              Car Care
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-stone-300 transition-colors hover:text-paper"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <WhatsAppButton href={whatsappLinks.main} variant="primary" size="md">
                Agendar
              </WhatsAppButton>
            </div>
            <a
              href={whatsappLinks.main}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Agendar pelo WhatsApp"
              className="inline-flex size-11 items-center justify-center rounded-full bg-accent text-ink transition-transform active:scale-95 sm:hidden"
            >
              <MessageCircle className="size-5" strokeWidth={2.25} />
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="inline-flex size-11 items-center justify-center rounded-full text-paper transition-colors hover:bg-white/10 lg:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-sm lg:hidden"
          >
            <nav className="flex h-full flex-col items-start justify-center gap-1 px-8">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.05, duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="py-3 font-display text-3xl font-semibold text-paper"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 + NAV_LINKS.length * 0.05, duration: 0.35 }}
                className="mt-8"
              >
                <WhatsAppButton href={whatsappLinks.main} size="lg">
                  Agendar pelo WhatsApp
                </WhatsAppButton>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
