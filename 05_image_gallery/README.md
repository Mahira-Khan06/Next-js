# Image Gallery

Gallery powered by an image API with caching and dynamic routes. Built with Next.js, TypeScript, Tailwind CSS and `next/image`. Photos come from [Lorem Picsum](https://picsum.photos), which needs no API key.

## Setup

```bash
npx create-next-app@14 image-gallery --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
cd image-gallery
```

No extra packages are needed. Copy the files from this folder over the generated ones (same paths), including `next.config.mjs`, then run `npm run dev`.

## How it works

- **ISR:** every API call uses `revalidate: 3600`, and each page exports `revalidate = 3600`. Next.js serves a stored copy and refreshes it in the background at most once an hour.
- **Dynamic routes:** `/page/[n]` for more pages and `/photo/[id]` for a single photo. `generateStaticParams` builds the first few ahead of time, and any other page or photo is built on its first visit, then cached.
- **`next/image`:** images are resized and compressed automatically, lazy-loaded and served at the right size for each screen. The allowed hosts are listed in `next.config.mjs`.
- **Metadata:** each photo page sets its own title with `generateMetadata`.

## See the caching work

ISR only runs in a production build, not in `npm run dev`:

```bash
npm run build
npm start
```

