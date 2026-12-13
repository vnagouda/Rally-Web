import { HeroStage } from "@/components/sections/HeroStage";
import { FillTheFourStage } from "@/components/sections/FillTheFourStage";
import { MacroShuttleBand } from "@/components/sections/MacroShuttleBand";
import { ClubPartnerStage } from "@/components/sections/ClubPartnerStage";
import { FoundingCinemaPlate } from "@/components/sections/FoundingCinemaPlate";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DualIntakeForm } from "@/components/DualIntakeForm";
import { FloatingDock } from "@/components/FloatingDock";
import { SiteFooter } from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main className="relative w-full bg-pure-alabaster text-matte-obsidian">
      {/* Stage 1: Editorial Hero (100svh, monumental RALLY + floating titanium iPhone) */}
      <HeroStage />

      {/* Stage 2: Pinned "Fill the Four" BWF Doubles Court Stage + Overlapping Cutouts & Onboarding SVGs */}
      <FillTheFourStage />

      {/* Scroll-Scrubbed Macro Shuttle Studio Plate + Skill & Reliability Ledger */}
      <MacroShuttleBand />

      {/* Stage 3: Shuttle-Arc Theme Transition + Club Partner Console 3D Pitch & Blueprint Callouts */}
      <ClubPartnerStage />

      {/* Stage 4: Founding UK Partner Clubs Cinema Plate */}
      <FoundingCinemaPlate />

      {/* Stage 5: Quiet FAQ, Dual Intake Switcher (Founding Club / Player Early Access) & Minimal Footer */}
      <section
        id="faq"
        className="w-full bg-pure-alabaster px-5 sm:px-12 pt-20 sm:pt-24"
      >
        <div className="max-w-[1280px] mx-auto flex flex-col gap-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
            {/* Left 6 cols: Accessible Expandable FAQ Rows */}
            <div className="lg:col-span-6 flex flex-col">
              <h2 className="text-[30px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.028em] text-matte-obsidian mb-6">
                Questions
              </h2>
              <FaqAccordion />
            </div>

            {/* Right 6 cols: Dual Intake Switcher (Apply as a Founding Club / Players Early Access & Club Nomination) */}
            <div
              id="intake"
              className="lg:col-span-6 flex flex-col gap-5 lg:pl-6"
            >
              <h2 className="text-[30px] sm:text-[34px] font-bold leading-[1.15] tracking-[-0.028em] text-matte-obsidian">
                Join the Founding UK Launch
              </h2>
              <DualIntakeForm defaultTab="club" />
            </div>
          </div>

          <SiteFooter />
        </div>
      </section>

      {/* Single Bottom-Centre Frosted Glass Floating Dock */}
      <FloatingDock variant="home" />
    </main>
  );
}
