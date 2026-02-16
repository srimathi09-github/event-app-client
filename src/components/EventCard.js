import React from "react";
import { Link } from "react-router-dom";

const EventCard = ({ event, onRegister, onCancel, isRegistered }) => {
  return (
    <div style={styles.card}>
      <h3>{event.name}</h3>
      <p><strong>Organizer:</strong> {event.organizer}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
      <p><strong>Category:</strong> {event.category}</p>
      <p><strong>Available Seats:</strong> {event.availableSeats}</p>

      <Link to={`/events/${event._id}`} style={styles.details}>
        View Details
      </Link>

      {isRegistered ? (
        <button onClick={() => onCancel(event._id)} style={styles.cancel}>
          Cancel Registration
        </button>
      ) : (
        <button
          onClick={() => onRegister(event._id)}
          disabled={event.availableSeats === 0}
          style={styles.register}
        >
          Register
        </button>
      )}
    </div>
  );
};

const styles = {
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    margin: "15px",
    borderRadius: "6px",
  },
  register: {
    marginTop: "10px",
    padding: "8px",
    cursor: "pointer",
  },
  cancel: {
    marginTop: "10px",
    padding: "8px",
    backgroundColor: "red",
    color: "#fff",
    cursor: "pointer",
  },
  details: {
    display: "block",
    marginTop: "10px",
  },
};

export default EventCard;
