const { PROFILE } = require("../../../models");

const createProfile = async (req, res) => {
  try {
    const { id, email } = req.user;

    const { firstName, lastName, location } = req.body;

    console.log(id, email, firstName, lastName, location);

    // check existing profile
    const existingProfile = await PROFILE.findByPk(id);

    if (existingProfile) {
      return res.status(400).json({
        error: "Profile already exists",
      });
    }
    const [profile, created] = await PROFILE.upsert(
      {
        id,
        email,
        first_name: firstName,
        last_name: lastName,
        location,
      },
      {
        returning: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: created
        ? "Profile created successfully"
        : "Profile updated successfully",
      data: profile,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  createProfile,
};
