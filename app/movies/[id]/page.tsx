import { Suspense } from "react";
import { notFound } from "next/navigation";
import MovieDetailsActions from "@/components/movies/MovieDetailsActions";

async function MovieDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const res = await fetch(`https://api.tvmaze.com/shows/${id}`);

  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Failed to load show");

  const show = await res.json();
  const poster = show.image?.original ?? show.image?.medium ?? "";
  const rating = Number(show.rating?.average ?? 0);
  const summary = String(show.summary ?? "").replace(/<[^>]*>/g, "");

  return (
    <div className="space-y-8">
      <div className="grid gap-6 md:grid-cols-[240px_1fr]">
        {poster && (
          <img
            src={poster}
            alt={show.name}
            className="w-full rounded-lg border object-cover"
          />
        )}
        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight">{show.name}</h1>
          <div className="text-sm text-muted-foreground">
            {(show.genres ?? []).join(" · ")} · Rating {rating}/10
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {summary || "No summary available."}
          </p>
        </div>
      </div>

      <MovieDetailsActions
        showId={show.id}
        title={show.name}
        poster={poster}
        rating={rating}
      />
    </div>
  );
}

export default function MovieDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <main className="container mx-auto max-w-4xl px-4 py-10">
      <Suspense
        fallback={<p className="text-sm text-muted-foreground">Loading...</p>}
      >
        <MovieDetailsContent params={params} />
      </Suspense>
    </main>
  );
}