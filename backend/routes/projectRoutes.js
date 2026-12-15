const express = require("express");
const router = express.Router();
const Project = require("../models/Project");
const User = require("../models/User");

// CREATE PROJECT
router.post("/", async (req, res) => {
  try {
    const newProject = new Project(req.body);
    const savedProject = await newProject.save();
    res.json(savedProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET ALL PROJECTS
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// SKILL BASED MATCHING
router.get("/match/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);

    const matchedProjects = await Project.find({
      rolesRequired: { $in: user.skills }
    });

    res.json(matchedProjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;