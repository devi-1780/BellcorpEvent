import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Home() {
  const { user, logout } = useContext(AuthContext);

  return (
    <div className="home-container">
      <h1>Bellcorp Event Management</h1>
      <p>
        Discover, explore and manage your event registrations easily. Browse
        events, register instantly and track your upcoming activities.
      </p>

      <div className="home-buttons">
        <Link to="/events">
          <button>Explore Events</button>
        </Link>

        {!user ? (
          <>
            <Link to="/login">
              <button className="secondary-btn">Login</button>
            </Link>
            <Link to="/register">
              <button className="secondary-btn">Register</button>
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard">
              <button className="secondary-btn">Dashboard</button>
            </Link>
            <button className="logout-btn" onClick={logout}>
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
