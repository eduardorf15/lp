import { Bell, Clock, Home, MessageCircle, Sparkles, type LucideIcon } from "lucide-react";
import { clsx } from "clsx";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/config/site-config";

const ICONS: Record<string, LucideIcon> = {
  home: Home,
  message: MessageCircle,
  bell: Bell,
  sparkles: Sparkles,
  clock: Clock,
};

export function WhyChoose() {
  return (
    <section id="diferenciais" className="relative bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Por que o Zelo"
          title="Conveniência de verdade, não só promessa"
          description="Cada diferencial resolve um incômodo real de quem precisa cuidar do carro no meio da rotina."
          tone="light"
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-black/5 sm:grid-cols-2">
          {siteConfig.differentials.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Sparkles;
            const isLastOdd = index === siteConfig.differentials.length - 1 && siteConfig.differentials.length % 2 === 1;
            return (
              <Reveal key={item.id} delay={index * 0.04} className={clsx("bg-mist", isLastOdd && "sm:col-span-2")}>
                <div className="flex h-full flex-col gap-4 p-7 sm:p-8">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-accent-soft text-accent-dim">
                    <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <div className={clsx(isLastOdd && "sm:max-w-sm")}>
                    <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-stone-400">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
