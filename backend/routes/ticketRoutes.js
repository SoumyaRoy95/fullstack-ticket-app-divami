const express = require("express");
const {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
  getTicketStats,
  healthCheck,
} = require("../controllers/ticketController.js");
const {
  validateCreateTicket,
  validateUpdateTicket,
  validateTicketId,
  validateQueryParams,
} = require("../middleware/validation.js");

const router = express.Router();

// Health check
router.get("/health", healthCheck);

// Get all tickets with query validation
router.get("/", validateQueryParams, getTickets);

// Get ticket statistics
router.get("/stats", getTicketStats);

// Get single ticket with ID validation
router.get("/:id", validateTicketId, getTicket);

// Create ticket with validation
router.post("/", validateCreateTicket, createTicket);

// Update ticket with validation
router.put("/:id", validateTicketId, validateUpdateTicket, updateTicket);

// Delete ticket with ID validation
router.delete("/:id", validateTicketId, deleteTicket);

module.exports = router;
