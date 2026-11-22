import { notFound, redirect } from "next/navigation";
import Gallery from "@/components/Gallery";
import { PER_PAGE, getPhotos } from "@/lib/photos";

export const revalidate = 3600;

export function generateStaticParams() {
  return [{ n: "2" }, { n: "3" }];
}

export default async function GalleryPage({ params }: { params: { n: string } }) {
  const page = Number(params.n);
  if (!Number.isInteger(page) || page < 1) notFound();
  if (page === 1) redirect("/");

  const photos = await getPhotos(page);
  if (photos.length === 0) notFound();

  return <Gallery photos={photos} page={page} hasNext={photos.length === PER_PAGE} />;
}