import { pool } from './database.js'

const createTablesAndSeedData = async () => {
  try {
    // Drop existing tables
    await pool.query(`
      DROP TABLE IF EXISTS events;
      DROP TABLE IF EXISTS locations;
    `);

    // Create locations table
    await pool.query(`
      CREATE TABLE locations (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        description TEXT,
        area TEXT
      );
    `);

    // Create events table
    await pool.query(`
      CREATE TABLE events (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        date DATE,
        time TEXT,
        description TEXT,
        location_id INTEGER REFERENCES locations(id)
      );
    `);

    console.log("✅ Tables created successfully!");

    // Insert sample locations
    await pool.query(`
      INSERT INTO locations (name, description, area) VALUES
      ('Bronx', 'Known for its creative energy and hidden gems', 'Bronx'),
      ('Manhattan', 'The city’s bustling heart', 'Manhattan'),
      ('Queens', 'Calm, green, and community-oriented', 'Queens'),
      ('Brooklyn', 'Trendy, artistic, and always evolving', 'Brooklyn');
    `);

    // Insert sample events
    await pool.query(`
      INSERT INTO events (title, date, time, description, location_id) VALUES
      ('Indie Film Night', '2025-10-10', '19:00', 'Local filmmakers screening at Orchard Cinema', 1),
      ('Rivington Street Vintage Market', '2025-10-04', '12:00', 'Market with live DJs and food stalls', 1),
      ('Voices of the City Mural Project', '2025-09-15', '10:00', 'Street art event celebrating local stories', 1),

      ('Skyline Sounds Concert Series', '2025-10-12', '20:00', 'Rooftop performances from emerging artists', 2),
      ('Public Art Pathway', '2025-10-05', '10:00', 'Rotating sculptures and installations near Bryant Park', 2),
      ('City Lights Festival', '2025-09-20', '18:00', 'Summer night celebration of music and light shows', 2),

      ('Shakespeare in the Park', '2025-07-01', '19:30', 'Annual outdoor theater run', 3),
      ('Sunday Morning Yoga', '2025-10-06', '09:00', 'Yoga in Riverside Park', 3),
      ('Historic Walking Tour of Riverside Drive', '2025-09-10', '14:00', 'Tour exploring early city architecture', 3),

      ('Sunset Food Fair', '2025-10-08', '17:00', 'Food vendors at Domino Park', 4),
      ('Outdoor Makers Market', '2025-10-03', '11:00', 'Crafts and design showcase', 4),
      ('Community Cleanup & Picnic Day', '2025-09-25', '13:00', 'Hosted by the Brooklyn Green Team', 4);
    `);

    console.log("✅ Sample data inserted successfully!");
  } catch (err) {
    console.error("❌ Error creating tables or inserting data:", err);
  } finally {
    pool.end();
  }
}

createTablesAndSeedData();