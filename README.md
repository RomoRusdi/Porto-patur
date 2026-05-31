# Fatur Arfiansyah — Portfolio

A cinematic, motion-forward portfolio for a **Video Editor & Motion Graphics Designer**.
Built with **React + Vite + TypeScript**, **Tailwind CSS**, and **Framer Motion**.

It showcases short-form video work, a featured UI/UX case study (Ideatax), photography,
and converts visitors into clients/collaborators.

---

## Quick start

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build -> /dist
npm run preview  # preview the production build locally
```

> Requires Node 18+.

---

## Where to put your videos & photos

All media lives under **`public/assets/`** and is referenced by path from
**`src/data/content.ts`**. Until you drop a real file in, the site shows an
**obvious labelled placeholder** telling you the exact path to use.

```
public/assets/
├── videos/        # .mp4 files (showreel, client reels)
├── images/
│   ├── profile.jpg
│   ├── og-cover.jpg          # 1200x630 social share image
│   ├── case-study/           # Ideatax desktop mockups
│   └── shoots/               # event/photography gallery
└── logos/         # brand & tool logos (.svg preferred)
```

Each of those folders has a `README.txt` listing the exact filenames expected.

### Videos (lightweight — recommended)
The site **does not host or load video files**. For each work you provide:
1. A small **poster image** at `/assets/images/thumbs/<name>.jpg` (the clickable preview).
2. An **`href`** in `content.ts` pointing to where the video lives — Google Drive,
   YouTube, Instagram, or TikTok. Clicking the preview opens it in a new tab.

This keeps the page fast and means no large files to host. Client previews render in
**9:16 phone mockups**, so use a vertical thumbnail for those.

> Optional heavier fallback: if you'd rather a video *play inside the site*, drop an
> `.mp4` in `public/assets/videos/` and set `src` (leave `href` empty), or set `embedUrl`
> to play an embed in a modal.

### Images & logos
- Photos: `/assets/images/<section>/<name>.jpg`
- Logos: `/assets/logos/<brand>.svg` — missing logos fall back to an initials badge.

---

## Editing content

**Everything text- and media-related lives in [`src/data/content.ts`](src/data/content.ts).**
Update copy, stats, client descriptions, links, social URLs, and media paths there — the
whole site updates from that one file. No need to touch the components for content changes.

Key exports: `site`, `hero`, `about`, `stats`, `tools`, `skills`, `brands`, `roles`,
`education`, `caseStudy`, `shoots`, `showreel`, `clients`, `socials`.

---

## Project structure

```
src/
├── data/content.ts        # single source of truth (edit me!)
├── components/            # reusable pieces (Nav, Modal, Gallery, VideoPlayer, ...)
├── sections/             # one component per page section
├── hooks/                # useCountUp, useMediaExists
├── App.tsx               # page composition (section order)
└── index.css             # Tailwind + theme tokens
```

Sections, in order: **Hero → About → Stats → Tools → Experience → Case Study →
Photography → Showreel → Client Work → Contact**.

---

## Features

- 🎬 Cinematic dark navy→black theme with a soft-blue aurora glow.
- ✨ Scroll-triggered reveals, animated stat counters, hover micro-interactions, sticky animated nav.
- 📱 Mobile-first & fully responsive; phone-mockup framing for vertical video.
- 🔦 Filterable client showcase (All / AI Tech / E-commerce / Healthcare / Sports / Corporate).
- 🖼️ Accessible lightbox gallery (keyboard nav, ESC, focus rings) and modal video player.
- ⚡ Lazy-loaded media (`loading="lazy"`), no heavy autoplay on mobile.
- ♿ Alt text, ARIA labels, keyboard-navigable nav/lightbox, `prefers-reduced-motion` support.
- 🔎 SEO: title, meta description, Open Graph & Twitter tags in `index.html`.

---

## Customising the look

- **Colors / fonts / animations:** [`tailwind.config.js`](tailwind.config.js) (accent red,
  navy palette, aurora keyframes) and the Google Fonts link in [`index.html`](index.html).
- **Global styles & utility classes** (`.section-label`, `.display-title`, `.glass`,
  `.container-x`): [`src/index.css`](src/index.css).

---

## Deploy

This is a static Vite build — deploy `dist/` anywhere.

**Vercel:** import the repo → framework preset **Vite** → build `npm run build`, output `dist`.

**Netlify:** build command `npm run build`, publish directory `dist`.

Remember to update the `og:url` and `og:image` in `index.html` and the social links in
`content.ts` before going live.
```
