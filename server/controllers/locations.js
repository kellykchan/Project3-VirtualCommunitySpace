import { pool } from '../config/database.js'

// Get all locations
export const getLocations = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM locations ORDER BY id ASC')
    res.json(result.rows)
  } catch (err) {
    console.error('Error fetching locations:', err)
    res.status(500).json({ error: 'Failed to fetch locations' })
  }
}
