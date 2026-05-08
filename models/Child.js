const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Child = sequelize.define(
    "CHILD",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      parent_id: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
          model: "profiles",
          key: "id",
        },
        onDelete: "CASCADE",
      },

      first_name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      last_name: {
        type: DataTypes.TEXT,
      },

      gender: {
        type: DataTypes.ENUM("male", "female", "other"),
      },

      dob: {
        type: DataTypes.DATEONLY,
      },

      school: {
        type: DataTypes.TEXT,
      },

      grade: {
        type: DataTypes.TEXT,
      },

      bio: {
        type: DataTypes.TEXT,
      },

      daily_goal_hours: {
        type: DataTypes.DECIMAL(4, 2),
        defaultValue: 2,
      },

      avatar_url: {
        type: DataTypes.TEXT,
      },

      interests: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
      },

      goals: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
      },

      strengths: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
      },

      personality_traits: {
        type: DataTypes.ARRAY(DataTypes.TEXT),
        defaultValue: [],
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
      tableName: "children",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  );

  return Child;
};
