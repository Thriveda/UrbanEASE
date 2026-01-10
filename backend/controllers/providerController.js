import {Provider} from "../models/providersmodel.js";

export const getRegisterProviders = async (req, res) => {
    try{
     const allRegisteredUser = await User.find()
     return res.status(200).json({
        message:"Successfull",
        allRegisteredUser
     })
    }
    catch(err){
        return res.status(500).json({err})
    }

}

export const registerProvider = async (req, res) => {
    const {userId, email, category, experience, price} = req.body
    try{
        if (!userId || !email || !category || !experience || !price) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const user = await Provider.findOne({userId})
        if (user){
            return res.status(400).json({message:"User already exists"})
        }
        else{ 
            const userDetails = {userId, category, experience, price}
            const addUser = new Provider(userDetails)
            await addUser.save()
            return res.status(200).json({
                message: "Provider Registered Successfully"
            })
        }
    }
    catch(err){
        return res.status(500).json({
            message:err
        })
    }
}

export const getProvidersList = async (req, res)=>{
    const {servicename} = req.params
    const list = await Provider.find({category: servicename})
    .populate("userId", "userName email phoneNo")
    if (list){
        return res.status(200).json({list})
    }
    return res.status(500).json({
        
    })
}

export const getProviderDetails = async(req, res) => {
    const {category, providerId} = req.params
    try{
        const provider = await Provider.findById(providerId)
        .populate("userId", "userName email phoneNo")
        if (!provider) {
            return res.status(404).json({ message: "Provider not found" });
        }

        return res.status(200).json({provider}); 
    }
    catch(err){
        res.status(500).json({
            message: err.message
        })
    }
    
}