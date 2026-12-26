const { Router } = require('express');

const router = Router();
const startedAt = Date.now();
let healthChecksTotal = 0;

router.get('/health', (_req, res) => {
  healthChecksTotal += 1;
  res.status(200).json({
    status: 'ok',
    service: process.env.SERVICE_NAME || 'backend',
    uptime: Number(process.uptime().toFixed(2)),
    timestamp: new Date().toISOString(),
  });
});

router.get('/ready', (_req, res) => {
  // Place future dependency checks here (db, cache, etc.).
  const ready = Date.now() >= startedAt;
  res.status(ready ? 200 : 503).json({ status: ready ? 'ready' : 'starting' });
});

router.get('/metrics', (_req, res) => {
  const mem = process.memoryUsage();
  const uptime = process.uptime().toFixed(2);
  res.set('Content-Type', 'text/plain; version=0.0.4; charset=utf-8');
  res.status(200).send(
    [
      '# HELP app_uptime_seconds Application uptime in seconds.',
      '# TYPE app_uptime_seconds gauge',
      `app_uptime_seconds ${uptime}`,
      '# HELP app_memory_rss_bytes Resident set size in bytes.',
      '# TYPE app_memory_rss_bytes gauge',
      `app_memory_rss_bytes ${mem.rss}`,
      '# HELP app_health_checks_total Total number of /health requests.',
      '# TYPE app_health_checks_total counter',
      `app_health_checks_total ${healthChecksTotal}`,
      '',
    ].join('\n')
  );
});

module.exports = router;
