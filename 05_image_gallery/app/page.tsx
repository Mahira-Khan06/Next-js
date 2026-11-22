import Gallery from "@/components/Gallery";
import { PER_PAGE, getPhotos } from "@/lib/photos";

export const revalidate = 3600;

export default async function Home() {
  const photos = await getPhotos(1);
  return <Gallery photos={photos} page={1} hasNext={photos.length === PER_PAGE} />;
}