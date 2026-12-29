import test from 'node:test';import assert from 'node:assert/strict';import {redact} from '../src/redact.js';test('redacts email and PAN',()=>assert.deepEqual(redact('a@example.com ABCDE1234F'),{text:'[EMAIL] [PAN]',count:2}));test('preserves ordinary text',()=>assert.deepEqual(redact('Hello world'),{text:'Hello world',count:0}));
test('redacts valid IPv4 without changing version numbers',()=>assert.deepEqual(redact('127.0.0.1 999.1.2.3'),{text:'[IP] 999.1.2.3',count:1}));

test('redacts compact and grouped twelve-digit IDs', () => {
  for (const id of ['123456789012', '1234 5678 9012', '1234-5678-9012']) {
    assert.deepEqual(redact('ID: ' + id), {text: 'ID: [CARD_OR_ID]', count: 1});
  }
});
test('keeps country-prefixed phones and short references distinct', () => {
  assert.deepEqual(redact('+91 9876543210, 12345678901'), {text: '[PHONE], 12345678901', count: 1});
});
