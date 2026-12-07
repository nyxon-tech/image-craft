#!/usr/bin/env node
// Drives a signed-in OpenAI Codex CLI so its built-in image tool makes the
// images a brief describes. Zero dependencies, Node 18+.
//
//   node imagegen.mjs check
//   node imagegen.mjs run <brief.md> --out <folder> [--ref <image>]... [--timeout <minutes>] [--keep-work]
//   node imagegen.mjs selftest

import { spawn, spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const WIN = process.platform === 'win32';
const EXIT = { ok: 0, failed: 1, partial: 2, setup: 3, usage: 64 };

const isFile = (p) => {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
};

// ---------- finding the CLI ----------

// An npm install on Windows leaves only a .cmd shim on PATH, which Node will
// not spawn without a shell; the real entry point sits beside it.
function fromNpmShim(shim) {
  const js = path.join(path.dirname(shim), 'node_modules', '@openai', 'codex', 'bin', 'codex.js');
  return isFile(js) ? { cmd: process.execPath, pre: [js], where: js, typed: 'codex' } : null;
}

function onPath() {
  const names = WIN ? ['codex.exe', 'codex.cmd'] : ['codex'];
  for (const dir of (process.env.PATH || '').split(path.delimiter).filter(Boolean)) {
    for (const name of names) {
      const full = path.join(dir, name);
      if (!isFile(full)) continue;
      if (name.endsWith('.cmd')) {
        const npm = fromNpmShim(full);
        if (npm) return npm;
        continue;
      }
      return { cmd: full, pre: [], where: full, typed: 'codex' };
    }
  }
  return null;
}

// The desktop app ships its own CLI. On Windows it lives in a versioned
// package folder, so ask the system where the package is rather than guess.
function inDesktopApp() {
  const home = os.homedir();
  if (WIN) {
    const ps = spawnSync(
      'powershell.exe',
      ['-NoProfile', '-NonInteractive', '-Command', '(Get-AppxPackage -Name OpenAI.* | Sort-Object Version -Descending).InstallLocation'],
      { encoding: 'utf8', windowsHide: true },
    );
    return (ps.stdout || '')
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((root) => path.join(root, 'app', 'resources', 'codex.exe'));
  }
  if (process.platform === 'darwin') {
    return ['/Applications', path.join(home, 'Applications')].flatMap((apps) => [
      path.join(apps, 'ChatGPT.app', 'Contents', 'Resources', 'codex-cli', 'CodexCLI.app', 'Contents', 'MacOS', 'codex'),
      path.join(apps, 'Codex.app', 'Contents', 'Resources', 'codex'),
    ]);
  }
  return [];
}

function findCodex() {
  const override = process.env.CODEX_BIN;
  if (override) {
    if (!isFile(override)) throw new SetupError(`CODEX_BIN points at ${override}, which is not a file.`);
    // The npm package's real entry point is a script, which only Node can start.
    if (/\.[cm]?js$/i.test(override)) return { cmd: process.execPath, pre: [override], where: override, typed: `node "${override}"` };
    return { cmd: override, pre: [], where: override, typed: `"${override}"` };
  }
  const found = onPath();
  if (found) return found;
  const home = os.homedir();
  // A standalone install first: the desktop app's bundled binary is not a documented entry point.
  const usual = WIN
    ? [path.join(process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local'), 'Programs', 'OpenAI', 'Codex', 'bin', 'codex.exe')]
    : ['.local/bin/codex', '.npm-global/bin/codex', '.bun/bin/codex'].map((p) => path.join(home, p)).concat(['/opt/homebrew/bin/codex', '/usr/local/bin/codex']);
  for (const candidate of [...usual, ...inDesktopApp()]) {
    if (isFile(candidate)) return { cmd: candidate, pre: [], where: candidate, typed: `"${candidate}"` };
  }
  throw new SetupError(
    'No Codex CLI found. Install it (npm install -g @openai/codex, or the Codex desktop app), or set CODEX_BIN to the binary.',
  );
}

class SetupError extends Error {}

function quick(codex, args) {
  const r = spawnSync(codex.cmd, [...codex.pre, ...args], { encoding: 'utf8', windowsHide: true, timeout: 60_000 });
  return { code: r.status, text: `${r.stdout || ''}${r.stderr || ''}`.trim() };
}

function check() {
  const codex = findCodex();
  const version = quick(codex, ['--version']).text;
  const login = quick(codex, ['login', 'status']);
  const signedIn = login.code === 0 && /logged in/i.test(login.text) && !/not logged in/i.test(login.text);
  const flag = quick(codex, ['features', 'list']).text.split(/\r?\n/).find((l) => /^image_generation\s/.test(l));
  const imageGeneration = flag ? /\strue\s*$/.test(flag) : null;
  // The CLI may not be on PATH, so the command handed to the user names the binary that was found.
  const loginCommand = `${codex.typed} login`;
  return { bin: codex.where, version, signedIn, loginStatus: login.text, imageGeneration, loginCommand, codex };
}

function explain(state) {
  if (!state.signedIn) {
    return `Codex is not signed in. Ask the user to run this themself (it opens their browser): ${state.loginCommand}`;
  }
  if (state.imageGeneration === false) {
    return 'This Codex has image generation switched off (`codex features list` shows image_generation false). The user can enable it in their Codex settings or plan.';
  }
  return null;
}

// ---------- the brief ----------

// A brief is markdown: optional shared direction first, then one `## file-name`
// section per image whose body is that image's prompt.
function parseBrief(text) {
  const parts = text.replace(/\r\n/g, '\n').split(/^##[ \t]+(.+)$/m);
  const shared = parts[0].replace(/^#[ \t]+.*$/m, '').trim();
  const images = [];
  for (let i = 1; i < parts.length; i += 2) {
    let name = parts[i].trim().replace(/^`|`$/g, '');
    if (!/\.png$/i.test(name)) name = `${name.replace(/\.[a-z0-9]+$/i, '')}.png`;
    if (!/^[a-z0-9][a-z0-9._-]*$/i.test(name)) throw new UsageError(`"${parts[i].trim()}" is not a usable file name: letters, digits, dots, hyphens and underscores only.`);
    const body = parts[i + 1].trim();
    if (!body) throw new UsageError(`Section "${name}" has no prompt.`);
    if (images.some((im) => im.file.toLowerCase() === name.toLowerCase())) throw new UsageError(`Two sections are named "${name}".`);
    images.push({ file: name, prompt: shared ? `${body}\n\n${shared}` : body });
  }
  if (!images.length) throw new UsageError('The brief has no `## file-name.png` section.');
  return images;
}

class UsageError extends Error {}

function instructions(images, refs) {
  const lines = [
    'You are being run non-interactively to produce image files for another agent, which will review them itself.',
    '',
    'For each section below, the heading is a file name and the body is the prompt for that image.',
    '- Make each image with your built-in image generation tool: exactly one tool call per section, in order. Never draw an image with code, SVG, HTML or a script, and never use an API key.',
    '- Pass the body to the tool as its prompt, word for word: add nothing, drop nothing, do not rephrase. If the body asks for a transparent background, also switch on the tool\'s transparent background option.',
    '- Do not retry, regenerate or improve an image, even if you think it is flawed. One attempt each.',
    '- After each call, copy the file the tool produced into the current working folder under exactly the heading\'s name. Copy it as it is: no resizing, editing or re-encoding.',
  ];
  if (refs.length) {
    lines.push(`- Reference images are in the \`refs\` folder: ${refs.map((r) => `\`refs/${r}\``).join(', ')}. A prompt names the ones it uses; pass exactly those files to the tool as referenced images. Never use a reference a prompt does not name.`);
  }
  lines.push(
    '- If the tool refuses a prompt or is unavailable, substitute nothing and move on to the next section.',
    '- Do nothing else: no other files, no git, no web search, no questions.',
    '',
    'When every section has been tried, reply with one line per section and nothing more:',
    '`<file name>: ok` or `<file name>: failed: <the reason, in a few words>`',
    '',
  );
  for (const im of images) lines.push(`## ${im.file}`, '', im.prompt, '');
  return lines.join('\n');
}

// ---------- reading results ----------

function pngSize(buf) {
  const sig = '89504e470d0a1a0a';
  if (buf.length < 24 || buf.subarray(0, 8).toString('hex') !== sig) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function isImage(buf) {
  const head = buf.subarray(0, 12).toString('latin1');
  return Boolean(pngSize(buf)) || head.startsWith('\xff\xd8\xff') || (head.startsWith('RIFF') && head.slice(8) === 'WEBP');
}

// Never overwrite: a second take of hero.png lands as hero-v2.png.
function freeName(dir, file) {
  const { name, ext } = path.parse(file);
  let candidate = file;
  for (let n = 2; fs.existsSync(path.join(dir, candidate)) || fs.existsSync(path.join(dir, `${path.parse(candidate).name}.prompt.json`)); n += 1) {
    candidate = `${name}-v${n}${ext}`;
  }
  return candidate;
}

function insideGitRepo(dir) {
  for (let d = path.resolve(dir); ; d = path.dirname(d)) {
    if (fs.existsSync(path.join(d, '.git'))) return true;
    if (d === path.dirname(d)) return false;
  }
}

// Codex writes each generated image under its own home before copying it; if
// the copy did not happen, the files made during this run are still there.
function strays(since) {
  const root = path.join(process.env.CODEX_HOME || path.join(os.homedir(), '.codex'), 'generated_images');
  const found = [];
  const walk = (dir, depth) => {
    let entries = [];
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const full = path.join(dir, e.name);
      if (e.isDirectory() && depth < 3) walk(full, depth + 1);
      else if (e.isFile() && /\.(png|jpe?g|webp)$/i.test(e.name)) {
        const { mtimeMs } = fs.statSync(full);
        if (mtimeMs >= since) found.push({ full, mtimeMs });
      }
    }
  };
  walk(root, 0);
  return found.sort((a, b) => a.mtimeMs - b.mtimeMs).map((f) => f.full);
}

function killTree(child) {
  if (WIN) spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { windowsHide: true });
  else child.kill('SIGTERM');
}

// ---------- run ----------

async function run(argv) {
  const opts = { refs: [], timeout: 30, keepWork: false };
  const rest = [];
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === '--out') opts.out = argv[++i];
    else if (a === '--ref') opts.refs.push(argv[++i]);
    else if (a === '--timeout') opts.timeout = Number(argv[++i]);
    else if (a === '--keep-work') opts.keepWork = true;
    else if (a.startsWith('--')) throw new UsageError(`Unknown option ${a}.`);
    else rest.push(a);
  }
  if (rest.length !== 1 || !opts.out) throw new UsageError('Usage: imagegen.mjs run <brief.md> --out <folder> [--ref <image>]... [--timeout <minutes>] [--keep-work]');
  if (!(opts.timeout > 0)) throw new UsageError('--timeout takes minutes, for example --timeout 45.');
  const briefPath = path.resolve(rest[0]);
  if (!isFile(briefPath)) throw new UsageError(`No brief at ${briefPath}.`);
  for (const r of opts.refs) if (!r || !isFile(r)) throw new UsageError(`Reference image not found: ${r}`);

  const images = parseBrief(fs.readFileSync(briefPath, 'utf8'));
  const state = check();
  const problem = explain(state);
  if (problem) throw new SetupError(problem);

  // Codex gets a new, empty folder outside every repository as its whole
  // world, so nothing it does can touch the project.
  const work = fs.mkdtempSync(path.join(os.tmpdir(), 'image-craft-'));
  if (insideGitRepo(work)) throw new SetupError(`The temp folder ${work} is inside a git repository. Point TMPDIR (TEMP on Windows) somewhere outside any repository.`);
  const refNames = opts.refs.map((r) => path.basename(r));
  if (new Set(refNames.map((n) => n.toLowerCase())).size !== refNames.length) throw new UsageError('Two reference images share a file name; rename one.');
  if (refNames.length) {
    fs.mkdirSync(path.join(work, 'refs'));
    opts.refs.forEach((r, i) => fs.copyFileSync(r, path.join(work, 'refs', refNames[i])));
  }

  const lastMessage = path.join(work, 'codex-last-message.txt');
  const logPath = path.join(work, 'codex-log.txt');
  const args = [...state.codex.pre, 'exec', '--sandbox', 'workspace-write', '--skip-git-repo-check', '--ephemeral', '--color', 'never', '-C', work, '-o', lastMessage, '-'];
  const started = Date.now();
  process.stderr.write(`image-craft: ${images.length} image(s) through ${state.version}; this takes minutes. Working folder: ${work}\n`);

  const log = fs.openSync(logPath, 'w');
  const child = spawn(state.codex.cmd, args, { stdio: ['pipe', log, log], windowsHide: true });
  child.stdin.end(instructions(images, refNames), 'utf8');
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    killTree(child);
  }, opts.timeout * 60_000);
  const exitCode = await new Promise((resolve) => {
    child.on('error', () => resolve(-1));
    child.on('close', (code) => resolve(code));
  });
  clearTimeout(timer);
  fs.closeSync(log);

  const outDir = path.resolve(opts.out);
  fs.mkdirSync(outDir, { recursive: true });
  const spare = strays(started);
  const claimed = new Set();
  const saved = [];
  const missing = [];
  for (const im of images) {
    const copy = path.join(work, im.file);
    im.source = isFile(copy) && isImage(fs.readFileSync(copy)) ? copy : null;
    im.recovered = false;
    if (im.source) {
      // Pair the copy with the tool's original so that original is not handed to another prompt below.
      const size = fs.statSync(copy).size;
      const twin = spare.find((s) => !claimed.has(s) && fs.statSync(s).size === size);
      if (twin) claimed.add(twin);
    }
  }
  for (const im of images) {
    if (!im.source) {
      // Codex made it but did not copy it: take the run's unclaimed files in the order they were made.
      const next = spare.find((s) => !claimed.has(s));
      if (next) {
        claimed.add(next);
        im.source = next;
        im.recovered = true;
      }
    }
    if (!im.source) {
      missing.push(im.file);
      continue;
    }
    const buf = fs.readFileSync(im.source);
    const file = freeName(outDir, im.file);
    fs.writeFileSync(path.join(outDir, file), buf);
    const sidecar = {
      file,
      created: new Date().toISOString(),
      aiGenerated: true,
      generator: `OpenAI Codex CLI built-in image generation (${state.version})`,
      ...(pngSize(buf) || {}),
      prompt: im.prompt,
      references: refNames,
      brief: path.basename(briefPath),
      ...(im.recovered ? { note: 'Codex did not copy this file itself; it was matched to this prompt by the order of generation. Check that the picture fits the prompt.' } : {}),
    };
    fs.writeFileSync(path.join(outDir, `${path.parse(file).name}.prompt.json`), `${JSON.stringify(sidecar, null, 2)}\n`);
    saved.push({ file, width: sidecar.width, height: sidecar.height, recovered: im.recovered });
  }

  const reply = isFile(lastMessage) ? fs.readFileSync(lastMessage, 'utf8').trim() : '';
  const logTail = fs.readFileSync(logPath, 'utf8').trim().split(/\r?\n/).slice(-12).join('\n');
  const done = missing.length === 0;
  const keep = opts.keepWork || !done;
  if (!keep) fs.rmSync(work, { recursive: true, force: true });
  const result = {
    saved,
    missing,
    outDir,
    seconds: Math.round((Date.now() - started) / 1000),
    timedOut,
    codexExitCode: exitCode,
    codexReply: reply,
    ...(done ? {} : { logTail, workFolder: work }),
    ...(keep && done ? { workFolder: work } : {}),
  };
  process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
  return done ? EXIT.ok : saved.length ? EXIT.partial : EXIT.failed;
}

