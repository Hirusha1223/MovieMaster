import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MoviesList } from "./Movie-list";

export default function FeaturedMovies() {
  return (
    <section id="featured-movies" className="container mx-auto max-w-350 py-12">
      <div className="mb-8 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Featured Movies</h2>
          <p className="text-muted-foreground">
            Explore the latest and greatest movies that are making waves in the
            cinema world.
          </p>
        </div>

        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href="/movies" />}
        >
          View All
        </Button>
      </div>

      <MoviesList />
    </section>
  );
}