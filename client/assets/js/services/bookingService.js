(() => {
  const app = window.RentoCar;

  const rates = Object.freeze({
    insurancePerDay: 15,
    childSeatPerTrip: 10,
  });

  function isDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      return false;
    }

    const date = new Date(value);

    return Number.isFinite(date.getTime()) &&
      date.toISOString().slice(0, 10) === value;
  }

  function rentalDays(pickup, dropoff) {
    if (!isDate(pickup) || !isDate(dropoff) || dropoff <= pickup) {
      return 0;
    }

    return (Date.parse(dropoff) - Date.parse(pickup)) / 86400000;
  }

  function quote(car, days, extras) {
    const extrasUSD = days === 0 ? 0 :
      (extras.insurance ? rates.insurancePerDay * days : 0) +
      (extras.childSeat ? rates.childSeatPerTrip : 0);

    return {
      extrasUSD,
      totalUSD: car.calculateRentalCost(days) + extrasUSD,
    };
  }

  function today() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    return `${now.getFullYear()}-${month}-${day}`;
  }

  async function request(path = "", method = "GET", data) {
    const options = { method };

    if (data !== undefined) {
      options.headers = {
        "Content-Type": "application/json",
      };

      options.body = JSON.stringify(data);
    }

    const response = await fetch(`/api/bookings${path}`, options);

    if (response.status === 204) {
      return null;
    }

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Booking request failed.");
    }

    return result;
  }

 
  async function fetchBookings() {
    return await request();
  }

  async function list() {
    const result = await fetchBookings();

    return result.bookings;
  }

  
  async function create(draft) {
    const result = await request("", "POST", draft);

    return result.booking;
  }


  async function update(id, changes) {
    const result = await request(
      `/${encodeURIComponent(id)}`,
      "PUT",
      changes
    );

    return result.booking;
  }


  async function remove(id) {
    await request(
      `/${encodeURIComponent(id)}`,
      "DELETE"
    );
  }

  app.bookings = Object.freeze({
    rates,
    today,
    rentalDays,
    quote,
    list,
    fetchBookings,
    create,
    update,
    remove,
  });
})();