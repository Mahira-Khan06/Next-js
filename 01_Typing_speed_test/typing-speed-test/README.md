# Typing Speed Test

Typing test with live WPM, accuracy and a timer. Built with Next.js, TypeScript, Tailwind CSS and Zustand.

## Setup

```bash
npx create-next-app@14 typing-speed-test --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
cd typing-speed-test
npm install zustand
```

Replace/add the files from this folder (same paths), then:

```bash
npm run dev
```

## Structure

```
app/layout.tsx, page.tsx, globals.css
components/TypingArea.tsx, Stats.tsx, Results.tsx
store/useTypingStore.ts
lib/words.ts
tailwind.config.ts
```
