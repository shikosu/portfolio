# Portfolio — Téo Vidal · Electronics Engineer

Personal portfolio for Téo Vidal, a hardware/firmware/software electronics engineer. Built with Next.js 14, TypeScript, Tailwind CSS and Framer Motion. Features bilingual support (FR / EN) and a dark PCB-inspired design.

**Live:** _deploy your own instance — see [Deployment](#deployment)_

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | JetBrains Mono · Space Grotesk |
| i18n | Custom context (FR / EN) |

---

## Project Structure

```
New_portfolio/
├── app/
│   ├── layout.tsx          # Root layout, metadata, LangProvider
│   ├── page.tsx            # Main page — section composition
│   └── globals.css         # Global styles
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky navigation + language toggle
│   │   └── Footer.tsx      # Footer
│   ├── sections/
│   │   ├── Hero.tsx        # Animated hero with CircuitBackground
│   │   ├── About.tsx       # Bio + stats grid
│   │   ├── Projects.tsx    # Filtered project grid
│   │   ├── Skills.tsx      # Hardware / Firmware / Software badges
│   │   └── Contact.tsx     # Contact form + CV download
│   └── ui/
│       ├── BrandIcons.tsx      # GitHub / LinkedIn SVG icons
│       ├── CircuitBackground.tsx # Animated PCB circuit SVG
│       ├── LanguageToggle.tsx  # FR ↔ EN switcher
│       ├── ProjectCard.tsx     # Individual project card
│       ├── SectionTitle.tsx    # Reusable section header
│       └── SkillBadge.tsx      # Animated skill tag
├── lib/
│   ├── i18n.tsx            # LangContext + useTranslation hook
│   └── content/
│       ├── en.json         # English copy
│       └── fr.json         # French copy
├── public/
│   ├── cv-fr.pdf           # French CV (add yours)
│   └── cv-en.pdf           # English CV (add yours)
├── tailwind.config.js      # Design tokens (colors, fonts, shadows)
├── next.config.js
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install

```bash
git clone https://github.com/shikosu/Portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
npm run start
```

---

## Customisation

### Content

All text is stored in `lib/content/fr.json` and `lib/content/en.json`. Edit those files to update name, bio, projects, skills and contact info — no code changes required.

### Projects

Add entries to the `projects.items` array in both JSON files:

```json
{
  "id": 7,
  "title": "My New Project",
  "category": "Hardware",
  "description": "Short description.",
  "stack": ["KiCad", "STM32"],
  "github": "https://github.com/...",
  "demo": null,
  "image": null
}
```

Category must be one of: `Hardware`, `Firmware`, `Software`.

### Design Tokens

Colors, fonts and shadows are defined in `tailwind.config.js`:

```js
colors: {
  bg:             '#080B0F',
  surface:        '#0E1318',
  'accent-green': '#00FF9F',
  'accent-blue':  '#00B4D8',
  'accent-orange':'#FF6B00',
}
```

### CV Files

Place `cv-fr.pdf` and `cv-en.pdf` in the `public/` directory. The download buttons in the Contact section reference these paths.

### Photo

In `components/sections/About.tsx`, replace the placeholder `<div>` inside the PCB frame with an `<Image>` component pointing to your photo in `public/`.

---

## Deployment

### Vercel (recommended)

```bash
npm i -g vercel
vercel
```

Follow the prompts. The project will be deployed automatically on every push to `main`.

### Self-hosted

```bash
npm run build
npm run start          # listens on port 3000
```

Use a reverse proxy (nginx / Caddy) to expose it on port 80/443.

---

## Contact Form

`components/sections/Contact.tsx` currently simulates sending with a 1.2 s timeout. To wire up real email delivery, replace `handleSubmit` with a [Formspree](https://formspree.io) POST:

```tsx
const res = await fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, message }),
})
```

---

## License

MIT — see [LICENSE](LICENSE).
