import Link from "next/link";
import { ClockIcon, StarIcon } from "lucide-react";
import type { MovieData } from "@/lib/types";

interface MovieCardProps {
  movie: MovieData;
}

export default function MovieCard({ movie }: Readonly<MovieCardProps>) {
  return (
    <Link
      href={`/movies/${movie._id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground transition-colors hover:border-primary/50"
    >
      <div className="relative aspect-2/3 w-full overflow-hidden bg-muted">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={movie.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
            No image
          </div>
        )}

        <div className="absolute top-2 right-2 flex items-center gap-1 rounded-md bg-black/75 px-2 py-1 text-xs font-semibold text-white">
          <StarIcon className="size-3.5 fill-amber-400 text-amber-400" />
          <span>{movie.rating > 0 ? movie.rating.toFixed(1) : "N/A"}</span>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="line-clamp-1 text-base font-semibold group-hover:text-primary">
          {movie.title}
        </h3>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span>{movie.year > 0 ? movie.year : "TBA"}</span>
          {movie.runtime > 0 && (
            <span className="flex items-center gap-1">
              <ClockIcon className="size-3.5" />
              {movie.runtime}m
            </span>
          )}
        </div>

        <p className="line-clamp-2 text-xs text-muted-foreground">
          {movie.plot || "No description available."}
        </p>

        {movie.genres.length > 0 && (
          <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
            {movie.genres.slice(0, 3).map((genre) => (
              <span
                key={genre}
                className="rounded-md bg-secondary px-2 py-0.5 text-xs text-secondary-foreground"
              >
                {genre}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}