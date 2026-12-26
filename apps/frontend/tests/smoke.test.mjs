import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('frontend scaffold has required files', () => {
  for (const f of ['package.json', 'next.config.js', 'app/page.js', 'app/api/health/route.js']) {
    assert.ok(fs.existsSync(new URL(`../${f}`, import.meta.url)), `missing ${f}`);
  }
});
