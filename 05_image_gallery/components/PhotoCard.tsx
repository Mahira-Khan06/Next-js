import Image from "next/image";
import Link from "next/link";
import { imageHeight, imageSrc, type Photo } from "@/lib/photos";

export default function PhotoCard({ photo }: { photo: Photo }) {
  return (
    <Link
      href={`/photo/${photo.id}`}
      className="group relative mb-4 block break-inside-avoid overflow-hidden rounded-lg border border-maroon bg-oxblood"
    >
      <Image
        src={imageSrc(photo, 600)}
        alt={`Photo by ${photo.author}`}
        width={600}
        height={imageHeight(photo, 600)}
        sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
        className="h-auto w-full transition-transform duration-300 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-3 text-sm opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
        {photo.author}
      </span>
    </Link>
  );
}