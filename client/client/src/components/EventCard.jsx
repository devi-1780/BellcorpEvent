import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="event-card">
      <h3>{event.name}</h3>
      <p>
        <b>Organizer:</b> {event.organizer}
      </p>
      <p>
        <b>Location:</b> {event.location}
      </p>
      <p>
        <b>Date:</b> {new Date(event.date).toLocaleString()}
      </p>
      <p>
        <b>Category:</b> {event.category}
      </p>
      <p>
        <b>Seats:</b> {event.availableSeats}
      </p>

      <Link to={`/events/${event._id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}
