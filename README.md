# AURA · Digital Life, Done Right

An interactive, six-chapter web experience focused on digital citizenship, online safety, kindness, and healthy screen habits.

## Project Structure

```text
site/
├── INDEX.html   # Page markup, navigation, hero, manifesto, chapters mount, and footer
├── styles.css   # Theme tokens, responsive layout, animations, and view transitions
├── script.js    # Chapter data, interactive widgets, Aura HUD, Lenis scroll, and cursor effects
├── favicon.svg  # SVG brand icon
└── README.md    # Project documentation
```

## Chapters & Interactive Tools

Each chapter includes three flip cards with practical tips, plus an interactive widget (Chapter 01 completes when all three tip cards are flipped):

| # | Chapter | Interactive Feature |
|---|---------|---------------------|
| 01 | **My Digital Rules** (`#safe`) | Flip cards covering privacy, consent, and asking trusted adults for help |
| 02 | **Stop Cyberbullying** (`#kind`) | **Kindness Filter** — live rewriter that spots hurtful words and suggests kinder phrasing |
| 03 | **Healthy Habits** (`#screen`) | **Screen Time Calculator** — slider estimating waking days spent on screens per year |
| 04 | **Spotting Fake News and Scams** (`#click`) | **Scam or Safe Quiz** — 4-question phishing and misinformation challenge with explanations |
| 05 | **Protecting Your Accounts** (`#pass`) | **Password Tester & Passphrase Generator** — entropy-based strength meter and `crypto.getRandomValues` passphrase generator |
| 06 | **Taking a Break for Your Mind** (`#detox`) | **Breathing Orb & Detox Checklist** — 4-second inhale/exhale guide and 5-item challenge tracker |

## Key Features

- **Aura Progress HUD**: Fixed bottom-left progress ring tracking chapter completion from `0/6` (`Newcomer`) to `6/6` (`AURA MASTER`), triggering a canvas confetti celebration when all six chapters are completed.
- **Light & Dark Theme**: Respects `prefers-color-scheme` by default and includes a header toggle (`◐ Theme`) animated with the View Transitions API.
- **Smooth Scroll & Motion**: Uses [Lenis](https://lenis.darkroom.engineering/) (`1.1.20` via jsDelivr CDN) with a top scroll-progress bar, word-by-word manifesto reveal, parallax chapter numbers/blobs, magnetic buttons, and a custom pointer-device cursor.
- **Accessibility**: Honors `prefers-reduced-motion: reduce` by disabling animations, parallax, Lenis smoothing, confetti, and the custom cursor, and provides keyboard-focusable flip cards.

## Running Locally

No build step is required. Open `INDEX.html` directly in a browser, or serve the folder over HTTP for local development:

```bash
# Using Python
python -m http.server 8000

# Or using Node.js
npx serve .
```

> **Note:** Smooth scrolling relies on the Lenis CDN script (`cdn.jsdelivr.net`). If offline, the page automatically falls back to native scrolling.

## Copyright

&copy; 2026 Suvin. All rights reserved.
