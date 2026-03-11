const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
const path = require('path');

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Simple Logger - Move to top
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Serve static frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Database connection
const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

// Test connection
pool.connect((err, client, release) => {
  if (err) {
    return console.error('Error acquiring client', err.stack);
  }
  console.log('Connected to PostgreSQL successfully');
  release();
});

// API Routes
app.get('/api/inventory', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM inventory ORDER BY last_updated DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching inventory:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// Dashboard metrics
app.get('/api/stats', async (req, res) => {
  try {
    const totalItems = await pool.query('SELECT COUNT(*) FROM inventory');
    const totalValue = await pool.query('SELECT SUM(CAST(unit_price AS BIGINT) * quantity) FROM inventory');
    const lowStock = await pool.query('SELECT COUNT(*) FROM inventory WHERE quantity < 10 AND quantity > 0');
    const outOfStock = await pool.query('SELECT COUNT(*) FROM inventory WHERE quantity = 0');
    
    res.json({
      totalCount: parseInt(totalItems.rows[0].count),
      totalValue: parseInt(totalValue.rows[0].sum) || 0,
      lowStockCount: parseInt(lowStock.rows[0].count),
      outStockCount: parseInt(outOfStock.rows[0].count)
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// Create item
app.post('/api/inventory', async (req, res) => {
  const { item_code, name, category, quantity, unit_price, supplier } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO inventory (item_code, name, category, quantity, unit_price, supplier) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [item_code, name, category, quantity, unit_price, supplier]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating item:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// Update item
app.put('/api/inventory/:id', async (req, res) => {
  const { id } = req.params;
  const { name, category, quantity, unit_price, supplier } = req.body;
  try {
    const result = await pool.query(
      'UPDATE inventory SET name = $1, category = $2, quantity = $3, unit_price = $4, supplier = $5, last_updated = CURRENT_TIMESTAMP WHERE id = $6 RETURNING *',
      [name, category, quantity, unit_price, supplier, id]
    );
    if (result.rows.length === 0) return res.status(404).json({ error: 'Item not found' });
    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error updating item:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// Delete item
app.delete('/api/inventory/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM inventory WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    console.error('Error deleting item:', err);
    res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 404 JSON Handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(port, () => {
  console.log(`NOVA Vault API running on port ${port}`);
});
