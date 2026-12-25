import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateContact, validateField } from './validateContact.js';

const valid = { name: 'Sam', email: 'sam@example.com', message: 'A message of a sensible length.' };

test('accepts a complete form', () => {
  assert.deepEqual(validateContact(valid), {});
});

test('requires every field, and spaces do not count', () => {
  const expected = { name: 'required', email: 'required', message: 'required' };
  assert.deepEqual(validateContact({ name: '', email: '', message: '' }), expected);
  assert.deepEqual(validateContact({ name: '   ', email: ' ', message: ' \n\t ' }), expected);
});

test('lists problems in the order of the form', () => {
  const errors = validateContact({ message: '', email: '', name: '' });
  assert.deepEqual(Object.keys(errors), ['name', 'email', 'message']);
});

test('name takes 2 to 80 characters, not counting outer spaces', () => {
  assert.equal(validateField('name', 'a'), 'tooShort');
  assert.equal(validateField('name', '  a  '), 'tooShort');
  assert.equal(validateField('name', 'ab'), null);
  assert.equal(validateField('name', 'a'.repeat(80)), null);
  assert.equal(validateField('name', 'a'.repeat(81)), 'tooLong');
});

test('email needs a local part, a domain and a dot', () => {
  for (const value of ['sam', 'sam@', '@example.com', 'sam@example', 'sam @example.com', 'a@b@c.com']) {
    assert.equal(validateField('email', value), 'format', value);
  }
  assert.equal(validateField('email', ' sam.lee+work@mail.example.co '), null);
  assert.equal(validateField('email', `${'a'.repeat(250)}@example.com`), 'format');
});

test('message takes 20 to 2000 characters', () => {
  assert.equal(validateField('message', 'a'.repeat(19)), 'tooShort');
  assert.equal(validateField('message', 'a'.repeat(20)), null);
  assert.equal(validateField('message', 'a'.repeat(2000)), null);
  assert.equal(validateField('message', 'a'.repeat(2001)), 'tooLong');
});
