# Contributing

Contributions, bug reports and feature requests are welcome.

---

## Development Setup

```bash
git clone https://github.com/shikosu/Portfolio.git
cd portfolio
npm install
npm run dev
```

The dev server runs at [http://localhost:3000](http://localhost:3000) with hot reload.

---

## Project Conventions

### Code Style

- TypeScript strict mode — no `any`, no implicit returns
- Tailwind utility classes only — no inline `style={}` unless unavoidable (e.g. complex radial gradients)
- Components are default exports; named exports for hooks and utilities
- `'use client'` only on components that need browser APIs or React hooks

### Commits

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add project detail pages
fix: hero scroll indicator overflow on mobile
chore: upgrade framer-motion to 12.x
refactor: extract animation variants to shared constants
```

### Branches

| Branch | Purpose |
|---|---|
| `main` | Production — always deployable |
| `feat/<name>` | New feature |
| `fix/<name>` | Bug fix |
| `chore/<name>` | Deps / config / tooling |

---

## Adding Content

Content lives in `lib/content/fr.json` and `lib/content/en.json`. Both files must stay in sync — always update both when adding copy.

### Adding a project

1. Open both JSON files
2. Append a new entry to `projects.items` in each file
3. Use the same `id` in both files
4. `category` must be exactly `"Hardware"`, `"Firmware"`, or `"Software"`

### Adding a skill

Add to the appropriate group array in `skills.groups.{hardware|firmware|software}.items`.

---

## Pull Requests

1. Fork the repo and create a branch from `main`
2. Make your changes
3. Run `npm run build` and ensure it compiles without errors
4. Open a PR — fill in the template (description, motivation, screenshots if UI changes)
5. Link any related issue with `Closes #<number>`

---

## Reporting Bugs

Use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md). Include browser, OS, and steps to reproduce.
