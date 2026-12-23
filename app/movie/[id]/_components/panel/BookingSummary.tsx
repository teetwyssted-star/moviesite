import { Armchair } from "lucide-react";
import { HALLS } from "@/constants/halls";
import { BookingDialog } from "./BookingDialog";

type BookingSummaryProps = BookingPanelProps & {
    selectedSeats: string[];
    selectedDate: Date;
    selectedTime: string;
    movieTitle: string;
}

export const BookingSummary = (props: BookingSummaryProps) => {
    const hall = HALLS[props.hall];

    const getSeatPrice = (seat:string) => {
        const row = seat[0];
        const isVip = hall.vipRows.includes(row);

        return isVip?40000:20000;
    } 

    const totalPrice = props.selectedSeats.reduce((total, seat) => total + getSeatPrice(seat), 0);

  return (
    <div className="flex flex-col gap-5">
        <div className="flex gap-1  ">
         <Armchair/>
         <h3>Your selection</h3>
        </div>

        <div>
            {props.selectedDate.toLocaleDateString("en-US", {
                weekday: "short",
                month: "short",
                day: "numeric",
                year: "numeric"
            })}
            {" · "}
            {props.selectedTime}
            {" · "}
            {"Hall "}
            {props.hall}
        </div>

        <div className="flex flex-wrap gap-3">
            {props.selectedSeats.map((seat)=> (
             <div 
             key={seat}
             className="p-4 border border-[#9F0712] rounded-[10px]"
             >
                {seat} · ₮{getSeatPrice(seat).toLocaleString()}
             </div>
            ))}
        </div>

        <div className="flex justify-between">
            <span>
                {props.selectedSeats.length} seats
            </span>

            <span>
                ₮ {totalPrice.toLocaleString()}
            </span>
        </div>
        <BookingDialog
        movieTitle={props.movieTitle}
        selectedDate={props.selectedDate}
        selectedTime={props.selectedTime}
        selectedSeats={props.selectedSeats}
        totalPrice={totalPrice}
        hall={props.hall}
        />
    </div>
  )
}
