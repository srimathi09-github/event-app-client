import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Dashboard = () => {
  const { token } = useContext(AuthContext);
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(`${process.env.REACT_APP_API_URL}/dashboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setData(data));
  }, [token]);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Dashboard</h2>

      <h3>Upcoming Events</h3>
      {data.upcoming.map((r) => (
        <p key={r._id}>{r.event.name}</p>
      ))}

      <h3>Past Events</h3>
      {data.past.map((r) => (
        <p key={r._id}>{r.event.name}</p>
      ))}
    </div>
  );
};

export default Dashboard;
