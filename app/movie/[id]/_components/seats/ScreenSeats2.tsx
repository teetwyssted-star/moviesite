import { HALLS } from "@/constants/halls"
import { BookingStepHeading } from "../panel/BookingStepHeading";
import { TIMEZONE } from "@/constants";

type screenSeatsProps = BookingPanelProps & {
    selectedSeats: string[];
    toggleSeat: (seatId:string) => void;
};

export const ScreenSeats2 = (props: screenSeatsProps) => {
    const hall: Hall = HALLS[props.hall];
  return (
    <div className="flex flex-col gap-3 w-fit">
        <div className="flex flex-col items-center mb-10">
            <div className="w-4/5 h-8 rounded-t-[50px] border-t-2 border-red-400"></div>
            <span className="text-sm tracking-widest text-[#A1A1A1]">SCREEN THIS WAY</span>
        </div>
        {
        Array.from({length:hall.rows},(_,index)=>{
            const rowLabel = String.fromCharCode(65+index);
            const isVip = hall.vipRows.includes(rowLabel);
            return <div key={rowLabel}
            className={`flex items-center gap-4 rounded-xl py-1 px-3 ${isVip ? "bg-amber-500/10" : ""}`}>
                <div className="flex flex-col items-center justify-center w-7">
                  {rowLabel}
                  {isVip && (<span className="text-ss font-bold text-amber-400">VIP</span>)}
                </div>
            <div className="flex gap-2">
             {Array.from({length: hall.columns},(_,columnIndex)=>{
                const seatId = rowLabel+(columnIndex+1);
                const hasAisle = hall.aislesAfter.includes(columnIndex+1);
                const isRemoved = hall.removed.includes(seatId); 
                const isSelected = props.selectedSeats.includes(seatId);               
                return <div key={seatId} className={`${hasAisle?"mr-7":""} ${isRemoved?"invisible":""}`}>
                    <button 
                    onClick={()=>props.toggleSeat(seatId)}
                    className={`size-10 rounded-t-xl rounded-b-md border-b-3 text-sm font-medium
                    ${isSelected ? "bg-[#E5E5E5] border-[#9F0712] text-[#171717]" :
                        isVip ? "bg-amber-500/20 border-amber-600/70 text-amber-200" : "bg-zinc-500/20 text-foreground border-zinc-500/40"}`} >
                     {columnIndex+1}
                    </button>
                </div>
             })}
            </div>
            {rowLabel}
            </div>
        })
        }</div>
  )
}