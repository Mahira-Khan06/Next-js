export interface Photo {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export const PER_PAGE = 24;
const API = "https://picsum.photos";

// Cached for an hour: Next.js serves the stored copy and refreshes it in the background (ISR)
const options = { next: { revalidate: 3600 } };

export async function getPhotos(page: number): Promise<Photo[]> {
  const res = await fetch(`${API}/v2/list?page=${page}&limit=${PER_PAGE}`, options);
  if (!res.ok) throw new Error("Could not load photos.");
  return res.json();
}

export async function getPhoto(id: string): Promise<Photo | null> {
  const res = await fetch(`${API}/id/${id}/info`, options);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Could not load photo.");
  return res.json();
}

export function imageHeight(photo: Photo, width: number): number {
  return Math.round((width * photo.height) / photo.width);
}

export function imageSrc(photo: Photo, width: number): string {
  return `${API}/id/${photo.id}/${width}/${imageHeight(photo, width)}`;
}