import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import db from './db.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

// Endpoint daftar kursus
app.post('/api/register', (req, res) => {
  const { name, email, course } = req.body
  const sql = 'INSERT INTO registrations (name, email, course) VALUES (?, ?, ?)'
  db.query(sql, [name, email, course], (err) => {
    if (err) {
      console.error(err)
      return res.status(500).json({ message: 'Database error' })
    }
    res.json({ message: 'Registration successful' })
  })
})

// Jalankan server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`))
