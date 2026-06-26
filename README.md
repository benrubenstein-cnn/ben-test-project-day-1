# CNN Article Editor — Figma Frame Implementation

A Vue 3 + Vite implementation of a CNN article-editing CMS view, built from a
Figma design frame. The UI is interactive and built with accessibility in mind.

## Features

- **Sticky editor toolbar** — environment badge, page status, undo/redo,
  copy-to-clipboard, preview, and publish actions
- **Accessible tabs** — Content / Distribution / Settings / Planning / Notes,
  following the ARIA tabs pattern with full keyboard support
- **AI Summary panel** — collapsible, copy-to-clipboard, and a status dropdown
- **Video playlist** — horizontally scrollable with prev/next controls
- **Article body** with an embedded video card
- **Content recommendations** and a mega-footer site navigation with search
- **Accessibility** — semantic landmarks, skip link, ARIA roles/labels,
  visible focus styles, live-region toasts, and reduced-motion support

## Tech stack

- [Vue 3](https://vuejs.org/) (`<script setup>` SFCs)
- [Vite](https://vite.dev/)

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/    # UI components (toolbar, header/tabs, summary, footer, …)
  data/          # article content model
  assets/        # images
  style.css      # design tokens + global styles
  App.vue        # composition + state (tabs, undo/redo, toasts)
```

## Notes

- **CNN Sans** is proprietary; the app falls back to Noto Sans / Noto Serif.
- Headline, byline, and summary structure mirror the design; the long-form
  article body uses neutral placeholder copy.
- The hero image is a free-to-use photo (Unsplash License).
