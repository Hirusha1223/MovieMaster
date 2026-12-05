import { Button } from "@/components/ui/button";

export default function FeaturedMovies() {
  return (
    <section id="featured-movies" className="container mx-auto px-4 py-12 md:px-6 w-full">
      {/* Heading Area */}
      <div className="mb-8 flex items-center justify-between">
        {/* Heading and Description */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Featured Movies</h2>
          <p className="text-muted-foreground">
            Explore the latest and greatest movies that are making waves in the
            cinema world.
          </p>
        </div>

        {/* View All Button */}
        <Button variant={"outline"}> View All</Button>
      </div>

      <div>
        {/* Movie Search Filter */}
        <div></div>

        {/* Movies List */}
        <div></div>
      </div>
    </section>
  );
}
