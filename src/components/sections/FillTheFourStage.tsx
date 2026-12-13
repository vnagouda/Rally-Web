"use client";

import {
  MobileCheckoutPreview,
  MobileGameDetailPreview,
} from "@/components/previews/MobilePreviews";
import { assetPath } from "@/lib/assetPath";

export function FillTheFourStage() {
  return (
    <section
      id="players"
      className="w-full bg-pure-alabaster px-5 sm:px-12 py-16 sm:py-24 border-t border-hairline-border"
    >
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12 sm:gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[30px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-matte-obsidian text-balance">
              Everything you need to book a court, split the cost, and step straight on.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc">
              Every game starts with a confirmed court booking and upfront player shares, so nobody chases bank transfers afterwards.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-4">
          {/* Left 6 cols: Overlapping minimal app previews */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-start py-2 overflow-hidden sm:overflow-visible">
            <div className="hardware-iphone w-[166px] h-[342px] sm:w-[216px] sm:h-[444px] p-[5px] relative z-10 shrink-0">
              <div className="w-full h-full rounded-[31px] bg-[#09090B] p-[2px] overflow-hidden">
                <div className="w-full h-full hardware-iphone-screen overflow-hidden">
                  <MobileCheckoutPreview />
                </div>
              </div>
            </div>
            <div className="hardware-iphone w-[166px] h-[342px] sm:w-[216px] sm:h-[444px] p-[5px] relative z-20 -ml-7 sm:-ml-12 mt-8 sm:mt-12 shrink-0">
              <div className="w-full h-full rounded-[31px] bg-[#09090B] p-[2px] overflow-hidden">
                <div className="w-full h-full hardware-iphone-screen overflow-hidden">
                  <MobileGameDetailPreview />
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 cols: Clean 3-row showcase of what the app offers */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="py-6 sm:py-7 border-b border-hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-find-a-court.svg")}
                alt="Book confirmed club courts"
                className="w-20 sm:w-24 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Book confirmed courts
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Reserve open club slots in seconds with zero double bookings.
                </p>
              </div>
            </div>

            <div className="py-6 sm:py-7 border-b border-hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-join-a-game.svg")}
                alt="Split court costs automatically"
                className="w-20 sm:w-24 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Split costs automatically
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Joiners pay upfront and hosts are reimbursed automatically at cutoff.
                </p>
              </div>
            </div>

            <div className="py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-play-and-rate.svg")}
                alt="Match at your UK club skill level"
                className="w-20 sm:w-24 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[18px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Match at your level
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Find balanced foursomes across UK levels one to seven with tracked attendance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
