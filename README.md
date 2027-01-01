# Navele Neehar — Portfolio

Minimal, light-themed personal portfolio for Navele Neehar (2027 B.Tech CSE – AI graduate candidate). Built with React, TypeScript, Vite, Tailwind CSS, and Lucide icons.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

The deployable static bundle is generated in `dist/`.

## Updating Content

All personal information, project entries, benchmark notes, skills, education, certifications, and social links live in one file:

- `src/data/portfolio.ts`

To update common assets:

- **Resume PDF**: Replace `public/Navele_Neehar_Resume.pdf` (keep the filename so all links continue working).
- **Project screenshots**: Replace the optimized `.webp` files in `src/assets/projects/` (`nemochat.webp`, `smartreach.webp`, `attendance.webp` and their `-640.webp` variants).
- **Certifications**: Update `verifyUrl` or `verifyLabel` inside `CERTIFICATIONS` in `src/data/portfolio.ts`. Leave `verifyUrl` undefined to render a certification without a link.
- **Social sharing preview**: Replace `public/og-image.png` (`1200×630`).

## Deployment

`dist/` is a pure static site with `CNAME` (`neeharnavele.me`) and `_headers` included:

- **Cloudflare Pages**: Connect the repository, set build command to `npm run build`, output directory to `dist`, and attach custom domain `neeharnavele.me`.
- **GitHub Pages**: Publish the contents of `dist/` (e.g., via GitHub Actions `actions/deploy-pages`). `public/CNAME` preserves `neeharnavele.me`.
- **Vercel / Netlify**: Framework preset `Vite`, build command `npm run build`, output directory `dist`.
