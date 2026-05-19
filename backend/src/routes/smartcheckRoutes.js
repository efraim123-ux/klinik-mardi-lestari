const express = require('express')

const router = express.Router()

const {
  getSmartChecks,
  createSmartCheck,
  updateSmartCheck,
  deleteSmartCheck
} = require('../controllers/smartcheckController')

router.get('/', getSmartChecks)

router.post('/', createSmartCheck)

router.put('/:id', updateSmartCheck)

router.delete('/:id', deleteSmartCheck)

module.exports = router