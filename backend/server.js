const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const ticketRoutes = require("./routes/ticketRoutes.js");
const errorHandler = require("./middleware/errorHandler.js");
require("./config/db.js"); // Initialize database connection

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(express.json());
app.use(cors());

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
});

// Routes
app.use("/api/tickets", ticketRoutes);

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🚀 Ticket Management API Server is running!",
    timestamp: new Date().toISOString(),
    endpoints: {
      health: "/api/tickets/health",
      all_tickets: "GET /api/tickets",
      single_ticket: "GET /api/tickets/:id",
      create_ticket: "POST /api/tickets",
      update_ticket: "PUT /api/tickets/:id",
      delete_ticket: "DELETE /api/tickets/:id",
      statistics: "GET /api/tickets/stats",
    },
    documentation: "Check the API documentation for request/response formats",
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Server is healthy ✅",
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// 404 handler for undefined routes - MUST be after all other routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Endpoint not found",
    message: `Route ${req.method} ${req.originalUrl} does not exist on this server`,
    available_endpoints: {
      root: "GET /",
      health: "GET /health",
      tickets: "GET /api/tickets",
      create_ticket: "POST /api/tickets",
      single_ticket: "GET /api/tickets/:id",
      update_ticket: "PUT /api/tickets/:id",
      delete_ticket: "DELETE /api/tickets/:id",
      statistics: "GET /api/tickets/stats",
    },
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const server = app.listen(port, () => {
  console.log(
    `🚀 Server running in ${process.env.NODE_ENV || "development"} mode`
  );
  console.log(`📍 Port: ${port}`);
  console.log(`🌐 URL: http://localhost:${port}`);
  console.log(`🔍 Health check: http://localhost:${port}/health`);
  console.log(`🎫 Tickets API: http://localhost:${port}/api/tickets`);
  console.log("=".repeat(50));
});

// Handle unhandled promise rejections
process.on("unhandledRejection", (err, promise) => {
  console.log("❌ Unhandled Rejection at:", promise, "reason:", err);
  console.log("💤 Shutting down server gracefully...");
  server.close(() => {
    process.exit(1);
  });
});

// Handle graceful shutdown
process.on("SIGTERM", () => {
  console.log("👋 SIGTERM received - shutting down gracefully");
  server.close(() => {
    console.log("💤 Process terminated");
  });
});

module.exports = app;
