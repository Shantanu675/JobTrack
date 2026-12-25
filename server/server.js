require("dotenv").config();

if (process.env.NODE_ENV !== "production") {
  const dns = require("dns");
  dns.setServers(["1.1.1.1", "1.0.0.1"]);
}

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { rateLimit } = require("express-rate-limit");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const reminderRoutes = require("./routes/reminderRoutes");
const activityRoutes = require("./routes/activityRoutes");
const analyzerRoutes = require("./routes/analyzerRoutes");
const exportRoutes = require("./routes/exportRoutes");

const app = express();

app.use(helmet());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json({ limit: "10kb" }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", limiter);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/analyzer", analyzerRoutes);
app.use("/api/export", exportRoutes);

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "JobTrack API is running",
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`JobTrack server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start JobTrack server:", error.message);
    process.exit(1);
  }
};

startServer();