// ---------- selftest ----------

function selftest() {
  const images = parseBrief('# Launch art\n\nRisograph print, two inks.\n\n## hero.png\nWide 16:9. A lighthouse.\n\n## `card`\nSquare. A key.\n');
  assert.deepEqual(images.map((i) => i.file), ['hero.png', 'card.png']);
  assert.equal(images[0].prompt, 'Wide 16:9. A lighthouse.\n\nRisograph print, two inks.');
  assert.throws(() => parseBrief('no sections here'), UsageError);
  assert.throws(() => parseBrief('## a.png\nx\n## A.png\ny'), UsageError);
  assert.throws(() => parseBrief('## ../escape.png\nx'), UsageError);
  const png = Buffer.concat([Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex'), Buffer.from([0, 0, 6, 0, 0, 0, 4, 0])]);
  assert.deepEqual(pngSize(png), { width: 1536, height: 1024 });
  assert.equal(pngSize(Buffer.from('not a png, just text padding here')), null);
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'image-craft-selftest-'));
  fs.writeFileSync(path.join(dir, 'hero.png'), '');
  assert.equal(freeName(dir, 'hero.png'), 'hero-v2.png');
  fs.rmSync(dir, { recursive: true, force: true });
  const text = instructions(images, ['anchor.png']);
  assert.ok(text.includes('## hero.png') && text.includes('refs/anchor.png'));
  console.log('selftest ok');
}

// ---------- entry ----------

const [command, ...argv] = process.argv.slice(2);
try {
  if (command === 'check') {
    const { codex, ...state } = check();
    const problem = explain(state);
    process.stdout.write(`${JSON.stringify({ ...state, ready: !problem, ...(problem ? { problem } : {}) }, null, 2)}\n`);
    process.exit(problem ? EXIT.setup : EXIT.ok);
  } else if (command === 'run') {
    process.exit(await run(argv));
  } else if (command === 'selftest') {
    selftest();
  } else {
    throw new UsageError('Commands: check | run <brief.md> --out <folder> [--ref <image>]... [--timeout <minutes>] [--keep-work] | selftest');
  }
} catch (err) {
  if (!(err instanceof SetupError) && !(err instanceof UsageError)) throw err;
  process.stderr.write(`image-craft: ${err.message}\n`);
  process.exit(err instanceof SetupError ? EXIT.setup : EXIT.usage);
}
