import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            required: true
        },
        venue: {
            type: String,
            required: true
        },
        price: {
            type: Number,
            required: true
        },
        totalSeats: {
            type: Number,
            required: true
        },
        bookedSeats: {
            type: [String],
            default: []
        },
        image: {
            type: String,
            default: ""
        }
    },
    { timestamps: true }
);

const Event = mongoose.model("Event", eventSchema);

export default Event;