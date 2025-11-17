// Validation for creating a ticket
const validateCreateTicket = (req, res, next) => {
  const { title, description, priority, assignee } = req.body;

  // Check required fields
  if (!title || !description) {
    return res.status(400).json({
      success: false,
      error: "Title and description are required fields",
    });
  }

  // Validate title length
  if (title.length < 3) {
    return res.status(400).json({
      success: false,
      error: "Title must be at least 3 characters long",
    });
  }

  // Validate description length
  if (description.length < 10) {
    return res.status(400).json({
      success: false,
      error: "Description must be at least 10 characters long",
    });
  }

  // Validate priority
  const validPriorities = ["low", "medium", "high"];
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      error: "Priority must be one of: low, medium, high",
    });
  }

  // Validate assignee (if provided)
  if (assignee && assignee.length < 2) {
    return res.status(400).json({
      success: false,
      error: "Assignee name must be at least 2 characters long",
    });
  }

  // Sanitize data
  req.body.title = title.trim();
  req.body.description = description.trim();
  req.body.priority = priority || "medium";
  req.body.assignee = assignee ? assignee.trim() : "unassigned";

  next();
};

// Validation for updating a ticket
const validateUpdateTicket = (req, res, next) => {
  const { title, description, status, priority, assignee } = req.body;

  // Validate title (if provided)
  if (title !== undefined) {
    if (!title || title.length < 3) {
      return res.status(400).json({
        success: false,
        error: "Title must be at least 3 characters long",
      });
    }
    req.body.title = title.trim();
  }

  // Validate description (if provided)
  if (description !== undefined) {
    if (!description || description.length < 10) {
      return res.status(400).json({
        success: false,
        error: "Description must be at least 10 characters long",
      });
    }
    req.body.description = description.trim();
  }

  // Validate status (if provided)
  const validStatuses = ["open", "in-progress", "closed"];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: "Status must be one of: open, in-progress, closed",
    });
  }

  // Validate priority (if provided)
  const validPriorities = ["low", "medium", "high"];
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      error: "Priority must be one of: low, medium, high",
    });
  }

  // Validate assignee (if provided)
  if (assignee !== undefined) {
    if (assignee && assignee.length < 2) {
      return res.status(400).json({
        success: false,
        error: "Assignee name must be at least 2 characters long",
      });
    }
    req.body.assignee = assignee ? assignee.trim() : "unassigned";
  }

  next();
};

// Validation for ticket ID parameter
const validateTicketId = (req, res, next) => {
  const { id } = req.params;

  // Check if ID is a positive integer
  if (!id || !/^\d+$/.test(id) || parseInt(id) <= 0) {
    return res.status(400).json({
      success: false,
      error: "Invalid ticket ID format",
    });
  }

  next();
};

// Validation for query parameters (filters)
const validateQueryParams = (req, res, next) => {
  const { status, priority, page, limit } = req.query;

  // Validate status filter
  const validStatuses = ["open", "in-progress", "closed"];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({
      success: false,
      error: "Status filter must be one of: open, in-progress, closed",
    });
  }

  // Validate priority filter
  const validPriorities = ["low", "medium", "high"];
  if (priority && !validPriorities.includes(priority)) {
    return res.status(400).json({
      success: false,
      error: "Priority filter must be one of: low, medium, high",
    });
  }

  // Validate pagination parameters
  if (page && (!/^\d+$/.test(page) || parseInt(page) <= 0)) {
    return res.status(400).json({
      success: false,
      error: "Page must be a positive integer",
    });
  }

  if (
    limit &&
    (!/^\d+$/.test(limit) || parseInt(limit) <= 0 || parseInt(limit) > 100)
  ) {
    return res.status(400).json({
      success: false,
      error: "Limit must be a positive integer between 1 and 100",
    });
  }

  next();
};

module.exports = {
  validateCreateTicket,
  validateUpdateTicket,
  validateTicketId,
  validateQueryParams,
};
