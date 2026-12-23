"use server";

import { getBooking } from "@/libs/getBooking";
import { writeFile } from "fs/promises";
import path from "path";
import { json } from "stream/consumers";

export const checkInBooking = async (
    id: string,
    pin: string
) => {
    if(!process.env.STAFF_PIN||pin !== process.env.STAFF_PIN) {
        return {
            success: false,
            message: "Incorrect staff PIN.",
        };
    }

    if(!/^[0-9a-f-]{36}$/i.test(id)) {
        return {
            success: false,
            message: "Ticket not found.",
        };
    }

    try {
        const booking = await getBooking(id);

        if (booking.checkedIn) {
            return {
                success: false,
                message: "This ticket has already been checked in",
            };
        }
        booking.checkedIn = true;
        const filePath = path.join(
            process.cwd(),
            "data",
            "bookings",
            `${id}.json`
        );

        await writeFile (
            filePath,
            JSON.stringify(booking, null, 2)
        )

        return {
            success: true,
            message: "Ticket checked in.",
        };
    } catch {
        return {
            success: false,
            message: "Unable to check in."
        };
    }
};
