import {
  getAllBookings,
  getBookingById,
} from "../models/bookingModel.js";

import {
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService.js";


export function getBooking(req, res) {
  const booking = getBookingById(req.bookingId);

  if (booking === null) {
    return res.status(404).json({
      message: "Booking not found.",
    });
  }

  return res.status(200).json(booking);
}


export function getBookings(req, res) {
  let carId = req.query.carId;

  if (carId !== undefined) {
    if (typeof carId !== "string") {
      return res.status(400).json({
        message: "Invalid carId.",
      });
    }

    carId = Number(carId);

    if (!Number.isSafeInteger(carId) || carId <= 0) {
      return res.status(400).json({
        message: "Invalid carId.",
      });
    }
  }

  const bookings = getAllBookings(carId);

  return res.status(200).json(bookings);
}


export function create(req, res) {
  const result = createBooking(req.body);

  if (result.error) {
    return res.status(400).json({
      message: result.error,
    });
  }

  return res.status(201).json({
    booking: result,
  });
}

export function update(req, res) {
  const result = updateBooking(
    req.params.id,
    req.body
  );

  if (!result) {
    return res.status(404).json({
      message: "Booking not found.",
    });
  }

  if (result.error) {
    return res.status(400).json({
      message: result.error,
    });
  }

  return res.status(200).json({
    booking: result,
  });
}


export function remove(req, res) {
  const deleted = deleteBooking(req.params.id);

  if (!deleted) {
    return res.status(404).json({
      message: "Booking not found.",
    });
  }

  return res.status(204).end();
}