import { Link } from "react-router-dom";

function EventCard({ event }) {
    return (
        <div style={{ border: "1px solid #ccc", padding: "16px", marginBottom: "16px" }}>
            <h2>{event.title}</h2>
            <p><strong>Venue:</strong> {event.venue}</p>
            <p><strong>Price:</strong> ₹{event.price}</p>
            <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
            <Link to={`/event/${event._id}`}>View Details</Link>
        </div>
    );
}

export default EventCard;