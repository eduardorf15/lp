"use client";

import { clsx } from "clsx";
import { Plus } from "lucide-react";
import { useId, useState } from "react";

type AccordionItemData = {
  question: string;
  answer: string;
};

export function Accordion({ items }: { items: readonly AccordionItemData[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/8 rounded-2xl bg-paper ring-1 ring-black/5">
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          item={item}
          isOpen={openIndex === index}
          onToggle={() => setOpenIndex((current) => (current === index ? null : index))}
        />
      ))}
    </div>
  );
}

function AccordionItem({
  item,
  isOpen,
  onToggle,
}: {
  item: AccordionItemData;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentId = useId();

  return (
    <div>
      <h3>
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={contentId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
        >
          <span className="text-[15px] font-medium text-ink sm:text-base">{item.question}</span>
          <Plus
            className={clsx(
              "size-5 shrink-0 text-accent-dim transition-transform duration-300 ease-out",
              isOpen && "rotate-45"
            )}
            aria-hidden
          />
        </button>
      </h3>
      <div
        id={contentId}
        role="region"
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 text-[15px] leading-relaxed text-stone-400 sm:px-6">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}
