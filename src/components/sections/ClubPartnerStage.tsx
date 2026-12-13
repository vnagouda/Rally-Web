"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  PartnerConsolePreview,
  ConsoleViewId,
} from "@/components/previews/PartnerConsolePreview";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

export function ClubPartnerStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const arcStrokeRef = useRef<SVGPathElement>(null);
  const ipadStageRef = useRef<HTMLDivElement>(null);
  const ipadFrameRef = useRef<HTMLDivElement>(null);
  const bgWordmarkRef = useRef<HTMLDivElement>(null);
  const calloutLinesRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeView, setActiveView] = useState<ConsoleViewId>("daysheet");

  useEffect(() => {
    const section = sectionRef.current;
    const arcStroke = arcStrokeRef.current;
    const ipadStage = ipadStageRef.current;
    const ipadFrame = ipadFrameRef.current;
    const bgWordmark = bgWordmarkRef.current;
    if (!section || !arcStroke || !ipadStage || !ipadFrame || !bgWordmark) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Scrub Warm Apricot parabolic shuttle arc on theme transition
      const arcLength = arcStroke.getTotalLength();
      gsap.set(arcStroke, {
        strokeDasharray: arcLength,
        strokeDashoffset: arcLength,
      });

      gsap.to(arcStroke, {
        strokeDashoffset: 0,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 92%",
          end: "top 25%",
          scrub: 0.6,
        },
      });

      // 2. Scrub iPad Pro 3D pitch from rotateX(16deg) scale(0.92) to flat rotateX(0deg) scale(1)
      gsap.fromTo(
        ipadFrame,
        {
          rotateX: 16,
          scale: 0.92,
          transformPerspective: 1200,
          transformOrigin: "50% 60%",
        },
        {
          rotateX: 0,
          scale: 1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ipadStage,
            start: "top 85%",
            end: "center 50%",
            scrub: 0.65,
          },
        }
      );

      // 3. Trace 4 hairline architectural blueprint callout lines outward
      const validLines = calloutLinesRef.current.filter(
        (el): el is HTMLDivElement => Boolean(el)
      );
      validLines.forEach((line, index) => {
        const isLeft = index < 2;
        gsap.fromTo(
          line,
          {
            scaleX: 0,
            transformOrigin: isLeft ? "right center" : "left center",
          },
          {
            scaleX: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: ipadStage,
              start: "top 68%",
              end: "center 42%",
              scrub: 0.6,
            },
          }
        );
      });

      // 4. Oversized background wordmark horizontal parallax drift (0.15x scroll)
      gsap.fromTo(
        bgWordmark,
        { xPercent: -6 },
        {
          xPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="clubs"
      className="relative w-full bg-matte-obsidian text-pure-alabaster overflow-hidden"
    >
      {/* Top Edge: Shuttle-Arc Parabolic SVG Transition from #F5F5F7 to #111113 */}
      <div className="w-full bg-pure-alabaster leading-none relative">
        <svg
          viewBox="0 0 1440 132"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-[64px] sm:h-[112px] block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 10 Q 720 132 1440 10 L 1440 132 L 0 132 Z"
            fill="#111113"
          />
          <path
            ref={arcStrokeRef}
            d="M0 10 Q 720 132 1440 10"
            stroke="#EA580C"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Subtle Ambient Dark Court Grid Video Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 top-24 z-0 pointer-events-none opacity-25 overflow-hidden"
      >
        <video
          src={assetPath("/media/dark-court-grid.mp4")}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-matte-obsidian via-transparent to-matte-obsidian" />
      </div>

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-5 sm:px-12 py-16 sm:py-24 flex flex-col gap-16">
        {/* Background Horizontal Parallax Typography + Centred 3D iPad Pro + 4 Blueprint Callouts */}
        <div
          ref={ipadStageRef}
          className="relative w-full flex flex-col items-center justify-center pt-4"
        >
          <div
            ref={bgWordmarkRef}
            aria-hidden="true"
            className="charcoal-bg-wordmark text-center select-none pointer-events-none will-change-transform"
          >
            QUIET HOURS PACKED
          </div>

          {/* Interactive Partner Console View Switcher */}
          <div
            role="tablist"
            aria-label="Partner Console preview views"
            className="relative z-20 -mt-4 sm:-mt-8 mb-8 flex flex-wrap items-center justify-center gap-6 sm:gap-8 border-b border-hairline-dark"
          >
            {(
              [
                { id: "daysheet", label: "Live Day Sheet" },
                { id: "memberships", label: "Memberships and Tariffs" },
                { id: "reports", label: "Treasurer Reports" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeView === tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`pb-3 text-[13px] font-semibold border-b-2 transition-colors duration-150 cursor-pointer ${
                  activeView === tab.id
                    ? "text-pure-white border-warm-apricot"
                    : "text-dark-muted border-transparent hover:text-pure-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Blueprint Callouts */}
            <div className="lg:col-span-3 flex flex-col gap-8 lg:gap-12 lg:text-right order-2 lg:order-1">
              <div className="flex flex-col lg:items-end gap-2">
                <span className="corner-spec text-pure-alabaster">
                  100% DIRECT STRIPE PAYOUTS
                </span>
                <div
                  ref={(el) => {
                    calloutLinesRef.current[0] = el;
                  }}
                  className="w-full h-px bg-warm-apricot will-change-transform"
                />
              </div>

              <div className="flex flex-col lg:items-end gap-2">
                <span className="corner-spec text-pure-alabaster tabular-nums">
                  £0.00 FOUNDING PILOT FEE
                </span>
                <div
                  ref={(el) => {
                    calloutLinesRef.current[1] = el;
                  }}
                  className="w-full h-px bg-operational-teal will-change-transform"
                />
              </div>
            </div>

            {/* Centred iPad Pro Frame (Scrubbed 3D Pitch) */}
            <div className="lg:col-span-6 order-1 lg:order-2 [perspective:1200px]">
              <div
                ref={ipadFrameRef}
                className="hardware-ipad w-full min-h-[340px] sm:min-h-0 sm:aspect-[4/3] bg-matte-obsidian p-2.5 sm:p-3.5 border border-hairline-dark will-change-transform flex"
              >
                <div className="w-full flex-1 hardware-ipad-screen overflow-hidden border border-hairline-dark">
                  <PartnerConsolePreview activeView={activeView} />
                </div>
              </div>
            </div>

            {/* Right Blueprint Callouts */}
            <div className="lg:col-span-3 flex flex-col gap-8 lg:gap-12 text-left order-3">
              <div className="flex flex-col items-start gap-2">
                <span className="corner-spec text-pure-alabaster">
                  KEEP YOUR EXISTING SOFTWARE
                </span>
                <div
                  ref={(el) => {
                    calloutLinesRef.current[2] = el;
                  }}
                  className="w-full h-px bg-warm-apricot will-change-transform"
                />
              </div>

              <div className="flex flex-col items-start gap-2">
                <span className="corner-spec text-pure-alabaster">
                  OPTIONAL CLUB CREDIT WALLETS
                </span>
                <div
                  ref={(el) => {
                    calloutLinesRef.current[3] = el;
                  }}
                  className="w-full h-px bg-operational-teal will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Editorial Split on Matte Obsidian */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-10 border-t border-hairline-dark">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="text-[30px] sm:text-[42px] font-bold leading-[1.12] tracking-[-0.03em] text-pure-alabaster text-balance">
              Fill empty court hours without replacing your club software.
            </h2>
            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-dark-muted max-w-xl">
              Rally works like Deliveroo for UK racquet clubs. Carve out quiet or visitor hours alongside MyCourts and receive pre-paid bookings onto one live multi-sport Day Sheet.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-3">
            <Link
              href="/clubs"
              className="inline-flex items-center justify-center rounded-full bg-pure-white/10 text-pure-white border border-hairline-dark px-6 py-3.5 text-[14px] font-semibold hover:bg-pure-white/15 transition-colors duration-150"
            >
              Partner Console and Economics
            </Link>
            <a
              href="#founding-club-apply"
              className="inline-flex items-center justify-center rounded-full bg-warm-apricot text-matte-obsidian px-7 py-3.5 text-[14px] font-bold hover:bg-warm-apricot-bright transition-colors duration-150"
            >
              Become a Founding Club
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
