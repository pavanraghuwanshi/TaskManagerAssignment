const { Sequelize } = require("sequelize");
const dotenv = require("dotenv");

dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    dialect: "mysql",
    logging: false,
  }
);

const db = {};
db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.User = require("../models/User")(sequelize, Sequelize);
db.Task = require("../models/Task")(sequelize, Sequelize);

db.User.hasMany(db.Task, { foreignKey: "userId", onDelete: "CASCADE" });
db.Task.belongsTo(db.User, { foreignKey: "userId" });

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected successfully! Pavan");
  })
  .catch((err) => {
    console.error("Unable to connect to the database:", err);
  });

module.exports = db;

