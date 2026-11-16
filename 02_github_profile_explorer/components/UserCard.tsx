import type { UserSummary } from "@/lib/schemas";

export default function UserCard({
  user,
  onSelect,
}: {
  user: UserSummary;
  onSelect: (login: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(user.login)}
      className="flex items-center gap-4 rounded-xl border border-pine bg-shadow p-4 text-left transition-colors hover:border-grape focus-visible:outline-2 focus-visible:outline-grape"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={user.avatar_url}
        alt=""
        width={48}
        height={48}
        className="h-12 w-12 rounded-full bg-pine"
      />
      <div className="min-w-0">
        <p className="truncate font-medium">{user.login}</p>
        <p className="text-sm text-mist/60">{user.type}</p>
      </div>
    </button>
  );
}