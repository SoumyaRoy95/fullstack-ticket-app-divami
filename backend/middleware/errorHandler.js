const errorHandler = (err, req, res, next) => {
  console.error("Error:", err);

  // PostgreSQL errors
  if (err.code) {
    switch (err.code) {
      case "23505": // unique violation
        return res.status(400).json({
          success: false,
          error: "Duplicate entry found",
        });
      case "23503": // foreign key violation
        return res.status(400).json({
          success: false,
          error: "Referenced resource not found",
        });
      case "23502": // not null violation
        return res.status(400).json({
          success: false,
          error: "Required field is missing",
        });
      case "22P02": // invalid input syntax
        return res.status(400).json({
          success: false,
          error: "Invalid data format",
        });
      default:
        return res.status(500).json({
          success: false,
          error: "Database error occurred",
        });
    }
  }

  // Custom validation errors
  if (err.message && err.message.includes("Validation failed")) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  // Default error
  res.status(500).json({
    success: false,
    error: "Internal server error",
  });
};

module.exports = errorHandler;
