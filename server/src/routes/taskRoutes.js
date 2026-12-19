
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

// Project task routes
router.route("/projects/:projectId/tasks")
  .post(protect, createTask)
  .get(protect, getTasks);

// Individual task routes
router.route("/tasks/:id")
  .get(protect, getTaskById)
  .put(protect, updateTask)
  .delete(protect, deleteTask);

module.exports = router;
