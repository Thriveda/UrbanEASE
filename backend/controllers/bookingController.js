import {Booking} from "../models/bookingsmodel.js";
import {Slot} from "../models/slotmodel.js";




export const bookingPending = async (req, res) => {
  try {
    const { userId, providerId, slotId, repairDescription, userAddress } = req.body;

    if (!userId || !providerId || !slotId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

  
    const slot = await Slot.findById(slotId);
    console.log("Slot before booking:", slot);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }
    if (slot.status === "booked") {
      return res.status(400).json({ message: `Slot already ${slot.status}` });
    }

    const booking = await Booking.create({
      userId,
      providerId,
      slotId,
      date: slot.date,
      status: "pending",
      repairDescription: repairDescription,
      userAddress: userAddress
    });
    res.status(201).json(booking);

  } catch (error) {
    if (error.code === 11000) {
      // duplicate key error (slot already booked by another user)
      return res.status(400).json({ message: "Slot already booked" });
    }
    console.error("Confirm booking error:", error);
    return res.status(500).json({ message: "Error confirming booking", error });
  }
};


export const confirmBooking = async (req, res) => {
  try {
    const { slotId, bookingId } = req.params

    if (!bookingId || !slotId) {
      return res.status(400).json({ message: "Missing required fields" });
    }

  
    const slot = await Slot.findById(slotId);
    console.log("Slot before booking:", slot);

    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }
    if (slot.status === "booked") {
      return res.status(400).json({ message: "Slot already booked" });
    }

    
    const booking = await Booking.findById(bookingId)
    if (!booking){
      return res.status(400).json({message: "No Booking found"})
    }

    slot.status = "booked";
    await slot.save();

    booking.status = "confirmed"
    await booking.save()

    res.status(201).json({booking:booking, slot:slot});

  } catch (error) {
    if (error.code === 11000) {
      // duplicate key error (slot already booked by another user)
      return res.status(400).json({ message: "Slot already booked" });
    }
    console.error("Confirm booking error:", error);
    return res.status(500).json({ message: "Error confirming booking", error:error });
  }
};




export const getBookedSlots = async (req, res) => {
  try {
    const { providerId } = req.params;
    const { date } = req.query;

    const booking = await Slot.find({providerId, date, status:"booked"})

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    return res.status(200).json(booking);
  } catch (error) {
      return res.status(500).json({ message: "Error fetching booking", error });
  }
};


export const cancelBooking = async (req, res) => {
  try {
    const { slotId, bookingId } = req.params;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    const deleteSlot = await Slot.findByIdAndDelete(slotId)
    if (!deleteSlot){
      return res.status(404).json({message: "Slot not found"})
    }

    booking.status = "cancelled";
    await booking.save();

    res.json({ message: "Booking cancelled", booking, deleteSlot });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};