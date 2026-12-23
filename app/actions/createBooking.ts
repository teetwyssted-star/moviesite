"use server";

import { mkdir, writeFile } from "fs/promises";
import path from "path";

export const createBooking = async (booking: Booking) => {
    const directory = path.join(process.cwd(),"data","bookings");
    await mkdir(directory, {recursive: true});
    const filePath = path.join(directory,`${booking.id}.json`);
    await writeFile(filePath,JSON.stringify(booking, null, 2));
  return booking.id
}