const express = require('express');
const cors = require('cors');
const healthRouter = require('./routes/health');

function createApp() {
  const app = express();
  const origin = process.env.CORS_ORIGIN || '*';

  app.disable('x-powered-by');
  app.use(cors({ origin }));
  app.use(express.json());

  app.get('/', (_req, res) => {
    res.json({
      service: process.env.SERVICE_NAME || 'backend',
      message: 'API is running',
      health: '/health',
    });
  });

  app.use(healthRouter);

  app.use((_req, res) => {
    res.status(404).json({ error: 'not_found' });
  });

  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'internal_error' });
  });

  return app;
}

module.exports = { createApp };
