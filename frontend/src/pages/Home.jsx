import { useEffect, useState } from "react";
import API from "../api/axios";
import EventCard from "../components/EventCard";

function Home() {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const { data } = await API.get("/events");
                setEvents(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    if (loading) {
        return <div style={{ padding: "20px" }}>Loading events...</div>;
    }

    return (
        <div style={{ padding: "20px" }}>
            <h1>All Events</h1>

            {events.length > 0 ? (
                events.map((event) => <EventCard key={event._id} event={event} />)
            ) : (
                <p>No events available</p>
            )}
        </div>
    );
}

export default Home;