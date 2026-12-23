"use client";

import { useState } from "react";
import { ScreenSeats2 } from "../seats/ScreenSeats2";
import { SHOWTIMES, HALLS } from "@/constants/halls";
import { BookingSummary } from "./BookingSummary";

export const BookingPanel = (props: BookingPanelProps) => {
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>(SHOWTIMES[0]);
  const dates = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return date;
  });
  const toggleSeat = (seatId: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((seat) => seat !== seatId);
      }

      if (prev.length >= 8) {
        return prev;
      }

      return [...prev, seatId];
    });
  };
  return (
    <div>
      <div className="mb-12">
        <div className="flex gap-3 mb-8">
          <span>01</span>
          <h2>Pick your moment</h2>
        </div>

        <div className="flex gap-2 mb-5">
          {dates.map((date, index) => {
            const isSelected = selectedDate.toDateString() === date.toDateString();
            return (
              <button
                key={index}
                onClick={() => {
                  if (!isSelected) {
                    setSelectedDate(date);
                    setSelectedSeats([]);
                  }
                }}
                className={`flex flex-col justify-center items-center w-24 h-16 gap-2 rounded-2xl border 
            ${isSelected ? "text-[#171717] bg-[#E5E5E5] border-[#E5E5E5]" : "text-[#FAFAFA] border-[#525252]"}`}
              >
                <span className={`text-xs font-medium uppercase ${isSelected ? "text-[#171717]" : "text-[#FAFAFA]"}`}>{index === 0 ? "Today" : index === 1 ? "Tomorrow" : date.toLocaleDateString("en-US", { weekday: "short" })}</span>
                <span className="text-sm font-semibold">
                  {date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex gap-3">
          {SHOWTIMES.map((time) => (
            <button
              key={time}
              onClick={() => {
                if (selectedTime !== time) {
                  setSelectedTime(time);
                  setSelectedSeats([]);
                }
              }}
              className={`rounded-md border px-3.5 py-3 text-sm font-medium ${selectedTime === time ? "text-black bg-[#E5E5E5]" : "text-white bg-[#171717] border-[#525252]"}`}
            >
              {time}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3 mb-8">
        <span>02</span>
        <h2>Find your favorite seat</h2>
      </div>

      <div className="flex gap-8">
        <div className="border rounded-[14px] py-10 px-40 bg-[#171717]">
          <ScreenSeats2 {...props} selectedSeats={selectedSeats} toggleSeat={toggleSeat} />
        </div>

        <div className="w-[400px] shrink-0 p-8 border border-[#525252] bg-[#171717] rounded-[18px]">
         <BookingSummary {...props} selectedSeats={selectedSeats} selectedDate={selectedDate} selectedTime={selectedTime} />
        </div>

      </div>
    </div>
  );
};
