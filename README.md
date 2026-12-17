# Sivaranjani Ganapathy — Portfolio

A simple dark-lavender React portfolio built around infinite curiosity. Seven projects, conceptual project thumbnails, nine skill categories, and the downloadable one-page master resume.

## Run locally (Windows / VS Code)

1. Extract the ZIP. Open the extracted `sivaranjani-portfolio` folder in VS Code (the folder containing `package.json`).
2. Open **Terminal → New Terminal**.
3. Run:
   ```bash
   npm ci
   npm run dev
   ```
4. Open the localhost address printed by Vite. Keep that terminal running.

No need to create a new Vite project or install icons separately. Dependencies are recorded in package.json and package-lock.json. Use Node.js 18+ (a current supported Node LTS release is recommended).

## Build or deploy

```bash
npm run build
npm run preview
```

The ZIP also includes a production `dist/` folder. Serve its contents with any static web host. For Vercel, deploy the root project using Vite, build command `npm run build`, and output directory `dist`. No server, database, API key, or environment variables are required by the portfolio itself.

## What is included

- All seven confirmed GitHub repository URLs and four known live demo URLs.
- Seven original illustrated project covers drawn in CSS, with expandable previews and a coordinated dark-lavender theme.
- Expandable image previews, category filters, mobile navigation, official GitHub and LinkedIn icons, accessible links, smooth scrolling and reduced-motion support.
- One master resume (PDF), recreated from the final LaTeX supplied in chat. The resume displays short GitHub/LinkedIn labels and qualifies the filtered hybrid and five-query RAG result. The source TeX is included in `resume-source/`.
- Source code, full npm lockfile, and compiled static output.
- The Education page retains Content Writer and NSS Volunteer under Beyond the classroom, with the two certification entries removed from the website only. The resume is unchanged.

## Customize later

- All project information, repository links and skills: `src/data.js`.
- Page content: `src/App.jsx`.
- Design and responsive layout: `src/App.css`, `src/index.css`.
- Resume: replace `public/resume.pdf` with your approved PDF (same name).
- Project cover artwork: the ProjectCover component in `src/App.jsx` and cover styles in `src/App.css`. Rebuild to update dist.

## External live-demo checks

Checked on 17 Dec 2026. Every GitHub repository was listed by the public GitHub API. SupplyChainSync's public landing page opened. Synthesia's page opened, but its music catalogue was not available during our check. VisionFind and Airbnb returned Streamlit's sleeping-app page, so end-to-end inference could not be confirmed here. Every project uses original code-drawn artwork, not application screenshots. The external demos can have independent availability issues; the portfolio itself does not require any of them to load.

Before publishing, make sure you're comfortable sharing the phone number in the resume PDF and review the project claims. Replace the included resume if your own final Overleaf PDF differs.

## Verification

- Production build passed with Vite 6.4.6.
- Browser checks passed at desktop (1440 × 920) and mobile (390 × 844) widths: seven projects, seven source code links, four live links, all four filters, image preview and Escape dismissal, PDF download, no horizontal overflow, mobile navigation, and no uncaught JavaScript errors.
- Resume verified as a one-page PDF with six hyperlink annotations.
- npm audit reported zero known vulnerabilities on 17 Dec 2026. External services are not guaranteed to stay available.
