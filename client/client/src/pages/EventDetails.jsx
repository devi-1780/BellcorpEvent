import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/events/${id}`)
      .then((res) => res.json())
      .then((data) => setEvent(data))
      .catch((err) => console.log(err));
  }, [id]);

  if (!event) return <p>Loading...</p>;

  return (
    <div className="container">
      <h2>{event.name}</h2>
      <p>{event.description}</p>
      <p>Location: {event.location}</p>
      <p>Date: {new Date(event.date).toLocaleString()}</p>
      <p>Seats Available: {event.availableSeats}</p>

      <button>Register</button>
    </div>
  );
}
