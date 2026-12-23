import { useState } from "react";

type UseFilterParams = {
    items: MovieListItem[];
}
export const useFilter = ({ items }:UseFilterParams) => {
    const [filter, setFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");

    const handleFilter = (hall: string) => {
        setFilter(hall);
    };

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>)=>setSearchQuery(event.target.value);

    const clearFilters = () => {
        setSearchQuery("");
        setFilter("all");
    }

    const filtered = items.filter((item)=>{
        const title = searchQuery.trim().toLowerCase();
        const matchQuery = item.movie.title.toLowerCase().trim().includes(title);
        return (filter==="all"||item.hall===filter) && matchQuery;
    }) ;

    return {handleChange, searchQuery, handleFilter, filter, filtered, clearFilters};
}