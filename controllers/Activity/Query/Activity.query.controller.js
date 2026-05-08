const { ACTIVITY, CHILD_ACTIVITY, Q_TYPE } = require("../../../models");

const getActivities = async (req, res) => {
  try {
    const activities = await ACTIVITY.findAll({
      where: {
        is_active: true,
      },

      include: [
        {
          model: Q_TYPE,
          as: "q_types",

          through: {
            attributes: ["score"],
          },

          attributes: ["id", "key", "title", "color", "icon"],
        },
      ],

      order: [["created_at", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: activities,
    });
  } catch (error) {
    console.log(error.message);

    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const getActivitiesByChild = async (req, res) => {
  try {
    const { childId } = req.params;

    const activities = await CHILD_ACTIVITY.findAll({
      where: {
        child_id: childId,
      },
      include: [
        {
          model: Q_TYPE,
          as: "q_types",
          through: {
            attributes: ["score"],
          },
          attributes: ["id", "key", "title", "color", "icon"],
        },
      ],
      order: [["date", "DESC"]],
    });

    return res.status(200).json({
      success: true,
      data: activities,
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
  getActivities,
  getActivitiesByChild,
};
