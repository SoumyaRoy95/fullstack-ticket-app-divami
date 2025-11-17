const pool = require("../config/db.js");

class Ticket {
  // Get all tickets
  static async findAll() {
    try {
      const result = await pool.query(
        "SELECT * FROM tickets ORDER BY created_at DESC"
      );
      return result.rows;
    } catch (error) {
      throw new Error(`Error fetching tickets: ${error.message}`);
    }
  }

  // Get ticket by ID
  static async findById(id) {
    try {
      const result = await pool.query("SELECT * FROM tickets WHERE id = $1", [
        id,
      ]);
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching ticket: ${error.message}`);
    }
  }

  // Create new ticket
  static async create(ticketData) {
    try {
      const {
        title,
        description,
        priority = "medium",
        assignee = "unassigned",
      } = ticketData;

      const result = await pool.query(
        "INSERT INTO tickets (title, description, priority, assignee) VALUES ($1, $2, $3, $4) RETURNING *",
        [title, description, priority, assignee]
      );

      return result.rows[0];
    } catch (error) {
      throw new Error(`Error creating ticket: ${error.message}`);
    }
  }

  // Update ticket
  static async update(id, updateData) {
    try {
      const { title, description, status, priority, assignee } = updateData;

      const result = await pool.query(
        `UPDATE tickets 
         SET title = COALESCE($1, title), 
             description = COALESCE($2, description), 
             status = COALESCE($3, status), 
             priority = COALESCE($4, priority), 
             assignee = COALESCE($5, assignee),
             updated_at = CURRENT_TIMESTAMP 
         WHERE id = $6 
         RETURNING *`,
        [title, description, status, priority, assignee, id]
      );

      return result.rows[0];
    } catch (error) {
      throw new Error(`Error updating ticket: ${error.message}`);
    }
  }

  // Delete ticket
  static async delete(id) {
    try {
      const result = await pool.query(
        "DELETE FROM tickets WHERE id = $1 RETURNING *",
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw new Error(`Error deleting ticket: ${error.message}`);
    }
  }

  // Get ticket statistics
  static async getStats() {
    try {
      const result = await pool.query(`
        SELECT 
          COUNT(*) as total,
          COUNT(CASE WHEN status = 'open' THEN 1 END) as open,
          COUNT(CASE WHEN status = 'in-progress' THEN 1 END) as in_progress,
          COUNT(CASE WHEN status = 'closed' THEN 1 END) as closed,
          COUNT(CASE WHEN priority = 'high' THEN 1 END) as high_priority
        FROM tickets
      `);

      return result.rows[0];
    } catch (error) {
      throw new Error(`Error fetching statistics: ${error.message}`);
    }
  }

  // Health check
  static async healthCheck() {
    try {
      await pool.query("SELECT 1");
      return true;
    } catch (error) {
      throw new Error(`Database health check failed: ${error.message}`);
    }
  }
}

module.exports = Ticket;
