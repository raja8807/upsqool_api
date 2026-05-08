const { CHILD } = require("../../../models");

const getChildren = async (req, res) => {
  try {
    // Assuming req.user contains the user info set by authMiddleware
    // If not, we might need to rely on the parent ID being passed or extracted from user metadata
    const { id: parentId } = req.user; 

    const children = await CHILD.findAll({
      where: {
        parent_id: parentId,
        is_active: true,
      },
      order: [["created_at", "ASC"]],
    });

    return res.status(200).json({
      success: true,
      data: children,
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
  getChildren,
};
