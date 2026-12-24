import { Router } from "express";

import {
  getBookings,
  getBooking,
  create,
  update,
  remove,
} from "../controllers/bookingController.js";

import validateId from "../middleware/validateId.js";

const router = Router();


router.get("/", getBookings);
router.get("/:id", validateId, getBooking);


router.post("/", create);
router.put("/:id", validateId, update);
router.delete("/:id", validateId, remove);

export default router;