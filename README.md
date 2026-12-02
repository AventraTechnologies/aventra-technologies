# Aventra Technologies — Website

React 19 · TypeScript · Vite 7 · Tailwind CSS v4 · Framer Motion

```bash
npm install
npm run dev       # local development
npm run build     # type-check + production build → dist/
npm run preview   # serve the production build
```

## Before launch

1. **Logo** — place the official logo at `public/logo.png` (used in the navbar, footer, favicon and social preview).
   Until it exists, a plain text wordmark is shown. To use another format, change `LOGO_SRC` in
   `src/components/ui/Logo.tsx` and the `/logo.png` references in `index.html`.
2. **Contact details & socials** — edit `COMPANY` and `SOCIALS` in `src/data/content.ts`.
3. **Contact form** — set `COMPANY.formEndpoint` (e.g. a Formspree/Basin URL or your own API accepting JSON).
   If left empty, submitting opens the visitor's email client with the inquiry pre-filled.
4. **Domain** — replace `https://www.example.com/` in `index.html` (canonical + Open Graph).

## Structure

```
src/
  data/content.ts        all copy, services, projects, tech, process, contact details
  components/            one file per section (Hero, Intro, Services, Projects, …)
  components/mockups/    SVG product previews for the portfolio
  components/ui/         Reveal animations, Button, Logo, icons, SectionLabel
  lib/events.ts          service card → contact form "project type" pre-selection
```

The portfolio projects (Finova, Nexus, Lumina, Elevate) are illustrative concepts and are labelled as such on the site.
