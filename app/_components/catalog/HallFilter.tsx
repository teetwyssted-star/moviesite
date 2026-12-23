import {cn} from "@/libs/utils"
import { hallIds } from "@/constants/halls";
import { Button } from "@base-ui/react";
import { SlidersHorizontal } from "lucide-react";

type HallFilterProps={
    filter: string;
    handleFilter: (hall: string) => void; 
}

export const HallFilter = ({filter, handleFilter}:HallFilterProps) => (
    <div className="flex items-center gap-2 mb-8 pb-8 border-b">
        
        <SlidersHorizontal/>

        {["all", ...hallIds].map((h)=>{
        const handleGetFilter = () => handleFilter(h);

        return(
        <Button
        key={h}
        onClick={handleGetFilter}
        className={cn("rounded-full border px-3 py-1.5 text-xs font-medium hover:bg-primary/10",filter===h&&"bg-primary text-primary-foreground hover:bg-primary/90")}
        >
        {h==="all"?"All halls":`Hall ${h}`}
        </Button>
        )
        })}
    </div>
);