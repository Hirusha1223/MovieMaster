import type { MovieData } from "@/lib/types";

interface MovieCardProps {
  movie: MovieData;
}

export default function MovieCard({ movie }: Readonly<MovieCardProps>) {
  return <div></div>;
}