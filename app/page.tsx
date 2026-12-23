import { getNowPalyingMovies } from "@/libs/tmdb";
import { Clapperboard, ScanLine, Sun, Moon, Armchair, CalendarDays, ArrowRight, Star} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GENRES } from "@/constants/genre";
import { hallIds, SHOWTIMES } from "@/constants/halls";
import Link, { LinkProps } from "next/link";
import {MovieBrowser} from "./_components/catalog/MovieBrowser"

const HomePage = async() => {
  const movies = await getNowPalyingMovies();
  const nowShowingMovies = movies.slice(0,20);
  const screenings = nowShowingMovies.map((movie, index)=>({
    movie: movie,
    hall: hallIds[index%hallIds.length],
    genre: movie.genre_ids.map((id)=>GENRES[id]).join(" · "),
    nextSlot: SHOWTIMES[Math.floor(index/hallIds.length)]
  }))
  
  return <div>
    <div className="flex justify-between items-center w-full max-w-7xl mx-auto h-16 px-8 border-b">
      <div className="flex items-center gap-2">
        <Clapperboard className="size-[38px] rounded-[10px] p-2 bg-[#9F0712] text-white"/>
        <div>Box Office</div>
      </div>
      <div className="flex items-center h-8 gap-4">
       <div>Now showing</div>
       <Button variant="outline" size="icon" aria-label="Scan QR code" className="size-8">
        <ScanLine/>
       </Button>
       <Button variant="outline" size="icon" aria-label="Change theme" className="size-8">
        <Sun/>
        <Moon/>
       </Button>
      </div>
    </div>

    <div style={{backgroundImage: `
    linear-gradient(180deg, rgba(10, 10, 10, 0) 0%, rgba(10, 10, 10, 0) 50%, rgba(10, 10, 10, 0.95) 100%),
    linear-gradient(90deg, #0A0A0A 0%, rgba(23, 23, 23, 0.7) 50%, rgba(23, 23, 23, 0) 100%),
    linear-gradient(rgba(23,23,23,0.1), rgba(23,23,23,0.1)),
    url(https://image.tmdb.org/t/p/original${movies[0]?.backdrop_path})`}}
    className="bg-cover bg-center max-w-7xl h-[496px] mx-auto mt-6 rounded-[22px] bg-[#171717] flex flex-col">
      <div className="flex items-center gap-2">
       <span className="w-8 h-0.5 bg-[#E7E5E4]"/>
       <div className="text-[#F5F5F4] text-xs font-semibold leading-4 tracking-widest">FEATURED SCREENING</div>
      </div>
      <div>
        <div className="text-[#FFFFFF] text-7xl font-black leading-none tracking-tighter">{movies[0]?.title}</div>
        <div className="flex items-center gap-3 h-5 max-w-[640px]">
          <Star className="text-[#E7E5E4] size-[15px] fill-current"/>
          <div className="text-[#FFFFFF] text-sm font-semibold leading-[18px]">{(Math.ceil(movies[0]?.vote_average*10)/10).toFixed(1) }</div>
          <p className="text-sm font-normal leading-[18px] text-[#52525C]">|</p>
          {/* <div className="text-sm font-normal leading-[18px] text-[#D4D4D8]">{movies[0]?.genre_ids.map((id)=>GENRES[id]).join(" · ")}</div> */}
        </div>
        <div className="flex flex-col max-w-lg mt-5 py-[5px] pr-[39px] text-sm leading-7 text-[#D4D4D8]">{movies[0]?.overview}</div>
        <div className="mt-8 rounded-[10px] gap-3">
         <Button className="bg-[#82181A] text-[#FFFFFF] h-12">
           <Armchair/>
           <p>Get tickets</p>
           <ArrowRight/>
         </Button>
         <Button className="text-[#FFFFFF] bg-white/5 h-12">
           <CalendarDays/>
           <p>Browse lineup</p>
         </Button>
        </div>        
      </div>
    </div>

    <MovieBrowser items={screenings}/>

  </div>;
}

export default HomePage