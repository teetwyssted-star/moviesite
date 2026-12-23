"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@base-ui/react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { SubmitEvent } from "react";
import { createBooking } from "@/app/actions/createBooking";
import { useRouter } from "next/navigation";


type BookingDialogProps = {
  movieTitle: string;
  selectedDate: Date;
  selectedTime: string;
  selectedSeats: string[];
  totalPrice: number;
  hall: string;
};

export const BookingDialog = (props: BookingDialogProps) => {
  const router = useRouter();
  const handleBooking = async (event: SubmitEvent<HTMLFormElement>) =>{
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const booking: Booking = {
      id: crypto.randomUUID(),
      movieTitle: props.movieTitle,
      hall: props.hall,
      date: props.selectedDate.toISOString(),
      time: props.selectedTime,
      seats: props.selectedSeats,
      totalPrice: props.totalPrice,
      fullName: String(formData.get("fullName")??""),
      phone:String(formData.get("phone")??""),
      checkedIn: false,
    };
    const bookingId = await createBooking(booking);
    router.push(`/ticket/${bookingId}`)
    
  };
  return (
    <div>
      <Dialog>
        <DialogTrigger className="w-full"
        render={<Button className="flex justify-center items-center w-full rounded-[10px] h-12 bg-[#E5E5E5] hover:bg-primary/90"/>}>         
          <p className="text-[#171717]">Continue</p>
          <ArrowRight />
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>You're almost there.</DialogTitle>
            <DialogDescription>Add your details to reserve these seats. No payment is collected in this</DialogDescription>
          </DialogHeader>

          <div>{props.movieTitle}</div>

          <div>
            {props.selectedDate.toLocaleString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
            {" · "}
            {props.selectedTime}
            {" · "}
            {"Seats "}
            {props.selectedSeats.join(", ")}
          </div>
          <form
          onSubmit={handleBooking}>
            <div>
              <label>
                Full name *
              </label>
              <Input 
              name="fullName"
              placeholder="Your full name"
              required
              />
            </div>
            <div>
              <label>
                Phone number *
              </label>
              <Input 
              name="phone"
              type="tel"
              placeholder="99112233"
              pattern="[0-9]{8}"
              maxLength={8}
              required
              />
              <p>Enter your 8-digit phone number.</p>
            </div>
            <button 
            type="submit"
            className="flex items-center"
            >
              <ShieldCheck/>
              Confirm booking · ₮{props.totalPrice.toLocaleString()}
            </button>
            <p>
              Keep your ticket link private. Your QR code is your entry pass.
            </p>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
