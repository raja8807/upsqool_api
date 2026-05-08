const { Sequelize, DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const db = {};

db.Sequelize = Sequelize;
db.sequelize = sequelize;

/*
|--------------------------------------------------------------------------
| Import Models
|--------------------------------------------------------------------------
*/

db.PROFILE = require("./Profile")(sequelize);

db.CHILD = require("./Child")(sequelize);

db.ACTIVITY = require("./Activity")(sequelize);

db.Q_TYPE = require("./QType")(sequelize);

db.ACTIVITY_Q_TYPE = require("./ActivityQType")(sequelize);

db.CHILD_ACTIVITY = require("./ChildActivity")(sequelize);

db.CHILD_ACTIVITY_Q_TYPE = require("./ChildActivityQType")(sequelize);

/*
|--------------------------------------------------------------------------
| PROFILE <-> CHILD
|--------------------------------------------------------------------------
*/

// Parent -> Children
db.PROFILE.hasMany(db.CHILD, {
  foreignKey: "parent_id",
  as: "children",
  onDelete: "CASCADE",
});

// Child -> Parent
db.CHILD.belongsTo(db.PROFILE, {
  foreignKey: "parent_id",
  as: "parent",
});

/*
|--------------------------------------------------------------------------
| CHILD <-> CHILD_ACTIVITY
|--------------------------------------------------------------------------
*/

db.CHILD.hasMany(db.CHILD_ACTIVITY, {
  foreignKey: "child_id",
  as: "child_activities",
  onDelete: "CASCADE",
});

db.CHILD_ACTIVITY.belongsTo(db.CHILD, {
  foreignKey: "child_id",
  as: "child",
});

/*
|--------------------------------------------------------------------------
| ACTIVITY (Global) <-> CHILD_ACTIVITY
|--------------------------------------------------------------------------
*/

db.ACTIVITY.hasMany(db.CHILD_ACTIVITY, {
  foreignKey: "global_activity_id",
  as: "child_logged_activities",
  onDelete: "SET NULL",
});

db.CHILD_ACTIVITY.belongsTo(db.ACTIVITY, {
  foreignKey: "global_activity_id",
  as: "global_activity",
});

/*
|--------------------------------------------------------------------------
| ACTIVITY <-> Q TYPE
| MANY TO MANY
|--------------------------------------------------------------------------
*/

db.ACTIVITY.belongsToMany(db.Q_TYPE, {
  through: db.ACTIVITY_Q_TYPE,
  foreignKey: "activity_id",
  otherKey: "q_type_id",
  as: "q_types",
});

db.Q_TYPE.belongsToMany(db.ACTIVITY, {
  through: db.ACTIVITY_Q_TYPE,
  foreignKey: "q_type_id",
  otherKey: "activity_id",
  as: "activities",
});

/*
|--------------------------------------------------------------------------
| CHILD_ACTIVITY <-> Q TYPE
| MANY TO MANY
|--------------------------------------------------------------------------
*/

db.CHILD_ACTIVITY.belongsToMany(db.Q_TYPE, {
  through: db.CHILD_ACTIVITY_Q_TYPE,
  foreignKey: "child_activity_id",
  otherKey: "q_type_id",
  as: "q_types",
});

db.Q_TYPE.belongsToMany(db.CHILD_ACTIVITY, {
  through: db.CHILD_ACTIVITY_Q_TYPE,
  foreignKey: "q_type_id",
  otherKey: "child_activity_id",
  as: "child_activities",
});

/*
|--------------------------------------------------------------------------
| DIRECT RELATIONS
|--------------------------------------------------------------------------
*/

// Activity -> ActivityQType
db.ACTIVITY.hasMany(db.ACTIVITY_Q_TYPE, {
  foreignKey: "activity_id",
  as: "activity_q_mappings",
  onDelete: "CASCADE",
});

// ActivityQType -> Activity
db.ACTIVITY_Q_TYPE.belongsTo(db.ACTIVITY, {
  foreignKey: "activity_id",
  as: "activity",
});

// QType -> ActivityQType
db.Q_TYPE.hasMany(db.ACTIVITY_Q_TYPE, {
  foreignKey: "q_type_id",
  as: "activity_q_mappings",
  onDelete: "CASCADE",
});

// ActivityQType -> QType
db.ACTIVITY_Q_TYPE.belongsTo(db.Q_TYPE, {
  foreignKey: "q_type_id",
  as: "q_type",
});

// ChildActivity -> ChildActivityQType
db.CHILD_ACTIVITY.hasMany(db.CHILD_ACTIVITY_Q_TYPE, {
  foreignKey: "child_activity_id",
  as: "child_activity_q_mappings",
  onDelete: "CASCADE",
});

// ChildActivityQType -> ChildActivity
db.CHILD_ACTIVITY_Q_TYPE.belongsTo(db.CHILD_ACTIVITY, {
  foreignKey: "child_activity_id",
  as: "child_activity",
});

// QType -> ChildActivityQType
db.Q_TYPE.hasMany(db.CHILD_ACTIVITY_Q_TYPE, {
  foreignKey: "q_type_id",
  as: "child_activity_q_mappings",
  onDelete: "CASCADE",
});

// ChildActivityQType -> QType
db.CHILD_ACTIVITY_Q_TYPE.belongsTo(db.Q_TYPE, {
  foreignKey: "q_type_id",
  as: "q_type",
});

/*
|--------------------------------------------------------------------------
| Export
|--------------------------------------------------------------------------
*/

module.exports = db;
