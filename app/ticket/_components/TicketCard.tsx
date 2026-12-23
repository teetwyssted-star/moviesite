"use client";

import { ArrowDown } from "lucide-react";
import { toPng } from "html-to-image";
import { useRef } from "react";
import { QRCode } from "qrcode";

type TicketCardProps = {
  booking: Booking;
  qrCode: string;
};

export const TicketCard = (props: TicketCardProps) => {
  const ticketRef = useRef<HTMLDivElement>(null);

  const handleDownload = async () => {
    if (!ticketRef.current) return;

    const dataUrl = await toPng(ticketRef.current);
    const link = document.createElement("a");
    link.download = `ticket-${props.booking.id}.png`;
    link.href = dataUrl;
    link.click();
  };
  return (
    <div>
      <div ref={ticketRef}>
        <h2>Box Office</h2>
        <p>{props.booking.id}</p>
        <p>{props.booking.movieTitle}</p>
        <p>{props.booking.time}</p>
        <p>Hall {props.booking.hall}</p>
        <p>{props.booking.seats.join(", ")}</p>
        <p>{props.booking.fullName}</p>
        <p>{props.booking.totalPrice.toLocaleString()}</p>
        <img src={props.qrCode} alt="Booking QR code" className="w-41 h-41" />
      </div>
      <button onClick={handleDownload} className="flex items-center">
        <ArrowDown/>
        Download ticket
      </button>
    </div>
  );
};
