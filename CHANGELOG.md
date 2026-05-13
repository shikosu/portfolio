# Changelog

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Planned
- Real contact form integration (Formspree)
- Project detail pages (`/projects/[slug]`)
- Dark/light theme toggle
- Blog section
- Open Graph and Twitter card meta tags

---

## [1.0.0] — 2025-05-13

### Added
- Initial public release
- Hero section with animated letter-by-letter name entrance and CircuitBackground
- About section with PCB-framed photo placeholder and stats grid
- Projects section with Hardware / Firmware / Software filter tabs
- Skills section split into three groups (Hardware, Firmware, Software)
- Contact section with form (simulated) + CV download (FR / EN)
- Sticky Navbar with smooth-scroll links and FR ↔ EN language toggle
- Footer
- Bilingual i18n system via React Context (`lib/i18n.tsx` + JSON content files)
- Custom Tailwind design tokens: dark PCB palette, neon accents, monospace type
- Framer Motion animations throughout (stagger, fadeUp, spring, viewport-triggered)
- Fully responsive layout (mobile → desktop)
- TypeScript strict mode
