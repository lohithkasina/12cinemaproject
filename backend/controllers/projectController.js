const Project = require("../models/Project");
const User = require("../models/User");

exports.matchUsersForProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    // Get all actors (or all users if needed)
    const users = await User.find({ role: "Actor" });

    const rankedUsers = users.map(user => {
      let score = 0;

      user.skills.forEach(skill => {
        if (project.requiredSkills.includes(skill)) {
          score++;
        }
      });

      return {
        user,
        matchScore: score
      };
    });

    // Sort by highest score
    rankedUsers.sort((a, b) => b.matchScore - a.matchScore);

    res.json(rankedUsers);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};