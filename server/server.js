import express from 'express'
import favicon from 'serve-favicon';
import path from 'path';
import dotenv from 'dotenv'
import cors from 'cors'

// import routers
import eventsRoutes from './routes/events.js'
import locationsRoutes from './routes/locations.js'

dotenv.config()

const PORT = process.env.PORT || 3000
const app = express()

app.use(express.json())
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));

if (process.env.NODE_ENV === 'development') {
  app.use(favicon(path.join(process.cwd(), 'client', 'public', 'party.png')));
} else if (process.env.NODE_ENV === 'production') {
  app.use(favicon(path.join(process.cwd(), 'client', 'public', 'party.png')));
  app.use(express.static('public'))
}

// ✅ specify API paths for the server to use
app.use('/api/events', eventsRoutes)
app.use('/api/locations', locationsRoutes)

if (process.env.NODE_ENV === 'production') {
  app.get('/*', (_, res) =>
    res.sendFile(path.resolve('public', 'index.html'))
  )
}

app.listen(PORT, () => {
  console.log(`server listening on http://localhost:${PORT}`)
})
