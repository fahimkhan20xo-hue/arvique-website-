# ARVIQUE Technology Studio — Website

A responsive, single-page studio website built with vanilla HTML, CSS and JavaScript.

## Run locally
Open `index.html` in a modern browser. For a local development server, use VS Code Live Server or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to Cloudflare Pages
1. Create a GitHub repository and upload the contents of this folder.
2. In Cloudflare, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` (or the repository root, depending on the dashboard field).
7. Deploy. Cloudflare will provide a `*.pages.dev` address.

## Before public launch
- Confirm ARVIQUE name and trademark clearance in intended markets.
- Confirm the desired `arvique.pages.dev` project name is available.
- Contact email is set (mailto link). Add social links when available.
- Confirm project descriptions and statuses are accurate.
- Replace any temporary project visuals with approved product screenshots when available.

## What is included
- Single-page site: Home, Projects, Capabilities, About, Vision, Contact
- Custom geometric A logo (`assets/logo/`), favicon, 1200x630 social preview
- SEO: title, description, Open Graph, Twitter card, canonical, JSON-LD, `robots.txt`, `sitemap.xml`
- Security: `_headers` (CSP, nosniff, frame denial) applied automatically by Cloudflare Pages
- Accessibility: skip link, focus outlines, semantic landmarks, reduced-motion support

## Notes
- No backend, analytics, external API or form submission is configured.
- Google Fonts are loaded remotely; system fallbacks are included.
- Animations respect `prefers-reduced-motion`.
