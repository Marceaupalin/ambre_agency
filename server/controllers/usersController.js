const pool = require('../config/database');

const getAllUsers = async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT u.*,
       COALESCE(json_agg(
         json_build_object(
           'id', i.id,
           'type', i.type,
           'note', i.note,
           'date', i.date
         ) ORDER BY i.date DESC
       ) FILTER (WHERE i.id IS NOT NULL), '[]') as interactions
       FROM crm_users u
       LEFT JOIN interactions i ON u.id = i.user_id
       WHERE u.created_by = $1
       GROUP BY u.id
       ORDER BY u.created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get all users error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des utilisateurs'
    });
  } finally {
    client.release();
  }
};

const createUser = async (req, res) => {
  const client = await pool.connect();

  try {
    const { name, email, company, phone, status, source } = req.body;

    const result = await client.query(
      `INSERT INTO crm_users (name, email, company, phone, status, source, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [name, email, company, phone, status || 'contact', source || 'other', req.user.id]
    );

    const user = result.rows[0];
    user.interactions = [];

    res.status(201).json({
      success: true,
      message: 'Utilisateur créé avec succès',
      data: user
    });
  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de l\'utilisateur'
    });
  } finally {
    client.release();
  }
};

const updateUser = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;
    const { name, email, company, phone, status, source } = req.body;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM crm_users WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    const result = await client.query(
      `UPDATE crm_users
       SET name = $1, email = $2, company = $3, phone = $4, status = $5, source = $6
       WHERE id = $7
       RETURNING *`,
      [name, email, company, phone, status, source, id]
    );

    const user = result.rows[0];

    // Get interactions
    const interactionsResult = await client.query(
      'SELECT * FROM interactions WHERE user_id = $1 ORDER BY date DESC',
      [id]
    );

    user.interactions = interactionsResult.rows;

    res.json({
      success: true,
      message: 'Utilisateur mis à jour avec succès',
      data: user
    });
  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'utilisateur'
    });
  } finally {
    client.release();
  }
};

const deleteUser = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM crm_users WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    await client.query('DELETE FROM crm_users WHERE id = $1', [id]);

    res.json({
      success: true,
      message: 'Utilisateur supprimé avec succès'
    });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de l\'utilisateur'
    });
  } finally {
    client.release();
  }
};

const addInteraction = async (req, res) => {
  const client = await pool.connect();

  try {
    const { userId } = req.params;
    const { type, note } = req.body;

    // Verify user ownership
    const ownerCheck = await client.query(
      'SELECT id FROM crm_users WHERE id = $1 AND created_by = $2',
      [userId, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Utilisateur non trouvé'
      });
    }

    const result = await client.query(
      `INSERT INTO interactions (user_id, type, note, created_by)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [userId, type, note, req.user.id]
    );

    res.status(201).json({
      success: true,
      message: 'Interaction ajoutée avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Add interaction error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de l\'ajout de l\'interaction'
    });
  } finally {
    client.release();
  }
};

module.exports = {
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
  addInteraction
};
