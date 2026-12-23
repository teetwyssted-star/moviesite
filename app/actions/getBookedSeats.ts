"use server";

import { readdir } from "fs/promises";
import path from "path";
import { getBooking } from "@/libs/getBooking";

export const getBookedSeats = async (
    hall: string,
    date: string,
    time: string
): Promise<string[]> => {
    const directory = path.join(
        process.cwd(),
        "data",
        "bookings"
    );
    try {
        const files = await readdir(directory),
        const bookedSeats: string[] = [];

        for (const file of files)
    }
}