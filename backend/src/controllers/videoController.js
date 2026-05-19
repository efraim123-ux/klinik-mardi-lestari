const supabase = require('../config/supabase')

// GET ALL
const getVideos = async (req, res) => {

  const { data, error } = await supabase
    .from('videos')
    .select('*')
    .order('id', { ascending: true })

  if (error) {

    console.log(error)

    return res.status(500).json({
      message: 'Failed to fetch videos'
    })
  }

  res.json(data)
}

// CREATE
const createVideo = async (req, res) => {

  try {

    const {
      title,
      url,
      duration
    } = req.body

    const { data, error } = await supabase
      .from('videos')
      .insert([
        {
          title,
          url,
          duration
        }
      ])
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to create video'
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
const updateVideo = async (req, res) => {

  try {

    const { id } = req.params

    const {
      title,
      url,
      duration
    } = req.body

    const { data, error } = await supabase
      .from('videos')
      .update({
        title,
        url,
        duration
      })
      .eq('id', id)
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to update video'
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
const deleteVideo = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from('videos')
      .delete()
      .eq('id', id)

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to delete video'
      })
    }

    res.json({
      message: 'Video deleted'
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
}

module.exports = {
  getVideos,
  createVideo,
  updateVideo,
  deleteVideo
}