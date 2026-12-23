import { Router } from "express";
import {getBookings, getBooking } from "../controllers/bookingController.js";
import validateId from "../middleware/validateId.js";

const router = Router();

router.get("/", getBookings);
router.get("/:id", validateId, getBooking);

export default router;