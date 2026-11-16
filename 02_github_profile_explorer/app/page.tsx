"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import UserCard from "@/components/UserCard";
import ProfileModal from "@/components/ProfileModal";
import { useDebounce } from "@/hooks/useDebounce";
import { searchUsers } from "@/lib/github";

export default function Home() {
  const [input, setInput] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const query = useDebounce(input.trim(), 400);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError, error } =
    useInfiniteQuery({
      queryKey: ["users", query],
      queryFn: ({ pageParam }) => searchUsers(query, pageParam),
      initialPageParam: 1,
      getNextPageParam: (last, all) => {
        const loaded = all.length * last.items.length;
        // GitHub search only returns the first 1000 results
        const total = Math.min(last.total_count, 1000);
        return last.items.length > 0 && loaded < total ? all.length + 1 : undefined;
      },
      enabled: query.length > 0,
    });

  // De-duplicate in case results shift between pages
  const users = useMemo(() => {
    const all = data?.pages.flatMap((p) => p.items) ?? [];
    return Array.from(new Map(all.map((u) => [u.id, u])).values());
  }, [data]);

  // Infinite scroll: load the next page when the sentinel scrolls into view
  const sentinel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || !hasNextPage || isFetchingNextPage) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && fetchNextPage(),
      { rootMargin: "200px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage, users.length]);

  return (
    <main className="mx-auto min-h-screen max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-semibold">GitHub Profile Explorer</h1>
      <p className="mt-2 text-mist/60">Search for any GitHub user by name.</p>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Try “torvalds” or “gaearon”"
        aria-label="Search GitHub users"
        className="mt-6 w-full rounded-xl border border-pine bg-shadow px-4 py-3 text-lg placeholder:text-mist/40 focus:border-grape focus:outline-none"
      />

      <section className="mt-6" aria-live="polite">
        {!query && <p className="text-mist/60">Start typing to see results.</p>}
        {query && isLoading && <p className="text-mist/60">Searching…</p>}
        {isError && <p>{(error as Error).message}</p>}
        {query && !isLoading && !isError && users.length === 0 && (
          <p className="text-mist/60">No users found for “{query}”.</p>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          {users.map((user) => (
            <UserCard key={user.id} user={user} onSelect={setSelected} />
          ))}
        </div>

        <div ref={sentinel} className="h-8" />
        {isFetchingNextPage && <p className="text-center text-mist/60">Loading more…</p>}
        {!hasNextPage && users.length > 0 && (
          <p className="text-center text-mist/60">That’s everything.</p>
        )}
      </section>

      {selected && <ProfileModal login={selected} onClose={() => setSelected(null)} />}
    </main>
  );
}