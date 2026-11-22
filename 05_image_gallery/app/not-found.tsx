import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-20 text-center">
      <h1 className="font-display text-4xl">Nothing here</h1>
      <p className="mt-3 text-parchment">That page or photo doesn’t exist.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-full border border-maroon px-5 py-2 font-medium transition-colors hover:bg-claret"
      >
        Back to gallery
      </Link>
    </main>
  );
}