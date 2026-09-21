# Global Mogul Entrepreneurs Lab

The website of Fidel Castrol — founder of Global Mogul Entrepreneurs Lab and author of
*The Entrepreneurial Tale*.

Built with React, Vite, TypeScript and Tailwind CSS v4.

## Run locally

**Prerequisites:** Node.js 18+

```bash
npm install
npm run dev      # http://localhost:3000
```

## Other commands

```bash
npm run build    # production build into dist/
npm run preview  # serve the production build
npm run lint     # typecheck with tsc
```

## Structure

```
src/
  index.css          design tokens, base styles and shared component classes
  App.tsx            routing and page composition
  config/            site-wide copy (name, book, contact details, socials)
  data/              articles, talks, marketplace listings, quotes, timeline
  components/        one file per section, plus Reveal, Markdown and shared cards
```

Design tokens (colours, type, spacing helpers such as `.shell`, `.btn`, `.field`)
live in `src/index.css` under `@theme` and `@layer components`. Change them there
rather than in individual components.
