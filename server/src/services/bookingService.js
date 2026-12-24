import {
  getBookingById,
  createBooking as modelCreate,
  updateBooking as modelUpdate,
  deleteBooking as modelDelete,
} from "../models/bookingModel.js";

const carPrices = new Map([
  [1, 164], [2, 109], [3, 148], [4, 98],
  [5, 112], [6, 64], [7, 95], [8, 89],
  [9, 119], [10, 125], [11, 175], [12, 169],
  [13, 58], [14, 62], [15, 60], [16, 139],
  [17, 179], [18, 189], [19, 155], [20, 145],
]);

function isDate(value) {
  if (
    typeof value !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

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

export function validateBooking(data) {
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
    return "Invalid rental period.";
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

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.contact.email.trim())) {
    return "Invalid email.";
  }

  const phone = data.contact.phone.trim();
  const digits = phone.replace(/\D/g, "");

  if (
    !/^\+?[0-9\s()-]+$/.test(phone) ||
    digits.length < 10 ||
    digits.length > 15
  ) {
    return "Invalid phone.";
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
    (Date.parse(data.dropoff) - Date.parse(data.pickup)) / 86400000;

  const carCost = carPrices.get(data.carId) * days;

  const insuranceCost = data.extras.insurance ? 15 * days : 0;
  const childSeatCost = data.extras.childSeat ? 10 : 0;

  return carCost + insuranceCost + childSeatCost;
}

function prepareBooking(data) {
  return {
    carId: data.carId,
    pickup: data.pickup,
    dropoff: data.dropoff,
    location: data.location.trim(),

    contact: {
      name: data.contact.name.trim(),
      email: data.contact.email.trim(),
      phone: data.contact.phone.trim(),
    },

    extras: {
      insurance: data.extras.insurance,
      childSeat: data.extras.childSeat,
    },

    totalUSD: calculateTotal(data),
  };
}

function parseId(value) {
  if (typeof value === "string" && !/^\d+$/.test(value)) {
    return null;
  }

  const id = Number(value);

  return Number.isSafeInteger(id) && id > 0 ? id : null;
}

export function createBooking(data) {
  const error = validateBooking(data);

  if (error) {
    return { error };
  }

  return modelCreate(prepareBooking(data));
}

export function updateBooking(id, changes) {
  const bookingId = parseId(id);

  if (bookingId === null) return null;

  const current = getBookingById(bookingId);

  if (!current) return null;

  if (
    !changes ||
    typeof changes !== "object" ||
    Array.isArray(changes)
  ) {
    return { error: "Booking data is required." };
  }

  const updated = {
    ...current,
    ...changes,
  };

  const error = validateBooking(updated);

  if (error) {
    return { error };
  }

  return modelUpdate(
    bookingId,
    prepareBooking(updated)
  );
}

export function deleteBooking(id) {
  const bookingId = parseId(id);

  if (bookingId === null) return false;

  return modelDelete(bookingId);
}