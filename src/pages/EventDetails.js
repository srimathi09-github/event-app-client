import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`http://localhost:5000/events/${id}`); // 🔹 Replace with your backend URL
        if (!res.ok) {
          throw new Error("Failed to fetch event");
        }
        const data = await res.json();
        setEvent(data);
      } catch (err) {
        console.error(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [id]);

  if (loading) return <p>Loading event details...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!event) return <p>Event not found</p>;

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>{event.title}</h2>
      <p>{event.description}</p>
      <p><strong>Organizer:</strong> {event.organizer || "N/A"}</p>
      <p><strong>Location:</strong> {event.location || "N/A"}</p>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleString()}</p>
      <p><strong>Category:</strong> {event.category || "N/A"}</p>
      <p><strong>Available Seats:</strong> {event.availableSeats ?? "N/A"}</p>
      <p><strong>Price:</strong> {event.price ? `$${event.price}` : "Free"}</p>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    background: "#f4f6f9",
    minHeight: "100vh",
    maxWidth: "800px",
    margin: "0 auto",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "20px",
  },
};

export default EventDetails;
