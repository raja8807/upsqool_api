const { CHILD_ACTIVITY, CHILD_ACTIVITY_Q_TYPE, Q_TYPE } = require("../../../models");

const addActivity = async (req, res) => {
  try {
    const { 
      child_id, 
      global_activity_id,
      title, 
      date, 
      duration, 
      score, 
      tags, 
      icon_name, 
      icon_color, 
      primary_color, 
      start_time, 
      repeat_weekly, 
      repeat_days, 
      qs 
    } = req.body;

    const activity = await CHILD_ACTIVITY.create({
      child_id,
      global_activity_id,
      title,
      date: date || new Date(),
      duration_minutes: parseInt(duration) || 0,
      score: score || 0,
      tags: tags || [],
      icon_name,
      icon_color,
      primary_color,
      start_time,
      repeat_weekly: repeat_weekly || false,
      repeat_days: repeat_days || [],
    });

    // Handle qs (Q_types) mapping if present
    if (qs && qs.length > 0) {
      // Find matching q_types by title or key (frontend sends titles usually)
      const qTypes = await Q_TYPE.findAll({
        where: {
          title: qs
        }
      });
      
      if (qTypes.length > 0) {
        // Create child_activity_q_types mappings
        const mappings = qTypes.map(q => ({
          child_activity_id: activity.id,
          q_type_id: q.id,
          score: 1
        }));
        await CHILD_ACTIVITY_Q_TYPE.bulkCreate(mappings);
      }
    }

    // Fetch the created activity with its q_types for the response
    const createdActivity = await CHILD_ACTIVITY.findByPk(activity.id, {
      include: [
        {
          model: Q_TYPE,
          as: "q_types",
          through: { attributes: ["score"] }
        }
      ]
    });

    return res.status(201).json({
      success: true,
      message: "Child activity logged successfully",
      data: createdActivity,
    });
  } catch (error) {
    console.log(error.message);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const updateActivityScore = async (req, res) => {
  try {
    const { id } = req.params;
    const { score } = req.body;

    const activity = await CHILD_ACTIVITY.findByPk(id);
    if (!activity) {
      return res.status(404).json({
        success: false,
        message: "Activity log not found",
      });
    }

    activity.score = score;
    await activity.save();

    return res.status(200).json({
      success: true,
      message: "Activity score updated",
      data: activity,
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
  addActivity,
  updateActivityScore,
};
