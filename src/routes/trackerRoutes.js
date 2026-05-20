const express = require('express')

const router = express.Router()

const {
  createTracker,
  getTrackers,
  deleteTracker,
  pauseTracker,
  resumeTracker,
  updateTracker,
  getTrackerHistory
} = require('../controllers/trackerController')

router.get('/', getTrackers)

router.post('/', createTracker)

router.put('/:id', updateTracker)

router.delete('/:id', deleteTracker)

router.patch('/:id/pause', pauseTracker)

router.patch('/:id/resume', resumeTracker)

router.get('/:id/history', getTrackerHistory)

module.exports = router