// models/QType.js

const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const QType = sequelize.define(
    "Q_TYPE",
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

      key: {
        type: DataTypes.TEXT,
        unique: true,
        allowNull: false,
      },

      title: {
        type: DataTypes.TEXT,
        allowNull: false,
      },

      color: {
        type: DataTypes.TEXT,
      },

      icon: {
        type: DataTypes.TEXT,
      },

      created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      tableName: "q_types",
      timestamps: false,
    },
  );

  return QType;
};
