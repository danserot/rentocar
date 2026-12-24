import express from "express";
import { resolve } from "node:path";
import requestLogger from "./middleware/requestLogger.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";
import bookingsWrite from "./routes/bookingsWrite.js";

const app = express();
const staticRoot = resolve(import.meta.dirname, "../../client");

app.use(requestLogger);
app.use(express.json());
app.use("/api/bookings", bookingsWrite);
app.use(express.static(staticRoot));

app.use(notFound);
app.use(errorHandler);

export default app;
