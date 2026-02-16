import React, { useEffect, useState, useContext, useCallback } from "react";
import EventCard from "../components/EventCard";
import { AuthContext } from "../context/AuthContext";

const API_URL = "http://localhost:5000"; // backend port

const Events = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { token } = useContext(AuthContext);

  // ✅ Wrapped with useCallback to fix warning
  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(`${API_URL}/api/events?search=${search}`);

      if (!res.ok) {
        throw new Error("Failed request");
      }

      const data = await res.json();

      if (Array.isArray(data)) {
        setEvents(data);
      } else if (data.events) {
        setEvents(data.events);
      } else {
        setEvents([]);
      }
    } catch (err) {
      setError("Failed to load events");
      console.log(err);
    } finally {
      setLoading(false);
    }
  }, [search]);

  // ✅ Now dependency is correct
  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  const register = async (id) => {
    try {
      const res = await fetch(`${API_URL}/registrations/${id}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Registration failed");
      }

      fetchEvents();
    } catch (err) {
      alert("Registration failed");
      console.log(err);
    }
  };

  const cancel = async (id) => {
    try {
      const res = await fetch(`${API_URL}/registrations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        throw new Error("Cancellation failed");
      }

      fetchEvents();
    } catch (err) {
      alert("Cancellation failed");
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Upcoming Events</h2>

      <input
        style={styles.search}
        placeholder="Search events..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && <p>Loading events...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={styles.grid}>
        {events.length === 0 && !loading && <p>No events found</p>}

        {events.map((event) => (
          <EventCard
            key={event._id}
            event={event}
            onRegister={register}
            onCancel={cancel}
            isRegistered={false}
          />
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: "40px",
    background: "#f4f6f9",
    minHeight: "100vh",
  },
  title: {
    marginBottom: "20px",
  },
  search: {
    padding: "10px",
    width: "100%",
    maxWidth: "400px",
    marginBottom: "30px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: "20px",
  },
};

export default Events;
