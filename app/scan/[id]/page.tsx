import { getBooking } from "@/libs/getBooking";

type CheckInPageProps = {
    params: Promise<{id:string}>
}

const CheckInPage = async ({params}:CheckInPageProps) => {
    const {id} = await params;
    const booking = await getBooking(id)
  return (
    <div>
        <h1>Ticket check-in</h1>
        <p>{booking.movieTitle}</p>
        <p>{booking.time}</p>
        <p>{booking.hall}</p>
        <p>{booking.seats}</p>
        <p>{booking.fullName}</p>
        <p>{booking.totalPrice}</p>
        <p>{booking.id}</p>
    </div>
  )
}

export default CheckInPage