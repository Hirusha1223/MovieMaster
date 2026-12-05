import MoviesBrowser from "@/components/movies/MoviesBrowser";
import { getCatalogShows } from "@/lib/catalog";

export default async function GenresPage() {
  const shows = await getCatalogShows(60);

  return (
    <main className="container mx-auto max-w-6xl px-4 py-10 space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Browse by Genre</h1>
        <p className="text-muted-foreground">
          Pick a genre pill to narrow down the catalog.
        </p>
      </div>

      <MoviesBrowser shows={shows} showGenrePills />
    </main>
  );
}