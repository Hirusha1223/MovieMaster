import MoviesBrowser from "@/components/movies/MoviesBrowser";
import { getCatalogShows } from "@/lib/catalog";

export default async function MoviesPage() {
  const shows = await getCatalogShows(60);

  return (
    <main className="container mx-auto max-w-6xl px-4 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Movies & Shows</h1>
        <p className="text-muted-foreground">
          Search, filter by genre, and open any title to manage your watchlist
          or write a review.
        </p>
      </div>

      <MoviesBrowser shows={shows} />
    </main>
  );
}