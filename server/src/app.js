import express from "express";
import { resolve } from "node:path";
import requestLogger from "./middleware/requestLogger.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import bookingRoutes from "./routes/bookingRoutes.js";

const app = express();
const staticRoot = resolve(import.meta.dirname, "../../client");

app.use(requestLogger);
app.use(express.json());
app.use(express.static(staticRoot));

app.use("/api/bookings", bookingRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
