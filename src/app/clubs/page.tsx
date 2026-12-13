import type { Metadata } from "next";
import Link from "next/link";
import { PartnerConsolePreview } from "@/components/previews/PartnerConsolePreview";
import { PartnerConsoleTour } from "@/components/clubs/PartnerConsoleTour";
import { DualIntakeForm } from "@/components/DualIntakeForm";
import { FloatingDock } from "@/components/FloatingDock";
import { SiteFooter } from "@/components/SiteFooter";
import { assetPath } from "@/lib/assetPath";

export const metadata: Metadata = {
  title: "Rally for Clubs | Founding UK Partner Onboarding (£0.00 Pilot Fee)",
  description:
    "Turning quiet hours packed for UK racquet clubs without replacing MyCourts or existing club software. 100% direct Stripe Connect Standard payouts and £0.00 Founding Pilot platform fee.",
};

const ECONOMICS_ROWS = [
  {
    label: "Existing Software",
    value:
      "Keep MyCourts, ClubSpark, or your current setup. Carve out chosen quiet or visitor hours for Rally to fill without switching your back-office system.",
  },
  {
    label: "Direct Settlement",
    value:
      "100% direct Stripe Connect Standard settlement straight into your club's own bank account on every confirmed court booking.",
  },
  {
    label: "Founding Pilot Fee",
    value: "£0.00 platform fee for Founding UK Partner Clubs.",
    highlight: true,
  },
  {
    label: "Club Credit Wallets",
    value:
      "Optional closed-loop Club Credit Wallets (club-specific, non-transferable, never cross-club e-money) compress effective card fees from roughly 3.5% on £10.00 bookings toward roughly 1.9% on £50.00 top-ups, with £0.00 marginal card fee on credit bookings, splits, and refunds.",
  },
  {
    label: "Member Roster Sync",
    value:
      "Upload your member CSV once for instant verification with strict one-account-per-membership-ID enforcement.",
  },
  {
    label: "Pricing Coverage Check",
    value:
      "Automated 100% Pricing Coverage Check prevents unpriced schedule gaps across typical UK member (for example £10.00/hr) and visitor (for example £26.00/hr) tariffs.",
  },
  {
    label: "Multi-Sport Day Sheet",
    value:
      "Live 30-second-synced Partner Day Sheet covering badminton, squash, tennis, table tennis, pickleball, and studios across 40, 60, 90, and 120 minute slots in DST-safe Europe/London time.",
  },
  {
    label: "Reception and Court Blocks",
    value:
      "Record Reception Desk walk-in bookings directly and trigger one-click recurring court blocks with automatic 100% player refunds.",
  },
  {
    label: "Treasurer CSV Exports",
    value:
      "Four clean accounting CSV exports covering gross bookings, direct Stripe payouts, Club Credit Wallet ledgers, and automated refunds.",
  },
];

