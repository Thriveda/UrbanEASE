import { Contact } from "../models/contactmodel.js";

export const createContactMessage = async (req, res) => {
    const {name, email, message} = req.body;
    try {
        if (!name || !email || !message) {
            return res.status(400).json({ message: "All fields are required" });
        }
        const newContact = new Contact({ name, email, message });
        await newContact.save();
        return res.status(201).json({ message: "Contact message created successfully", contact: newContact });
    } 
    catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    }
};