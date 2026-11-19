# Multi-step Form

Signup wizard with schema validation across steps. Built with Next.js, TypeScript, Tailwind CSS, React Hook Form and Zod.

## Setup

```bash
npx create-next-app@14 multi-step-form --typescript --tailwind --eslint --app --no-src-dir --import-alias "@/*"
cd multi-step-form
npm install react-hook-form zod @hookform/resolvers
npm run dev
```

Copy the files from this folder over the generated ones (same paths).

## How it works

- **One schema per step** (`lib/schemas.ts`): each step validates only its own fields, so you can't move forward with invalid data.
- **Cross-field rule:** the account schema checks that both passwords match.
- **Data kept between steps:** the wizard holds each step's values, so Back never loses what you typed.
- **Final check:** on submit, all three steps are validated together with `signupSchema`.
- **Accessible:** labelled inputs, `role="alert"` errors, `aria-invalid`, `aria-current` on the progress steps.
