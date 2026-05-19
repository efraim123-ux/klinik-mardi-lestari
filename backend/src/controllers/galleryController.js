const supabase = require('../config/supabase')

// GET
const getGallery = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('gallery')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.log('GET GALLERY ERROR:', error)

    res.status(500).json({
      message: 'Failed to fetch gallery'
    })
  }
}

// CREATE
const createGallery = async (req, res) => {

  try {

    const {
      title,
      category
    } = req.body

    let imageUrl = ''

    // =========================
    // UPLOAD FILE
    // =========================

    if (req.file) {

      const file = req.file

      const fileName = `${Date.now()}-${file.originalname}`

      const { error: uploadError } = await supabase.storage
        .from('gallery')
        .upload(fileName, file.buffer, {
          contentType: file.mimetype
        })

      if (uploadError) {
        throw uploadError
      }

      const { data: publicUrlData } = supabase.storage
        .from('gallery')
        .getPublicUrl(fileName)

      imageUrl = publicUrlData.publicUrl
    }

    // =========================
    // INSERT DATABASE
    // =========================

    const { data, error } = await supabase
      .from('gallery')
      .insert([
        {
          title,
          category,
          image: imageUrl
        }
      ])
      .select()

    if (error) {
      throw error
    }

    res.status(201).json(data)

  } catch (error) {

    console.log('CREATE GALLERY ERROR:', error)

    res.status(500).json({
      message: 'Failed to create gallery'
    })
  }
}

// UPDATE
const updateGallery = async (req, res) => {

  try {

    const { id } = req.params

    const {
      title,
      category
    } = req.body

    let updateData = {
      title,
      category
    }

    // =========================
    // UPLOAD FILE
    // =========================

    if (req.file) {

      const file = req.file

      const fileName = `${Date.now()}-${file.originalname}`

      const { error: uploadError } = await supabase.storage
        .from('gallery')
        .upload(fileName, file.buffer, {
          contentType: file.mimetype
        })

      if (uploadError) {
        throw uploadError
      }

      const { data: publicUrlData } = supabase.storage
        .from('gallery')
        .getPublicUrl(fileName)

      updateData.image = publicUrlData.publicUrl
    }

    const { data, error } = await supabase
      .from('gallery')
      .update(updateData)
      .eq('id', id)
      .select()

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.log('UPDATE GALLERY ERROR:', error)

    res.status(500).json({
      message: 'Failed to update gallery'
    })
  }
}

// DELETE
const deleteGallery = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from('gallery')
      .delete()
      .eq('id', id)

    if (error) {
      throw error
    }

    res.json({
      message: 'Gallery deleted'
    })

  } catch (error) {

    console.log('DELETE GALLERY ERROR:', error)

    res.status(500).json({
      message: 'Failed to delete gallery'
    })
  }
}

module.exports = {
  getGallery,
  createGallery,
  updateGallery,
  deleteGallery
} 