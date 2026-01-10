import {Router} from 'express' 
import{authMiddleware} from "../middlewares/middleware.js";
import { createReview, getReviews, deleteReview } from '../controllers/reviewsController.js' 

const reviewroute = Router()

reviewroute.put("/createreview", authMiddleware, createReview )
reviewroute.get("/:providerId",  getReviews )
reviewroute.delete("/:providerId/:reviewId", authMiddleware, deleteReview )

export default reviewroute