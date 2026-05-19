const express = require('express')
const cors = require('cors')

const doctorRoutes = require('./routes/doctorRoutes')
const scheduleRoutes = require('./routes/scheduleRoutes')
const eventRoutes = require('./routes/eventRoutes')
const videoRoutes = require('./routes/videoRoutes')
const smartcheckRoutes = require('./routes/smartcheckRoutes')
const galleryRoutes = require('./routes/galleryRoutes')
const profileRoutes = require('./routes/profileRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Backend Klinik Running')
})

app.use('/api/doctors', doctorRoutes)

app.use('/api/schedules', scheduleRoutes)

app.use('/api/events', eventRoutes)

app.use('/api/videos', videoRoutes)

app.use('/api/smartchecks', smartcheckRoutes)

app.use('/api/gallery', galleryRoutes)

app.use('/api/profile', profileRoutes)

module.exports = app