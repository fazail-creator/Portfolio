# Osuman Fazail — Personal Portfolio

A custom-crafted, zero-dependency portfolio website built with semantic **HTML5**, modern **CSS**, and **vanilla JavaScript**.

## Highlights
- **Editorial Navy & Warm Ivory Design System** harmonized with portrait photography, with automatic + manual Light/Dark theme switching.
- **Interactive Case-Study & SVG System Architecture Drawers** for:
  - **Team Code6 — Consultant Budget Tracker** (1st Place Winner)
  - **CAREVIA — Digital Finance & Inclusive Markets** (2nd Runner-Up)
  - **UG College of Health Sciences (Korle-Bu) — ICT, IAM & Sakai CBT Operations**
- **100% Static & Portable** — no build step required, instant load times, semantic landmarks, keyboard navigation, and `prefers-reduced-motion` support.

## Project Structure
```text
Portfolio/
├── index.html                    # Semantic HTML5 markup & drawer shell
├── css/
│   └── styles.css                # Custom design tokens, responsive grids & SVG styles
├── js/
│   ├── data.js                   # Single source of truth for case studies & links
│   └── app.js                    # Theme toggle, drawer focus handling & SVG inspector
└── assets/
    └── images/
        └── osuman-portrait.jpg   # Hero portrait
```

## Quick Customization
1. **Project Repository Links:** Edit `links.github` inside `js/data.js` (and the direct card links in `index.html`) when you want to point to specific repositories for Team Code6 or CAREVIA.
2. **Downloadable CV PDF:** Drop your PDF into `assets/` (e.g., `assets/Osuman-Fazail-CV.pdf`) and wire a button in the hero if you'd like direct 1-click PDF downloads.
3. **Form Backend (Optional):** The contact form opens a pre-filled `mailto:` draft out of the box. You can connect Formspree or Web3Forms in `js/app.js` anytime for silent form submission.

## Local Preview
Run any local static server from the project root:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Free Deployment
- **GitHub Pages:** Push this folder to a GitHub repo (e.g., `fazail-creator.github.io`) and enable Pages from the `main` branch root.
- **Netlify / Cloudflare Pages:** Drag and drop the folder or connect the repository—zero build command required.
