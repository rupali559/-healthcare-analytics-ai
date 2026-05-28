const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./db');
const recordsRouter = require('./routes/records');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/records', recordsRouter);
app.get('/', (req, res) => res.json({ message: 'Healthcare API running' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));