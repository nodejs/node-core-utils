import { describe, it } from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

import ReleasePromotion, { parseWorktreeList } from '../../lib/promote_release.js';
import { updateNodeVersionForNextRelease } from '../../lib/release/utils.js';

const today = new Date().toISOString().slice(0, 10);

function releasePromotion() {
  const errors = [];
  const release = Object.assign(Object.create(ReleasePromotion.prototype), {
    gpgSign: [],
    cli: {
      error: (message) => errors.push(message),
      warn: () => {},
      info: () => {},
      separator: () => {},
      prompt: async() => false
    }
  });
  return { release, errors };
}

describe('promote_release: validateReleaseCommit', () => {
  it('parses an Alpha release commit', async() => {
    const { release } = releasePromotion();
    assert.deepStrictEqual(
      await release.validateReleaseCommit(`${today}, Version 27.0.0-alpha.0.0.0 (Alpha)`),
      {
        date: today,
        version: '27.0.0-alpha.0.0.0',
        stagingBranch: 'v27.x-staging',
        versionComponents: { major: 27, minor: 0, patch: 0 },
        alphaVersionComponents: { major: 0, minor: 0, patch: 0 },
        isAlpha: true
      }
    );
  });

  it('parses Current and LTS release commits', async() => {
    const { release } = releasePromotion();
    const current = await release.validateReleaseCommit(`${today}, Version 26.12.1 (Current)`);
    assert.strictEqual(current.version, '26.12.1');
    assert.strictEqual(current.alphaVersionComponents, null);
    assert.strictEqual(current.isAlpha, undefined);
    assert.strictEqual(current.isLTS, undefined);

    const lts = await release.validateReleaseCommit(`${today}, Version 24.11.0 'Krypton' (LTS)`);
    assert.strictEqual(lts.version, '24.11.0');
    assert.strictEqual(lts.isAlpha, undefined);
    assert.strictEqual(lts.isLTS, true);
    assert.strictEqual(lts.ltsCodename, 'Krypton');
  });

  it('rejects mismatched Alpha versions and release types', async() => {
    for (const title of [
      `${today}, Version 27.0.0 (Alpha)`,
      `${today}, Version 27.0.0-alpha.1 (Alpha)`,
      `${today}, Version 27.0.0-alpha.0.0.0 (Current)`,
      `${today}, Version 27.0.0-alpha.0.0.0 'Krypton' (LTS)`
    ]) {
      const { release, errors } = releasePromotion();
      await assert.rejects(release.validateReleaseCommit(title), /Aborted/, title);
      assert.strictEqual(errors.length, 1, title);
    }
  });
});

describe('promote_release: updateNodeVersionForNextRelease', () => {
  const header = (patch, isRelease, alphaPatch) => [
    '#define NODE_MAJOR_VERSION 27',
    '#define NODE_MINOR_VERSION 0',
    `#define NODE_PATCH_VERSION ${patch}`,
    '',
    `#define NODE_VERSION_IS_RELEASE ${isRelease}`,
    '',
    '#define NODE_ALPHA_MAJOR_VERSION 1',
    '#define NODE_ALPHA_MINOR_VERSION 0',
    `#define NODE_ALPHA_PATCH_VERSION ${alphaPatch}`,
    ''
  ].join('\n');

  it('bumps NODE_ALPHA_PATCH_VERSION for Alpha releases', () => {
    assert.strictEqual(
      updateNodeVersionForNextRelease(header(0, 1, 9), {
        versionComponents: { major: 27, minor: 0, patch: 0 },
        alphaVersionComponents: { major: 1, minor: 0, patch: 9 }
      }),
      header(0, 0, 10)
    );
  });

  it('bumps NODE_PATCH_VERSION for other releases', () => {
    const current = [
      '#define NODE_MAJOR_VERSION 26',
      '#define NODE_MINOR_VERSION 12',
      '#define NODE_PATCH_VERSION 9',
      '',
      '#define NODE_VERSION_IS_RELEASE 1',
      ''
    ].join('\n');
    assert.strictEqual(
      updateNodeVersionForNextRelease(current, {
        versionComponents: { major: 26, minor: 12, patch: 9 }
      }),
      current
        .replace('NODE_PATCH_VERSION 9', 'NODE_PATCH_VERSION 10')
        .replace('NODE_VERSION_IS_RELEASE 1', 'NODE_VERSION_IS_RELEASE 0')
    );
  });
});

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

