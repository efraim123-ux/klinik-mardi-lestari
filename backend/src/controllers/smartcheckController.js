const supabase = require('../config/supabase')

// GET
const getSmartChecks = async (req, res) => {

  const { data, error } = await supabase
    .from('smartchecks')
    .select('*')
    .order('id', { ascending: true })

  if (error) {

    console.log(error)

    return res.status(500).json({
      message: 'Failed to fetch smart checks'
    })
  }

  res.json(data)
}

// CREATE
const createSmartCheck = async (req, res) => {

  try {

    const { title, category } = req.body

    const { data, error } = await supabase
      .from('smartchecks')
      .insert([
        {
          title,
          category
        }
      ])
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to create smart check'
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
const updateSmartCheck = async (req, res) => {

  try {

    const { id } = req.params

    const { title, category } = req.body

    const { data, error } = await supabase
      .from('smartchecks')
      .update({
        title,
        category
      })
      .eq('id', id)
      .select()

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to update smart check'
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
const deleteSmartCheck = async (req, res) => {

  try {

    const { id } = req.params

    const { error } = await supabase
      .from('smartchecks')
      .delete()
      .eq('id', id)

    if (error) {

      console.log(error)

      return res.status(500).json({
        message: 'Failed to delete smart check'
      })
    }

    res.json({
      message: 'Smart check deleted'
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: 'Server error'
    })
  }
}

module.exports = {
  getSmartChecks,
  createSmartCheck,
  updateSmartCheck,
  deleteSmartCheck
}