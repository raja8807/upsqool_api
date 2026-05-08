// models/Activity.js

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Activity = sequelize.define(
    "ACTIVITY",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      description: {
        type: DataTypes.TEXT,
      },

      icon: {
        type: DataTypes.TEXT,
      },

      thumbnail_url: {
        type: DataTypes.TEXT,
      },

      age_min: {
        type: DataTypes.INTEGER,
      },

      age_max: {
        type: DataTypes.INTEGER,
      },

      difficulty: {
        type: DataTypes.TEXT,
      },

      duration_minutes: {
        type: DataTypes.INTEGER,
      },

      is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },

      updated_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "activities",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  );

  return Activity;
};