function nodeVersionH(major, isRelease, alpha) {
  return [
    `#define NODE_MAJOR_VERSION ${major}`,
    '#define NODE_MINOR_VERSION 0',
    '#define NODE_PATCH_VERSION 0',
    '',
    `#define NODE_VERSION_IS_RELEASE ${isRelease}`,
    '',
    ...(alpha
      ? [
          `#define NODE_ALPHA_MAJOR_VERSION ${alpha[0]}`,
          `#define NODE_ALPHA_MINOR_VERSION ${alpha[1]}`,
          `#define NODE_ALPHA_PATCH_VERSION ${alpha[2]}`,
          ''
        ]
      : []),
    '#ifndef NODE_STRINGIFY',
    ''
  ].join('\n');
}

function repository(t, releaseTitle, releaseNodeVersionH) {
  const previous = process.cwd();
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'ncu-promote-release-'));
  t.after(() => {
    process.chdir(previous);
    fs.rmSync(directory, { recursive: true, force: true });
  });
  process.chdir(directory);
  git('init', '-b', 'main');
  git('config', 'user.name', 'Test User');
  git('config', 'user.email', 'test@example.com');
  git('config', 'commit.gpgsign', 'false');
  git('config', 'core.hooksPath', path.join(directory, 'no-hooks'));
  fs.mkdirSync('src');
  fs.writeFileSync('src/node_version.h', nodeVersionH(27, 0, [0, 0, 0]));
  fs.writeFileSync('CHANGELOG.md', '# Changelog\n');
  git('add', '.');
  git('commit', '-m', 'Initial commit');
  git('checkout', '-b', 'v27.x');
  fs.writeFileSync('src/node_version.h', releaseNodeVersionH);
  fs.writeFileSync('CHANGELOG.md', `# Changelog\n\n${releaseTitle}\n`);
  git('commit', '-am', releaseTitle);
  const releaseCommitSha = git('rev-parse', 'HEAD');
  git('checkout', 'main');
  return releaseCommitSha;
}

describe('promote_release: cherryPickReleaseCommit', { concurrency: false }, () => {
  const keepsNodeVersionH = async(t, version, releaseInfo, header) => {
    const title = `${today}, Version ${version} ${releaseInfo}`;
    const sha = repository(t, title, header);
    const { release } = releasePromotion();
    await release.cherryPickReleaseCommit(sha, {
      version, versionComponents: { major: 27, minor: 0, patch: 0 }
    });
    assert.strictEqual(git('log', '-1', '--format=%s'), title);
    assert.strictEqual(git('show', '--format=', '--name-only', 'HEAD'), 'CHANGELOG.md');
    assert.strictEqual(
      fs.readFileSync('src/node_version.h', 'utf8'), nodeVersionH(27, 0, [0, 0, 0]));
  };

  it('keeps node_version.h of the default branch for Alpha releases', (t) =>
    keepsNodeVersionH(t, '27.0.0-alpha.1.0.0', '(Alpha)', nodeVersionH(27, 1, [1, 0, 0])));

  it('keeps node_version.h of the default branch for the major release', (t) =>
    keepsNodeVersionH(t, '27.0.0', '(Current)', nodeVersionH(27, 1)));

  it('moves the default branch to the next major after the first Alpha release', async(t) => {
    const title = `${today}, Version 27.0.0-alpha.0.0.0 (Alpha)`;
    const sha = repository(t, title, nodeVersionH(27, 1, [0, 0, 0]));
    const { release } = releasePromotion();
    await release.cherryPickReleaseCommit(sha, {
      version: '27.0.0-alpha.0.0.0', versionComponents: { major: 27, minor: 0, patch: 0 }
    });
    assert.strictEqual(git('log', '-1', '--format=%s'), title);
    assert.strictEqual(
      git('show', '--format=', '--name-only', 'HEAD'), 'CHANGELOG.md\nsrc/node_version.h');
    assert.strictEqual(
      fs.readFileSync('src/node_version.h', 'utf8'), nodeVersionH(28, 0, [0, 0, 0]));
  });
});

