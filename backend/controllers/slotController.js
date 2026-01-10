import {Slot} from "../models/slotmodel.js";


export const createSlot = async (req, res) => {
  try {
    const { providerId, date, startTime, endTime, price } = req.body;

    if (!providerId || !date || !startTime || !endTime || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const check = await Slot.findOne({
      providerId,
      date,
      startTime,
      endTime
    });

    if (check && check.status === "hold") {
      return res.status(400).json({ message: "Slot is in hold" });
    }

    let slot;
    if (check) {
      check.status = "hold";
      slot = await check.save();
    } else {
      slot = await Slot.create({
        providerId,
        date,
        startTime,
        endTime,
        price,
        status: "hold"
      });
    }

    res.status(201).json(slot);
  } catch (error) {
    res.status(500).json({ message: "Error creating slot", error: error.message });
  }
}

export const getSlotsByProvider = async (req, res) => {
  try {
    const { providerId } = req.params;
    const { date } = req.query;
    if (!date){
      return res.status(400).json({message:"Date is required"})
    }
    const slots = await Slot.find({ providerId, date });
    res.json(slots);
  } catch (error) {
    res.status(500).json({ message: "Error fetching slots", error });
  }}

export const cancelSlot = async (req, res) => {
  try {
    const { slotId } = req.params;
    const slot = await Slot.findByIdAndDelete(slotId);
    if (!slot) {
      return res.status(404).json({ message: "Slot not found" });
    }
    res.json({ message: "Slot cancelled successfully" });
  }
  catch(error){
    res.status(500).json({ message: "Error cancelling slot", error });
  }
}