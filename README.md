# Next.js Projects

Deployed front-end projects built with **Next.js, TypeScript and Tailwind CSS**, each solving a problem real products have to handle: fast search with caching and infinite scroll, validated multi-step forms, polished motion design, and image-heavy pages served with incremental static regeneration.

Every project is live, so you can try it in the browser before reading any code. Under the hood you'll find typed data layers, schema validation at the boundaries, and responsive, accessible interfaces.

This repo builds on the fundamentals in my [Mini Web Development Projects](https://github.com/Mahira-Khan06/Mini-Projects).

---

## Projects

| #  | Project | Stack Focus | Description | Live Demo |
|----|---------|-------------|-------------|-----------|
| 01 | [Typing Speed Test](./01_Typing_speed_test) | TypeScript, Zustand | Typing test with live WPM, accuracy and a timer. | [Live](https://typingspeedtest-delta.vercel.app/) |
| 02 | [GitHub Profile Explorer](./02_github_profile_explorer) | TanStack Query, Zod | Search GitHub users with debounced search, caching and infinite scroll. | [Live](https://githubprofileexplorer-taupe.vercel.app/) |
| 03 | [Multi-step Form](./03_multi_step_form) | React Hook Form, Zod | Signup/checkout wizard with schema validation across steps. | [Live](https://form-rho-amber.vercel.app/) |
| 04 | [Animated Pricing Page](./04_animated_pricing_page) | Framer Motion, Tailwind | Landing and pricing page with scroll and layout animations. | [Live](https://kiln-flame.vercel.app/) |
| 05 | [Image Gallery](./05_image_gallery) | Next.js, ISR, `next/image` | Gallery powered by an image API with caching and dynamic routes. | [Live](https://image-gallery-seven-neon.vercel.app/) |

---

## Tech Stack

Technologies used across the projects include:

- **TypeScript** – Strict mode in every project, no `any`
- **Next.js (App Router)** – Server and client components, dynamic routes, ISR
- **Tailwind CSS** – Utility-first styling and responsive design
- **Zustand** – Lightweight global state
- **TanStack Query** – Server state, caching and infinite queries
- **Zod + React Hook Form** – Schema validation and typed forms
- **Framer Motion** – Scroll and layout animations

*The stack varies between individual projects.*

---

## Concepts Covered

| Area | Concepts |
|------|----------|
| Type safety | Strict TypeScript, Zod inference, typed API layers |
| Rendering | SSG, ISR, dynamic routes, server vs client components |
| Data | Caching, debouncing, infinite scroll, revalidation |
| State | Global stores, selectors, derived state |
| Forms | Multi-step validation with schemas |
| Animation | Scroll reveals, shared layout transitions |

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/Mahira-Khan06/Next-js.git

# Open a project
cd Next-js/01_Typing_speed_test

# Install dependencies and start
npm install
npm run dev
```