describe('promote_release: parseWorktreeList', () => {
  it('parses standard, bare, detached, locked, and prunable entries', () => {
    const output = [
      'worktree /repo/bare.git',
      'bare',
      '',
      'worktree /repo/my main worktree',
      'HEAD 1111111111111111111111111111111111111111',
      'branch refs/heads/main',
      'locked reason here',
      '',
      'worktree /repo/detached',
      'HEAD 2222222222222222222222222222222222222222',
      'detached',
      '',
      'worktree /repo/gone',
      'HEAD 3333333333333333333333333333333333333333',
      'branch refs/heads/old',
      'prunable gitdir file points to non-existent location',
      ''
    ].join('\r\n');

    assert.deepStrictEqual(parseWorktreeList(output), [
      { path: '/repo/bare.git', bare: true },
      { path: '/repo/my main worktree', branch: 'refs/heads/main', locked: true },
      { path: '/repo/detached', detached: true },
      { path: '/repo/gone', branch: 'refs/heads/old', prunable: true }
    ]);
  });
});

function gitIn(cwd, ...args) {
  return execFileSync('git', args, {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe']
  }).trim();
}

function worktreeRepository(t, releaseTitle) {
  const previous = process.cwd();
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'ncu-promote-worktree-'));
  const mainDir = path.join(root, 'node-main');
  const releaseDir = path.join(root, 'node-v27.x');

  t.after(() => {
    process.chdir(previous);
    fs.rmSync(root, { recursive: true, force: true });
  });

  fs.mkdirSync(mainDir);
  gitIn(mainDir, 'init', '-b', 'main');
  gitIn(mainDir, 'config', 'user.name', 'Test User');
  gitIn(mainDir, 'config', 'user.email', 'test@example.com');
  gitIn(mainDir, 'config', 'commit.gpgsign', 'false');
  gitIn(mainDir, 'config', 'core.autocrlf', 'false');
  gitIn(mainDir, 'config', 'core.hooksPath', path.join(root, 'no-hooks'));
  fs.mkdirSync(path.join(mainDir, 'src'));
  fs.writeFileSync(path.join(mainDir, 'src', 'node_version.h'), nodeVersionH(27, 0, [0, 0, 0]));
  fs.writeFileSync(path.join(mainDir, 'CHANGELOG.md'), '# Changelog\n');
  gitIn(mainDir, 'add', '.');
  gitIn(mainDir, 'commit', '-m', 'Initial commit');

  gitIn(mainDir, 'worktree', 'add', '-b', 'v27.x', releaseDir, 'main');
  fs.writeFileSync(path.join(releaseDir, 'src', 'node_version.h'), nodeVersionH(27, 1));
  fs.writeFileSync(path.join(releaseDir, 'CHANGELOG.md'), `# Changelog\n\n${releaseTitle}\n`);
  gitIn(releaseDir, 'commit', '-am', releaseTitle);
  const releaseCommitSha = gitIn(releaseDir, 'rev-parse', 'HEAD');

  return {
    root,
    mainDir: fs.realpathSync.native(mainDir),
    releaseDir: fs.realpathSync.native(releaseDir),
    releaseCommitSha
  };
}

