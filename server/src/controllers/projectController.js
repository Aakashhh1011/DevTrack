
const Project = require("../models/Project");
const mongoose = require("mongoose");
const Task = require("../models/Task");

// Create project
const createProject = async (req, res) => {
  try {
    const { title, description, status, priority, deadline } = req.body;

    if (!title || typeof title !== "string" || title.trim().length < 2) {
      return res.status(400).json({
        success: false,
        message: "Project title must contain at least 2 characters"
      });
    }

    if (title.trim().length > 100) {
      return res.status(400).json({
        success: false,
        message: "Project title cannot exceed 100 characters"
      });
    }

    const allowedStatuses = ["planning", "active", "completed", "on-hold"];
    const allowedPriorities = ["low", "medium", "high"];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project status"
      });
    }

    if (priority && !allowedPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project priority"
      });
    }

    if (deadline && isNaN(Date.parse(deadline))) {
      return res.status(400).json({
        success: false,
        message: "Invalid project deadline"
      });
    }

    const project = await Project.create({
      title: title.trim(),
      description,
      status,
      priority,
      deadline: deadline || null,
      owner: req.user._id
    });

    return res.status(201).json({
      success: true,
      message: "Project created successfully",
      project
    });

  } catch (error) {
    console.error("Create project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create project"
    });
  }
};

// Get all projects belonging to logged-in user
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      owner: req.user._id
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: projects.length,
      projects
    });

  } catch (error) {
    console.error("Get projects error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch projects"
    });
  }
};

// Get single project
const getProjectById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID"
      });
    }

    const project = await Project.findOne({
      _id: id,
      owner: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    return res.status(200).json({
      success: true,
      project
    });

  } catch (error) {
    console.error("Get project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch project"
    });
  }
};

// Update project
const updateProject = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, deadline } = req.body;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID"
      });
    }

    const allowedStatuses = ["planning", "active", "completed", "on-hold"];
    const allowedPriorities = ["low", "medium", "high"];

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || title.trim().length < 2 || title.trim().length > 100) {
        return res.status(400).json({
          success: false,
          message: "Title must contain 2 to 100 characters"
        });
      }

      updates.title = title.trim();
    }

    if (description !== undefined) {
      if (typeof description !== "string" || description.length > 1000) {
        return res.status(400).json({
          success: false,
          message: "Description must be a string of at most 1000 characters"
        });
      }

      updates.description = description.trim();
    }

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project status"
        });
      }

      updates.status = status;
    }

    if (priority !== undefined) {
      if (!allowedPriorities.includes(priority)) {
        return res.status(400).json({
          success: false,
          message: "Invalid project priority"
        });
      }

      updates.priority = priority;
    }

    if (deadline !== undefined) {
      if (deadline !== null && (typeof deadline !== "string" || isNaN(Date.parse(deadline)))) {
        return res.status(400).json({
          success: false,
          message: "Invalid project deadline"
        });
      }

      updates.deadline = deadline || null;
    }

    const project = await Project.findOneAndUpdate(
      {
        _id: id,
        owner: req.user._id
      },
      updates,
      {
        new: true,
        runValidators: true
      }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Project updated successfully",
      project
    });

  } catch (error) {
    console.error("Update project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update project"
    });
  }
};

// Delete project

const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid project ID"
      });
    }

    const project = await Project.findOne({
      _id: id,
      owner: req.user._id
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found"
      });
    }

    // Delete tasks belonging to this project.
    await Task.deleteMany({ project: project._id });

    await Project.deleteOne({ _id: project._id });

    return res.status(200).json({
      success: true,
      message: "Project and its tasks deleted successfully"
    });

  } catch (error) {
    console.error("Delete project error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to delete project"
    });
  }
};


module.exports = {
  createProject,
  getProjects,
  getProjectById,
  updateProject,
  deleteProject
};
