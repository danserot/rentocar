const bookings = [];
let nextId = 1;


export function getAllBookings(carId) {
  if (carId !== undefined) {
    return bookings.filter((booking) => booking.carId === carId);
  }
  return [...bookings];
}

export function getBookingById(id) {
  return bookings.find((booking) => booking.id === id) ?? null;
}


export function createBooking(data) {
  const newBooking = {
    ...data,
    id: nextId++,
  };

  bookings.push(newBooking);
  return newBooking;
}

export function updateBooking(id, data) {
  const index = bookings.findIndex((booking) => booking.id === id);
  if (index === -1) {
    return null;
  }

  const updatedBooking = {
    ...bookings[index],
    ...data,
    id: bookings[index].id,
  };

  bookings[index] = updatedBooking;
  return updatedBooking;
}

export function deleteBooking(id) {
  const index = bookings.findIndex((booking) => booking.id === id);
  if (index === -1) {
    return false;
  }

  bookings.splice(index, 1);
  return true;
}