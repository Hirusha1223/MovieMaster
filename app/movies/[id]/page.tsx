import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import MovieDetailsActions from "@/components/movies/MovieDetailsActions";

interface TvMazeShow {
  id: number;
  name: string;
  genres: string[];
  language?: string;
  premiered?: string;
  status?: string;
  runtime?: number;
  rating?: { average: number | null };
  image?: { original?: string; medium?: string };
  summary?: string;
}

function stripHtml(html?: string) {
  if (!html) return "No summary available.";
  return html.replace(/<[^>]*>/g, "").trim();
}

export default async function MovieDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const showId = Number(id);

  if (!Number.isInteger(showId) || showId <= 0) {
    notFound();
  }

  const res = await fetch(`https://api.tvmaze.com/shows/${showId}`, {
    next: { revalidate: 3600 },
  });

  if (res.status === 404) {
    notFound();
  }
  if (!res.ok) {
    throw new Error("Failed to load show details");
  }

  const show: TvMazeShow = await res.json();
  const poster = show.image?.original ?? show.image?.medium ?? "";
  const rating = show.rating?.average ?? 0;

  return (
    <main className="container mx-auto max-w-5xl px-4 py-10 space-y-10">
      <Link
        href="/"
        className="inline-block text-sm text-muted-foreground hover:underline"
      >
        ← Back to Home
      </Link>

      <div className="grid gap-8 md:grid-cols-[280px_1fr]">
        <div className="overflow-hidden rounded-lg border bg-muted">
          {poster ? (
            <img
              src={poster}
              alt={show.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-96 items-center justify-center text-sm text-muted-foreground">
              No poster
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold tracking-tight">{show.name}</h1>

          <div className="flex flex-wrap gap-2">
            {rating > 0 && <Badge>★ {rating}</Badge>}
            {show.premiered && (
              <Badge variant="outline">{show.premiered.slice(0, 4)}</Badge>
            )}
            {show.language && (
              <Badge variant="outline">{show.language}</Badge>
            )}
            {show.status && <Badge variant="secondary">{show.status}</Badge>}
            {show.genres.map((g) => (
              <Badge key={g} variant="outline">
                {g}
              </Badge>
            ))}
          </div>

          <p className="leading-relaxed text-muted-foreground">
            {stripHtml(show.summary)}
          </p>
        </div>
      </div>

      <MovieDetailsActions
        showId={show.id}
        title={show.name}
        poster={poster}
        rating={rating}
      />
    </main>
  );
}