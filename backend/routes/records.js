const express = require('express');
const router = express.Router();
const pool = require('../db');
const multer = require('multer');
const csv = require('csv-parser');
const fs = require('fs');

const upload = multer({ dest: 'uploads/' });

// GET all records
router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM records ORDER BY uploaded_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST upload CSV
router.post('/upload', upload.single('file'), (req, res) => {
  const results = [];
  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on('data', (data) => results.push(data))
    .on('end', async () => {
      try {
        for (const row of results) {
          await pool.query(
            'INSERT INTO records (country, disease, cases, deaths, year) VALUES ($1, $2, $3, $4, $5)',
            [row.country, row.disease, row.cases, row.deaths, row.year]
          );
        }
        fs.unlinkSync(req.file.path);
        res.json({ message: `${results.length} records uploaded successfully` });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    });
});

// GET analytics
router.get('/analytics', async (req, res) => {
  try {
    const totalRecords = await pool.query('SELECT COUNT(*) FROM records');
    const byCountry = await pool.query('SELECT country, SUM(cases) as total_cases FROM records GROUP BY country ORDER BY total_cases DESC LIMIT 10');
    const byDisease = await pool.query('SELECT disease, SUM(cases) as total_cases FROM records GROUP BY disease ORDER BY total_cases DESC');
    const byYear = await pool.query('SELECT year, SUM(cases) as total_cases FROM records GROUP BY year ORDER BY year ASC');

    res.json({
      totalRecords: totalRecords.rows[0].count,
      byCountry: byCountry.rows,
      byDisease: byDisease.rows,
      byYear: byYear.rows
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;