import { createSlot, getSlotsByProvider, cancelSlot } from "../controllers/slotController.js";
import { Router } from "express";
import{authMiddleware} from "../middlewares/middleware.js";

const slotroute = Router();

slotroute.post("/createslot", authMiddleware, createSlot);
slotroute.get("/:providerId", authMiddleware, getSlotsByProvider);
slotroute.delete("/cancel/:slotId", authMiddleware, cancelSlot);

export default slotroute;