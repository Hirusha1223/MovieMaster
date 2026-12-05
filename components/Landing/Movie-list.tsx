import { getFeaturedMovies } from "@/lib/movies";
import MovieCard from "./Movie-card";

export async function MoviesList() {
  const { movies, total } = await getFeaturedMovies();

  return (
    <div className="space-y-4">
      <div className="text-sm text-muted-foreground">
        Showing {movies.length} of {total} movies.
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {movies.map((movie) => (
          <MovieCard key={`movie-${movie._id}`} movie={movie} />
        ))}
      </div>
    </div>
  );
}