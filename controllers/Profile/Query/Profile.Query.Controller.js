const { PROFILE, CHILD } = require("../../../models");

const getCurrentUserProfile = async (req, res) => {
  try {
    const { id } = req.user;

    const profile = await PROFILE.findByPk(id, {
      include: [
        {
          model: CHILD,
          as: "children",
        },
      ],
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Profile not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: profile,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

module.exports = {
  getCurrentUserProfile,
};
