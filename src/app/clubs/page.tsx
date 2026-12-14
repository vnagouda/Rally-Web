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
      "Keep MyCourts or your current setup and allocate chosen quiet or visitor hours to Rally.",
  },
  {
    label: "Direct Settlement",
    value:
      "100% direct Stripe Connect Standard payouts straight into your club bank account.",
  },
  {
    label: "Founding Pilot Fee",
    value: "£0.00 platform fee for Founding UK Partner Clubs.",
    highlight: true,
  },
  {
    label: "Club Credit Wallets",
    value:
      "Optional closed-loop club credit reduces effective card fees from roughly 3.5% on £10.00 bookings toward 1.9% on £50.00 top-ups, with £0.00 fee on credit splits and refunds.",
  },
  {
    label: "Members and Tariffs",
    value:
      "Upload your member CSV once with one-account-per-ID verification and an automated 100% Pricing Coverage Check.",
  },
  {
    label: "Multi-Sport Console",
    value:
      "Live Day Sheet across badminton, squash, tennis, table tennis, pickleball, and studios, plus Reception Desk walk-ins, one-click court blocks, and 4 accounting CSV exports.",
  },
];

export default function ClubsPage() {
  return (
    <main className="relative w-full bg-pure-alabaster text-matte-obsidian">
      {/* Section 1: Matte Obsidian Editorial Hero */}
      <section
        id="clubs-hero"
        className="relative w-full bg-matte-obsidian text-pure-alabaster overflow-hidden flex flex-col px-5 sm:px-12 pt-6 sm:pt-8 pb-16 sm:pb-24 gap-10 sm:gap-14"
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

        {/* Slogan Front and Centre at the Top */}
        <div className="relative z-20 w-full max-w-[1280px] mx-auto flex flex-col items-center text-center gap-5 pt-2 sm:pt-4">
          <h1 className="text-[38px] sm:text-[58px] lg:text-[72px] font-extrabold leading-[1.03] tracking-[-0.036em] text-pure-white text-balance max-w-4xl">
            Turning quiet hours{" "}
            <span className="text-warm-apricot">packed.</span>
          </h1>
          <p className="text-[15px] sm:text-[18px] leading-[1.55] text-dark-muted max-w-xl">
            Fill empty club courts with guaranteed, pre-paid players without replacing your existing software.
          </p>
          <div className="pt-1">
            <a
              href="#pilot-request"
              className="inline-flex items-center justify-center rounded-full bg-warm-apricot text-matte-obsidian px-7 py-3.5 text-[14px] font-bold hover:bg-warm-apricot-bright transition-colors duration-150"
            >
              Apply as a Founding Club
            </a>
          </div>
        </div>

        {/* Clean Architectural Plate + Uncluttered Floating Tablet Below */}
        <div className="relative z-10 w-full max-w-[1040px] mx-auto rounded-2xl overflow-hidden border border-hairline-dark bg-dark-surface-container min-h-[320px] sm:min-h-[420px] flex items-center justify-center p-4 sm:p-10">
          <img
            src={assetPath("/media/quiet-hours-packed.jpg")}
            alt="Four adult players completing a badminton doubles rally inside a UK club hall"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hero-scrim pointer-events-none"
          />

          <div className="relative z-20 w-full max-w-[540px]">
            <div className="hardware-ipad w-full min-h-[300px] sm:min-h-0 sm:aspect-[4/3] bg-matte-obsidian p-2.5 sm:p-3 border border-hairline-dark flex">
              <div className="w-full flex-1 hardware-ipad-screen overflow-hidden border border-hairline-dark">
                <PartnerConsolePreview activeView="daysheet" />
              </div>
            </div>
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
