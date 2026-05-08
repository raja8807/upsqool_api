const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const ChildActivity = sequelize.define(
    "CHILD_ACTIVITY",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },
      child_id: {
        type: DataTypes.UUID,
        allowNull: false,
      },
      global_activity_id: {
        type: DataTypes.UUID,
        allowNull: true,
      },
      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },
      date: {
        type: DataTypes.DATE,
      },
      duration_minutes: {
        type: DataTypes.INTEGER,
      },
      score: {
        type: DataTypes.DECIMAL,
        defaultValue: 0,
      },
      tags: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
      },
      icon_name: {
        type: DataTypes.TEXT,
      },
      icon_color: {
        type: DataTypes.TEXT,
      },
      primary_color: {
        type: DataTypes.TEXT,
      },
      start_time: {
        type: DataTypes.TEXT,
      },
      repeat_weekly: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
      },
      repeat_days: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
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
      tableName: "child_activities",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    }
  );

  return ChildActivity;
};
