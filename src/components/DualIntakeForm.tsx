"use client";

import { useState, useEffect, FormEvent } from "react";

interface DualIntakeFormProps {
  defaultTab?: "club" | "player";
  clubOnly?: boolean;
}

const SKILL_LEVELS = [
  { value: "1", label: "Level 1 — Complete Beginner" },
  { value: "2", label: "Level 2 — Novice Social" },
  { value: "3", label: "Level 3 — Improver" },
  { value: "4", label: "Level 4 — Club Intermediate" },
  { value: "5", label: "Level 5 — Strong Club" },
  { value: "6", label: "Level 6 — League / Team" },
  { value: "7", label: "Level 7 — County / Pro" },
];

const UK_POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CLUB_WEBHOOK_URL = process.env.NEXT_PUBLIC_CLUB_WEBHOOK_URL ?? "";
const PLAYER_WEBHOOK_URL = process.env.NEXT_PUBLIC_PLAYER_WEBHOOK_URL ?? "";

export function DualIntakeForm({
  defaultTab = "club",
  clubOnly = false,
}: DualIntakeFormProps) {
  const [activeTab, setActiveTab] = useState<"club" | "player">(defaultTab);

  // Sync tab when user clicks #early-access or #founding-club-apply dock links
  useEffect(() => {
    if (clubOnly) return;
    const handleHashChange = () => {
      if (window.location.hash === "#early-access") {
        setActiveTab("player");
      } else if (window.location.hash === "#founding-club-apply") {
        setActiveTab("club");
      }
    };
    handleHashChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [clubOnly]);

  // Club state
  const [clubName, setClubName] = useState("");
  const [clubPostcode, setClubPostcode] = useState("");
  const [clubCourts, setClubCourts] = useState("");
  const [clubSystem, setClubSystem] = useState("");
  const [clubContactName, setClubContactName] = useState("");
  const [clubEmail, setClubEmail] = useState("");
  const [clubStatus, setClubStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
    ref?: string;
  }>({ type: "idle", message: "" });

  // Player state
  const [playerName, setPlayerName] = useState("");
  const [playerPostcode, setPlayerPostcode] = useState("");
  const [localClubName, setLocalClubName] = useState("");
  const [skillLevel, setSkillLevel] = useState("4");
  const [playerEmail, setPlayerEmail] = useState("");
  const [playerStatus, setPlayerStatus] = useState<{
    type: "idle" | "submitting" | "success" | "error";
    message: string;
    ref?: string;
  }>({ type: "idle", message: "" });

  async function submitClub(e: FormEvent) {
    e.preventDefault();

    const trimmedClub = clubName.trim();
    const trimmedPostcode = clubPostcode.trim().toUpperCase();
    const courtsNum = Number(clubCourts);
    const trimmedSystem = clubSystem.trim();
    const trimmedEmail = clubEmail.trim().toLowerCase();

    if (trimmedClub.length < 2) {
      setClubStatus({ type: "error", message: "Please enter your club name." });
      return;
    }
    if (!UK_POSTCODE_REGEX.test(trimmedPostcode)) {
      setClubStatus({
        type: "error",
        message: "Please enter a valid UK postcode (for example, SW19 4EE).",
      });
      return;
    }
    if (!Number.isFinite(courtsNum) || courtsNum < 1 || courtsNum > 100) {
      setClubStatus({
        type: "error",
        message: "Please enter a valid number of courts (1 to 100).",
      });
      return;
    }
    if (!trimmedSystem) {
      setClubStatus({
        type: "error",
        message: "Please specify your current booking system.",
      });
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setClubStatus({
        type: "error",
        message: "Please enter a valid work email address.",
      });
      return;
    }

    setClubStatus({ type: "submitting", message: "Submitting application..." });

    const referenceId = `FC-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      referenceId,
      clubName: trimmedClub,
      postcode: trimmedPostcode,
      courts: Math.floor(courtsNum),
      currentSystem: trimmedSystem,
      contactName: clubContactName.trim() || undefined,
      email: trimmedEmail,
    };

    try {
      if (CLUB_WEBHOOK_URL) {
        const res = await fetch(CLUB_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error("Webhook request failed");
        }
      }

      setClubStatus({
        type: "success",
        message:
          "Founding Club application received. Our UK partner team will follow up within two working days to configure your £0.00 pilot schedule.",
        ref: referenceId,
      });
      setClubName("");
      setClubPostcode("");
      setClubCourts("");
      setClubSystem("");
      setClubContactName("");
      setClubEmail("");
    } catch {
      setClubStatus({
        type: "error",
        message: "Connection error. Please try again.",
      });
    }
  }

  async function submitPlayer(e: FormEvent) {
    e.preventDefault();

    const trimmedName = playerName.trim();
    const trimmedPostcode = playerPostcode.trim().toUpperCase();
    const trimmedClub = localClubName.trim();
    const levelNum = Number(skillLevel);
    const trimmedEmail = playerEmail.trim().toLowerCase();

    if (trimmedName.length < 2) {
      setPlayerStatus({ type: "error", message: "Please enter your name." });
      return;
    }
    if (!UK_POSTCODE_REGEX.test(trimmedPostcode)) {
      setPlayerStatus({
        type: "error",
        message: "Please enter a valid UK postcode.",
      });
      return;
    }
    if (trimmedClub.length < 2) {
      setPlayerStatus({
        type: "error",
        message: "Please nominate your local racquet club or sports centre.",
      });
      return;
    }
    if (!Number.isInteger(levelNum) || levelNum < 1 || levelNum > 7) {
      setPlayerStatus({
        type: "error",
        message: "Please select a UK Club Skill Level from 1 to 7.",
      });
      return;
    }
    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setPlayerStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setPlayerStatus({ type: "submitting", message: "Logging your spot..." });

    const referenceId = `PL-${Date.now().toString(36).toUpperCase()}`;
    const payload = {
      referenceId,
      name: trimmedName,
      postcode: trimmedPostcode,
      localClubName: trimmedClub,
      skillLevel: levelNum,
      email: trimmedEmail,
    };

    try {
      if (PLAYER_WEBHOOK_URL) {
        const res = await fetch(PLAYER_WEBHOOK_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error("Webhook request failed");
        }
      }

      setPlayerStatus({
        type: "success",
        message: `You are on the Early Access list and ${trimmedClub} has been logged as a local club nomination.`,
        ref: referenceId,
      });
      setPlayerName("");
      setPlayerPostcode("");
      setLocalClubName("");
      setSkillLevel("4");
      setPlayerEmail("");
    } catch {
      setPlayerStatus({
        type: "error",
        message: "Connection error. Please try again.",
      });
    }
  }

  return (
    <div className="flex flex-col gap-7">
      {/* Anchor targets for dock links */}
      {!clubOnly && (
        <>
          <span id="founding-club-apply" className="sr-only" />
          <span id="early-access" className="sr-only" />
        </>
      )}

      {!clubOnly && (
        <div
          role="tablist"
          aria-label="Application type"
          className="flex flex-wrap items-center gap-6 sm:gap-8 border-b border-hairline-border"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "club"}
            onClick={() => setActiveTab("club")}
            className={`pb-3 text-[14px] font-semibold tracking-[-0.01em] border-b-2 transition-colors duration-150 ${
              activeTab === "club"
                ? "text-matte-obsidian border-warm-apricot"
                : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
            }`}
          >
            Apply as a Founding Club
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "player"}
            onClick={() => setActiveTab("player")}
            className={`pb-3 text-[14px] font-semibold tracking-[-0.01em] border-b-2 transition-colors duration-150 ${
              activeTab === "player"
                ? "text-matte-obsidian border-warm-apricot"
                : "text-secondary-zinc border-transparent hover:text-matte-obsidian"
            }`}
          >
            Players: Early Access and Nominate Your Club
          </button>
        </div>
      )}

      {activeTab === "club" || clubOnly ? (
        <form onSubmit={submitClub} className="flex flex-col gap-6" noValidate>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="club-name"
                className="corner-spec text-secondary-zinc"
              >
                Club Name
              </label>
              <input
                id="club-name"
                name="clubName"
                type="text"
                required
                value={clubName}
                onChange={(e) => setClubName(e.target.value)}
                placeholder="Your UK racquet club or sports centre"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="club-postcode"
                className="corner-spec text-secondary-zinc"
              >
                UK Postcode
              </label>
              <input
                id="club-postcode"
                name="postcode"
                type="text"
                required
                value={clubPostcode}
                onChange={(e) => setClubPostcode(e.target.value)}
                placeholder="SW19 4EE"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian uppercase placeholder:normal-case placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="club-courts"
                className="corner-spec text-secondary-zinc"
              >
                Number of Courts
              </label>
              <input
                id="club-courts"
                name="courts"
                type="number"
                min={1}
                max={100}
                required
                value={clubCourts}
                onChange={(e) => setClubCourts(e.target.value)}
                placeholder="6"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian tabular-nums placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="club-system"
                className="corner-spec text-secondary-zinc"
              >
                Current System
              </label>
              <input
                id="club-system"
                name="currentSystem"
                type="text"
                required
                value={clubSystem}
                onChange={(e) => setClubSystem(e.target.value)}
                placeholder="MyCourts, ClubSpark, Legend, or Spreadsheet"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            {clubOnly && (
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="club-contact"
                  className="corner-spec text-secondary-zinc"
                >
                  Contact Name
                </label>
                <input
                  id="club-contact"
                  name="contactName"
                  type="text"
                  value={clubContactName}
                  onChange={(e) => setClubContactName(e.target.value)}
                  placeholder="Club manager or committee secretary"
                  className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
                />
              </div>
            )}

            <div
              className={`flex flex-col gap-1.5 ${
                clubOnly ? "" : "sm:col-span-2"
              }`}
            >
              <label
                htmlFor="club-email"
                className="corner-spec text-secondary-zinc"
              >
                Work Email
              </label>
              <input
                id="club-email"
                name="email"
                type="email"
                required
                value={clubEmail}
                onChange={(e) => setClubEmail(e.target.value)}
                placeholder="manager@yourclub.co.uk"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={clubStatus.type === "submitting"}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-glossy-obsidian text-pure-white px-7 py-3.5 text-[14px] font-semibold hover:bg-glossy-obsidian-hover disabled:opacity-60 transition-colors duration-150 cursor-pointer"
            >
              {clubStatus.type === "submitting"
                ? "Submitting Application"
                : "Apply as a Founding Club"}
            </button>
            <p className="text-[13px] text-secondary-zinc tabular-nums">
              £0.00 pilot platform fee. Zero software switch required.
            </p>
          </div>

          {clubStatus.message && (
            <div
              role="status"
              aria-live="polite"
              className={`pt-2 border-t text-[14px] leading-relaxed ${
                clubStatus.type === "error"
                  ? "border-[#BA1A1A] text-[#BA1A1A]"
                  : "border-operational-teal text-matte-obsidian"
              }`}
            >
              <p className="font-semibold">{clubStatus.message}</p>
              {clubStatus.ref && (
                <p className="text-[12px] text-secondary-zinc mt-1 tabular-nums">
                  Reference: {clubStatus.ref}
                </p>
              )}
            </div>
          )}
        </form>
      ) : (
        <form onSubmit={submitPlayer} className="flex flex-col gap-6" noValidate>
          <p className="text-[14px] leading-relaxed text-secondary-zinc">
            Join local Early Access and nominate the badminton club or sports centre you play at. Local nominations show club committees verified demand in their postcode.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="player-name"
                className="corner-spec text-secondary-zinc"
              >
                Your Name
              </label>
              <input
                id="player-name"
                name="name"
                type="text"
                required
                value={playerName}
                onChange={(e) => setPlayerName(e.target.value)}
                placeholder="Sam Patel"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="player-postcode"
                className="corner-spec text-secondary-zinc"
              >
                UK Postcode
              </label>
              <input
                id="player-postcode"
                name="postcode"
                type="text"
                required
                value={playerPostcode}
                onChange={(e) => setPlayerPostcode(e.target.value)}
                placeholder="M20 2WS"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian uppercase placeholder:normal-case placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-2">
              <label
                htmlFor="player-club"
                className="corner-spec text-secondary-zinc"
              >
                Local Club Name to Nominate
              </label>
              <input
                id="player-club"
                name="localClubName"
                type="text"
                required
                value={localClubName}
                onChange={(e) => setLocalClubName(e.target.value)}
                placeholder="Name of your local badminton club or leisure centre"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="player-skill"
                className="corner-spec text-secondary-zinc"
              >
                UK Club Skill Level (1 to 7)
              </label>
              <select
                id="player-skill"
                name="skillLevel"
                value={skillLevel}
                onChange={(e) => setSkillLevel(e.target.value)}
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian focus:outline-none focus:border-matte-obsidian transition-colors"
              >
                {SKILL_LEVELS.map((lvl) => (
                  <option key={lvl.value} value={lvl.value}>
                    {lvl.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="player-email"
                className="corner-spec text-secondary-zinc"
              >
                Email
              </label>
              <input
                id="player-email"
                name="email"
                type="email"
                required
                value={playerEmail}
                onChange={(e) => setPlayerEmail(e.target.value)}
                placeholder="you@example.co.uk"
                className="w-full bg-transparent border-0 border-b border-hairline-border px-0 py-2.5 text-[16px] text-matte-obsidian placeholder:text-muted-grey focus:outline-none focus:border-matte-obsidian transition-colors"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
            <button
              type="submit"
              disabled={playerStatus.type === "submitting"}
              className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-glossy-obsidian text-pure-white px-7 py-3.5 text-[14px] font-semibold hover:bg-glossy-obsidian-hover disabled:opacity-60 transition-colors duration-150 cursor-pointer"
            >
              {playerStatus.type === "submitting"
                ? "Saving Your Nomination"
                : "Join Early Access"}
            </button>
            <p className="text-[13px] text-secondary-zinc">
              UK players aged 18 and over. Zero spam.
            </p>
          </div>

          {playerStatus.message && (
            <div
              role="status"
              aria-live="polite"
              className={`pt-2 border-t text-[14px] leading-relaxed ${
                playerStatus.type === "error"
                  ? "border-[#BA1A1A] text-[#BA1A1A]"
                  : "border-operational-teal text-matte-obsidian"
              }`}
            >
              <p className="font-semibold">{playerStatus.message}</p>
              {playerStatus.ref && (
                <p className="text-[12px] text-secondary-zinc mt-1 tabular-nums">
                  Reference: {playerStatus.ref}
                </p>
              )}
            </div>
          )}
        </form>
      )}
    </div>
  );
}
