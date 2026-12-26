const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const { createApp } = require('../src/app');

function listen(app) {
  return new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, url: `http://127.0.0.1:${port}` });
    });
  });
}

test('GET /health returns ok', async () => {
  const { server, url } = await listen(createApp());
  try {
    const res = await fetch(`${url}/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(typeof body.uptime, 'number');
  } finally {
    server.close();
  }
});

test('GET /ready returns ready', async () => {
  const { server, url } = await listen(createApp());
  try {
    const res = await fetch(`${url}/ready`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.status, 'ready');
  } finally {
    server.close();
  }
});

test('GET /metrics returns Prometheus text format', async () => {
  const { server, url } = await listen(createApp());
  try {
    const res = await fetch(`${url}/metrics`);
    const body = await res.text();
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/plain/);
    assert.match(body, /app_uptime_seconds/);
    assert.match(body, /app_health_checks_total/);
  } finally {
    server.close();
  }
});
