import test from 'node:test';
import assert from 'node:assert/strict';
import { server } from '../src/app.js';
test('health and version endpoints', async (t) => { await new Promise(r => server.listen(0, r)); t.after(() => server.close()); const b = 'http://localhost:' + server.address().port; assert.equal(await (await fetch(b + '/health')).text(), 'ok'); assert.equal((await (await fetch(b)).json()).app, 'cicd-demo'); });
