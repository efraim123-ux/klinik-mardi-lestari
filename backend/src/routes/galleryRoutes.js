const express = require('express')

const router = express.Router()

const upload = require('../middleware/upload')

const {
  getGallery,
  createGallery,
  updateGallery,
  deleteGallery
} = require('../controllers/galleryController')

router.get('/', getGallery)

router.post(
  '/',
  upload.single('image'),
  createGallery
)

router.put(
  '/:id',
  upload.single('image'),
  updateGallery
)

router.delete('/:id', deleteGallery)

module.exports = router