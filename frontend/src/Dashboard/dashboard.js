import React, { useState, useEffect } from "react";
import axios from "axios";

const API_BASE = "http://localhost:5000/api";

const Dashboard = ({ user }) => {
  const [tickets, setTickets] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    closed: 0,
    highPriority: 0,
  });
  const [showModal, setShowModal] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignee: "",
    status: "open",
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [statsRes, ticketsRes] = await Promise.all([
        axios.get(`${API_BASE}/tickets-stats`),
        axios.get(`${API_BASE}/tickets`),
      ]);

      setStats(statsRes.data);
      setTickets(ticketsRes.data);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      alert(
        "Error connecting to server. Make sure backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () => {
    setEditingTicket(null);
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      assignee: user.username,
      status: "open",
    });
    setShowModal(true);
  };

  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    setFormData({
      title: ticket.title,
      description: ticket.description,
      priority: ticket.priority,
      assignee: ticket.assignee,
      status: ticket.status,
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTicket) {
        await axios.put(`${API_BASE}/tickets/${editingTicket.id}`, formData);
      } else {
        await axios.post(`${API_BASE}/tickets`, formData);
      }

      setShowModal(false);
      fetchDashboardData();
    } catch (error) {
      console.error("Error saving ticket:", error);
      alert("Error saving ticket");
    }
  };

  const handleDelete = async (ticketId) => {
    if (window.confirm("Are you sure you want to delete this ticket?")) {
      try {
        await axios.delete(`${API_BASE}/tickets/${ticketId}`);
        fetchDashboardData();
      } catch (error) {
        console.error("Error deleting ticket:", error);
        alert("Error deleting ticket");
      }
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingTicket(null);
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      open: "bg-warning",
      "in-progress": "bg-info",
      closed: "bg-success",
    };
    return statusConfig[status] || "bg-secondary";
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      high: "bg-danger",
      medium: "bg-warning",
      low: "bg-secondary",
    };
    return priorityConfig[priority] || "bg-secondary";
  };

  if (loading) {
    return (
      <div className="container mt-4">
        <div className="d-flex justify-content-center">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="container py-4">
          <div className="row align-items-center">
            <div className="col">
              <h1 className="h3 mb-0">Ticket Dashboard</h1>
              <p className="text-muted mb-0">Welcome back, {user.name}!</p>
            </div>
            <div className="col-auto">
              <button className="btn btn-primary" onClick={handleCreate}>
                <i className="bi bi-plus-circle me-2"></i>
                Create Ticket
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="container mt-4">
        <div className="row g-3">
          <div className="col-md-2 col-6">
            <div className="card stat-card bg-primary text-white">
              <div className="card-body text-center">
                <h3 className="mb-0">{stats.total}</h3>
                <small>Total Tickets</small>
              </div>
            </div>
          </div>
          <div className="col-md-2 col-6">
            <div className="card stat-card bg-warning text-dark">
              <div className="card-body text-center">
                <h3 className="mb-0">{stats.open}</h3>
                <small>Open</small>
              </div>
            </div>
          </div>
          <div className="col-md-2 col-6">
            <div className="card stat-card bg-info text-white">
              <div className="card-body text-center">
                <h3 className="mb-0">{stats.inProgress}</h3>
                <small>In Progress</small>
              </div>
            </div>
          </div>
          <div className="col-md-2 col-6">
            <div className="card stat-card bg-success text-white">
              <div className="card-body text-center">
                <h3 className="mb-0">{stats.closed}</h3>
                <small>Closed</small>
              </div>
            </div>
          </div>
          <div className="col-md-2 col-6">
            <div className="card stat-card bg-danger text-white">
              <div className="card-body text-center">
                <h3 className="mb-0">{stats.highPriority}</h3>
                <small>High Priority</small>
              </div>
            </div>
          </div>
        </div>

        {/* Tickets Table */}
        <div className="card mt-4">
          <div className="card-header">
            <h5 className="card-title mb-0">All Tickets</h5>
          </div>
          <div className="card-body">
            {tickets.length === 0 ? (
              <div className="text-center py-5">
                <h5>No tickets found</h5>
                <p className="text-muted">
                  Create your first ticket to get started
                </p>
                <button className="btn btn-primary" onClick={handleCreate}>
                  Create Ticket
                </button>
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table table-hover">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Assignee</th>
                      <th>Created</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tickets.map((ticket) => (
                      <tr key={ticket.id}>
                        <td>
                          <strong>{ticket.title}</strong>
                        </td>
                        <td>
                          {ticket.description.length > 50
                            ? `${ticket.description.substring(0, 50)}...`
                            : ticket.description}
                        </td>
                        <td>
                          <span
                            className={`badge ${getStatusBadge(ticket.status)}`}
                          >
                            {ticket.status}
                          </span>
                        </td>
                        <td>
                          <span
                            className={`badge ${getPriorityBadge(
                              ticket.priority
                            )}`}
                          >
                            {ticket.priority}
                          </span>
                        </td>
                        <td>{ticket.assignee}</td>
                        <td>
                          {new Date(ticket.createdAt).toLocaleDateString()}
                        </td>
                        <td>
                          <div className="btn-group btn-group-sm">
                            <button
                              className="btn btn-outline-primary"
                              onClick={() => handleEdit(ticket)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-outline-danger"
                              onClick={() => handleDelete(ticket.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Create/Edit Modal */}
      {showModal && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {editingTicket ? "Edit Ticket" : "Create New Ticket"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={closeModal}
                ></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body">
                  <div className="row">
                    <div className="col-md-8">
                      <div className="mb-3">
                        <label className="form-label">Title *</label>
                        <input
                          type="text"
                          className="form-control"
                          name="title"
                          value={formData.title}
                          onChange={handleChange}
                          required
                        />
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="mb-3">
                        <label className="form-label">Priority</label>
                        <select
                          className="form-select"
                          name="priority"
                          value={formData.priority}
                          onChange={handleChange}
                        >
                          <option value="low">Low</option>
                          <option value="medium">Medium</option>
                          <option value="high">High</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Description *</label>
                    <textarea
                      className="form-control"
                      name="description"
                      rows="4"
                      value={formData.description}
                      onChange={handleChange}
                      required
                    ></textarea>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Status</label>
                        <select
                          className="form-select"
                          name="status"
                          value={formData.status}
                          onChange={handleChange}
                        >
                          <option value="open">Open</option>
                          <option value="in-progress">In Progress</option>
                          <option value="closed">Closed</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label">Assignee</label>
                        <input
                          type="text"
                          className="form-control"
                          name="assignee"
                          value={formData.assignee}
                          onChange={handleChange}
                          placeholder="Assign to user..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary">
                    {editingTicket ? "Update Ticket" : "Create Ticket"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
