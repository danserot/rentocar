import {
  getAllBookings,
  getBookingById,
} from "../models/bookingModel.js";

import {
  validateBooking,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService.js";

// Даниал — получить одну бронь
export function getBooking(req, res) {
  const id = req.bookingId;
  const booking = getBookingById(id);

  if (booking === null) {
    return res.status(404).json({
      message: "Booking not found",
    });
  }

  return res.status(200).json(booking);
}

// Даниал — получить список броней
export function getBookings(req, res) {
  let carId = req.query.carId;

  if (carId !== undefined) {
    if (typeof carId !== "string") {
      return res.status(400).json({
        message: "Invalid carId",
      });
    }

    carId = Number(carId);

    if (!Number.isInteger(carId) || carId <= 0) {
      return res.status(400).json({
        message: "Invalid carId",
      });
    }
  }

  const bookings = getAllBookings(carId);

  return res.status(200).json(bookings);
}

// Хасан — создать бронь
export function create(req, res) {
  const error = validateBooking(req.body);

  if (error) {
    return res.status(400).json({
      message: error,
    });
  }

  const booking = createBooking(req.body);

  return res.status(201).json({
    booking,
  });
}


export function update(req, res) {
  if (
    !req.body ||
    typeof req.body !== "object" ||
    Array.isArray(req.body)
  ) {
    return res.status(400).json({
      message: "Booking data is required.",
    });
  }

  const result = updateBooking(req.params.id, req.body);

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