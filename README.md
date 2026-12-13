<div align="center">
  <img src="public/brand/logo-primary-light.svg" alt="Rally" width="240" />

  <h1>Rally — Turning quiet hours packed.</h1>

  <p>
    <strong>The UK badminton court booking and player matchmaking marketplace bringing guaranteed, pre-paid players into empty racquet club hours.</strong>
  </p>

  <p>
    <a href="https://vnagouda.github.io/Rally-Web/">Live Website</a>
    &nbsp;|&nbsp;
    <a href="https://vnagouda.github.io/Rally-Web/clubs/">Founding Club Partner Page</a>
  </p>
</div>

<p align="center">
  <img src="public/media/quiet-hours-packed.jpg" alt="Four adult badminton players completing a doubles rally inside a UK indoor racquet club" width="100%" />
</p>

---

## The Story Behind Rally

Every week across the United Kingdom, indoor badminton courts sit empty through weekday afternoons, late evenings, and visitor windows. Clubs pay to light and maintain those halls whether a court earns £26.00 or £0.00.

On the other side of the glass, thousands of adult players want a well-matched hour of doubles — yet organising one still looks like a part-time administrative job. One host fronts the full court fee, begs for a fourth player across three WhatsApp groups, crosses their fingers that nobody drops out an hour before serve, and then chases £6.50 bank transfers for days afterwards.

Meanwhile, when racquet club committees hear a software pitch, their immediate instinct is justified scepticism: *"We are not ripping out MyCourts, retraining reception staff, and migrating our entire member database."*

**Rally was built around a different premise.**

Think of Rally as **Uber Eats or Deliveroo for UK racquet clubs**. It is not a rip-and-replace back-office system. Clubs keep their existing setup, carve out chosen quiet or visitor hours for Rally to fill, and receive guaranteed, pre-paid players directly onto their live Partner Day Sheet — with **100% direct Stripe Connect Standard payouts** into the club's own bank account and **£0.00 platform fee for Founding Pilot Clubs**.

---

## How Rally Works

<table>
  <tr>
    <td align="center" width="33%">
      <img src="public/illustrations/onboarding-find-a-court.svg" alt="Lock a confirmed court with a ten-minute atomic hold" width="160" />
      <br />
      <strong>1. Paid Court First</strong>
      <br />
      <sub>Every open game sits on a paid, confirmed booking secured by a 10-minute atomic checkout hold (+5-minute 3DS grace). Zero ghost games and zero double bookings.</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/illustrations/onboarding-join-a-game.svg" alt="Match players on the 1 to 7 UK Club Skill Scale" width="160" />
      <br />
      <strong>2. Fill the Four by Skill</strong>
      <br />
      <sub>Joining players match on the 1–7 UK Club Skill Scale (Level 1 Complete Beginner to Level 7 County/Pro) and pay their exact share in-app before their spot is confirmed.</sub>
    </td>
    <td align="center" width="33%">
      <img src="public/illustrations/onboarding-play-and-rate.svg" alt="Automatic host reimbursement and separate reliability tracking" width="160" />
      <br />
      <strong>3. Automatic Reimbursement</strong>
      <br />
      <sub>At the club drop-out cutoff (2, 6, 12, 24, or 48 hours before start), collected joiner shares reimburse automatically to the host card or Club Credit Wallet.</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="public/svg/bwf-doubles-court.svg" alt="Architectural BWF badminton doubles court diagram showing four-way automatic cost splitting" width="84%" />
</p>

> **Illustrative UK Club Economics:** On a typical £26.00/hr visitor booking split four ways, the host locks the slot upfront, three joiners pay £6.50 each in-app before stepping on court, and **+£19.50** is automatically refunded back to the host at cutoff — leaving **£0.00 chased**.

---

## Built for Two Sides of UK Badminton

### For Founding UK Partner Clubs (`/clubs`)
Rally is currently pre-launch and actively onboarding its **first Founding UK Partner Clubs**:

