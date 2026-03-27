const express = require('express');
const cors = require('cors');
const missionsRouter = require('./routes/missions');
const planetsRouter = require('./routes/planets');
const statsRouter = require('./routes/stats');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/missions', missionsRouter);
app.use('/api/planets', planetsRouter);
app.use('/api/stats', statsRouter);

app.use((err, req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

module.exports = app;
