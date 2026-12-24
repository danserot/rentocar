import { randomUUID } from "node:crypto";

const bookings = [];

const carPrices = new Map([
  [1, 164], [2, 109], [3, 148], [4, 98],
  [5, 112], [6, 64], [7, 95], [8, 89],
  [9, 119], [10, 125], [11, 175], [12, 169],
  [13, 58], [14, 62], [15, 60], [16, 139],
  [17, 179], [18, 189], [19, 155], [20, 145],
]);

function isDate(value) {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const date = new Date(value);

  return Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;
}

function today() {
  const date = new Date();

  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

function validateBooking(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Booking data is required.";
  }

  if (!carPrices.has(data.carId)) {
    return "Car not found.";
  }

  if (!isDate(data.pickup) || !isDate(data.dropoff)) {
    return "Invalid dates.";
  }

  if (data.pickup < today() || data.dropoff <= data.pickup) {
    return "Return date must be after pick-up date.";
  }

  const fields = [
    data.location,
    data.contact?.name,
    data.contact?.email,
    data.contact?.phone,
  ];

  if (fields.some(
    (value) => typeof value !== "string" || !value.trim()
  )) {
    return "All contact fields and location are required.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.email)) {
    return "Invalid email.";
  }

  if (
    typeof data.extras?.insurance !== "boolean" ||
    typeof data.extras?.childSeat !== "boolean"
  ) {
    return "Extras must be boolean.";
  }

  return null;
}

function calculateTotal(data) {
  const days =
    (Date.parse(data.dropoff) - Date.parse(data.pickup))
    / 86400000;

  const carCost = carPrices.get(data.carId) * days;

  const insuranceCost = data.extras.insurance
    ? 15 * days
    : 0;

  const childSeatCost = data.extras.childSeat
    ? 10
    : 0;

  return carCost + insuranceCost + childSeatCost;
}

export function listBookings() {
  return bookings;
}

export function createBooking(data) {
  const booking = {
    carId: data.carId,
    pickup: data.pickup,
    dropoff: data.dropoff,
    location: data.location,
    contact: data.contact,
    extras: data.extras,
    id: randomUUID(),
    totalUSD: calculateTotal(data),
  };

  bookings.push(booking);

  return booking;
}

export function updateBooking(id, changes) {
  const index = bookings.findIndex(
    (booking) => booking.id === id
  );

  if (index === -1) return null;

  const updated = {
    ...bookings[index],
    ...changes,
    id,
  };

  const error = validateBooking(updated);

  if (error) return { error };

  updated.totalUSD = calculateTotal(updated);
  bookings[index] = updated;

  return updated;
}

export function deleteBooking(id) {
  const index = bookings.findIndex(
    (booking) => booking.id === id
  );

  if (index === -1) return false;

  bookings.splice(index, 1);

  return true;
}

export { validateBooking };