- **Zero Software Switch:** Keep MyCourts, ClubSpark, or reception sheets; allocate selected quiet or visitor hours to Rally.
- **100% Direct Settlement:** Direct Stripe Connect Standard payouts straight into the club's own bank account with a **£0.00 Founding Pilot platform fee**.
- **Closed-Loop Club Credit Wallets (Optional):** Club-specific, non-transferable credit wallets (never cross-club e-money) compress effective card processing fees from ~3.5% on £10.00 bookings toward ~1.9% on £50.00 top-ups, with **£0.00 marginal card fee** on credit bookings, splits, and refunds.
- **Complete Partner Console:** Live 30-second-synced multi-sport Day Sheet (badminton, squash, tennis, table tennis, pickleball, studios), Reception Desk walk-in bookings, 1-click recurring court blocks with automatic 100% player refunds, instant CSV member verification (strict 1-account-per-membership-ID), automated 100% Pricing Coverage Check, DST-safe `Europe/London` scheduling (40, 60, 90, 120 minute slots), and 4 ready treasurer CSV exports.

### For UK Adult Players (`/`)
- **Early Access & Local Club Nomination:** Players join Early Access and nominate their local badminton club or leisure centre by postcode to prove local player demand directly to club committees.
- **Skill & Reliability Kept Strictly Separate:** Community Level activates after 3+ peer ratings using Bayesian weighting with recency decay; attendance Reliability Score is tracked independently across the last 20 games with strict >50% majority confirmation on no-shows.
- **UK 18+ Safety & GDPR:** Mandatory 18+ gate, public display limited to first name and last initial, automated PII filtering in game chat, UK quiet hours (`22:00–07:00`), self-service UK GDPR export and account deletion, and WCAG 2.2 AA accessibility.

---

## Website Craft & Architecture

This repository powers the production marketing website (`/` Flagship Showcase and `/clubs` Dedicated Founding Partner Portal) with an architectural Pure Alabaster (`#F5F5F7`), Matte Obsidian (`#111113`), and Warm Apricot (`#EA580C`) design system set exclusively in `Manrope` with strict `tabular-nums` alignment for £GBP currency and 24-hour UK time.

### Key Interactive Experiences
- **Interactive 3D Hero iPhone:** Drag in any direction to spin or flip 360° with inertial momentum and automatic upright settle; click/tap to cycle live preview screens (`Courts`, `Checkout`, `Open Game`).
- **Pinned "Fill the Four" BWF Court Choreography:** GSAP `ScrollTrigger` + `MotionPathPlugin` animates the 10-minute atomic lock, four parabolic player paths, and host reimbursement arcs alongside an interactive UK Cost-Split Calculator (`£10.00/hr` Member vs `£26.00/hr` Visitor across 2, 4, or 6 players).
- **3D-Pitched Club Partner Console & Blueprint Callouts:** Full-width Warm Apricot parabolic shuttle-arc theme transition into Matte Obsidian with a 3D-scrubbed iPad Pro Partner Console tour (`Live Day Sheet`, `Memberships and Tariffs`, `Treasurer Reports`).
- **Accessibility & Motion Discipline:** All GSAP choreography respects `prefers-reduced-motion: reduce` via `gsap.matchMedia()`, and both routes are fully responsive across mobile (`375px+`) and desktop viewports.

### Tech Stack
- **Framework:** Next.js 15 (App Router, static export ready for GitHub Pages)
- **Language & Styling:** TypeScript (strict), Tailwind CSS v4, `Manrope` via `next/font/google`
- **Motion:** GSAP (`ScrollTrigger` + `MotionPathPlugin`) & Lenis smooth scrolling
- **Deployment:** Automated GitHub Actions -> GitHub Pages (`.github/workflows/deploy.yml`)

---

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the flagship showcase and [http://localhost:3000/clubs](http://localhost:3000/clubs) for the Founding Club Partner page.

### Production Static Build

```bash
# Local static build
npm run build

# GitHub Pages sub-path build (/Rally-Web)
NEXT_PUBLIC_BASE_PATH=/Rally-Web npm run build
```

### Optional Intake Webhooks
Both the Founding Club Application and Player Early Access forms validate UK postcodes, court counts, skill levels, and email addresses client-side and generate instant reference receipts on static hosting. To forward submissions to a backend endpoint or webhook (for example Formspree or Rally's production API), define these repository variables/secrets:

- `NEXT_PUBLIC_CLUB_WEBHOOK_URL`
- `NEXT_PUBLIC_PLAYER_WEBHOOK_URL`

---

## Hosting on GitHub Pages

This repository ships with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) pre-configured for GitHub Pages:

1. Push to `main`.
2. In your GitHub repository, go to **Settings -> Pages -> Build and deployment -> Source** and select **GitHub Actions**.
3. The workflow builds the static Next.js export with `NEXT_PUBLIC_BASE_PATH=/Rally-Web` and publishes `./out` live to:
   **https://vnagouda.github.io/Rally-Web/**
