const supabase = require('../config/supabase')

// GET PROFILE
const getProfile = async (req, res) => {

  try {

    const { data, error } = await supabase
      .from('clinic_profile')
      .select('*')
      .limit(1)
      .single()

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.log('GET PROFILE ERROR:', error)

    res.status(500).json({
      message: 'Failed to fetch profile'
    })
  }
}

// UPDATE PROFILE
const updateProfile = async (req, res) => {

  try {

    const {
      name,
      motto,
      tagline,
      foundation,
      founded,
      address,
      phone,
      whatsapp,
      email,
      instagram,
      history,
      vision,
      mission,
      stats,
      staff,
      logo
    } = req.body

    const { data, error } = await supabase
      .from('clinic_profile')
      .update({
        name,
        motto,
        tagline,
        foundation,
        founded,
        address,
        phone,
        whatsapp,
        email,
        instagram,
        history,
        vision,
        mission,
        stats,
        staff,
        logo
      })
      .eq('id', 1)
      .select()

    if (error) {
      throw error
    }

    res.json(data)

  } catch (error) {

    console.log('UPDATE PROFILE ERROR:', error)

    res.status(500).json({
      message: 'Failed to update profile'
    })
  }
}

module.exports = {
  getProfile,
  updateProfile
}