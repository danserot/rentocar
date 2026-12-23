const bookings = [];

export function getAllBookings(carId) {
  if (carId !== undefined) {
    return bookings.filter((booking) => booking.carId === carId);
  }
  return [...bookings];
}

export function getBookingById(id) {
  return bookings.find((booking) => booking.id === id) ?? null;
}