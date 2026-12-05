import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-10 space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">About CineScope</h1>
      <p className="leading-relaxed text-muted-foreground">
        CineScope is a full-stack movie and series discovery app built with
        Next.js App Router, Tailwind CSS, and PostgreSQL. Catalog metadata comes
        from TVMaze while watchlists and user reviews persist in PostgreSQL via
        custom REST endpoints.
      </p>

      <div className="rounded-lg border p-5 space-y-2 text-sm">
        <div className="font-semibold">Core Features</div>
        <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
          <li>Browse, search, sort, and filter titles by genre</li>
          <li>Personal watchlist with planned, watching, and watched states</li>
          <li>User ratings, reviews, and admin moderation</li>
        </ul>
      </div>

      <Link href="/movies" className="inline-block text-sm underline">
        Explore the catalog →
      </Link>
    </main>
  );
}