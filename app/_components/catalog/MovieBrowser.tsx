"use client";

import { Search } from "lucide-react";
import { MovieResults } from "./MovieResults";
import { useFilter } from "@/app/_hooks/useFilter";
import { Input } from "@/components/ui/input";
import { HallFilter } from "./HallFilter";

export const MovieBrowser = ({ items } : { items : MovieListItem[] }) => {
    const {handleChange, searchQuery, filter, handleFilter, filtered, clearFilters}=useFilter({items});
    return( 
    <section id="now-showing" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-12 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
            <div>
                <h2 className="text-4xl font-medium tracking-tight">
                    Now showing
                    <span className="ml-3 align-middle text-sm font-normal text-muted-foreground">
                        {filtered.length} {filtered.length===1?"movie":"movies"}
                    </span>
                </h2>
            </div>
            <div className="relative w-full sm:w-72">
                <Search className="absolute left-3 top-3 text-muted-foreground" size={17} />
                <Input placeholder="Find your next movie…" value={searchQuery} onChange={handleChange}
                className="h-11 rounded-full bg-muted/40 pl-10" />
            </div>
        </div>

        <HallFilter filter={filter} handleFilter={handleFilter} />

        <MovieResults movies={filtered} onClear={clearFilters} />

    </section>)
}