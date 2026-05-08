const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ChildActivityQType = sequelize.define(
    "CHILD_ACTIVITY_Q_TYPE",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      child_activity_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      q_type_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      score: {
        type: DataTypes.DECIMAL,
        defaultValue: 1,
      },
      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "child_activity_q_types",
      timestamps: false,
      createdAt: "created_at",
      updatedAt: false,
    }
  );

  return ChildActivityQType;
};
