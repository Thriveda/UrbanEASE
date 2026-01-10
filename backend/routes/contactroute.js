import { createContactMessage } from "../controllers/contactController.js";
import { Router } from "express";

const contactroute = Router();

contactroute.post("/contact", createContactMessage);

export default contactroute;