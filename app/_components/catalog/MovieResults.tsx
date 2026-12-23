import { MovieCard } from "./MovieCard";

type MovieResultsProps = {
  movies: MovieListItem[];
  onClear: () => void;
};

export const MovieResults = ({movies, onClear}: MovieResultsProps) => {
  if (movies.length===0) {
    return <div>
      <p>No movies found</p>
      <p className="text-sm text-[#A1A1A1]">Try a different title or hall.</p>
      <button onClick={onClear}>
        Clear filters
      </button>
    </div>
  }

  return (
    <div className="grid grid-cols-5 gap-5">
      {movies.map((item)=>(
        <MovieCard key={item.movie.id} {...item} />
      ))}
    </div>
  )
}