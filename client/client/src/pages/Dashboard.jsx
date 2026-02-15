import { useEffect, useState } from "react";

export default function Dashboard() {
  const [registeredEvents, setRegisteredEvents] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [past, setPast] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/users/registrations", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setRegisteredEvents(data);

        const now = new Date();

        const upcomingEvents = data.filter(
          (event) => new Date(event.date) > now,
        );

        const pastEvents = data.filter((event) => new Date(event.date) <= now);

        setUpcoming(upcomingEvents);
        setPast(pastEvents);
      })
      .catch((err) => console.log(err));
  }, []);

  const handleCancel = async (eventId) => {
    try {
      const res = await fetch(
        `http://localhost:5000/events/${eventId}/cancel`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

      if (res.ok) {
        alert("Registration Cancelled");

        setRegisteredEvents((prev) =>
          prev.filter((event) => event._id !== eventId),
        );
      } else {
        alert("Failed to cancel");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="dashboard-container">
      <h2>My Dashboard</h2>

      <h3>Upcoming Events</h3>
      {upcoming.length === 0 ? (
        <p>No upcoming events</p>
      ) : (
        upcoming.map((event) => (
          <div key={event._id} className="event-card">
            <h4>{event.name}</h4>
            <p>{new Date(event.date).toLocaleString()}</p>
            <button onClick={() => handleCancel(event._id)}>
              Cancel Registration
            </button>
          </div>
        ))
      )}

      <h3>Past Events</h3>
      {past.length === 0 ? (
        <p>No past events</p>
      ) : (
        past.map((event) => (
          <div key={event._id} className="event-card">
            <h4>{event.name}</h4>
            <p>{new Date(event.date).toLocaleString()}</p>
          </div>
        ))
      )}
    </div>
  );
}
