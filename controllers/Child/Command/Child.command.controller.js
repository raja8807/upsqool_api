const { CHILD } = require("../../../models");

const createChild = async (req, res) => {
  try {
    const { id } = req.user;

    const { dob, firstName, gender, hours, lastName, school } = req.body;

    const child = await CHILD.create({
      parent_id: id,
      first_name: firstName,
      last_name: lastName,
      gender,
      dob,
      school,
      daily_goal_hours: hours,
    });

    return res.status(201).json({
      success: true,
      message: "Child created successfully",
      data: child,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const { Child } = require("../../../models");

const updateChild = async (req, res) => {
  try {
    const { id: parentId } = req.user;

    const { childId } = req.params;

    const {
      firstName,
      lastName,
      gender,
      dob,
      school,
      hours,
      interests,
      goals,
      strengths,
      personalityTraits,
      avatarUrl,
    } = req.body;

    const child = await CHILD.findOne({
      where: {
        id: childId,
        parent_id: parentId,
      },
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: "Child not found",
      });
    }

    const formattedDob = dob ? new Date(dob).toISOString().split("T")[0] : null;

    await child.update({
      first_name: firstName,
      last_name: lastName,
      gender,
      dob: formattedDob,
      school,
      daily_goal_hours: hours,
      interests,
      goals,
      strengths,
      personality_traits: personalityTraits,
      avatar_url: avatarUrl,
    });

    return res.status(200).json({
      success: true,
      message: "Child updated successfully",
      data: child,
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
  createChild,
  updateChild,
};
