import { Booking } from "../models/bookingsmodel.js";
import { Slot } from "../models/slotmodel.js";


export const getProviderBookings = async (req, res) => {
    const {providerId} = req.params 

    try{
        const bookings = await Booking.find({providerId})
        .populate("userId", "userName email phoneNo")
        .populate({
            path: "providerId",                            
            select: "category price experience",            
            populate: {
            path: "userId",                                
            select: "userName email"                       
            }
        })
        .populate("slotId", "startTime");

        if (!bookings) {
            return res.status(404).json({ message: "Bookings not found" });
        }
        return res.status(200).json({bookings:bookings});
    }
    catch(error){
        console.log(error)
        return res.status(500).json({ message: "Error fetching booking", error });
    }
}


export const createUnavailableSlots = async (req, res) => {
    const selectedSlots = req.body
    try{    
        if (selectedSlots.length===0){
            return res.status(400).json({message: "selectedSlots must be a non-empty array"})
        }
        let successes = []
        let failures = []
        for (let i of selectedSlots){
            try{
                if (!i.providerId || !i.startTime || !i.endTime || !i.date || !i.price){
                    failures.push({slot:i, message: "All fields are required"})
                    continue
                }
                const slot = await Slot.findOne({providerId:i.providerId, date:i.date, startTime:i.startTime})
                if (slot && slot.status==="hold"){
                    failures.push({slot:i, message: "Slot already blocked"})
                    continue
                }
                let createSlot;
                if (slot){
                    slot.status = "booked"
                    createSlot = await slot.save()
                }
                else{
                    createSlot = await Slot.create({...i, status:"booked"})
                }
                successes.push({message: "Created unavailable slots", slot:createSlot})
            }
            catch(error){
                failures.push({slot: i, error: error.message})
            }
        }
        return res.status(207).json({
            message: "Processed all slots",
            successesCount: successes.length,
            successes,
            failuresCount: failures.length,
            failures
        })
    }
    catch(error){
        console.log(error)
        return res.status(500).json({message:"Internal server error", error:error})
        
    }
}