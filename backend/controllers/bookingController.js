import Event from "../models/Event.js";
import Booking from "../models/Booking.js";

export const createBooking = async (req, res) => {
    try {
        const { eventId, seats } = req.body;
        console.log(req.body);
        if (!eventId || !seats || seats.length === 0) {
            return res.status(400).json({ message: "Event and seats are required" });
        }

        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({ message: "Event not found" });
        }

        for (let seat of seats) {
            if (event.bookedSeats.includes(seat)) {
                return res.status(400).json({ message: `Seat ${seat} is already booked` });
            }
        }

        event.bookedSeats.push(...seats);
        await event.save();

        const totalAmount = event.price * seats.length;

        const booking = await Booking.create({
            user: req.user._id,
            event: eventId,
            seats,
            totalAmount,
            paymentStatus: "pending"
        });

        res.status(201).json({
            message: "Booking created successfully",
            booking
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).populate("event");

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};