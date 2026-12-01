const test = require('node:test');
const assert = require('node:assert');
const { suma } = require('./index.js');

test('suma correctamente 2 + 2', () => {
  assert.strictEqual(suma(2, 2), 4);
});