describe('promote_release: worktree support', { concurrency: false }, () => {
  it('switches to default branch worktree during promote and restores cwd', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir, releaseDir, releaseCommitSha } = worktreeRepository(t, title);
    process.chdir(releaseDir);

    const prompts = [];
    let resetDir = null;
    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = releaseDir;
    release.config = { upstream: 'upstream' };
    release.cli.ok = () => {};
    release.cli.prompt = async(question) => {
      prompts.push(question);
      return true;
    };
    release.tryResetBranch = async() => {
      resetDir = fs.realpathSync.native(process.cwd());
    };
    release.pushToRemote = async() => {};
    release.promoteAndSignRelease = async() => {};

    await release.promote([{
      releaseCommitSha,
      version: '27.0.0',
      versionComponents: { major: 27, minor: 0, patch: 0 },
      workingOnNewReleaseCommit: releaseCommitSha,
      tipOfStagingBranch: releaseCommitSha,
      date: today,
      isAlpha: false,
      isLTS: false,
      releaseTitle: `${title}, @tester`
    }]);

    assert.strictEqual(resetDir, mainDir);
    assert.strictEqual(fs.realpathSync.native(process.cwd()), releaseDir);
    assert.strictEqual(release.dir, releaseDir);
    assert.ok(prompts.some((q) => q.includes('already checked out in worktree')));
    assert.strictEqual(gitIn(mainDir, 'log', '-1', '--format=%s'), title);
    assert.strictEqual(
      fs.readFileSync(path.join(mainDir, 'src', 'node_version.h'), 'utf8'),
      nodeVersionH(27, 0, [0, 0, 0])
    );
  });

  it('aborts without switching when user declines switching worktrees', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir, releaseDir } = worktreeRepository(t, title);
    process.chdir(releaseDir);

    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = releaseDir;
    release.cli.prompt = async() => false;
    release.tryResetBranch = async() => {
      assert.fail('tryResetBranch should not be called');
    };

    await assert.rejects(release.checkoutDefaultBranch(), /Aborted/);
    assert.strictEqual(fs.realpathSync.native(process.cwd()), releaseDir);
    assert.strictEqual(gitIn(mainDir, 'log', '-1', '--format=%s'), 'Initial commit');
  });

  it('aborts when target worktree has uncommitted changes and user declines stashing', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir, releaseDir } = worktreeRepository(t, title);
    fs.writeFileSync(path.join(mainDir, 'wip.txt'), 'in progress\n');
    process.chdir(releaseDir);

    const prompts = [];
    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = releaseDir;
    release.cli.prompt = async(question, opts) => {
      prompts.push({ question, opts });
      return prompts.length === 1;
    };
    release.tryResetBranch = async() => {
      assert.fail('tryResetBranch should not be called');
    };

    await assert.rejects(release.checkoutDefaultBranch(), /Aborted/);
    assert.strictEqual(prompts.length, 2);
    assert.strictEqual(prompts[1].opts?.defaultAnswer, false);
    assert.strictEqual(fs.realpathSync.native(process.cwd()), releaseDir);
    assert.strictEqual(fs.readFileSync(path.join(mainDir, 'wip.txt'), 'utf8'), 'in progress\n');
  });

  it('stashes and restores dirty target worktree changes even on failure', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir, releaseDir, releaseCommitSha } = worktreeRepository(t, title);
    fs.writeFileSync(path.join(mainDir, 'wip.txt'), 'untracked work\n');
    process.chdir(releaseDir);

    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = releaseDir;
    release.config = { upstream: 'upstream' };
    release.cli.prompt = async() => true;
    release.tryResetBranch = async() => {
      assert.strictEqual(fs.existsSync(path.join(mainDir, 'wip.txt')), false);
    };
    release.pushToRemote = async() => {
      throw new Error('push aborted');
    };

    await assert.rejects(release.promote([{
      releaseCommitSha,
      version: '27.0.0',
      versionComponents: { major: 27, minor: 0, patch: 0 },
      workingOnNewReleaseCommit: releaseCommitSha,
      tipOfStagingBranch: releaseCommitSha,
      date: today,
      isAlpha: false,
      isLTS: false,
      releaseTitle: `${title}, @tester`
    }]), /push aborted/);

    assert.strictEqual(fs.realpathSync.native(process.cwd()), releaseDir);
    assert.strictEqual(release.dir, releaseDir);
    assert.strictEqual(fs.readFileSync(path.join(mainDir, 'wip.txt'), 'utf8'), 'untracked work\n');
    assert.strictEqual(gitIn(mainDir, 'log', '-1', '--format=%s'), title);
  });

  it('stashes and pops target worktree changes even with a pre-existing stash', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir, releaseDir, releaseCommitSha } = worktreeRepository(t, title);

    // Simulate wrapStash() having already stashed changes in the starting worktree.
    fs.writeFileSync(path.join(releaseDir, 'starting-wip.txt'), 'starting work\n');
    gitIn(releaseDir, 'stash', '--include-untracked');
    const preExistingStashSha = gitIn(releaseDir, 'stash', 'list', '-1', '--format=%H');
    assert.ok(preExistingStashSha);

    fs.writeFileSync(path.join(mainDir, 'main-wip.txt'), 'main work\n');
    process.chdir(releaseDir);

    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = releaseDir;
    release.config = { upstream: 'upstream' };
    release.cli.ok = () => {};
    release.cli.prompt = async() => true;
    release.tryResetBranch = async() => {
      assert.strictEqual(fs.existsSync(path.join(mainDir, 'main-wip.txt')), false);
    };
    release.pushToRemote = async() => {};
    release.promoteAndSignRelease = async() => {};

    await release.promote([{
      releaseCommitSha,
      version: '27.0.0',
      versionComponents: { major: 27, minor: 0, patch: 0 },
      workingOnNewReleaseCommit: releaseCommitSha,
      tipOfStagingBranch: releaseCommitSha,
      date: today,
      isAlpha: false,
      isLTS: false,
      releaseTitle: `${title}, @tester`
    }]);

    assert.strictEqual(fs.realpathSync.native(process.cwd()), releaseDir);
    assert.strictEqual(fs.readFileSync(path.join(mainDir, 'main-wip.txt'), 'utf8'), 'main work\n');
    assert.strictEqual(
      gitIn(releaseDir, 'stash', 'list', '-1', '--format=%H'),
      preExistingStashSha
    );
    assert.strictEqual(gitIn(mainDir, 'log', '-1', '--format=%s'), title);
  });

  it('uses normal git checkout when default branch is not in another worktree', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir } = worktreeRepository(t, title);
    // Detach mainDir and switch to another branch so main is free to check out directly.
    gitIn(mainDir, 'checkout', '-b', 'scratch');
    process.chdir(mainDir);

    let prompted = false;
    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = mainDir;
    release.cli.prompt = async() => {
      prompted = true;
      return true;
    };
    release.tryResetBranch = async() => {};

    const branch = await release.checkoutDefaultBranch();
    assert.strictEqual(branch, 'main');
    assert.strictEqual(prompted, false);
    assert.strictEqual(gitIn(mainDir, 'rev-parse', '--abbrev-ref', 'HEAD'), 'main');
  });

  it('does not prompt when already in the default branch worktree', async(t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { mainDir } = worktreeRepository(t, title);
    process.chdir(mainDir);

    let prompted = false;
    const { release } = releasePromotion();
    release.defaultBranch = 'main';
    release.dir = mainDir;
    release.cli.prompt = async() => {
      prompted = true;
      return true;
    };
    release.tryResetBranch = async() => {};

    const branch = await release.checkoutDefaultBranch();
    assert.strictEqual(branch, 'main');
    assert.strictEqual(prompted, false);
  });

  it('resolves gitDir and cherryPickInProgress inside a linked worktree', (t) => {
    const title = `${today}, Version 27.0.0 (Current)`;
    const { releaseDir } = worktreeRepository(t, title);
    process.chdir(releaseDir);

    const { release } = releasePromotion();
    release.dir = releaseDir;

    const expectedGitDir = fs.realpathSync.native(
      path.resolve(releaseDir, gitIn(releaseDir, 'rev-parse', '--git-dir'))
    );
    assert.strictEqual(fs.realpathSync.native(release.gitDir), expectedGitDir);
    assert.strictEqual(release.cherryPickInProgress(), false);

    const cpHead = path.join(expectedGitDir, 'CHERRY_PICK_HEAD');
    fs.writeFileSync(cpHead, `${gitIn(releaseDir, 'rev-parse', 'HEAD')}\n`);
    assert.strictEqual(release.cherryPickInProgress(), true);
    fs.rmSync(cpHead);
    assert.strictEqual(release.cherryPickInProgress(), false);
  });
});
