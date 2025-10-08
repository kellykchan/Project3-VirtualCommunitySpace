const EventsAPI = {
  getAllEvents: async () => {
    const res = await fetch("http://localhost:3000/api/events");
    if (!res.ok) throw new Error("Failed to fetch events");
    return res.json();
  },

  getEventsById: async (id) => {
  const res = await fetch(`http://localhost:3000/api/events/${id}`);
  if (!res.ok) throw new Error("Failed to fetch event by ID");
  return res.json();
  },

  getEventsByLocation: async (locationId) => {
    const res = await fetch(`http://localhost:3000/api/events?location_id=${locationId}`);
    if (!res.ok) throw new Error("Failed to fetch events");
    return res.json();
  }
};

export default EventsAPI;
