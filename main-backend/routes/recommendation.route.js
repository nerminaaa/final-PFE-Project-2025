const express = require("express");
const router = express.Router();
const prisma = require("../prisma");
const { authenticate } = require("../middleware/auth.middleware");
const axios = require("axios");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const FormData = require("form-data");

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, "../uploads");
    // Create directory if it doesn't exist
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Create unique filename with original extension
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max size
  },
});

// Compare job description against multiple CVs
router.post("/compare-cvs", upload.array("cvFiles", 10), async (req, res) => {
  try {
    const { jobDescription } = req.body;
    const files = req.files;

    if (!jobDescription) {
      return res.status(400).json({
        error: "Job description is required",
      });
    }

    if (!files || files.length === 0) {
      return res.status(400).json({
        error: "No CV files uploaded",
      });
    }

    console.log(`Processing ${files.length} CVs for comparison`);

    try {
      // Create form data for sending to FastAPI
      const formData = new FormData();
      formData.append("job_description", jobDescription);

      // Add all CV files to form data
      files.forEach((file) => {
        formData.append("cv_files", fs.createReadStream(file.path), {
          filename: file.originalname,
          contentType: file.mimetype,
        });
      });

      // Send request to FastAPI service
      const response = await axios.post(
        "http://127.0.0.1:8000/api/recommendations/compare",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
          maxBodyLength: Infinity,
          maxContentLength: Infinity,
          timeout: 60000, // 60 seconds timeout for potentially large operations
        }
      );

      // Clean up temporary files after processing
      files.forEach((file) => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });

      res.status(200).json({
        success: true,
        rankings: response.data,
      });
    } catch (processingError) {
      console.error(
        "Error processing CVs with recommendation service:",
        processingError
      );

      // Clean up temporary files on error
      files.forEach((file) => {
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      });

      return res.status(500).json({
        error: "Failed to process CVs",
        message: processingError.message,
      });
    }
  } catch (error) {
    console.error("Error in CV comparison route:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get recommendation for a job using all CVs in the system
router.post("/job-candidates", authenticate, async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({
        error: "Job ID is required",
      });
    }

    // Get the job
    const job = await prisma.job.findUnique({
      where: {
        id: jobId,
      },
    });

    if (!job) {
      return res.status(404).json({
        error: "Job not found",
      });
    }

    // Get all CVs from the database
    const cvs = await prisma.cV.findMany({
      select: {
        id: true,
        fileName: true,
        filePath: true,
        userId: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });

    if (cvs.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No CVs found in the system",
        rankings: [],
      });
    }

    try {
      // Create form data for sending to FastAPI
      const formData = new FormData();
      formData.append("job_description", job.description);

      // Add all CV files to form data
      for (const cv of cvs) {
        if (fs.existsSync(cv.filePath)) {
          formData.append("cv_files", fs.createReadStream(cv.filePath), {
            filename: cv.fileName,
            contentType: "application/pdf",
          });
        }
      }

      // Send request to FastAPI service
      const response = await axios.post(
        "http://127.0.0.1:8000/api/recommendations/compare",
        formData,
        {
          headers: {
            ...formData.getHeaders(),
          },
          maxBodyLength: Infinity,
          maxContentLength: Infinity,
          timeout: 60000, // 60 seconds timeout for potentially large operations
        }
      );

      // Map the rankings to include user information
      const rankings = response.data.map((rank) => {
        // Find the CV by filename
        const cv = cvs.find((c) => c.fileName === rank.cv_filename);

        if (cv) {
          return {
            ...rank,
            user: cv.user,
          };
        }

        return rank;
      });

      res.status(200).json({
        success: true,
        rankings,
      });
    } catch (processingError) {
      console.error(
        "Error processing CVs with recommendation service:",
        processingError
      );
      return res.status(500).json({
        error: "Failed to process CVs",
        message: processingError.message,
      });
    }
  } catch (error) {
    console.error("Error in job candidates route:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
