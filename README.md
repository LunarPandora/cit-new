This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

Type is CIT Gotham and CIT Gotham Narrow, loaded with `@font-face` from `public/fonts/` in `app/globals.css`. No Google font is loaded: the CIT Design Guide 2025 makes Gotham the brand face.

## The editorial index (`/editorial`)

The homepage study from `docs/exploration/editorial-index` now runs in Next.js, styled
with Tailwind and animated with Framer Motion. The content lives in `data/editorial.ts`,
and the page in `components/editorial/`.

- `Pill`, `Menu`, `Finder` and `Footer` are the chrome. The menu and the finder use
  `AnimatePresence`, so each part's pages step out and the next set steps in.
- `Lazy.tsx` holds two helpers. `Reveal` fades a block up when it enters the viewport.
  `LazySection` keeps a section unmounted until it comes within 500 px of the viewport,
  and reserves its height so the scroll bar does not jump.
- The heavy sections (the ten programme cards, research, costs, the future campus and
  the record) also load as separate chunks through `next/dynamic`, with `ssr: false`.
  The first paint carries the hero, the index band, the founder and the belief chapter.
- The cost estimate is a controlled form, the same figures as `cost-calculator.js`:
  Rp470,000 a credit over 20, Rp4,500,000 orientation, and Rp18,120,000 for the
  dormitory after the free first year.

The existing `/`, `/lab` and supporting routes are unchanged.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
