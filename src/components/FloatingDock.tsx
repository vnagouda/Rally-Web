"use client";

import Link from "next/link";

interface FloatingDockProps {
  variant: "home" | "clubs";
}

export function FloatingDock({ variant }: FloatingDockProps) {
  if (variant === "clubs") {
    return (
      <nav
        aria-label="Primary navigation"
        className="frosted-dock fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 rounded-full p-1.5 sm:p-2 flex items-center gap-1.5 sm:gap-5 border border-hairline-border max-w-[calc(100vw-20px)]"
      >
        <div className="hidden md:flex items-center gap-5 pl-4">
          <a
            href="#economics"
            className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
          >
            Economics
          </a>
          <a
            href="#console-tour"
            className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
          >
            Console
          </a>
          <a
            href="#pilot-request"
            className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
          >
            Founding Pilot
          </a>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-pure-white text-matte-obsidian border border-hairline-border px-3.5 sm:px-5 min-h-[38px] sm:min-h-[40px] text-[12px] sm:text-[13px] font-semibold hover:bg-hairline-border/60 transition-colors duration-150 whitespace-nowrap"
          >
            For Players
          </Link>
          <a
            href="#pilot-request"
            className="inline-flex items-center justify-center rounded-full bg-glossy-obsidian text-pure-white px-4 sm:px-5 min-h-[38px] sm:min-h-[40px] text-[12px] sm:text-[13px] font-semibold hover:bg-glossy-obsidian-hover transition-colors duration-150 whitespace-nowrap"
          >
            <span className="sm:hidden">Founding Club</span>
            <span className="hidden sm:inline">Become a Founding Club</span>
          </a>
        </div>
      </nav>
    );
  }

  return (
    <nav
      aria-label="Primary navigation"
      className="frosted-dock fixed bottom-3 sm:bottom-6 left-1/2 -translate-x-1/2 z-40 rounded-full p-1.5 sm:p-2 flex items-center gap-1.5 sm:gap-5 border border-hairline-border max-w-[calc(100vw-20px)]"
    >
      <div className="hidden lg:flex items-center gap-5 pl-4">
        <a
          href="#players"
          className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
        >
          Players
        </a>
        <Link
          href="/clubs"
          className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
        >
          Clubs
        </Link>
        <a
          href="#founding-pilot"
          className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
        >
          Founding Pilot
        </a>
        <a
          href="#faq"
          className="text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
        >
          FAQ
        </a>
      </div>

      {/* Compact mobile/tablet link to /clubs so users can always switch routes */}
      <Link
        href="/clubs"
        className="lg:hidden pl-3 pr-1.5 text-[12px] sm:text-[13px] font-semibold text-matte-obsidian hover:text-warm-apricot transition-colors duration-150 whitespace-nowrap"
      >
        Clubs
      </Link>

      <div className="flex items-center gap-1.5 sm:gap-2">
        <a
          href="#early-access"
          className="inline-flex items-center justify-center rounded-full bg-pure-white text-matte-obsidian border border-hairline-border px-3 sm:px-5 min-h-[38px] sm:min-h-[40px] text-[12px] sm:text-[13px] font-semibold hover:bg-hairline-border/60 transition-colors duration-150 whitespace-nowrap"
        >
          Early Access
        </a>
        <a
          href="#founding-club-apply"
          className="inline-flex items-center justify-center rounded-full bg-glossy-obsidian text-pure-white px-3.5 sm:px-5 min-h-[38px] sm:min-h-[40px] text-[12px] sm:text-[13px] font-semibold hover:bg-glossy-obsidian-hover transition-colors duration-150 whitespace-nowrap"
        >
          <span className="sm:hidden">Founding Club</span>
          <span className="hidden sm:inline">Become a Founding Club</span>
        </a>
      </div>
    </nav>
  );
}
