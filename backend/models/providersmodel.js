import mongoose from "mongoose";

const providerSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "registerDetails",
        required: true
    },
    category:{
        type: String,
        required: true
    },
    experience:{
        type: Number,
        required: true
    },
    price:{
        type: Number,
        required: true
    },
    reviews:[
        {
            userId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "registerDetails",
                required: true
            },
            review:{
                type: String,
                required: true
            },
        }
    ]
    
})

export const Provider = mongoose.model("providerDetails", providerSchema)