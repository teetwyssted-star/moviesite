import { getBooking } from "@/libs/getBooking";
import QRCode from "qrcode";
import { TicketCard } from "../_components/TicketCard";

type TicketPageProps = {
    params: Promise<{id: string}>
}

const TicketPage = async ({params}:TicketPageProps) => {
    const {id} = await params;
    const booking = await getBooking(id);
    const qrCode = await QRCode.toDataURL(booking.id) ;
  return (
    <div>
        <h1>Booking confirmed</h1>
        <TicketCard 
        booking={booking}
        qrCode={qrCode}/>
    </div>
  )
}

export default TicketPage