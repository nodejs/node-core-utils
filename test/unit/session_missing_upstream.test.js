import { describe, it } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import Session from '../../lib/session.js';

function makeRepoWithoutUpstream() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ncu-nosremote-'));
  const git = (...args) => execFileSync('git', args, { cwd: dir, stdio: 'ignore' });
  git('init', '-q');
  git('config', 'user.email', 'test@example.com');
  git('config', 'user.name', 'Test');
  git('commit', '-q', '--allow-empty', '-m', 'init');
  // Intentionally no `upstream` remote configured.
  return dir;
}

function makeCli(warnings) {
  const noop = () => {};
  return {
    warn: (m) => warnings.push(m),
    log: noop,
    info: noop,
    ok: noop,
    error: noop,
    separator: noop,
    setExitCode: noop,
    startSpinner: noop,
    stopSpinner: noop,
    prompt: async () => false
  };
}

describe('Session missing upstream remote', () => {
  it('throws a helpful error when the upstream remote is unknown', () => {
    const dir = makeRepoWithoutUpstream();
    const warnings = [];
    const cli = makeCli(warnings);
    // argv supplies owner/repo/upstream/branch so warnForMissing() passes and
    // execution reaches the remote-URL lookup that fails for an unknown remote.
    const argv = {
      owner: 'nodejs',
      repo: 'node-core-utils',
      upstream: 'upstream',
      branch: 'main'
    };
    assert.throws(
      () => new Session(cli, dir, undefined, argv),
      /Failed to create new session/
    );
    const joined = warnings.join('\n');
    assert.match(joined, /Could not determine the URL of the remote 'upstream'/);
    assert.match(joined, /git remote add upstream https:\/\/github\.com\/nodejs\/node-core-utils\.git/);
  });
});
