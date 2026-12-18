const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
const movieRoutes = require('./routes/movieRoutes')

dotenv.config()

const app = express()
const PORT = 3000

// Middleware to parse JSON requests
app.use(express.json())

// MongoDB connection
mongoose
  .connect(process.env.MONGODB_URL)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err))

// Use movie routes
app.use('/movies', movieRoutes)

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

module.exports = app
