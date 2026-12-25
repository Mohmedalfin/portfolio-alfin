import assert from 'node:assert/strict';
import { test } from 'node:test';
import { submitContact } from './contact.js';

test('sends nothing and hands back an address for the mail program', async () => {
  const result = await submitContact(
    { name: ' Sam ', email: 'sam@example.com', message: 'Line one & two?\nSecond line = here.' },
    { to: 'halo@example.com', subject: 'Message from {name}' },
  );
  assert.equal(result.sent, false);
  assert.ok(result.mailto.startsWith('mailto:halo@example.com?subject=Message%20from%20Sam&body='));
  const body = decodeURIComponent(result.mailto.split('&body=')[1]);
  assert.equal(body, 'Line one & two?\r\nSecond line = here.\r\n\r\nSam (sam@example.com)');
});
