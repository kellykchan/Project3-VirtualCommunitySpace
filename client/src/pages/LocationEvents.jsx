import React, { useState, useEffect } from "react";
import EventsAPI from "../services/EventsAPI";
import "../css/LocationEvents.css";

const LocationEvents = ({ index }) => {
  const [location, setLocation] = useState(null);
  const [events, setEvents] = useState([]);
  const [now, setNow] = useState(new Date());
  const [eventTimeFilter, setEventTimeFilter] = useState("all");

  // Fetch events and location info
  useEffect(() => {
    const fetchData = async () => {
      try {
        const allEvents = await EventsAPI.getAllEvents();
        setEvents(allEvents);

        const res = await fetch(`http://localhost:3000/api/locations/${index}`);
        const locData = await res.json();
        setLocation(locData);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [index]);

  // Update time every second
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

  // Filter for this location and time
  const filteredEvents = events
    .filter((event) => event.location_id === index) // location filter
    .filter((event) => {
      const [hour, minute] = event.time.split(":").map(Number);
      const eventDate = new Date(event.date);
      eventDate.setHours(hour, minute, 0, 0);

      if (eventTimeFilter === "upcoming") return eventDate > now;
      if (eventTimeFilter === "past") return eventDate <= now;
      return true;
    });

  if (!location) return <p>Loading...</p>;

  return (
    <div className="location-events">
        <header>
        <div className="location-left">
            <h2>{location.name}</h2>
        </div>

        <div className="location-right">
            <p>{location.description}</p>
            <p>{location.area}</p>
        </div>
        </header>

      {/* Time Filter */}
      <div className="filter-container">
        <label htmlFor="time-filter">Filter by Time: </label>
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

      <main>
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
                      {countdown
                        ? `Countdown: ${countdown}`
                        : "Event Has Passed"}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <h2>
            <i className="fa-regular fa-calendar-xmark fa-shake"></i> No events
            scheduled at this location yet!
          </h2>
        )}
      </main>
    </div>
  );
};

export default LocationEvents;
