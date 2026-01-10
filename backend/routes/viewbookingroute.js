import { getBookings } from "../controllers/viewbookingController.js";
import { authMiddleware } from "../middlewares/middleware.js";
import { Router } from "express";

const viewbookingroute = Router()

viewbookingroute.get("/:user_id", authMiddleware, getBookings)

export default viewbookingroute