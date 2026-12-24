import {
  validateBooking,
  createBooking,
  updateBooking,
  deleteBooking,
} from "../services/bookingService.js";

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