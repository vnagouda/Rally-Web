"use client";

import { assetPath } from "@/lib/assetPath";

export function FoundingCinemaPlate() {
  return (
    <section
      id="founding-pilot"
      className="relative w-full min-h-[72svh] sm:min-h-[78svh] bg-matte-obsidian text-pure-white flex flex-col justify-between overflow-hidden"
    >
      {/* Full-bleed overhead indoor court video with photographic poster fallback */}
      <div className="absolute inset-0 z-0">
        <video
          src={assetPath("/media/overhead-court-sweep.mp4")}
          poster={assetPath("/media/quiet-hours-packed.jpg")}
          autoPlay
          loop
          muted
          playsInline
          aria-label="Overhead view of four adult badminton players rallying on an indoor UK sprung timber court"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Clean dark legibility scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10 cinema-gradient pointer-events-none"
      />

      {/* Spacer pushing editorial typography to bottom-left */}
      <div className="relative z-20 flex-1 min-h-[260px]" />

      {/* Pinned bottom-left Founding Club statement and 4-column hairline spec strip */}
      <div className="relative z-20 w-full max-w-[1280px] mx-auto px-5 sm:px-12 pb-12 sm:pb-16 flex flex-col gap-8">
        <div className="max-w-3xl flex flex-col gap-4">
          <h2 className="text-[32px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-pure-white text-balance">
            Now onboarding our first Founding UK Partner Clubs.
          </h2>
          <p className="text-[15px] sm:text-[17px] leading-[1.55] text-pure-alabaster/80 max-w-2xl">
            Every core workflow is built and ready to demonstrate: live multi-sport Day Sheet, Reception Desk walk-ins, one-click recurring court blocks with automatic 100% player refunds, and direct Stripe Connect Standard payouts.
          </p>
        </div>

        {/* 4-column architectural hairline spec strip */}
        <div className="w-full border-t border-pure-white/20 pt-5 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="flex flex-col gap-1">
            <span className="corner-spec text-pure-alabaster/65">
              FOUNDING PILOT FEE
            </span>
            <span className="text-[15px] font-semibold text-pure-white tabular-nums">
              £0.00 Platform Fee
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="corner-spec text-pure-alabaster/65">
              TYPICAL UK MODEL
            </span>
            <span className="text-[15px] font-semibold text-pure-white tabular-nums">
              £10.00 Member / £26.00 Visitor
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="corner-spec text-pure-alabaster/65">
              UK SLOT DURATIONS
            </span>
            <span className="text-[15px] font-semibold text-pure-white tabular-nums">
              40, 60, 90, 120 Minutes
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="corner-spec text-pure-alabaster/65">
              DOUBLE BOOKINGS
            </span>
            <span className="text-[15px] font-semibold text-pure-white">
              Zero (10-Minute Atomic Hold)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
