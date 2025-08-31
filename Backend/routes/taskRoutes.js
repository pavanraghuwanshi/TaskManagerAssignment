const express = require("express");
const { AddTask, GetTasks, UpdateTask, DeleteTask } = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/add", protect, AddTask);
router.get("/get", protect, GetTasks);
router.put("/update/:id", protect, UpdateTask);
router.delete("/delete/:id", protect, DeleteTask);

module.exports = router;
