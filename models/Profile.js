const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Profile = sequelize.define(
    "PROFILE",
    {
      id: {
        type: DataTypes.UUID,
        primaryKey: true,
        allowNull: false,
      },

      role: {
        type: DataTypes.STRING(30),
        defaultValue: "parent",
      },

      first_name: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      last_name: {
        type: DataTypes.TEXT,
      },

      avatar_url: {
        type: DataTypes.TEXT,
      },

      email: {
        type: DataTypes.TEXT,
        unique: true,
      },

      phone: {
        type: DataTypes.STRING(20),
      },

      location: {
        type: DataTypes.TEXT,
      },

      city: {
        type: DataTypes.STRING(100),
      },

      state: {
        type: DataTypes.STRING(100),
      },

      country: {
        type: DataTypes.STRING(100),
      },

      occupation: {
        type: DataTypes.STRING(120),
      },

      bio: {
        type: DataTypes.TEXT,
      },

      is_verified: {
        type: DataTypes.BOOLEAN,
        defaultValue: false,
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
      tableName: "profiles",
      timestamps: true,
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  );

  return Profile;
};
