export interface MovieData {
  _id: string;
  title: string;
  year: number;
  runtime: number;
  rating: number;
  poster: string;
  plot: string;
  genres: string[];
  directors: string[];
}