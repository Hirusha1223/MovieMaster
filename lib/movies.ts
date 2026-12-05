import type { MovieData } from "@/lib/types";

interface TvMazeShow {
  id: number;
  name: string;
  premiered: string | null;
  runtime: number | null;
  averageRuntime: number | null;
  rating: { average: number | null };
  image: { medium: string; original: string } | null;
  summary: string | null;
  genres: string[];
}

export async function getFeaturedMovies(): Promise<{
  movies: MovieData[];
  total: number;
}> {
  const res = await fetch("https://api.tvmaze.com/shows", {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch from TVMaze");
  }

  const shows: TvMazeShow[] = await res.json();

  const movies: MovieData[] = shows.slice(0, 12).map((show) => ({
    _id: String(show.id),
    title: show.name,
    year: show.premiered ? Number(show.premiered.slice(0, 4)) : 0,
    runtime: show.runtime ?? show.averageRuntime ?? 0,
    rating: show.rating.average ?? 0,
    poster: show.image?.original ?? show.image?.medium ?? "",
    plot: (show.summary ?? "").replace(/<[^>]*>/g, "").trim(),
    genres: show.genres,
    directors: [],
  }));

  return { movies, total: shows.length };
}