const pool = require('../config/database');

const getAllOffers = async (req, res) => {
  const client = await pool.connect();

  try {
    const result = await client.query(
      `SELECT * FROM offers
       WHERE created_by = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json({
      success: true,
      data: result.rows
    });
  } catch (error) {
    console.error('Get all offers error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des offres'
    });
  } finally {
    client.release();
  }
};

const createOffer = async (req, res) => {
  const client = await pool.connect();

  try {
    const { type, title, description, status, publishDate, expiryDate, location, department, requirements, author, category, content } = req.body;

    const result = await client.query(
      `INSERT INTO offers (type, title, description, status, publish_date, expiry_date, location, department, requirements, author, category, content, created_by)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
       RETURNING *`,
      [type, title, description, status || 'draft', publishDate, expiryDate, location, department, requirements, author, category, content, req.user.id]
    );

    res.status(201).json({
      success: true,
      message: 'Offre créée avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Create offer error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de l\'offre'
    });
  } finally {
    client.release();
  }
};

const updateOffer = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;
    const { type, title, description, status, publishDate, expiryDate, location, department, requirements, author, category, content, applications } = req.body;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM offers WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Offre non trouvée'
      });
    }

    const result = await client.query(
      `UPDATE offers
       SET type = $1, title = $2, description = $3, status = $4, publish_date = $5,
           expiry_date = $6, location = $7, department = $8, requirements = $9,
           author = $10, category = $11, content = $12, applications = $13
       WHERE id = $14
       RETURNING *`,
      [type, title, description, status, publishDate, expiryDate, location, department, requirements, author, category, content, applications, id]
    );

    res.json({
      success: true,
      message: 'Offre mise à jour avec succès',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Update offer error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la mise à jour de l\'offre'
    });
  } finally {
    client.release();
  }
};

const deleteOffer = async (req, res) => {
  const client = await pool.connect();

  try {
    const { id } = req.params;

    // Verify ownership
    const ownerCheck = await client.query(
      'SELECT id FROM offers WHERE id = $1 AND created_by = $2',
      [id, req.user.id]
    );

    if (ownerCheck.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Offre non trouvée'
      });
    }

    await client.query('DELETE FROM offers WHERE id = $1', [id]);

    res.json({
      success: true,
      message: 'Offre supprimée avec succès'
    });
  } catch (error) {
    console.error('Delete offer error:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la suppression de l\'offre'
    });
  } finally {
    client.release();
  }
};

module.exports = {
  getAllOffers,
  createOffer,
  updateOffer,
  deleteOffer
};
