import Link from "next/link";
import { assetPath } from "@/lib/assetPath";

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-hairline-border pt-8 pb-24 sm:pb-28 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
      <div className="flex flex-col gap-2">
        <Link href="/" aria-label="Rally home">
          <img
            src={assetPath("/brand/logo-wordmark-light.svg")}
            alt="Rally"
            className="h-7 w-auto"
          />
        </Link>
        <p className="text-[12px] text-secondary-zinc">
          Turning quiet hours packed for UK racquet clubs. UK 18+ platform.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-[13px] font-semibold text-secondary-zinc">
        <Link
          href="/"
          className="hover:text-matte-obsidian transition-colors duration-150"
        >
          Overview
        </Link>
        <Link
          href="/clubs"
          className="hover:text-matte-obsidian transition-colors duration-150"
        >
          Founding Clubs
        </Link>
        <Link
          href="/#faq"
          className="hover:text-matte-obsidian transition-colors duration-150"
        >
          18+ Safeguarding and UK GDPR
        </Link>
        <Link
          href="/#founding-club-apply"
          className="hover:text-matte-obsidian transition-colors duration-150"
        >
          Contact
        </Link>
      </div>
    </footer>
  );
}
