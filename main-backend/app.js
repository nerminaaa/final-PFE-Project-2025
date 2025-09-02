// NOTE: This express app is used for prototyping
// In real world scenarios, you would use a more robust framework like NestJS or Fastify

const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// Enable CORS
app.use(cors());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Static file serving for uploads (if needed)
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const prefix = "/api/v1";
app.use(`${prefix}/auth`, require("./routes/auth.route"));
app.use(`${prefix}/user`, require("./routes/user.route"));
app.use(`${prefix}/jobs`, require("./routes/job.route"));
app.use(`${prefix}/cv`, require("./routes/cv.route"));
app.use(`${prefix}/recommendations`, require("./routes/recommendation.route"));
app.use(`${prefix}/admin`, require("./routes/admin.route"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port http://localhost:${PORT}`);
});
