import { Provider } from "../models/providersmodel.js";


export const createReview = async (req, res) => {
    const {newReview, userId, providerId} = req.body 

    try{
        if (!newReview || !userId || !providerId){
            return res.status(400).json({message: "Required "})
        }
        const provider = await Provider.findById(providerId)
        if (!provider){
            return res.status(404).json({message: "Provider Not found"})
        }
        provider.reviews.push({userId, review:newReview})
        await provider.save()
        return res.status(200).json({message: "Created Review", review: provider.reviews})
    }
    catch(error){
        return res.status(500).json({message: "Internal server error", error: error})
    }
}

export const getReviews = async (req, res) => {
    const {providerId} = req.params

    try{
        const provider = await Provider.findById(providerId)
        .populate({
            path: "reviews.userId",
            select: "userName"
        })
        if (!provider){
            return res.status(400).json({message: "Provider not found"})
        }
        return res.status(200).json({message: "Request successful", reviews:provider.reviews})
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message: "Internal server error", error: error})
    }
}

export const deleteReview = async (req, res) => {
    const {providerId, reviewId} = req.params
    try{
        const provider = await Provider.findById(providerId)
        if(!provider){
            return res.status(404).json({message: "Provider not found"}) 
        } 
        const reviewInd = provider.reviews.findIndex((rev) => rev._id.toString() === reviewId)
        if (reviewInd === -1){
            return res.status(404).json({message: "Review not found"})
        }
        provider.reviews.splice(reviewInd, 1)
        await provider.save()
        return res.status(200).json({message: "Review deleted successfully"})
    }
    catch(error){
        return res.status(500).json({message: "Internal server error", error: error})
    }
}