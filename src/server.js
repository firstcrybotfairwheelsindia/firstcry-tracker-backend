require('dotenv').config()

const prisma = require('./db/prisma')

const express = require('express')
const cors = require('cors')

const trackerRoutes = require('./routes/trackerRoutes')
const checkStock = require('./services/stockChecker')
const startCron = require('./cron/stockCron')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/api/trackers', trackerRoutes)

app.get('/', async (req, res) => {
  const trackersCount = await prisma.tracker.count()

  res.json({
    success: true,
    message: 'FirstCry Tracker Backend Running',
    trackers: trackersCount
  })
})

app.get('/test-stock', async (req, res) => {
  const result = await checkStock(
    'https://www.firstcry.com'
  )

  res.json(result)
})

startCron()

const PORT = 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})