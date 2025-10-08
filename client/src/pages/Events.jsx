import React, { useEffect, useState } from "react";
import EventsAPI from "../services/EventsAPI";
import "../css/Event.css";

const Events = () => {
  const [events, setEvents] = useState([]);
  const [now, setNow] = useState(new Date());
  const [eventTimeFilter, setEventTimeFilter] = useState("all");
  const [locations, setLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(null);

  // Fetch events and locations
  useEffect(() => {
    (async () => {
      try {
        const allEvents = await EventsAPI.getAllEvents();
        setEvents(allEvents);

        const res = await fetch("http://localhost:3000/api/locations");
        const locData = await res.json();
        setLocations(locData);
      } catch (error) {
        console.error(error);
      }
    })();
  }, []);

  // Update current time every second
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const getCountdown = (eventDate, eventTime) => {
    const [hour, minute] = eventTime.split(":").map(Number);
    const date = new Date(eventDate);
    date.setHours(hour, minute, 0, 0);

    const diff = date - now;

    if (diff <= 0) return null;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  // Filter events by location and time
  const filteredEvents = events
    .filter((event) =>
      selectedLocationId ? event.location_id === selectedLocationId : true
    )
    .filter((event) => {
      const [hour, minute] = event.time.split(":").map(Number);
      const eventDate = new Date(event.date);
      eventDate.setHours(hour, minute, 0, 0);

      if (eventTimeFilter === "upcoming") return eventDate > now;
      if (eventTimeFilter === "past") return eventDate <= now;
      return true;
    });

  return (
    <div>
      <div className="events-header">
        <h2>All Events</h2>
      </div>

      {/* Filter Controls */}
      <div className="filter-container">
        <label htmlFor="location-filter">Filter by Location: </label>
        <select
          id="location-filter"
          value={selectedLocationId || ""}
          onChange={(e) =>
            setSelectedLocationId(e.target.value ? parseInt(e.target.value) : null)
          }
        >
          <option value="">All Locations</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.id}>
              {loc.name}
            </option>
          ))}
        </select>

        <label htmlFor="time-filter" style={{ marginLeft: "20px" }}>
          Filter by Time:
        </label>
        <select
          id="time-filter"
          value={eventTimeFilter}
          onChange={(e) => setEventTimeFilter(e.target.value)}
        >
          <option value="all">All Events</option>
          <option value="upcoming">Upcoming Events</option>
          <option value="past">Past Events</option>
        </select>
      </div>

      <div className="events-container">
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => {
            const eventDate = new Date(event.date);
            const [hour, minute] = event.time.split(":");
            const hours = parseInt(hour, 10);
            const ampm = hours >= 12 ? "PM" : "AM";
            const hour12 = hours % 12 || 12;

            const countdown = getCountdown(event.date, event.time);

            return (
              <div className="event-information" key={event.id}>
                <div className="event-title">
                  <h3>{event.title}</h3>
                </div>

                <div className="event-information-overlay">
                  <div className="text">
                    <p>{event.description}</p>
                  {countdown ? (
                        <i className="fa-regular fa-calendar fa-bounce"></i>
                      ) : (
                        <i className="fa-regular fa-calendar-xmark fa-shake"></i>
                      )}
                    <p>
                      {eventDate.toLocaleDateString()} at {hour12}:{minute}{" "}
                      {ampm}
                    </p>
                    <p className={`countdown ${!countdown ? "past-event" : ""}`}>
                      {countdown ? `Countdown: ${countdown}` : "Event Has Passed"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <p>No events found.</p>
        )}
      </div>
    </div>
  );
};

export default Events;
