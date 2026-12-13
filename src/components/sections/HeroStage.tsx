"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroInteractivePhone } from "@/components/sections/HeroInteractivePhone";
import { assetPath } from "@/lib/assetPath";

gsap.registerPlugin(ScrollTrigger);

export function HeroStage() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLHeadingElement>(null);
  const schematicRef = useRef<SVGSVGElement>(null);
  const phoneStageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const wordmark = wordmarkRef.current;
    const schematic = schematicRef.current;
    const phoneStage = phoneStageRef.current;
    if (!section || !wordmark || !schematic || !phoneStage) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const shapes = schematic.querySelectorAll<SVGGeometryElement>(
        "rect, line"
      );

      shapes.forEach((shape) => {
        const len = shape.getTotalLength();
        gsap.set(shape, {
          strokeDasharray: len,
          strokeDashoffset: len * 0.72,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
        },
      });

      tl.to(
        wordmark,
        {
          letterSpacing: "0.02em",
          scale: 1.03,
          ease: "power4.out",
        },
        0
      )
        .to(
          shapes,
          {
            strokeDashoffset: 0,
            stagger: 0.04,
            ease: "power4.out",
          },
          0
        )
        .to(
          phoneStage,
          {
            y: -22,
            ease: "none",
          },
          0
        );
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[100svh] min-h-[620px] max-h-[1080px] w-full bg-pure-alabaster overflow-hidden flex flex-col justify-between px-5 sm:px-12 pt-4 sm:pt-6 pb-20 sm:pb-24"
    >
      {/* Layer z-0: Subtle architectural badminton court schematic drawn on scroll */}
      <div
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
        aria-hidden="true"
      >
        <svg
          ref={schematicRef}
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-w-[1440px] opacity-55"
        >
          <rect
            x="220"
            y="120"
            width="1000"
            height="660"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <rect
            x="275"
            y="120"
            width="890"
            height="660"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <rect
            x="220"
            y="185"
            width="1000"
            height="530"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <line
            x1="720"
            y1="120"
            x2="720"
            y2="780"
            stroke="#EA580C"
            strokeOpacity="0.28"
            strokeWidth="1.25"
          />
          <line
            x1="560"
            y1="120"
            x2="560"
            y2="780"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <line
            x1="880"
            y1="120"
            x2="880"
            y2="780"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <line
            x1="220"
            y1="450"
            x2="560"
            y2="450"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
          <line
            x1="880"
            y1="450"
            x2="1220"
            y2="450"
            stroke="#D4D4D8"
            strokeWidth="1"
          />
        </svg>
      </div>

      {/* Top Corner Specs Row (z-30) */}
      <div className="relative z-30 w-full flex items-center sm:items-start justify-between gap-3 shrink-0">
        <img
          src={assetPath("/brand/logo-primary-light.svg")}
          alt="Rally"
          className="h-7 sm:h-10 w-auto shrink-0"
        />

        <div className="text-right min-w-0">
          <p className="corner-spec text-[9.5px] sm:text-[11px] text-matte-obsidian">
            FOUNDING UK CLUB PILOTS OPEN
          </p>
          <p className="corner-spec text-[9.5px] sm:text-[11px] text-warm-apricot tabular-nums">
            £0.00 PILOT PLATFORM FEE
          </p>
        </div>
      </div>

      {/* Central Architectural Stage: Monumental RALLY + Centrepiece Tagline + 360° Titanium iPhone */}
      <div className="relative flex-1 w-full flex flex-col items-center justify-center min-h-0 gap-2 sm:gap-3">
        {/* Layer z-10: Monumental Manrope ExtraBold RALLY */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center select-none pointer-events-none text-center">
          <h1
            ref={wordmarkRef}
            className="hero-wordmark text-matte-obsidian text-center w-full will-change-transform"
          >
            RALLY
          </h1>
          <p className="mt-2 sm:mt-3 text-[22px] sm:text-[32px] lg:text-[40px] font-extrabold leading-[1.08] tracking-[-0.032em] text-matte-obsidian text-balance px-2">
            Turning quiet hours{" "}
            <span className="text-warm-apricot">packed.</span>
          </p>
        </div>

        {/* Layer z-20: Natural-proportioned 360° Spinnable & Flippable Titanium iPhone */}
        <div
          ref={phoneStageRef}
          className="relative z-20 flex flex-col items-center justify-center mt-1 sm:mt-2"
        >
          <HeroInteractivePhone />
        </div>
      </div>

      {/* Bottom Corner Specs (z-30, pinned cleanly clear of the bottom dock) */}
      <div className="hidden md:block absolute bottom-7 left-5 sm:left-12 z-30 pointer-events-none">
        <p className="corner-spec text-matte-obsidian">
          BOOK CONFIRMED COURTS
        </p>
        <p className="corner-spec text-secondary-zinc tabular-nums">
          SPLIT £26.00 FOUR WAYS AUTOMATICALLY
        </p>
      </div>

      <div className="hidden md:block absolute bottom-7 right-5 sm:right-12 z-30 text-right pointer-events-none">
        <p className="corner-spec text-matte-obsidian">
          100% DIRECT CLUB PAYOUTS
        </p>
        <p className="corner-spec text-secondary-zinc">
          UK 18+ BADMINTON MARKETPLACE
        </p>
      </div>
    </section>
  );
}
