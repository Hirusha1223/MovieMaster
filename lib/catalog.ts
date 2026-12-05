import type { CatalogShow } from "@/components/movies/MoviesBrowser";

interface RawShow {
  id: number;
  name: string;
  genres?: string[];
  premiered?: string;
  rating?: { average: number | null };
  image?: { medium?: string; original?: string };
}

export async function getCatalogShows(limit = 60): Promise<CatalogShow[]> {
  const res = await fetch("https://api.tvmaze.com/shows?page=0", {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return [];

  const raw: RawShow[] = await res.json();
  return raw.slice(0, limit).map((s) => ({
    id: s.id,
    name: s.name,
    genres: s.genres ?? [],
    rating: s.rating?.average ?? 0,
    poster: s.image?.medium ?? s.image?.original ?? "",
    year: s.premiered ? s.premiered.slice(0, 4) : "",
  }));
}