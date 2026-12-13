"use client";

import { useState } from "react";

const SKILL_BANDS = [
  {
    level: 1,
    title: "Complete Beginner",
    detail:
      "Learning grip, basic high serves, and consistent shuttle contact in relaxed social sessions.",
  },
  {
    level: 2,
    title: "Novice Social",
    detail:
      "Sustaining short rallies, starting to clear past mid-court, and learning doubles rotation.",
  },
  {
    level: 3,
    title: "Improver",
    detail:
      "Reliable low serves, rear-court clears, basic drop shots, and consistent doubles positioning.",
  },
  {
    level: 4,
    title: "Club Intermediate",
    detail:
      "Regular UK club night standard with controlled smashes, net kills, and attacking/defensive transitions.",
  },
  {
    level: 5,
    title: "Strong Club",
    detail:
      "Fast flat drives, deceptive drops, and disciplined front-and-back doubles rotations.",
  },
  {
    level: 6,
    title: "League and Team",
    detail:
      "Active UK local league squad standard with tactical pace changes and tight net play.",
  },
  {
    level: 7,
    title: "County and Pro",
    detail:
      "County squad, national circuit, or coached tournament standard playing at full tempo.",
  },
] as const;

const SAFEGUARD_ROWS = [
  {
    label: "UK Club Skill Scale",
    detail:
      "Level 1 Complete Beginner through Level 7 County/Pro. Community Level activates after three peer ratings using Bayesian weighting with recency decay.",
  },
  {
    label: "Independent Reliability",
    detail:
      "Tracked strictly separately from playing ability over the last 20 games. No-shows require strict greater-than-50% majority confirmation.",
  },
  {
    label: "18+ UK Privacy",
    detail:
      "Mandatory 18+ age gate, public profiles limited to first name and last initial, automated PII filtering in game chat, and UK quiet hours from 22:00 to 07:00.",
  },
  {
    label: "UK GDPR Control",
    detail:
      "Self-service UK GDPR data export and account deletion built into every player account, designed to WCAG 2.2 AA accessibility standards.",
  },
];

export function MacroShuttleBand() {
  const [selectedLevel, setSelectedLevel] = useState<number>(4);
  const current =
    SKILL_BANDS.find((b) => b.level === selectedLevel) ?? SKILL_BANDS[3];

  return (
    <section className="w-full bg-pure-alabaster px-5 sm:px-12 py-16 sm:py-24 border-t border-hairline-border">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[30px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-matte-obsidian text-balance">
              Balanced matches built on verified club levels and honest attendance.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc">
              Every player builds two independent records: playing standard on the UK one-to-seven scale and court reliability across their last twenty matches.
            </p>
          </div>
        </div>

        {/* Interactive 1-7 UK Club Skill Scale Strip (Clean Hairline Architecture) */}
        <div className="border-t border-b border-hairline-border py-6 sm:py-8 flex flex-col gap-6">
          <div
            role="tablist"
            aria-label="UK Club Skill Scale Levels 1 to 7"
            className="grid grid-cols-7 gap-1 sm:gap-3"
          >
            {SKILL_BANDS.map((band) => {
              const active = band.level === selectedLevel;
              return (
                <button
                  key={band.level}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedLevel(band.level)}
                  className={`py-3 sm:py-4 border-b-2 text-left transition-colors duration-150 cursor-pointer tabular-nums ${
                    active
                      ? "border-warm-apricot text-matte-obsidian"
                      : "border-hairline-border text-secondary-zinc hover:text-matte-obsidian"
                  }`}
                >
                  <span className="block text-[20px] sm:text-[28px] font-extrabold leading-none tracking-[-0.03em]">
                    L{band.level}
                  </span>
                  <span className="hidden md:block text-[11px] font-semibold mt-1.5 truncate">
                    {band.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline pt-1"
          >
            <div className="md:col-span-4">
              <p className="text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] text-matte-obsidian tabular-nums">
                Level {current.level} — {current.title}
              </p>
            </div>
            <div className="md:col-span-8">
              <p className="text-[15px] leading-[1.55] text-secondary-zinc">
                {current.detail}
              </p>
            </div>
          </div>
        </div>

        {/* Hairline Swiss Tabular Ledger */}
        <div className="border-t border-hairline-border">
          {SAFEGUARD_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 border-b border-hairline-border items-baseline"
            >
              <div className="md:col-span-4">
                <span className="text-[14px] font-semibold text-matte-obsidian">
                  {row.label}
                </span>
              </div>
              <div className="md:col-span-8">
                <p className="text-[15px] leading-[1.55] text-secondary-zinc tabular-nums">
                  {row.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
