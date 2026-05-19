const express = require('express')

const router = express.Router()

const {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule
} = require('../controllers/scheduleController')

// GET
router.get('/', getSchedules)

// POST
router.post('/', createSchedule)

// PUT
router.put('/:id', updateSchedule)

// DELETE
router.delete('/:id', deleteSchedule)

module.exports = router