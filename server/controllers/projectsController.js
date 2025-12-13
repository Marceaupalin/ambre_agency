const pool = require('../config/database');

const getAllProjects = async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM projects
       WHERE created_by = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get all projects error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des projets'
    });
  } finally {
    client.release();
  }
};

const createProject = async (req, res) => {
  const client = await pool.connect();

  try {
    const { name, clientId, status, priority, startDate, endDate, description, budget, team } = req.body;

    const result = await client.query(
      `INSERT INTO projects (name, client_id, status, priority, start_date, end_date, description, budget, team, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [name, clientId, status || 'proposal', priority || 'medium', startDate, endDate, description, budget, team || [], req.user.id]
    );

    res.status(201).json({
      success: true,
      message: 'Projet créé avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création du projet'
    });
  } finally {
    client.release();
  }
};

const updateProject = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;
    const { name, clientId, status, priority, startDate, endDate, description, budget, progress, team } = req.body;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM projects WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Projet non trouvé'
      });
    }

    const result = await client.query(
      `UPDATE projects
       SET name = $1, client_id = $2, status = $3, priority = $4, start_date = $5,
           end_date = $6, description = $7, budget = $8, progress = $9, team = $10
       WHERE id = $11
       RETURNING *`,
      [name, clientId, status, priority, startDate, endDate, description, budget, progress, team, id]
    );

    res.json({
      success: true,
      message: 'Projet mis à jour avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour du projet'
    });
  } finally {
    client.release();
  }
};

const deleteProject = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM projects WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Projet non trouvé'
      });
    }

    await client.query('DELETE FROM projects WHERE id = $1', [id]);

    res.json({
      success: true,
      message: 'Projet supprimé avec succès'
    });
  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression du projet'
    });
  } finally {
    client.release();
  }
};

module.exports = {
  getAllProjects,
  createProject,
  updateProject,
  deleteProject
};
