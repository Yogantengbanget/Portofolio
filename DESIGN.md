# Design Direction: Yoga Valentino Samputra Portfolio (Apple Editorial Style)

## Identity & Mode
- **Owner:** Yoga Valentino Samputra
- **Mode:** Experience / Persuade (Personal Developer Portfolio for AI, Machine Learning, and Data Science Internship Recruiters)
- **Visual Direction:** Pinned by user request ("style website Apple, struktur seperti portofolio") anchored on Apple.com alternating obsidian/porcelain product showcase bands and Apple Newsroom borderless rounded-3xl editorial surfaces.
- **Dial:** `ENERGY 2 / RHYTHM 3 / MOTION 2`

## Colors
Alternating monumental dark (`#000000` / `#161617`) and porcelain light (`#f5f5f7` / `#ffffff`) full-bleed bands with a single signature Apple Blue accent (`#0066cc` light / `#2997ff` dark). All pairings verified WCAG 2.2 AA (`>= 4.70:1`):

- **Dark Bands (Hero & Credentials):**
  - Canvas: `#000000`
  - Elevated Spotlight Surface: `#161617`
  - Subtle Structural Hairline: `#2c2c2e`
  - Primary Text: `#f5f5f7` (`19.29:1` on `#000000`)
  - Secondary Text: `#a1a1a6` (`8.16:1` on `#000000`, `7.03:1` on `#161617`)
  - Accent Link: `#2997ff` (`6.96:1` on `#000000`, `6.00:1` on `#161617`)
- **Light Bands (About, Work, Experience, Contact, Footer):**
  - Canvas Ground: `#f5f5f7`
  - Elevated Editorial Card: `#ffffff` (borderless separation via surface contrast)
  - Subtle Structural Hairline: `#d2d2d7`
  - Primary Text: `#1d1d1f` (`16.83:1` on `#ffffff`, `15.46:1` on `#f5f5f7`)
  - Secondary Text: `#515154` (`7.91:1` on `#ffffff`, `7.26:1` on `#f5f5f7`)
  - Accent Link & Primary Pill Fill: `#0066cc` (`5.57:1` on `#ffffff`, `5.11:1` on `#f5f5f7`; `#ffffff` text on `#0066cc` is `5.57:1`)
  - Outline Control Border: `#6e6e73` (`5.07:1` on `#ffffff`)

## Typography
- **Display & UI Sans:** `Albert Sans` (self-hosted via `next/font/google`)
  - *Reason:* Neo-grotesque SF-Pro-inspired geometry with tight display tracking (`-0.035em` on hero, `-0.03em` on sections), `tabular-nums` for GPA and dates, `text-wrap: balance` on headings, and `text-wrap: pretty` capped at `60ch-62ch` on body copy.
- **Code Monospace:** `JetBrains Mono`
  - *Reason:* Used strictly for real Kotlin source code (`CryptoTradeLogger.kt`) and filenames, never as decorative eyebrows or badges.

## Components
- **Slim Frosted Global Header (`48px`):** Translucent `#161617/88` bar (`backdrop-blur-md`) with 5 top-level links (`About`, `Work`, `Credentials`, `Experience`, `Contact`), `IntersectionObserver` scroll-spy (`aria-current="location"`), and mobile overlay drawer with backdrop click-to-close + `Escape`.
- **Full-Bleed Obsidian Hero (`#hero`):** Centered monumental display headline, 1-line verified spec summary, Apple Blue solid + outline pill CTAs, and an authored dark code/pipeline showcase stage presenting real Kotlin code from `IF433_Lab_Works`.
- **Porcelain Spec Tiles (`#about`):** Two borderless `#ffffff` `rounded-3xl` surfaces separated by `#d2d2d7` hairlines (zero nested cards) for Education/Coursework and Technical Capabilities.
- **Monumental Work Grid (`#work`):** 1 full-width dark spotlight card (`IF433_Lab_Works` with hairline Problem/Approach/Outcome columns and progressive source-module disclosure) + 2-column alternating Obsidian/Porcelain showcase tiles (`CIMB Niaga Engineering Pitch` with system architecture SVG + `Library-DB Mobile Check-In` with iPhone UI preview) + compact Newsroom editorial strip for AI/ML coursework.
- **Keynote Credential Ledger (`#credentials`):** Full-bleed `#000000` band with 3 hairline-divided specification rows (`max-w-[60ch]`).
- **Newsroom Experience List (`#experience`):** Apple-style pill segmented control (`All`, `Work`, `Leadership`) filtering a single borderless `#ffffff` `rounded-3xl` hairline list.
- **Direct Contact & Minimal Footer (`#contact`):** Centered `Send Email` + `Copy Email` pill controls with accessible live feedback, external GitHub arrow cue, and understated `#f5f5f7` footer (no phone number exposed).
