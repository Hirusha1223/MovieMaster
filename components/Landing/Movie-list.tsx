// import { Fragment } from "react";
// import { MOVIES_DATA } from "@/lib/data";

import { MOVIES_DATA } from "@/lib/data";
import MovieCard from "./Movie-card";

/**
 * React Fragments
 */

export function MoviesList() {
  return (
    <>
      <div className="text-muted-foreground text-sm">
        Showing 5 of 100 movies.
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {MOVIES_DATA.map((movie) => (
          <MovieCard
            key={`movie-${movie._id}`}
            movie={{
              ...movie,
              _id: String(movie._id),
              genres: [...movie.genres],
              directors: [...movie.directors],
            }}
          />
        ))}
      </div>
    </>
  );
}