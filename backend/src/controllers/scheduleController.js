const supabase = require('../config/supabase')

// GET ALL
const getSchedules = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('schedules')
      .select('*')
      .order('id', { ascending: true })

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.error('GET SCHEDULE ERROR:', error)

    res.status(500).json({
      error: error.message
    })
  }
}

// CREATE
const createSchedule = async (req, res) => {

  try {

    const {
      doctor,
      day,
      time,
      room
    } = req.body

    console.log('BODY:', req.body)

    const { data, error } = await supabase
      .from('schedules')
      .insert([
        {
          doctor,
          day,
          time,
          room
        }
      ])
      .select()

    if (error) {
      throw error
    }

    res.status(201).json(data)

  } catch (error) {

    console.error('CREATE SCHEDULE ERROR:', error)

    res.status(500).json({
      error: error.message
    })
  }
}

// UPDATE
const updateSchedule = async (req, res) => {

  try {

    const { id } = req.params

    const {
      doctor,
      day,
      time,
      room
    } = req.body

    const { data, error } = await supabase
      .from('schedules')
      .update({
        doctor,
        day,
        time,
        room
      })
      .eq('id', id)
      .select()

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.error('UPDATE SCHEDULE ERROR:', error)

    res.status(500).json({
      error: error.message
    })
  }
}

// DELETE
const deleteSchedule = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from('schedules')
      .delete()
      .eq('id', id)

    if (error) {
      throw error
    }

    res.json({
      message: 'Schedule deleted'
    })

  } catch (error) {

    console.error('DELETE SCHEDULE ERROR:', error)

    res.status(500).json({
      error: error.message
    })
  }
}

module.exports = {
  getSchedules,
  createSchedule,
  updateSchedule,
  deleteSchedule
}