import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/database";
import authRoutes from "./routes/auth.routes";
import sweetRoutes from "./routes/sweet.routes";


dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/auth", authRoutes); // ✅ ADD THIS
app.use("/api/sweets", sweetRoutes);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    timestamp: new Date().toISOString(),
    service: "Sweet Shop API",
  });
});

// Database connection test endpoint
app.get("/db-health", async (req, res) => {
  try {
    await sequelize.authenticate();
    res.status(200).json({
      status: "OK",
      database: "Connected successfully",
    });
  } catch (error) {
    res.status(500).json({
      status: "ERROR",
      database: "Connection failed",
      error: (error as Error).message,
    });
  }
});

// Start server
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Database connected successfully");

    await sequelize.sync();
    console.log("✅ Database synced");

    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Unable to start server:", error);
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== "test") {
  startServer();
}

export default app;
