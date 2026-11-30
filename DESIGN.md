# Design Direction: Yoga Valentino Samputra Portfolio (Apple Editorial Style)

## Identity & Mode
- **Owner:** Yoga Valentino Samputra
- **Mode:** Experience / Persuade (Personal Developer Portfolio for Software Engineering, Game Development, and Applied ML Internship Recruiters)
- **Visual Direction:** Pinned by user request ("style website Apple, struktur seperti portofolio") anchored on Apple.com alternating obsidian/porcelain product showcase bands and Apple Newsroom borderless rounded-3xl editorial surfaces.
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Colors
Alternating monumental dark (`#000000` / `#161617`) and porcelain light (`#f5f5f7` / `#ffffff`) full-bleed bands with a single signature Apple Blue accent (`#0066cc` light / `#2997ff` dark) reserved strictly for interactive controls and links. Static metadata (GPA, skill items, credential issuers, organization names) stays in neutral ink. All pairings verified WCAG 2.2 AA (`>= 4.5:1`):

- **Dark Bands (Hero & Credentials):**
  - Canvas: `#000000`
  - Elevated Spotlight Surface: `#161617`
  - Subtle Structural Hairline: `#2c2c2e`
  - Primary Text: `#f5f5f7` (`19.29:1` on `#000000`)
  - Secondary Text: `#a1a1a6` (`8.16:1` on `#000000`, `7.03:1` on `#161617`)
  - Accent Link (interactive only): `#2997ff` (`6.96:1` on `#000000`, `6.00:1` on `#161617`)
- **Light Bands (About, Work, Experience, Contact, Footer):**
  - Canvas Ground: `#f5f5f7`
  - Elevated Editorial Card: `#ffffff` (borderless separation via surface contrast)
  - Subtle Structural Hairline: `#d2d2d7`
  - Primary Text: `#1d1d1f` (`16.83:1` on `#ffffff`, `15.46:1` on `#f5f5f7`)
  - Secondary Text: `#515154` (`7.91:1` on `#ffffff`, `7.26:1` on `#f5f5f7`)
  - Accent Link & Primary Pill Fill (interactive only): `#0066cc` (`5.57:1` on `#ffffff`, `5.11:1` on `#f5f5f7`; `#ffffff` text on `#0066cc` is `5.57:1`)
  - Outline Control Border: `#6e6e73` (`5.07:1` on `#ffffff`)

## Typography
- **Display & UI Sans:** `Albert Sans` (self-hosted via `next/font/google`)
  - *Reason:* Neo-grotesque SF-Pro-inspired geometry with tight display tracking (`-0.035em` on hero, `-0.03em` on sections), `tabular-nums` for GPA and dates, `text-wrap: balance` on headings and proof line, and `text-wrap: pretty` capped at `60ch-65ch` on body copy and coursework/details blocks.
- **Code Monospace:** `JetBrains Mono`
  - *Reason:* Used sparingly for live URL domain labels and direct GitHub source file links (no raw code blocks rendered on the page).

## Components
- **Slim Frosted Global Header (`48px`):** Translucent `#161617/92` bar (`backdrop-blur-md`) with 5 top-level links (`About`, `Work`, `Credentials`, `Experience`, `Contact`), deterministic scroll-position spy (`aria-current="location"`) that reliably tracks tall sections like `#work`, monochrome GitHub Octocat icon button (`#a1a1a6` -> `#ffffff`, no hyperlink styling), and accessible mobile overlay dialog (`role="dialog"`, `aria-modal="true"`, Tab focus trap, body scroll lock, backdrop click + `Escape`).
- **Full-Bleed Obsidian Hero (`#hero`):** Centered monumental display headline, tagline, balanced proof line, <= 3 focused actions (`View Selected Work`, `Contact Me`, and `LinkedIn` / `Download CV`), and a compact 3-item visual preview strip (`Perpus-3`, `Wonderful Indonesia`, and `SENORITA` Android screens, zero code panels).
- **Porcelain Spec Tiles (`#about`):** Two equal-height borderless `#ffffff` `rounded-3xl` surfaces (`items-stretch`) separated by `#d2d2d7` hairlines for Education/Coursework and Capabilities & Skills (`max-w-[65ch]`).
- **Monumental Work Grid (`#work`):** 5 shipped applications with zero orphan grid rows and zero code blocks:
  - Flagship dark spotlight #1 (`SENORITA`) showcasing 3 Android Material 3 app screens (`Home`, `Order Tracking`, `Rewards`), `My 6 Commits` link, and clickable verified GitHub source module links.
  - 2-column alternating Obsidian/Porcelain showcase tiles (`Perpus-3` dark + `Wonderful Indonesia` light, `items-start` with matching collapsed heights) featuring real live Vercel screenshots and independent `Read Details` disclosures.
  - Full-width Apple Newsroom editorial showcase (`URL Phishing Detection System`) pairing Live Demo, Source, and `Read Details` with a large live `PhishGuard` screenshot.
  - Flagship dark spotlight #2 (`CIMB Niaga Digital Banking & AI e-KYC App`) showcasing 3 React Native app screens (`Selfie Verification`, `FraudScore`, `Mobile Banking Home`), `2nd Place Certificate` PDF link, and clickable verified GitHub source module links.
- **Keynote Credential Ledger (`#credentials`):** Full-bleed `#000000` band with 3 hairline-divided specification rows (`max-w-[60ch]`) in neutral ink; lead entry (`CIMB Niaga × UMN 2nd Place`) links directly to the verified certificate PDF (`/certificates/cimb-niaga-2nd-place-2025.pdf`).
- **Newsroom Experience List (`#experience`):** Apple-style pill segmented control (`All`, `Work`, `Leadership`) with `aria-live` count updates filtering a single borderless `#ffffff` `rounded-3xl` hairline list, featuring clickable `4:3` committee documentation thumbnails (`Perkenalan Prodi Informatika`, `UMN Festival 2025`, `FIKOM NIGHT 2025`) that open a full-resolution lightbox (`Escape` / backdrop close).
- **Direct Contact & Minimal Footer (`#contact`):** Wired to `profile.roleLine`, featuring `Send Email` (with mail icon), `Copy Email` (timer-safe with persistent active state and inline clipboard-failure recovery), `GitHub`, `LinkedIn`, and understated `#f5f5f7` footer with `>= 44x44px` tap targets (no phone number exposed).
