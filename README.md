# REMI — A Birthday Experience (Stationery Edition)

A mobile-first, physical-stationery birthday experience for Remi built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, and GSAP.

## Quick Start

```bash
npm install
npm run dev
```

## Adding Your Background Music (`.mp3`)

1. Drop your `.mp3` file into `src/assets/audio/` (for example: `src/assets/audio/birthday-music.mp3`).
2. Vite automatically bundles any `.mp3` placed in `src/assets/audio/`—if you place multiple files or use `public/audio/`, update `preferredAudioFileName` in `src/data/content.ts`.
3. Playback never starts before the first tap; it fades in smoothly when Remi breaks the wax seal and continues across every sheet without restarting.

## Personalizing Messages

All editable cover text, story chapters, interactive folded notes, and audio settings live in:
- `src/data/content.ts`

## Building for Production

```bash
npm run build
```

Deploy the generated `dist/` folder to Vercel, Netlify, or Cloudflare Pages.
