import Event from "../models/Event.js";

export const createEvent = async (req, res) => {
    try {
        const { title, description, date, venue, price, totalSeats, image } = req.body;

        if (!title || !description || !date || !venue || !price || !totalSeats) {
            return res.status(400).json({ message: "All required fields must be filled" });
        }

        const event = await Event.create({
            title,
            description,
            date,
            venue,
            price,
            totalSeats,
            image
        });

        res.status(201).json({
            message: "Event created successfully",
            event
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getAllEvents = async (req, res) => {
    try {
        const events = await Event.find().sort({ date: 1 });
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSingleEvent = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        res.status(200).json(event);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};