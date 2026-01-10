import Router from "express";
import { authMiddleware } from "../middlewares/middleware.js";
import { bookingPending, getBookedSlots, confirmBooking, cancelBooking } from "../controllers/bookingController.js";

const bookingroute = Router();

bookingroute.post("/pending", authMiddleware, bookingPending);
bookingroute.put("/confirm/:slotId/:bookingId", authMiddleware, confirmBooking)
bookingroute.get("/:providerId", getBookedSlots);
bookingroute.put("/cancel/:slotId/:bookingId", authMiddleware, cancelBooking);
export default bookingroute;