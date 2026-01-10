import { registerProvider, getProvidersList, getProviderDetails } from "../controllers/providerController.js";
import { Router } from "express";
import{authMiddleware} from "../middlewares/middleware.js";

const providerroute = Router()


// providerroute.get("/register", getRegisterProviders)
providerroute.post("/register", registerProvider)
providerroute.get("/:servicename", authMiddleware, getProvidersList)
providerroute.get("/:category/:providerId", getProviderDetails)

export default providerroute