"use client";

import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUser } from "@/lib/github";

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex-1 rounded-lg bg-space px-3 py-2 text-center">
      <div className="text-xl font-semibold tabular-nums">{value}</div>
      <div className="text-xs text-mist/60">{label}</div>
    </div>
  );
}

export default function ProfileModal({
  login,
  onClose,
}: {
  login: string;
  onClose: () => void;
}) {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user", login],
    queryFn: () => getUser(login),
  });

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-10 flex items-center justify-center bg-space/80 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${login} profile`}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-pine bg-shadow p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {isLoading && <p className="text-mist/60">Loading profile…</p>}
        {isError && <p>{(error as Error).message}</p>}

        {data && (
          <>
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={data.avatar_url}
                alt=""
                width={64}
                height={64}
                className="h-16 w-16 rounded-full bg-pine"
              />
              <div className="min-w-0">
                <h2 className="truncate text-xl font-semibold">{data.name ?? data.login}</h2>
                <p className="text-sm text-mist/60">
                  @{data.login}
                  {data.location ? ` · ${data.location}` : ""}
                </p>
              </div>
            </div>

            {data.bio && <p className="mt-4 text-mist/80">{data.bio}</p>}

            <div className="mt-4 flex gap-2">
              <Stat label="repos" value={data.public_repos} />
              <Stat label="followers" value={data.followers} />
              <Stat label="following" value={data.following} />
            </div>

            <div className="mt-5 flex gap-2">
              <a
                href={data.html_url}
                target="_blank"
                rel="noreferrer"
                className="flex-1 rounded-lg bg-grape px-4 py-2 text-center text-mist transition-colors hover:bg-pine"
              >
                View on GitHub
              </a>
              <button
                onClick={onClose}
                className="rounded-lg border border-pine px-4 py-2 transition-colors hover:border-grape"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}