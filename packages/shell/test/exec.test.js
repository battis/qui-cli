import assert from 'node:assert/strict';
import test from 'node:test';
import { Shell } from '../dist/index.js';

// Let the test runner keep writing its own messages to these streams.
function capture(t, stream, marker) {
  const write = stream.write.bind(stream);
  const chunks = [];
  t.mock.method(stream, 'write', (chunk, ...args) => {
    if (chunk.toString() !== marker) {
      return write(chunk, ...args);
    }
    chunks.push(marker);
    return true;
  });
  return chunks;
}

test('execAsync streams both channels before resolving', async (t) => {
  Shell.configure({ showCommands: false, silent: false, logging: false });
  const out = capture(t, process.stdout, 'first');
  const err = capture(t, process.stderr, 'second');
  const previous = Shell.getPreviousResult();
  const pending = Shell.execAsync(
    `node -e "process.stdout.write('first'); process.stderr.write('second')"`
  );
  assert.equal(Shell.getPreviousResult(), previous);
  const result = await pending;
  assert.deepEqual(out, ['first']);
  assert.deepEqual(err, ['second']);
  assert.equal(result.stdout, 'first');
  assert.equal(result.stderr, 'second');
  assert.equal(result.code, 0);
  assert.equal(Shell.getPreviousResult(), result);
});

test('silent commands capture output and retain nonzero exit codes', async (t) => {
  Shell.configure({ showCommands: false, silent: true, logging: false });
  const out = capture(t, process.stdout, 'out');
  const err = capture(t, process.stderr, 'err');
  const result = await Shell.execAsync(
    `node -e "process.stdout.write('out'); process.stderr.write('err'); process.exitCode = 7"`
  );
  assert.deepEqual(out, []);
  assert.deepEqual(err, []);
  assert.equal(result.stdout, 'out');
  assert.equal(result.stderr, 'err');
  assert.equal(result.code, 7);
  assert.equal(Shell.getPreviousResult(), result);
});

test('exec still returns its result synchronously', () => {
  Shell.configure({ showCommands: false, silent: true, logging: false });
  const result = Shell.exec(`node -e "process.stdout.write('sync')"`);
  assert.equal(result.stdout, 'sync');
  assert.equal(Shell.getPreviousResult(), result);
});

test('execAsync rejects an empty command without replacing the last result', async () => {
  const previous = Shell.getPreviousResult();
  await assert.rejects(Shell.execAsync(''), /command is required/);
  assert.equal(Shell.getPreviousResult(), previous);
});
