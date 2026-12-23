import Link from "next/link";
import { Star, Clock3 } from "lucide-react";

export const MovieCard = (item: MovieListItem) => {
    return (
        <Link
          href={`/movie/${item.movie.id}?hall=${item.hall}`}
          className="flex flex-col overflow-hidden border border-[#525252] rounded-[14px] bg-[#171717]"
          >
            <div
            style={{backgroundImage: `url(https://image.tmdb.org/t/p/w500${item.movie.poster_path})`}}
            className="aspect-[2/3] bg-cover bg-center relative">

             <div className=" flex items-center pt-3 pl-3 ">
                 <div className="flex justify-center items-center border-[1px] rounded-[10px] h-5 w-15 font-semibold bg-black/60 border-white/20 text-xs">HALL {item.hall}</div>
             </div>

             <div className="flex items-center w-12 h-6  pt-3 pl-3">
                 <Star className="text-[#E7E5E4] size-[15px] fill-current"/>
                 {item.movie.vote_average.toFixed(1)}
             </div>
            </div>            

            <div className="flex flex-col gap-0.5 p-3">
             <div className="font-semibold text-base">{item.movie.title}</div>
             <div className="text-[#A1A1A1] text-xs">{item.genre}</div>
             <div className="flex mt-3 gap-1.5 items-center text-[#A1A1A1] text-xs">
                 <Clock3 className="size-2.5"/>
                 Daily · {item.nextSlot}
             </div>
            </div>
        </Link>
    )
}