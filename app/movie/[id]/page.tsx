import { BookingPanel } from "./_components/panel/BookingPanel";
import { hallIds } from "@/constants/halls";
import { getMovieDetails } from "@/libs/tmdb";

type MoviePageProps = {
  params: Promise<{id:string}>;
  searchParams : Promise<{hall?:string}>;
};

const MoviePage = async ({params, searchParams}:MoviePageProps) => {
  const {hall} = await searchParams;
  const selectedHall = hallIds.find((id)=>id===hall)??"A";
  const {id} = await params;
  const movie = await getMovieDetails(id);
  return (
    <main className="max-w-7xl mx-auto h-16 px-8 py-12">
      <BookingPanel 
      hall={selectedHall}
      movieTitle={movie.title}
      />
    </main>
  )
}

export default MoviePage