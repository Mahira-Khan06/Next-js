# Advanced Frontend Projects

A collection of mini projects built as the second stage of my frontend journey. After learning the fundamentals through [Mini Web Development Projects](#), this repository focuses on **production-style frontend engineering**: TypeScript, Next.js, state management, data fetching, testing, animations and offline-first apps.

Every project is small on purpose (a weekend each) and targets one set of skills, so the whole repo adds up to a solid advanced foundation.

---

## Projects

| #  | Project | Stack Focus | Description |
|----|---------|-------------|-------------|
| 01 | [Typing Speed Test](./01-typing-speed-test) | TypeScript, Zustand | Typing test with live WPM, accuracy and a timer. |
| 02 | [GitHub Profile Explorer](./02-github-profile-explorer) | TanStack Query, Zod | Search GitHub users with debounced search, caching and infinite scroll. |
| 03 | [Multi-step Form](./03-multi-step-form) | React Hook Form, Zod | Signup/checkout wizard with schema validation across steps. |
| 04 | [Animated Pricing Page](./04-animated-pricing-page) | Framer Motion, Tailwind | Landing and pricing page with scroll and layout animations. |
| 05 | [Link Shortener](./05-link-shortener) | Next.js, Prisma, Auth.js | Shorten URLs, redirect and track clicks behind a login. |
| 06 | [Polls App](./06-polls-app) | Next.js, Server Actions | Create and vote on polls with optimistic UI. |
| 07 | [Image Gallery](./07-image-gallery) | Next.js, ISR, `next/image` | Gallery powered by an image API with caching and dynamic routes. |
| 08 | [Real-time Chat Room](./08-realtime-chat) | Socket.io, Zustand | Live chat with optimistic messages and reconnect handling. |
| 09 | [Command Palette](./09-command-palette) | Vitest, Testing Library | Accessible ⌘K palette with keyboard navigation and tests. |
| 10 | [Offline-first Habit Tracker](./10-habit-tracker-pwa) | PWA, IndexedDB, Zustand | Installable habit tracker that works without a connection. |

---

## Tech Stack

Technologies used across the projects include:

- **TypeScript** – Strict mode in every project, no `any`
- **Next.js (App Router)** – Server and client components, Server Actions, route handlers, ISR
- **Tailwind CSS** – Utility-first styling and responsive design
- **Zustand** – Lightweight global state, including `persist`
- **TanStack Query** – Server state, caching and infinite queries
- **Zod + React Hook Form** – Schema validation and typed forms
- **Prisma + Auth.js** – Database access and authentication
- **Framer Motion** – Animations and gestures
- **Socket.io** – Real-time communication
- **Vitest + Testing Library** – Unit and component testing

*The stack varies between individual projects.*

---

## Concepts Covered

| Area | Concepts |
|------|----------|
| Type safety | Strict TypeScript, generics, Zod inference, typed API layers |
| Rendering | SSR, SSG, ISR, streaming, `loading.tsx`, server vs client components |
| Data | Caching, optimistic updates, revalidation, infinite scroll |
| State | Global stores, selectors, persisted state, derived state |
| Quality | Accessibility (ARIA, focus management), testing, Lighthouse |
| Platform | PWA, service workers, IndexedDB, WebSockets |

---

## Project Previews

Screenshots and live demos for each project will be added here.

| Project | Preview | Live Demo |
|---------|---------|-----------|
| Link Shortener | _screenshot_ | _link_ |
| Polls App | _screenshot_ | _link_ |
| Image Gallery | _screenshot_ | _link_ |

*The Next.js projects are deployed on Vercel. The rest run locally.*

---

## Getting Started

```bash
# Clone the repository
git clone https://github.com/<your-username>/advanced-frontend-projects.git

# Open a project
cd advanced-frontend-projects/01-typing-speed-test

# Install dependencies and start
npm install
npm run dev
```

Each project has its own `README.md` with setup steps and any required environment variables (see `.env.example`).

---

## Repository Structure

```
advanced-frontend-projects/
├── 01-typing-speed-test/
├── 02-github-profile-explorer/
├── ...
├── 10-habit-tracker-pwa/
└── README.md
```

---

## Goals

- Write clean, strictly typed, maintainable code
- Understand *why* each tool is used, not just how
- Build a portfolio of small, finished, deployable projects
