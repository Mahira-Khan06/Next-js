import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPhoto, getPhotos, imageHeight, imageSrc } from "@/lib/photos";

export const revalidate = 3600;

type Props = { params: { id: string } };

export async function generateStaticParams() {
  const photos = await getPhotos(1);
  return photos.map((photo) => ({ id: photo.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!/^\d+$/.test(params.id)) return { title: "Photo not found" };
  const photo = await getPhoto(params.id);
  return { title: photo ? `Photo by ${photo.author}` : "Photo not found" };
}

export default async function PhotoPage({ params }: Props) {
  if (!/^\d+$/.test(params.id)) notFound();

  const photo = await getPhoto(params.id);
  if (!photo) notFound();

  return (
    <main className="mx-auto max-w-4xl px-5">
      <Link href="/" className="text-parchment underline">
        ← Back to gallery
      </Link>

      <div className="mt-5 overflow-hidden rounded-xl border border-maroon bg-oxblood">
        <Image
          src={imageSrc(photo, 1400)}
          alt={`Photo by ${photo.author}`}
          width={1400}
          height={imageHeight(photo, 1400)}
          sizes="(min-width: 896px) 896px, 100vw"
          priority
          className="h-auto w-full"
        />
      </div>

      <dl className="mt-6 grid gap-4 sm:grid-cols-3">
        <div>
          <dt className="text-sm text-parchment">Photographer</dt>
          <dd className="font-display text-2xl">{photo.author}</dd>
        </div>
        <div>
          <dt className="text-sm text-parchment">Original size</dt>
          <dd className="font-display text-2xl">
            {photo.width} × {photo.height}
          </dd>
        </div>
        <div className="flex items-end gap-4">
          <a href={photo.url} target="_blank" rel="noreferrer" className="underline">
            View original
          </a>
          <a href={photo.download_url} target="_blank" rel="noreferrer" className="underline">
            Full size
          </a>
        </div>
      </dl>
    </main>
  );
}