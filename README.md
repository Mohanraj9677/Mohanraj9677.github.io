# Mohanraj S — Developer Portfolio

Personal portfolio website for **Mohanraj S** (Senior Software Developer | Full Stack Engineer), built with semantic HTML5, modern CSS, and vanilla JavaScript.

## Features

- **Responsive Dark / Light Theme** with persisted preference (`localStorage`)
- **Interactive Skills & Projects Filtering** across Enterprise, Full Stack, and Backend & IoT categories
- **Project Detail Modal** with role, stack, and contribution highlights for all 12 projects
- **One-Click Copy** for email and phone contact details
- **Print-Ready CV Stylesheet** (`Print CV` button formats the page cleanly for PDF export)
- **Zero External Build Dependencies** — ready to serve anywhere (Nginx, AWS S3, GitHub Pages, Netlify, Vercel)

## Project Structure

- `index.html` — Page layout and semantic sections
- `css/style.css` — Theme variables, layout, responsive styles, and print rules
- `js/data.js` — Structured profile data (skills, experience, projects, education)
- `js/main.js` — Rendering, filtering, theme toggle, modal, and contact interactions
- `assets/favicon.svg` — Custom SVG monogram favicon

## Local Preview

Run a local static server from this directory:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Updating Content

Edit `js/data.js` to add or update skills, work experience, projects, or education entries, or update hero/contact text directly in `index.html`.
