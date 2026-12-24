import {getAllBookings, getBookingById } from "../models/bookingModel.js";

export function getBooking(req, res) {
    const id = req.bookingId;
    const booking = getBookingById(id);

    if (booking === null) {
        return res.status(404).json({
            message: "Booking not found"
        });
    }

    return res.status(200).json(booking);
}

export function getBookings(req, res) {
    let carId = req.query.carId;

    if (carId !== undefined) {
        if (typeof carId !== "string"){
            return res.status(400).json({
                message: "Invalid carId"
            });
        }
        
        carId = Number(carId);

        if (!Number.isInteger(carId) || carId <= 0) {
            return res.status(400).json({
                message: "Invalid carId"
            });
        }
    }

    const bookings = getAllBookings(carId);

    return res.status(200).json(bookings);
}
