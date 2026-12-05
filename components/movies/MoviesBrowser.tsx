"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export interface CatalogShow {
  id: number;
  name: string;
  genres: string[];
  rating: number;
  poster: string;
  year: string;
}

interface Props {
  shows: CatalogShow[];
  initialGenre?: string;
  showGenrePills?: boolean;
}

export default function MoviesBrowser({
  shows,
  initialGenre = "All",
  showGenrePills = false,
}: Props) {
  const [query, setQuery] = useState("");
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [sortBy, setSortBy] = useState<"rating" | "title" | "year">("rating");

  const genres = useMemo(() => {
    const set = new Set<string>();
    for (const s of shows) {
      for (const g of s.genres) set.add(g);
    }
    return ["All", ...Array.from(set).sort()];
  }, [shows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shows
      .filter((s) => {
        const matchesGenre =
          selectedGenre === "All" || s.genres.includes(selectedGenre);
        const matchesQuery =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.genres.some((g) => g.toLowerCase().includes(q));
        return matchesGenre && matchesQuery;
      })
      .sort((a, b) => {
        if (sortBy === "title") return a.name.localeCompare(b.name);
        if (sortBy === "year") return b.year.localeCompare(a.year);
        return b.rating - a.rating;
      });
  }, [shows, query, selectedGenre, sortBy]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title or genre..."
          className="h-9 flex-1 min-w-56 rounded-md border bg-background px-3 text-sm"
        />

        <select
          value={selectedGenre}
          onChange={(e) => setSelectedGenre(e.target.value)}
          className="h-9 rounded-md border bg-background px-3 text-sm"
        >
          {genres.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) =>
            setSortBy(e.target.value as "rating" | "title" | "year")
          }
          className="h-9 rounded-md border bg-background px-3 text-sm"
        >
          <option value="rating">Sort: Rating</option>
          <option value="year">Sort: Newest</option>
          <option value="title">Sort: A–Z</option>
        </select>
      </div>

      {showGenrePills && (
        <div className="flex flex-wrap gap-2">
          {genres.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setSelectedGenre(g)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                selectedGenre === g
                  ? "bg-primary text-primary-foreground"
                  : "hover:bg-muted"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        Showing {filtered.length} of {shows.length} titles
      </p>

      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((show) => (
          <Link
            key={show.id}
            href={`/movies/${show.id}`}
            className="group overflow-hidden rounded-lg border bg-card transition hover:shadow-md"
          >
            <div className="aspect-[2/3] bg-muted overflow-hidden">
              {show.poster ? (
                <img
                  src={show.poster}
                  alt={show.name}
                  className="h-full w-full object-cover transition group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
                  No poster
                </div>
              )}
            </div>
            <div className="p-3 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h2 className="font-semibold leading-snug line-clamp-1">
                  {show.name}
                </h2>
                {show.rating > 0 && (
                  <Badge variant="secondary">★ {show.rating}</Badge>
                )}
              </div>
              <div className="flex flex-wrap gap-1">
                {show.genres.slice(0, 2).map((g) => (
                  <Badge key={g} variant="outline" className="text-[11px]">
                    {g}
                  </Badge>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}