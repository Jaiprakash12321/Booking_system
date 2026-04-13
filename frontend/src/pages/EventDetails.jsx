import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

function EventDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [event, setEvent] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState("");
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const { data } = await API.get(`/events/${id}`);
                setEvent(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvent();
    }, [id]);

    const bookingHandler = async () => {
        try {
            const token = localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            const seatsArray = selectedSeats
                .split(",")
                .map((seat) => seat.trim())
                .filter((seat) => seat !== "");

            if (seatsArray.length === 0) {
                alert("Please enter at least one seat");
                return;
            }

            const { data } = await API.post("/bookings", {
                eventId: id,
                seats: seatsArray
            });

            alert(data.message);
            navigate("/my-bookings");
        } catch (error) {
            alert(error.response?.data?.message || "Booking failed");
        }
    };

    if (loading) {
        return <div style={{ padding: "20px" }}>Loading event details...</div>;
    }

    if (!event) {
        return <div style={{ padding: "20px" }}>Event not found</div>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>{event.title}</h1>
            <p><strong>Description:</strong> {event.description}</p>
            <p><strong>Venue:</strong> {event.venue}</p>
            <p><strong>Price:</strong> ₹{event.price}</p>
            <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
            <p><strong>Total Seats:</strong> {event.totalSeats}</p>
            <p><strong>Booked Seats:</strong> {event.bookedSeats?.join(", ") || "None"}</p>

            <br />

            <input
                type="text"
                placeholder="Enter seats like A1,A2"
                value={selectedSeats}
                onChange={(e) => setSelectedSeats(e.target.value)}
            />

            <button onClick={bookingHandler} style={{ marginLeft: "10px" }}>
                Book Now
            </button>
        </div>
    );
}

export default EventDetails;