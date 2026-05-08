// models/ActivityQType.js

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ActivityQType = sequelize.define(
    "ACTIVITY_Q_TYPE",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      activity_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "activities",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      q_type_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "q_types",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      score: {
        type: DataTypes.DECIMAL(5, 2),
        defaultValue: 1,
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "activity_q_types",
      timestamps: false,
    },
  );

  return ActivityQType;
};
