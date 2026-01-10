import { Router } from "express";
import { getProviderBookings, createUnavailableSlots } from "../controllers/providerBookingsController.js";
import { authMiddleware } from "../middlewares/middleware.js";

const providerbookings = Router()

providerbookings.get("/:providerId", getProviderBookings)
providerbookings.post("/unavailableSlots", authMiddleware, createUnavailableSlots)

export default providerbookings