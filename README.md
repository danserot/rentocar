# RentoCar

RentoCar is a car rental demo with a searchable catalog, vehicle comparison, favorites and a booking flow. The current client keeps demo bookings in the browser.

## Run the client

From the repository root, serve the client over HTTP. For example, with Python 3:

    python -m http.server 4173 --bind 127.0.0.1 --directory client

Open http://127.0.0.1:4173/. Internet access is needed for CDN dependencies and exchange rates.

## Check the client

Run the service tests from the repository root with Node.js:

    node client/tests/services.test.cjs

## Credits

Built by Artem Khloptsev, Khasan Abi-Mansur and Nurumbet Danial. See [car photo credits](client/assets/images/cars/README.md) for asset sources and licenses.
