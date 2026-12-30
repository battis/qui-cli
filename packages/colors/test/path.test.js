import assert from 'node:assert/strict';
import test from 'node:test';
import { Colors } from '../dist/index.js';

test('Colors.path preserves the original path', () => {
  for (const path of [
    '/foo',
    '/',
    'foo',
    './foo',
    '../dir/foo',
    'dir/foo/',
    'C:\\dir\\foo',
    'https://example.org/foo'
  ]) {
    assert.equal(Colors.path(path), Colors.url(path), path);
  }
});

test('Colors.path highlights only the filename', () => {
  const mark = (name) => `[${name}]`;
  assert.equal(Colors.path('/foo', mark), Colors.url('/[foo]'));
  assert.equal(Colors.path('foo/foo', mark), Colors.url('foo/[foo]'));
  assert.equal(Colors.path('dir/foo/', mark), Colors.url('dir/[foo]/'));
  assert.equal(Colors.path('/', mark), Colors.url('/'));
});
