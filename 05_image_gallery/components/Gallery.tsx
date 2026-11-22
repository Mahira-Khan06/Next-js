import Link from "next/link";
import PhotoCard from "@/components/PhotoCard";
import type { Photo } from "@/lib/photos";

const btn =
  "rounded-full border border-maroon px-5 py-2 font-medium transition-colors hover:bg-claret";

export default function Gallery({
  photos,
  page,
  hasNext,
}: {
  photos: Photo[];
  page: number;
  hasNext: boolean;
}) {
  return (
    <main className="mx-auto max-w-6xl px-5">
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {photos.map((photo) => (
          <PhotoCard key={photo.id} photo={photo} />
        ))}
      </div>

      <nav aria-label="Pagination" className="mt-6 flex items-center justify-between">
        {page > 1 ? (
          <Link href={page === 2 ? "/" : `/page/${page - 1}`} className={btn}>
            Previous
          </Link>
        ) : (
          <span />
        )}
        <span className="text-parchment">Page {page}</span>
        {hasNext ? (
          <Link href={`/page/${page + 1}`} className={btn}>
            Next
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </main>
  );
}