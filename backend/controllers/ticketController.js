const Ticket = require("../models/ticket.js");

// Get all tickets
const getTickets = async (req, res, next) => {
  try {
    const { status, priority, page = 1, limit = 10 } = req.query;
    const filters = { status, priority };

    const tickets = await Ticket.findAll(
      filters,
      parseInt(page),
      parseInt(limit)
    );
    const total = await Ticket.countAll(filters);
    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: tickets,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        totalPages,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get single ticket
const getTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const ticket = await Ticket.findById(id);

    if (!ticket) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found",
      });
    }

    res.json({
      success: true,
      data: ticket,
    });
  } catch (error) {
    next(error);
  }
};

// Create new ticket
const createTicket = async (req, res, next) => {
  try {
    const { title, description, priority, assignee } = req.body;

    const newTicket = await Ticket.create({
      title,
      description,
      priority,
      assignee,
    });

    res.status(201).json({
      success: true,
      data: newTicket,
      message: "Ticket created successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Update ticket
const updateTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status, priority, assignee } = req.body;

    const updatedTicket = await Ticket.update(id, {
      title,
      description,
      status,
      priority,
      assignee,
    });

    if (!updatedTicket) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found",
      });
    }

    res.json({
      success: true,
      data: updatedTicket,
      message: "Ticket updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Delete ticket
const deleteTicket = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deletedTicket = await Ticket.delete(id);

    if (!deletedTicket) {
      return res.status(404).json({
        success: false,
        error: "Ticket not found",
      });
    }

    res.json({
      success: true,
      data: deletedTicket,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Get ticket statistics
const getTicketStats = async (req, res, next) => {
  try {
    const stats = await Ticket.getStats();
    res.json({
      success: true,
      data: stats,
    });
  } catch (error) {
    next(error);
  }
};

// Health check
const healthCheck = async (req, res, next) => {
  try {
    await Ticket.healthCheck();
    res.json({
      success: true,
      message: "API is healthy",
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  deleteTicket,
  getTicketStats,
  healthCheck,
};
