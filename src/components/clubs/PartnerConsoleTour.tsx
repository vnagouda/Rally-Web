"use client";

import { useState } from "react";
import {
  PartnerConsolePreview,
  ConsoleViewId,
} from "@/components/previews/PartnerConsolePreview";

interface TourTab {
  id: ConsoleViewId;
  label: string;
  heading: string;
  description: string;
  specs: string[];
}

const TOUR_TABS: TourTab[] = [
  {
    id: "daysheet",
    label: "Live Day Sheet",
    heading: "Live multi-sport Day Sheet",
    description:
      "Track every confirmed Rally court booking, matched foursome, and reception walk-in across badminton, squash, tennis, table tennis, pickleball, and studios. The Day Sheet refreshes automatically every 30 seconds in DST-safe Europe/London time.",
    specs: [
      "30-second live multi-sport schedule sync",
      "Reception Desk walk-in court bookings",
      "1-click recurring court blocks with automatic 100% player refunds",
    ],
  },
  {
    id: "memberships",
    label: "Memberships and Tariffs",
    heading: "Memberships and pricing rules",
    description:
      "Upload your existing club member CSV once to unlock verified member tariffs (such as a typical £10.00/hr rate) alongside visitor pricing (such as £26.00/hr). Strict one-account-per-membership-ID enforcement stops tariff sharing automatically.",
    specs: [
      "Instant CSV member roster verification",
      "Strict 1-account-per-membership-ID enforcement",
      "Automated 100% Pricing Coverage Check before publishing slots",
    ],
  },
  {
    id: "reports",
    label: "Treasurer Reports",
    heading: "Treasurer reports and direct payouts",
    description:
      "Reconcile gross court bookings, 100% direct Stripe Connect Standard payouts, and optional closed-loop Club Credit Wallet balances down to the penny in £GBP. Export four clean accounting CSV files directly for your club treasurer.",
    specs: [
      "100% direct Stripe Connect Standard bank settlement",
      "Closed-loop Club Credit Wallets with £0.00 marginal split fees",
      "4 accounting CSV exports for bookings, payouts, credits, and refunds",
    ],
  },
];

export function PartnerConsoleTour() {
  const [activeId, setActiveId] = useState<ConsoleViewId>("daysheet");
  const activeTab =
    TOUR_TABS.find((t) => t.id === activeId) ?? TOUR_TABS[0];

  return (
    <section
      id="console-tour"
      className="w-full bg-pure-alabaster px-5 sm:px-12 py-16 sm:py-24 border-t border-hairline-border"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-[30px] sm:text-[36px] font-bold leading-[1.14] tracking-[-0.028em] text-matte-obsidian">
              Partner console tour
            </h2>
            <p className="text-[15px] text-secondary-zinc">
              Built and ready to demonstrate live with your club committee.
            </p>
          </div>

          {/* Minimal Hairline Tab Bar */}
          <div
            role="tablist"
            aria-label="Partner console tour tabs"
            className="flex flex-wrap items-center gap-6 sm:gap-8 border-b border-hairline-border"
          >
            {TOUR_TABS.map((tab) => {
              const selected = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveId(tab.id)}
                  className={`pb-3 text-[13px] sm:text-[14px] font-semibold border-b-2 transition-colors duration-150 cursor-pointer ${
                    selected
                      ? "text-matte-obsidian border-warm-apricot"
                      : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Tab Panel */}
        <div
          role="tabpanel"
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pt-2"
        >
          <div className="lg:col-span-8">
            <div className="hardware-ipad-light w-full min-h-[340px] sm:min-h-0 sm:aspect-[4/3] bg-matte-obsidian p-2.5 sm:p-3.5 border border-[#27272A] flex">
              <div className="w-full flex-1 hardware-ipad-screen overflow-hidden border border-[#27272A]">
                <PartnerConsolePreview activeView={activeTab.id} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col gap-6">
            <h3 className="text-[24px] font-bold leading-[1.2] tracking-[-0.025em] text-matte-obsidian">
              {activeTab.heading}
            </h3>
            <p className="text-[15px] leading-[1.6] text-secondary-zinc">
              {activeTab.description}
            </p>
            <div className="border-t border-hairline-border pt-4 flex flex-col gap-3">
              {activeTab.specs.map((spec) => (
                <div
                  key={spec}
                  className="pb-3 border-b border-hairline-border text-[13px] font-semibold text-matte-obsidian tabular-nums"
                >
                  {spec}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
