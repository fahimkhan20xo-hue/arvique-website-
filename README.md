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
- Scenes: project carousel (BioNexus, Conceptlab, next idea), glass 3D hero tiles, glowing wave dividers
- Layout: hero status card, keyword marquee, bento capabilities, scroll-guided process steps
- Interaction: particle field, 3D orb parallax, card tilt, scroll progress (js/animations.js, auto-disabled for reduced motion)
- Accessibility: skip link, focus outlines, semantic landmarks, reduced-motion support

## Hero cubes (v10)
- The three glass tiles are now 3D cubes (`.cube-pos` in the hero) that stand on the sphere and spin slowly. `js/cubes.js` maps the sphere position in the video frame to screen pixels, so they stay on the surface at every screen size.
- If the sphere moves in a new hero video, update `SX`, `SY` and `SR` at the top of `js/cubes.js` (centre x, centre y, radius as fractions of the frame).
- The NOW BUILDING card sits under the hero text, away from the sphere.

## Background video (v9)
- `assets/video/` holds four seamless 7-second loops (hero, bio, concept, next), each as a 1280px and a 640px (`-m`) H.264 MP4 without audio.
- `js/video.js` loads and plays only the video that is on screen, fades it in over the still poster (`assets/scenes/*.webp`) once it plays, and pauses it when it leaves the screen or the tab is hidden.
- Videos are skipped (stills only) for reduced motion and Data Saver. Add `?still` to the address to turn them off for a comparison.
- To replace a clip, re-encode it to the same name and keep the first frame matching its poster.

## Layout and background (v8)
- Five sections: Hero, Projects, Approach (capabilities plus process), About (studio intro, manifesto, principles, vision) and Contact.
- `.cosmos` is one fixed background behind every section (Midnight, soft violet and cyan glows, two star layers). Phones use the static version.

## Artwork (v7)
- `assets/scenes/` holds the AI-generated cinematic images (hero, bio, concept, next, about), each as a 1920px and a 960px (`-m`) WebP.
- Hero, the three project scenes and About use them as full-bleed backgrounds with slow zoom, mouse/scroll parallax and a text scrim. Motion is disabled in lite mode and for reduced motion.
- To swap an image, replace the matching WebP and keep the dark, empty left side so text stays readable.

## Structure (v6)
- `css/themes.css` design tokens (Midnight, Violet, Cyan) for dark (default) and light themes
- `css/style.css` components, `css/responsive.css` breakpoints and reduced motion
- `js/theme.js` theme toggle with saved preference, `js/navigation.js` menu and active section,
  `js/main.js` reveal on scroll, `js/animations.js` particles, parallax, carousel, bento, process line
- Contact uses email and GitHub links plus a prefilled inquiry email. No fake form without a backend.

## Notes
- No backend, analytics, external API or form submission is configured.
- Google Fonts are loaded remotely; system fallbacks are included.
- Animations respect `prefers-reduced-motion`.
