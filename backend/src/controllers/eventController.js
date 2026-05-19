const supabase = require('../config/supabase')

// GET ALL
const getEvents = async (req, res) => {

  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('id', { ascending: true })

  if (error) {
    console.log(error)

    return res.status(500).json({
      message: 'Failed to fetch events'
    })
  }

  res.json(data)
}

// CREATE
const createEvent = async (req, res) => {

  try {

    const {
      title,
      description,
      date,
      location,
      category,
      image,
      status
    } = req.body

    const { data, error } = await supabase
      .from('events')
      .insert([
        {
          title,
          description,
          date,
          location,
          category,
          image,
          status
        }
      ])
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to create event'
      })
    }

    res.status(201).json(data)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
}

// UPDATE
const updateEvent = async (req, res) => {

  try {

    const { id } = req.params

    const {
      title,
      description,
      date,
      location,
      category,
      image,
      status
    } = req.body

    const { data, error } = await supabase
      .from('events')
      .update({
        title,
        description,
        date,
        location,
        category,
        image,
        status
      })
      .eq('id', id)
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to update event'
      })
    }

    res.json(data)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
}

// DELETE
const deleteEvent = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from('events')
      .delete()
      .eq('id', id)

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to delete event'
      })
    }

    res.json({
      message: 'Event deleted'
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
}

module.exports = {
  getEvents,
  createEvent,
  updateEvent,
  deleteEvent
}