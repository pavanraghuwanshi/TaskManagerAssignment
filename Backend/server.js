const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { sequelize } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
  return res.send("Welcome to the Task Manager Server by pavan");
});

const PORT = process.env.PORT || 9000;

sequelize.sync().then(() => {
  app.listen(PORT, () => console.log(`Server is running...... ${PORT}`));
});
