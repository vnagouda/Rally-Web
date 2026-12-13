"use client";

import { useState } from "react";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can someone open a game without a booked court?",
    answer:
      "No. Every open game sits on a paid, confirmed court booking locked with a ten-minute checkout hold, preventing ghost games and double bookings.",
  },
  {
    question: "Do clubs need to replace MyCourts or existing software?",
    answer:
      "No. Clubs keep their current booking system, carve out quiet or visitor hours for Rally to fill, and manage incoming pre-paid bookings in the Partner Console.",
  },
  {
    question: "How does automatic cost splitting work?",
    answer:
      "The host locks the court upfront and joiners pay their share in-app before their spot is confirmed. At the club drop-out cutoff, Rally reimburses collected shares back to the host automatically.",
  },
  {
    question: "How do clubs reduce card processing fees?",
    answer:
      "Optional closed-loop Club Credit Wallets let regular players top up once (for example £50.00), reducing card fees from roughly 3.5% toward 1.9% with £0.00 marginal fee on credit bookings and splits.",
  },
];

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-hairline-border">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question} className="border-b border-hairline-border">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-5 flex items-center justify-between gap-6 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-warm-apricot focus-visible:ring-offset-2 focus-visible:ring-offset-pure-alabaster"
              >
                <span className="text-[17px] sm:text-[18px] font-semibold tracking-[-0.015em] text-matte-obsidian group-hover:text-warm-apricot transition-colors duration-150">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[20px] font-medium text-secondary-zinc shrink-0 tabular-nums w-6 text-right"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              className="pb-5 pr-8"
            >
              <p className="text-[14px] sm:text-[15px] leading-[1.6] text-secondary-zinc max-w-prose">
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
