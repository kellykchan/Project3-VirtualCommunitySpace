import express from 'express'
import { pool } from '../config/database.js'

const router = express.Router()

// GET all events or events by location
router.get('/', async (req, res) => {
    try {
        const { location_id } = req.query

        if (location_id) {
            const result = await pool.query(
                'SELECT * FROM events WHERE location_id = $1 ORDER BY date',
                [location_id]
            )
            return res.json(result.rows)
        }

        const result = await pool.query('SELECT * FROM events ORDER BY date')
        res.json(result.rows)
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'Server error fetching events' })
    }
})

export default router
