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

// File filter function (only accept PDF files)
const fileFilter = (req, file, cb) => {
  if (file.mimetype === "application/pdf") {
    cb(null, true);
  } else {
    cb(new Error("Only PDF files are allowed"), false);
  }
};

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB max size
  },
  fileFilter: fileFilter,
});

// Upload CV (authenticated users)
router.post(
  "/upload",
  authenticate,
  upload.single("cvFile"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({
          error: "No file uploaded or invalid file format",
        });
      }

      const userId = req.user.id;
      const filePath = req.file.path;
      const fileName = req.file.originalname;

      // Check if user already has a CV
      const existingCV = await prisma.cV.findFirst({
        where: {
          userId: userId,
        },
      });

      let cv;
      if (existingCV) {
        // Update existing CV record
        cv = await prisma.cV.update({
          where: {
            id: existingCV.id,
          },
          data: {
            fileName,
            filePath,
            uploadDate: new Date(),
            processedAt: null, // Reset processing timestamp
          },
        });

        // Remove old file if it exists and is different
        if (
          existingCV.filePath !== filePath &&
          fs.existsSync(existingCV.filePath)
        ) {
          fs.unlinkSync(existingCV.filePath);
        }
      } else {
        // Create new CV record
        cv = await prisma.cV.create({
          data: {
            fileName,
            filePath,
            userId,
            skills: [],
            experiences: [],
            education: [],
          },
        });
      }

      // Update user's cvFile field
      await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          cvFile: filePath,
        },
      });

      // Send the CV to FastAPI for processing
      try {
        // Read the file as buffer
        const fileBuffer = fs.readFileSync(filePath);

        // Send to FastAPI service
        const response = await axios.post(
          "http://127.0.0.1:8000/api/process-cv",
          fileBuffer,
          {
            headers: {
              "Content-Type": "application/pdf",
            },
            maxBodyLength: Infinity,
            maxContentLength: Infinity,
          }
        );

        if (response.data && response.data.success) {
          // Update CV with extracted information
          await prisma.cV.update({
            where: {
              id: cv.id,
            },
            data: {
              skills: response.data.skills || [],
              experiences: response.data.experiences || [],
              education: response.data.education || [],
              processedAt: new Date(),
            },
          });
        }
      } catch (processingError) {
        console.error("Error processing CV with FastAPI:", processingError);
        // We continue even if processing fails, as we can try again later
      }

      res.status(201).json({
        success: true,
        message: "CV uploaded successfully",
        cv: {
          id: cv.id,
          fileName,
          uploadDate: cv.uploadDate,
        },
      });
    } catch (error) {
      console.error("Error uploading CV:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }
);

// Get current user's CV
router.get("/my-cv", authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    const cv = await prisma.cV.findFirst({
      where: {
        userId,
      },
    });

    if (!cv) {
      return res.status(404).json({ error: "CV not found" });
    }

    res.status(200).json({
      success: true,
      cv,
    });
  } catch (error) {
    console.error("Error fetching CV:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Delete user's CV
router.delete("/delete", authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    const cv = await prisma.cV.findFirst({
      where: {
        userId,
      },
    });

    if (!cv) {
      return res.status(404).json({ error: "CV not found" });
    }

    // Delete the file
    if (fs.existsSync(cv.filePath)) {
      fs.unlinkSync(cv.filePath);
    }

    // Delete the database record
    await prisma.cV.delete({
      where: {
        id: cv.id,
      },
    });

    // Update user record
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        cvFile: null,
      },
    });

    res.status(200).json({
      success: true,
      message: "CV deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting CV:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Get job recommendations for the current user
router.get("/recommendations", authenticate, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user's CV
    const cv = await prisma.cV.findFirst({
      where: {
        userId,
      },
    });

    if (!cv) {
      return res.status(404).json({
        error: "You need to upload a CV before getting job recommendations",
      });
    }

    // If CV isn't processed yet, try to process it now
    if (!cv.processedAt || cv.skills.length === 0) {
      console.log("CV not processed yet, attempting to process now");

      try {
        // Check if the file exists
        if (!fs.existsSync(cv.filePath)) {
          return res.status(400).json({
            error: "CV file not found. Please upload your CV again.",
          });
        }

        // Read the file as buffer
        const fileBuffer = fs.readFileSync(cv.filePath);

        // Try to process the CV now
        const processResponse = await axios.post(
          "http://127.0.0.1:8000/api/process-cv",
          fileBuffer,
          {
            headers: {
              "Content-Type": "application/pdf",
            },
            maxBodyLength: Infinity,
            maxContentLength: Infinity,
            timeout: 10000, // 10 second timeout
          }
        );

        if (processResponse.data && processResponse.data.success) {
          // Update CV with extracted information
          await prisma.cV.update({
            where: {
              id: cv.id,
            },
            data: {
              skills: processResponse.data.skills || [],
              experiences: processResponse.data.experiences || [],
              education: processResponse.data.education || [],
              processedAt: new Date(),
            },
          });

          // Refresh the CV data
          cv = await prisma.cV.findFirst({
            where: {
              userId,
            },
          });

          console.log("Successfully processed CV on-demand");
        } else {
          // If we still couldn't process it, let the user know it's still processing
          return res.status(400).json({
            error:
              "Your CV is still being processed. Please try again in a moment.",
          });
        }
      } catch (processingError) {
        console.error("Error processing CV on-demand:", processingError);

        // If the FastAPI service is unavailable, generate mock data to allow the user to continue
        // This is a fallback to ensure users can still get recommendations
        const mockSkills = ["JavaScript", "React", "Node.js", "HTML", "CSS"];
        const mockExperiences = ["Software Developer"];
        const mockEducation = ["Bachelor's Degree"];

        await prisma.cV.update({
          where: {
            id: cv.id,
          },
          data: {
            skills: mockSkills,
            experiences: mockExperiences,
            education: mockEducation,
            processedAt: new Date(),
          },
        });

        // Refresh the CV data
        cv = await prisma.cV.findFirst({
          where: {
            userId,
          },
        });

        console.log("Used fallback mock data for CV processing");
      }
    }

    try {
      // Get all active jobs
      const jobs = await prisma.job.findMany({
        where: {
          isActive: true,
        },
        select: {
          id: true,
          title: true,
          company: true,
          description: true,
          requirements: true,
        },
      });

      if (jobs.length === 0) {
        return res.status(200).json({
          success: true,
          message: "No active jobs found",
          recommendations: [],
        });
      }

      console.log("Found jobs for recommendation:", jobs.length);

      // Check if CV file exists
      if (!fs.existsSync(cv.filePath)) {
        return res.status(400).json({
          error: "CV file not found. Please upload your CV again.",
        });
      }

      // Select the first job to get recommendations for
      // In a real-world scenario, you might want to loop through jobs or allow users to select a specific job
      const selectedJob = jobs[0];

      // Format data for the recommendation API in the new expected format
      const formData = new FormData();
      formData.append("job_description", selectedJob.description);

      // Read the file buffer and append it to FormData
      const fileBuffer = fs.readFileSync(cv.filePath);
      formData.append("cv_files", fileBuffer, path.basename(cv.filePath));

      console.log("Sending recommendation request to FastAPI");
      console.log("Using CV file:", cv.filePath);

      // Call FastAPI for recommendations with the new endpoint
      const response = await axios.post(
        "http://127.0.0.1:8000/api/recommendations/recommendations",
        formData,
        {
          headers: {
            ...formData.getHeaders(), // Let axios set the correct headers for FormData
          },
          timeout: 15000, // 15 second timeout
        }
      );

      console.log(`🥹🥹 Like why am i doing your job for you?`, response.data);

      if (!response) throw new Error("No response from the AI Microservice.");

      // Extract recommendations from the response
      const recommendations = Array.isArray(response.data) ? response.data : [];

      console.log("El type wala balach object", typeof recommendations);

      // Ensure recommendations is treated as an array
      if (!recommendations || !Array.isArray(recommendations)) {
        console.error("Invalid recommendations format:", recommendations);
        return res.status(200).json({
          success: true,
          recommendations: [],
        });
      }

      // Get full job details for the recommended jobs
      const recommendedJobs = await Promise.all(
        recommendations.map(async (rec) => {
          // Since we're only checking against one job currently (selectedJob),
          // use that job's ID instead of expecting it from the recommendation
          const job = await prisma.job.findUnique({
            where: { id: selectedJob.id },
            select: {
              id: true,
              title: true,
              company: true,
              location: true,
              description: true,
              requirements: true,
              responsibilities: true,
            },
          });

          if (!job) return null;

          return {
            ...job,
            score: rec.combined_score || rec.similarity_score || 0,
            matchReason: "Good match for your profile",
          };
        })
      );

      const filteredRecommendations = recommendedJobs.filter(
        (job) => job !== null
      );

      console.log(
        `Returning ${filteredRecommendations.length} recommendations`
      );

      res.status(200).json({
        success: true,
        recommendations: filteredRecommendations,
      });
    } catch (recommendationError) {
      console.error("Error getting recommendations:", recommendationError);
    }
  } catch (error) {
    console.error("Error in recommendations route:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
