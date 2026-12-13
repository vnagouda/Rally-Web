"use client";

import { useState } from "react";

const SKILL_BANDS = [
  {
    level: 1,
    title: "Beginner",
    detail: "New to badminton and building consistent rallies in social sessions.",
  },
  {
    level: 2,
    title: "Novice",
    detail: "Sustaining rallies and learning core doubles rotation.",
  },
  {
    level: 3,
    title: "Improver",
    detail: "Reliable serves, clears, drop shots, and doubles positioning.",
  },
  {
    level: 4,
    title: "Club Intermediate",
    detail: "Regular UK club night pace with controlled smashes and net play.",
  },
  {
    level: 5,
    title: "Strong Club",
    detail: "Fast flat drives, deceptive drops, and disciplined attack and defence.",
  },
  {
    level: 6,
    title: "League",
    detail: "Active local league squad standard with tactical tempo control.",
  },
  {
    level: 7,
    title: "County",
    detail: "County squad or tournament standard playing at full pace.",
  },
] as const;

const PLAYER_PILLARS = [
  {
    label: "UK Skill Scale",
    detail: "Peer-verified levels one to seven keep every doubles game competitive.",
  },
  {
    label: "Separate Reliability",
    detail: "Attendance is tracked independently from ability so players show up.",
  },
  {
    label: "UK 18+ Privacy",
    detail: "First name and last initial profiles, filtered chat, and full UK GDPR control.",
  },
];

export function MacroShuttleBand() {
  const [selectedLevel, setSelectedLevel] = useState<number>(4);
  const current =
    SKILL_BANDS.find((b) => b.level === selectedLevel) ?? SKILL_BANDS[3];

  return (
    <section className="w-full bg-pure-alabaster px-5 sm:px-12 py-16 sm:py-24 border-t border-hairline-border">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-[30px] sm:text-[42px] font-bold leading-[1.1] tracking-[-0.03em] text-matte-obsidian text-balance">
              Balanced games with players you can count on.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15px] sm:text-[16px] leading-[1.55] text-secondary-zinc">
              Match by UK playing standard while keeping attendance reliability tracked on its own record.
            </p>
          </div>
        </div>

        {/* Clean Interactive 1-7 UK Skill Scale Strip */}
        <div className="border-t border-b border-hairline-border py-6 flex flex-col gap-5">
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
                  className={`py-3 border-b-2 text-left transition-colors duration-150 cursor-pointer tabular-nums ${
                    active
                      ? "border-warm-apricot text-matte-obsidian"
                      : "border-hairline-border text-secondary-zinc hover:text-matte-obsidian"
                  }`}
                >
                  <span className="block text-[20px] sm:text-[26px] font-extrabold leading-none tracking-[-0.03em]">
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
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-baseline"
          >
            <div className="md:col-span-4">
              <p className="text-[17px] sm:text-[18px] font-bold tracking-[-0.02em] text-matte-obsidian tabular-nums">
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

        {/* Concise 3-row hairline takeaways */}
        <div className="border-t border-hairline-border">
          {PLAYER_PILLARS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-4 border-b border-hairline-border items-baseline"
            >
              <div className="md:col-span-4">
                <span className="text-[14px] font-semibold text-matte-obsidian">
                  {row.label}
                </span>
              </div>
              <div className="md:col-span-8">
                <p className="text-[15px] leading-[1.5] text-secondary-zinc">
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
