import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName:{
        type: String,
        required: true
    },
    email:{
        type:String,
        required: true,
        lowercase: true,
        unique: true
    }, 
    password:{
        type: String,
        required: true
    },
    phoneNo:{
        type: String,
        required: true,
        unique:true,
        minlength:10,
        maxlength:10,
        match: /^[0-9]{10}$/
    },
    role:{
        type: String,
        required: true
    } 
    
})

export const User = mongoose.model("registerDetails", userSchema)