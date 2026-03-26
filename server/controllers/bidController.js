const Bid = require("../models/Bid");
const Project = require("../models/Project");

// PLACE A BID (Freelancer Only)
exports.placeBid = async (req, res) => {
  try {
    if (req.user.role !== "freelancer") {
      return res.status(403).json({ message: "Only freelancers can place bids" });
    }

    const { amount, message } = req.body;
    const { projectId } = req.params;

    // Check if project exists and is open
    const project = await Project.findById(projectId);
    if (!project || project.status !== "open") {
      return res.status(400).json({ message: "Project not available for bidding" });
    }

    // Create bid
    const newBid = await Bid.create({
      project: projectId,
      freelancer: req.user.id,
      amount,
      message,
    });

    // Link bid to project
    project.bids.push(newBid._id);
    await project.save();

    res.status(201).json({ message: "Bid placed successfully", bid: newBid });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// GET ALL BIDS FOR A PROJECT (Client Only)
exports.getProjectBids = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await Project.findById(projectId);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }

    if (req.user.role !== "client" || project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to view bids" });
    }

    const bids = await Bid.find({ project: projectId }).populate("freelancer", "name email");

    res.status(200).json({ count: bids.length, bids });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// ACCEPT OR REJECT BID (Client Only)
exports.updateBidStatus = async (req, res) => {
  try {
    const { bidId } = req.params;
    const { status } = req.body; // accepted or rejected

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const bid = await Bid.findById(bidId).populate("project");
    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    if (req.user.role !== "client" || bid.project.client.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized to update this bid" });
    }

    bid.status = status;
    await bid.save();

    // If accepted, update project status
    if (status === "accepted") {
      bid.project.status = "in_progress";
      await bid.project.save();
    }

    res.status(200).json({ message: `Bid ${status} successfully`, bid });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};