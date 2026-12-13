"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import {
  MobileCheckoutPreview,
  MobileGameDetailPreview,
} from "@/components/previews/MobilePreviews";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

function formatGbp(amount: number): string {
  return `£${amount.toFixed(2)}`;
}

export function FillTheFourStage() {
  const pinSectionRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [tariff, setTariff] = useState<10 | 26>(26);
  const [players, setPlayers] = useState<2 | 4 | 6>(4);
  const [scrollPlayersFilled, setScrollPlayersFilled] = useState<number>(4);
  const [scrollPhase, setScrollPhase] = useState<1 | 2 | 3>(3);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const activePlayers = isUserInteracting ? players : scrollPlayersFilled;
  const perPlayer = tariff / activePlayers;
  const hostReimbursement = tariff - perPlayer;

  useEffect(() => {
    const pinEl = pinSectionRef.current;
    const svg = svgRef.current;
    if (!pinEl || !svg) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const lockRect = svg.querySelector<SVGRectElement>(
          "#court-lock-apricot"
        );
        const reimbursePaths = svg.querySelectorAll<SVGPathElement>(
          "#reimburse-p2, #reimburse-p3, #reimburse-p4"
        );
        const token1 = svg.querySelector<SVGGElement>("#token-p1");
        const token2 = svg.querySelector<SVGGElement>("#token-p2");
        const token3 = svg.querySelector<SVGGElement>("#token-p3");
        const token4 = svg.querySelector<SVGGElement>("#token-p4");
        const path1 = svg.querySelector<SVGPathElement>("#path-p1");
        const path2 = svg.querySelector<SVGPathElement>("#path-p2");
        const path3 = svg.querySelector<SVGPathElement>("#path-p3");
        const path4 = svg.querySelector<SVGPathElement>("#path-p4");

        if (
          !lockRect ||
          !token1 ||
          !token2 ||
          !token3 ||
          !token4 ||
          !path1 ||
          !path2 ||
          !path3 ||
          !path4
        ) {
          return;
        }

        const lockLength = lockRect.getTotalLength();
        gsap.set(lockRect, {
          strokeDasharray: lockLength,
          strokeDashoffset: lockLength,
        });

        reimbursePaths.forEach((p) => {
          const len = p.getTotalLength();
          gsap.set(p, {
            strokeDasharray: len,
            strokeDashoffset: len,
            opacity: 0,
          });
        });

        // Clear static SVG transform attribute so GSAP MotionPath controls position cleanly
        [token1, token2, token3, token4].forEach((tok) => {
          tok.removeAttribute("transform");
          gsap.set(tok, { opacity: 0, scale: 0.72, transformOrigin: "50% 50%" });
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: pinEl,
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            onUpdate: (self) => {
              const p = self.progress;
              if (p < 0.28) {
                setScrollPhase(1);
                setScrollPlayersFilled(1);
              } else if (p < 0.44) {
                setScrollPhase(2);
                setScrollPlayersFilled(2);
              } else if (p < 0.58) {
                setScrollPhase(2);
                setScrollPlayersFilled(3);
              } else if (p < 0.72) {
                setScrollPhase(2);
                setScrollPlayersFilled(4);
              } else {
                setScrollPhase(3);
                setScrollPlayersFilled(4);
              }
            },
          },
        });

        // Phase 1: Draw #court-lock-apricot locking the 10:00 hold
        tl.to(
          lockRect,
          {
            strokeDashoffset: 0,
            duration: 0.25,
            ease: "power4.out",
          },
          0
        )
          // Host token glides into service box
          .to(
            token1,
            {
              opacity: 1,
              scale: 1,
              duration: 0.16,
              motionPath: {
                path: path1,
                align: path1,
                alignOrigin: [0.5, 0.5],
              },
              ease: "power4.out",
            },
            0.12
          )
          // Phase 2: Joining players glide along parabolic paths
          .to(
            token2,
            {
              opacity: 1,
              scale: 1,
              duration: 0.16,
              motionPath: {
                path: path2,
                align: path2,
                alignOrigin: [0.5, 0.5],
              },
              ease: "power4.out",
            },
            0.28
          )
          .to(
            token3,
            {
              opacity: 1,
              scale: 1,
              duration: 0.16,
              motionPath: {
                path: path3,
                align: path3,
                alignOrigin: [0.5, 0.5],
              },
              ease: "power4.out",
            },
            0.42
          )
          .to(
            token4,
            {
              opacity: 1,
              scale: 1,
              duration: 0.16,
              motionPath: {
                path: path4,
                align: path4,
                alignOrigin: [0.5, 0.5],
              },
              ease: "power4.out",
            },
            0.55
          )
          // Phase 3: Trace reimbursement arcs back to host token
          .to(
            reimbursePaths,
            {
              opacity: 1,
              strokeDashoffset: 0,
              duration: 0.25,
              stagger: 0.04,
              ease: "power4.out",
            },
            0.72
          );
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  const handleTariffSelect = (value: 10 | 26) => {
    setIsUserInteracting(true);
    setTariff(value);
  };

  const handlePlayersSelect = (count: 2 | 4 | 6) => {
    setIsUserInteracting(true);
    setPlayers(count);
  };

  const phaseLabel = isUserInteracting
    ? `TYPICAL UK CLUB MODEL (${players} PLAYERS)`
    : scrollPhase === 1
    ? "10:00 ATOMIC CHECKOUT HOLD LOCKED"
    : scrollPhase === 2
    ? `FILLING SPOTS (${scrollPlayersFilled} OF 4 CONFIRMED)`
    : "DROP-OUT CUTOFF AUTOMATIC REIMBURSEMENT";

  return (
    <section id="players" className="w-full bg-pure-alabaster">
      {/* Pinned BWF Doubles Court Stage */}
      <div
        ref={pinSectionRef}
        className="w-full min-h-[100svh] flex items-center px-5 sm:px-12 py-16 lg:py-20"
      >
        <div className="w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 cols: BWF Architectural Doubles Court SVG */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-hairline-border pb-3">
              <span className="corner-spec text-secondary-zinc">
                {phaseLabel}
              </span>
              <span className="corner-spec text-matte-obsidian tabular-nums">
                COURT TOTAL {formatGbp(tariff)}
              </span>
            </div>

            <div className="w-full py-2">
              <svg
                ref={svgRef}
                id="rally-bwf-court"
                viewBox="0 0 720 355"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Top-down architectural badminton doubles court showing four-way automatic cost splitting"
                className="w-full h-auto"
              >
                <rect
                  id="court-outer"
                  x="25"
                  y="25"
                  width="670"
                  height="305"
                  stroke="#111113"
                  strokeWidth="1.5"
                />
                <rect
                  id="court-lock-apricot"
                  x="25"
                  y="25"
                  width="670"
                  height="305"
                  stroke="#EA580C"
                  strokeWidth="2.25"
                />

                <g
                  id="court-interior-lines"
                  stroke="#111113"
                  strokeOpacity="0.3"
                  strokeWidth="1"
                >
                  <line x1="25" y1="48" x2="695" y2="48" />
                  <line x1="25" y1="307" x2="695" y2="307" />
                  <line x1="63" y1="25" x2="63" y2="330" />
                  <line x1="657" y1="25" x2="657" y2="330" />
                  <line x1="261" y1="25" x2="261" y2="330" />
                  <line x1="459" y1="25" x2="459" y2="330" />
                  <line x1="25" y1="177.5" x2="261" y2="177.5" />
                  <line x1="459" y1="177.5" x2="695" y2="177.5" />
                </g>

                <line
                  id="court-net"
                  x1="360"
                  y1="14"
                  x2="360"
                  y2="341"
                  stroke="#111113"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />

                <path
                  id="path-p1"
                  d="M 40,20 Q 110,45 162,112"
                  stroke="none"
                  fill="none"
                />
                <path
                  id="path-p2"
                  d="M 40,335 Q 105,305 162,243"
                  stroke="none"
                  fill="none"
                />
                <path
                  id="path-p3"
                  d="M 680,20 Q 615,45 558,112"
                  stroke="none"
                  fill="none"
                />
                <path
                  id="path-p4"
                  d="M 680,335 Q 615,305 558,243"
                  stroke="none"
                  fill="none"
                />

                <g
                  id="reimbursement-arcs"
                  stroke="#EA580C"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                >
                  <path id="reimburse-p2" d="M 162,243 Q 118,177.5 162,112" />
                  <path id="reimburse-p3" d="M 558,112 Q 360,52 162,112" />
                  <path id="reimburse-p4" d="M 558,243 Q 360,120 162,112" />
                </g>

                <g id="player-tokens">
                  <g id="token-p1" transform="translate(162, 112)">
                    <circle r="16" fill="#18181B" />
                    <circle
                      r="22"
                      stroke="#EA580C"
                      strokeWidth="1.25"
                      strokeOpacity="0.7"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontFamily="Manrope, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                    >
                      H
                    </text>
                  </g>
                  <g id="token-p2" transform="translate(162, 243)">
                    <circle
                      r="15"
                      fill="#FFFFFF"
                      stroke="#111113"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#111113"
                      fontFamily="Manrope, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                    >
                      P2
                    </text>
                  </g>
                  <g id="token-p3" transform="translate(558, 112)">
                    <circle
                      r="15"
                      fill="#FFFFFF"
                      stroke="#111113"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#111113"
                      fontFamily="Manrope, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                    >
                      P3
                    </text>
                  </g>
                  <g id="token-p4" transform="translate(558, 243)">
                    <circle
                      r="15"
                      fill="#FFFFFF"
                      stroke="#111113"
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="4"
                      textAnchor="middle"
                      fill="#111113"
                      fontFamily="Manrope, sans-serif"
                      fontSize="10"
                      fontWeight="700"
                    >
                      P4
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline-border pt-3 text-[12px] text-secondary-zinc tabular-nums">
              <span>Host locks court with 10-minute atomic hold</span>
              <span>Joiners pay exact share upfront</span>
              <span className="text-matte-obsidian font-semibold">
                £0.00 CHASED
              </span>
            </div>
          </div>

          {/* Right 5 cols: Open Typography + Interactive UK Cost-Split Calculator */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-1.5">
              <div className="price-monumental text-matte-obsidian">
                {formatGbp(perPlayer)}
              </div>
              <p className="corner-spec text-matte-obsidian">
                PER PLAYER PAID UPFRONT
              </p>
              <p className="corner-spec text-matte-obsidian border-b-2 border-warm-apricot self-start pb-0.5 tabular-nums">
                +{formatGbp(hostReimbursement)} AUTOMATIC HOST REFUND
              </p>
            </div>

            <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.16] tracking-[-0.028em] text-matte-obsidian text-balance">
              Everyone pays before first serve. Nobody chases bank transfers in WhatsApp afterwards.
            </h2>

            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc max-w-prose">
              Every open game sits on a paid, confirmed court booking locked with a ten-minute atomic checkout hold and five-minute 3DS extension. At the drop-out cutoff (2, 6, 12, 24, or 48 hours before start), Rally reimburses collected joiner shares straight back to the host card or Club Credit Wallet.
            </p>

            {/* Hairline Interactive UK Cost-Split Toggle (Zero SaaS cards) */}
            <div className="border-t border-b border-hairline-border py-4 flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="corner-spec text-secondary-zinc">
                  Typical UK Model
                </span>
                <div
                  className="flex items-center gap-4 sm:gap-5"
                  role="group"
                  aria-label="Typical UK club tariff selector"
                >
                  <button
                    type="button"
                    aria-pressed={tariff === 10}
                    onClick={() => handleTariffSelect(10)}
                    className={`text-[13px] font-semibold pb-1 border-b-2 transition-colors duration-150 tabular-nums cursor-pointer ${
                      tariff === 10
                        ? "text-matte-obsidian border-warm-apricot"
                        : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
                    }`}
                  >
                    Member £10.00/hr
                  </button>
                  <button
                    type="button"
                    aria-pressed={tariff === 26}
                    onClick={() => handleTariffSelect(26)}
                    className={`text-[13px] font-semibold pb-1 border-b-2 transition-colors duration-150 tabular-nums cursor-pointer ${
                      tariff === 26
                        ? "text-matte-obsidian border-warm-apricot"
                        : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
                    }`}
                  >
                    Visitor £26.00/hr
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-hairline-border">
                <span className="corner-spec text-secondary-zinc">Players</span>
                <div
                  className="flex items-center gap-5"
                  role="group"
                  aria-label="Player count selector"
                >
                  {([2, 4, 6] as const).map((count) => (
                    <button
                      key={count}
                      type="button"
                      aria-pressed={activePlayers === count}
                      onClick={() => handlePlayersSelect(count)}
                      className={`text-[13px] font-semibold pb-1 border-b-2 transition-colors duration-150 tabular-nums cursor-pointer ${
                        activePlayers === count
                          ? "text-matte-obsidian border-warm-apricot"
                          : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
                      }`}
                    >
                      {count} Players
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-hairline-border">
                <span className="corner-spec text-secondary-zinc">
                  Unpaid Balance at Serve
                </span>
                <span className="text-[15px] font-bold text-matte-obsidian border-b-2 border-operational-teal pb-0.5 tabular-nums">
                  £0.00 chased
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Below Pinned Stage: Open Horizontal Editorial Strip (Overlapping Hardware Cutouts + Onboarding SVGs) */}
      <div className="w-full px-5 sm:px-12 pb-20">
        <div className="max-w-[1280px] mx-auto border-t border-hairline-border pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left 6 cols: Overlapping hardware cutouts with grounded shadows (zero horizontal overflow on 375px mobile) */}
          <div className="lg:col-span-6 flex items-center justify-center lg:justify-start py-4 overflow-hidden sm:overflow-visible">
            <div className="hardware-iphone w-[166px] h-[342px] sm:w-[220px] sm:h-[452px] p-[5px] relative z-10 shrink-0">
              <div className="w-full h-full rounded-[31px] bg-[#09090B] p-[2px] overflow-hidden">
                <div className="w-full h-full hardware-iphone-screen overflow-hidden">
                  <MobileCheckoutPreview />
                </div>
              </div>
            </div>
            <div className="hardware-iphone w-[166px] h-[342px] sm:w-[220px] sm:h-[452px] p-[5px] relative z-20 -ml-7 sm:-ml-12 mt-8 sm:mt-12 shrink-0">
              <div className="w-full h-full rounded-[31px] bg-[#09090B] p-[2px] overflow-hidden">
                <div className="w-full h-full hardware-iphone-screen overflow-hidden">
                  <MobileGameDetailPreview />
                </div>
              </div>
            </div>
          </div>

          {/* Right 6 cols: Quiet 3-row architectural showcase of Rally brand SVGs on open Alabaster */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="py-6 sm:py-7 border-b border-hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-find-a-court.svg")}
                alt="Find and lock an available club court"
                className="w-20 sm:w-28 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Lock an available court with a ten-minute hold
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Zero double bookings across 40, 60, 90, and 120 minute UK slots.
                </p>
              </div>
            </div>

            <div className="py-6 sm:py-7 border-b border-hairline-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-join-a-game.svg")}
                alt="Fill spare spots by UK skill level"
                className="w-20 sm:w-28 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Fill spare spots with peer-verified levels one to seven
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Community Level activates after three peer ratings using Bayesian weighting.
                </p>
              </div>
            </div>

            <div className="py-6 sm:py-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6">
              <img
                src={assetPath("/illustrations/onboarding-play-and-rate.svg")}
                alt="Play badminton and keep attendance reliability honest"
                className="w-20 sm:w-28 h-auto shrink-0"
              />
              <div className="text-left sm:text-right">
                <p className="text-[17px] sm:text-[20px] font-semibold tracking-[-0.02em] text-matte-obsidian">
                  Keep reliability strictly separate from playing ability
                </p>
                <p className="text-[14px] text-secondary-zinc mt-1">
                  Tracked over the last 20 games with strict majority confirmation on no-shows.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
