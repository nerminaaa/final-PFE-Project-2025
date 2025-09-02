const express = require("express");
const router = express.Router();
const prisma = require("../prisma");
const { authenticate } = require("../middleware/auth.middleware");
const { requireAdmin } = require("../middleware/auth.middleware");

// Get all jobs (public route)
router.get("/", async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      where: {
        isActive: true,
      },
      select: {
        id: true,
        title: true,
        company: true,
        location: true,
        description: true,
        requirements: true,
        responsibilities: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json({
      success: true,
      count: jobs.length,
      jobs,
    });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get a specific job by ID (public route)
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const job = await prisma.job.findUnique({
      where: { id },
      include: {
        createdBy: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    res.status(200).json({
      success: true,
      job,
    });
  } catch (error) {
    console.error("Error fetching job:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Create a new job (admin only)
router.post("/", authenticate, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      company,
      location,
      description,
      requirements,
      responsibilities,
    } = req.body;

    // Basic validation
    if (!title || !company || !description) {
      return res.status(400).json({
        error: "Please provide title, company, and description",
      });
    }

    const newJob = await prisma.job.create({
      data: {
        title,
        company,
        location,
        description,
        requirements: Array.isArray(requirements) ? requirements : [],
        responsibilities: Array.isArray(responsibilities)
          ? responsibilities
          : [],
        createdById: req.user.id,
      },
    });

    res.status(201).json({
      success: true,
      message: "Job created successfully",
      job: newJob,
    });
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Update a job (admin only)
router.put("/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const {
      title,
      company,
      location,
      description,
      requirements,
      responsibilities,
      isActive,
    } = req.body;

    // Check if job exists
    const existingJob = await prisma.job.findUnique({
      where: { id },
    });

    if (!existingJob) {
      return res.status(404).json({ error: "Job not found" });
    }

    // Update job
    const updatedJob = await prisma.job.update({
      where: { id },
      data: {
        title: title || existingJob.title,
        company: company || existingJob.company,
        location: location || existingJob.location,
        description: description || existingJob.description,
        requirements: requirements || existingJob.requirements,
        responsibilities: responsibilities || existingJob.responsibilities,
        isActive: isActive !== undefined ? isActive : existingJob.isActive,
        updatedAt: new Date(),
      },
    });

    res.status(200).json({
      success: true,
      message: "Job updated successfully",
      job: updatedJob,
    });
  } catch (error) {
    console.error("Error updating job:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete a job (admin only)
router.delete("/:id", authenticate, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if job exists
    const existingJob = await prisma.job.findUnique({
      where: { id },
    });

    if (!existingJob) {
      return res.status(404).json({ error: "Job not found" });
    }

    // Delete job
    await prisma.job.delete({
      where: { id },
    });

    res.status(200).json({
      success: true,
      message: "Job deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting job:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
