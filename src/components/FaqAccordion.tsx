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
      "No. Every open game on Rally sits on a paid, confirmed court booking locked with a ten-minute atomic checkout hold, plus a five-minute 3DS verification extension. That removes ghost games and double bookings from day one.",
  },
  {
    question: "Do clubs have to replace software like MyCourts to join Rally?",
    answer:
      "No. Rally plugs in alongside your existing booking system, much like Deliveroo or Uber Eats does for restaurants. Clubs carve out selected quiet or visitor hours for Rally to fill and manage incoming pre-paid bookings from the Partner Console.",
  },
  {
    question: "How does automatic cost splitting and host reimbursement work?",
    answer:
      "The host pays upfront to lock the court slot, for example £26.00 for a typical UK visitor hour or £10.00 for a member hour. Joining players pay their exact share in-app before their spot is confirmed. At the club drop-out cutoff (2, 6, 12, 24, or 48 hours before start), Rally reimburses collected joiner shares automatically back to the host card or Club Credit Wallet.",
  },
  {
    question: "How do optional closed-loop Club Credit Wallets reduce card fees?",
    answer:
      "Club Credit Wallets are club-specific, non-transferable, and never cross-club e-money. When regular players top up £50.00 once instead of paying per booking, effective card processing fees compress from roughly 3.5% on a £10.00 booking toward roughly 1.9% on a £50.00 top-up, with £0.00 marginal card fee on credit bookings, splits, and refunds.",
  },
  {
    question: "Are skill levels and attendance reliability combined into one score?",
    answer:
      "No, they are kept strictly separate. Players match on the 1 to 7 UK Club Skill Scale (Level 1 Complete Beginner through Level 7 County/Pro), where a Bayesian Community Level activates after three or more peer ratings with recency decay. Reliability Score is tracked independently across the last 20 games, and no-shows require strict greater-than-50% majority confirmation.",
  },
  {
    question: "How does Rally handle 18+ safety, privacy, and UK GDPR compliance?",
    answer:
      "Rally enforces a mandatory 18+ age gate across the UK. Public player profiles display first name and last initial only, game chat runs automated PII filtering, notifications respect UK quiet hours from 22:00 to 07:00, and every member has self-service UK GDPR data export and account deletion.",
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
