const supabase = require('../config/supabase')

// GET ALL
const getDoctors = async (req, res) => {

  const { data, error } = await supabase
    .from('doctors')
    .select('*')
    .order('id', { ascending: true })

  if (error) {
    return res.status(500).json({
      error: error.message
    })
  }

  res.json(data)
}

// CREATE
const createDoctor = async (req, res) => {

  const {
    name,
    specialization,
    schedule,
    photo
  } = req.body

  const { data, error } = await supabase
    .from('doctors')
    .insert([
      {
        name,
        specialization,
        schedule,
        photo
      }
    ])
    .select()

  if (error) {
    return res.status(500).json({
      error: error.message
    })
  }

  res.status(201).json(data)
}

// UPDATE
const updateDoctor = async (req, res) => {

  const { id } = req.params

  const {
    name,
    specialization,
    schedule,
    photo
  } = req.body

  const { data, error } = await supabase
    .from('doctors')
    .update({
      name,
      specialization,
      schedule,
      photo
    })
    .eq('id', id)
    .select()

  if (error) {
    return res.status(500).json({
      error: error.message
    })
  }

  res.json(data)
}

// DELETE
const deleteDoctor = async (req, res) => {

  const { id } = req.params

  const { error } = await supabase
    .from('doctors')
    .delete()
    .eq('id', id)

  if (error) {
    return res.status(500).json({
      error: error.message
    })
  }

  res.json({
    message: 'Doctor deleted successfully'
  })
}

module.exports = {
  getDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor
}