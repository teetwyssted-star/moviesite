import "server-only";
import path from "path";
import { readFile } from "fs/promises";

export const getBooking = async (id: string): Promise<Booking> => {
    const filePath = path.join(process.cwd(),"data","bookings",`${id}.json`);
    const data = await readFile(filePath, "utf-8");
    return JSON.parse(data);
}