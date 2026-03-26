const Project = require("../models/Project");

// CREATE PROJECT (Client Only)
exports.createProject = async (req, res) => {
  try {
    // Only client can create project
    if (req.user.role !== "client") {
      return res.status(403).json({ message: "Only clients can post projects" });
    }

    const { title, description, budget } = req.body;

    const newProject = await Project.create({
      title,
      description,
      budget,
      client: req.user.id,
    });

    res.status(201).json({
      message: "Project created successfully",
      project: newProject,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET ALL PROJECTS (Public)
exports.getAllProjects = async (req, res) => {
    try {
      const projects = await Project.find({ status: "open" })
        .populate("client", "name email")
        .sort({ createdAt: -1 });
  
      res.status(200).json({
        count: projects.length,
        projects,
      });
    } catch (error) {
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };