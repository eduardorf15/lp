"use client";

import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { whatsappLinks } from "@/lib/whatsapp";
import { useScrollState } from "@/hooks/useScrollState";

/** Botão flutuante discreto: some no topo (hero já tem CTA) e some perto do rodapé (CTA final já visível). */
export function FloatingWhatsApp() {
  const { floatingVisible } = useScrollState();

  return (
    <AnimatePresence>
      {floatingVisible && (
        <motion.a
          href={whatsappLinks.main}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar pelo WhatsApp"
          initial={{ opacity: 0, scale: 0.7, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-accent text-ink shadow-[0_10px_30px_-6px_rgba(0,0,0,0.45)] [padding-bottom:env(safe-area-inset-bottom)] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="size-6" strokeWidth={2.25} />
          <span className="absolute -right-0.5 -top-0.5 flex size-3.5 items-center justify-center rounded-full bg-ink">
            <span className="size-1.5 rounded-full bg-accent" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