export default function ClubsPage() {
  return (
    <main className="relative w-full bg-pure-alabaster text-matte-obsidian">
      {/* Section 1: Matte Obsidian Editorial Hero */}
      <section
        id="clubs-hero"
        className="relative w-full min-h-[88svh] bg-matte-obsidian text-pure-alabaster overflow-hidden flex flex-col justify-between px-5 sm:px-12 pt-7 sm:pt-9 pb-14 sm:pb-16"
      >
        {/* Top Corner Specs */}
        <div className="relative z-30 w-full max-w-[1280px] mx-auto flex items-center sm:items-start justify-between gap-3">
          <Link href="/" aria-label="Rally home" className="shrink-0">
            <img
              src={assetPath("/brand/logo-primary-white.svg")}
              alt="Rally"
              className="h-7 sm:h-10 w-auto"
            />
          </Link>
          <div className="text-right min-w-0">
            <p className="corner-spec text-[9.5px] sm:text-[11px] text-pure-alabaster">
              FOUNDING UK CLUB PILOTS OPEN
            </p>
            <p className="corner-spec text-[9.5px] sm:text-[11px] text-operational-teal tabular-nums">
              £0.00 PILOT FEE AND DIRECT STRIPE
            </p>
          </div>
        </div>

        {/* Giant Background PARTNER Wordmark + Architectural Plate + Floating Tablet */}
        <div className="relative z-10 w-full max-w-[1280px] mx-auto my-6 sm:my-8 flex flex-col items-center justify-center">
          <div
            aria-hidden="true"
            className="partner-bg-wordmark w-full text-center select-none pointer-events-none"
          >
            PARTNER
          </div>

          <div className="relative w-full max-w-5xl -mt-4 sm:-mt-12 rounded-2xl overflow-hidden border border-hairline-dark bg-dark-surface-container min-h-[340px] sm:min-h-[430px] flex items-center justify-center p-3 sm:p-10">
            <img
              src={assetPath("/media/quiet-hours-packed.jpg")}
              alt="Four adult players completing a badminton doubles rally inside a UK club hall"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 hero-scrim pointer-events-none"
            />

            {/* Grounded Floating iPad Pro showing Partner Day Sheet */}
            <div className="relative z-20 w-full max-w-[580px]">
              <div className="hardware-ipad w-full min-h-[320px] sm:min-h-0 sm:aspect-[4/3] bg-matte-obsidian p-2.5 sm:p-3 border border-hairline-dark flex">
                <div className="w-full flex-1 hardware-ipad-screen overflow-hidden border border-hairline-dark">
                  <PartnerConsolePreview activeView="daysheet" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-Left Headline, Operational Subcopy & Primary Warm Apricot CTA */}
        <div className="relative z-30 w-full max-w-[1280px] mx-auto pt-4 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-3xl">
            <h1 className="text-[34px] sm:text-[48px] font-bold leading-[1.08] tracking-[-0.032em] text-pure-white text-balance">
              Turning quiet court hours packed without replacing your club software.
            </h1>
            <p className="text-[15px] sm:text-[17px] leading-[1.55] text-dark-muted max-w-2xl">
              Rally plugs into carved-out quiet or visitor slots alongside MyCourts or your existing reception sheets. Keep full control over member pricing, cancellation cutoffs, and 100% direct Stripe Connect payouts into your club bank account.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#pilot-request"
              className="inline-flex items-center justify-center rounded-full bg-warm-apricot text-matte-obsidian px-7 py-3.5 text-[14px] font-bold hover:bg-warm-apricot-bright transition-colors duration-150"
            >
              Apply as a Founding Club
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: Zero-Disruption Club Economics Ledger (Pure Alabaster) */}
      <section
        id="economics"
        className="w-full bg-pure-alabaster px-5 sm:px-12 py-16 sm:py-24"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="text-[30px] sm:text-[36px] font-bold leading-[1.14] tracking-[-0.028em] text-matte-obsidian">
              Zero-disruption club economics
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc">
              Like Deliveroo or Uber Eats for UK racquet clubs, Rally brings guaranteed, pre-paid players into empty hours while your committee keeps complete financial and operational control.
            </p>
          </div>

          {/* Open Swiss Architectural 2-Column Ledger */}
          <div className="w-full border-t border-hairline-border">
            {ECONOMICS_ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-1 md:grid-cols-12 py-6 border-b border-hairline-border gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4">
                  <span className="text-[14px] font-semibold text-matte-obsidian">
                    {row.label}
                  </span>
                </div>
                <div className="md:col-span-8">
                  <p
                    className={`tabular-nums ${
                      row.highlight
                        ? "text-[24px] sm:text-[28px] font-extrabold tracking-[-0.025em] text-matte-obsidian"
                        : "text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc"
                    }`}
                  >
                    {row.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Interactive 3-Tab Partner Console Tour */}
      <PartnerConsoleTour />

      {/* Section 4: Direct Founding Club Application Form & Minimal Footer */}
      <section
        id="pilot-request"
        className="w-full bg-pure-alabaster px-5 sm:px-12 pt-16 sm:pt-24 border-t border-hairline-border"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="text-[30px] sm:text-[36px] font-bold leading-[1.14] tracking-[-0.028em] text-matte-obsidian">
                Apply for a Founding Club Pilot
              </h2>
              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-secondary-zinc max-w-prose">
                Share your court count and current booking setup. We will walk your committee through the live Partner Console and configure a carved-out quiet-hours test schedule within two working days.
              </p>
              <div className="border-t border-hairline-border pt-4 mt-2 flex flex-col gap-2 text-[13px] text-secondary-zinc tabular-nums">
                <p>Founding Pilot Platform Fee: £0.00</p>
                <p>Payouts: 100% direct Stripe Connect Standard</p>
                <p>Commitment: Zero software replacement required</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <DualIntakeForm clubOnly />
            </div>
          </div>

          <SiteFooter />
        </div>
      </section>

      <FloatingDock variant="clubs" />
    </main>
  );
}
