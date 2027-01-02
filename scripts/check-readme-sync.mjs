import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');

const STD_READMES = [
  'README.md',
  'README-zh-TW.md',
  'README-en.md',
  'README-ja.md',
  'README-ko.md',
  'README-hi.md',
  'README-es.md',
  'README-pt.md',
  'README-fr.md',
  'README-de.md',
  'README-ru.md',
];

const CANONICAL_SWITCHER =
  '[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)';

const TARGETS = [
  {
    name: 'dsh-os-suite (root)',
    dir: ROOT,
    isPackage: false,
    expectedSections: 6,
    installCmds: [
      'dsh plugin --profile web add dsh-os-trace',
      'dsh plugin --profile web add dsh-os-lease',
      'dsh plugin --profile web add dsh-os-quota',
      'dsh plugin --profile web add dsh-os-eval',
      'dsh plugin --profile web add dsh-os-catalog',
      'dsh plugin --profile web add dsh-os-registry',
    ],
    configKeys: [],
  },
  {
    name: 'dsh-os-catalog',
    dir: join(ROOT, 'packages', 'dsh-os-catalog'),
    isPackage: true,
    expectedSections: 9,
    installCmds: ['dsh plugin --profile <name> add dsh-os-catalog'],
    configKeys: ['capabilities'],
  },
  {
    name: 'dsh-os-eval',
    dir: join(ROOT, 'packages', 'dsh-os-eval'),
    isPackage: true,
    expectedSections: 13,
    installCmds: ['dsh plugin --profile <name> add dsh-os-eval'],
    configKeys: ['cases', 'baselines'],
  },
  {
    name: 'dsh-os-lease',
    dir: join(ROOT, 'packages', 'dsh-os-lease'),
    isPackage: true,
    expectedSections: 9,
    installCmds: ['dsh plugin --profile <name> add dsh-os-lease'],
    configKeys: ['apply', 'root', 'verifyBefore', 'lockProvider', 'lockTtlMs', 'lockOwner'],
  },
  {
    name: 'dsh-os-quota',
    dir: join(ROOT, 'packages', 'dsh-os-quota'),
    isPackage: true,
    expectedSections: 12,
    installCmds: ['dsh plugin --profile <name> add dsh-os-quota'],
    configKeys: [
      'limits',
      'softRatio',
      'windowMs',
      'scopes',
      'enforce',
      'autoMeter',
      'scopeOf',
      'pressureLimit',
      'killJobs',
    ],
  },
  {
    name: 'dsh-os-registry',
    dir: join(ROOT, 'packages', 'dsh-os-registry'),
    isPackage: true,
    expectedSections: 8,
    installCmds: ['dsh plugin --profile <name> add dsh-os-registry'],
    configKeys: [],
  },
  {
    name: 'dsh-os-trace',
    dir: join(ROOT, 'packages', 'dsh-os-trace'),
    isPackage: true,
    expectedSections: 11,
    installCmds: ['dsh plugin --profile <name> add dsh-os-trace'],
    configKeys: ['ingest', 'dataFile', 'spans', 'secret'],
  },
];

function countH2(content) {
  let inFence = false;
  let count = 0;
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trimStart();
    if (line.startsWith('```')) {
      inFence = !inFence;
      continue;
    }
    if (!inFence && /^##\s+/.test(rawLine)) {
      count += 1;
    }
  }
  return count;
}

const errors = [];

// 1. Verify root legacy README-zh.md stays on disk
if (!existsSync(join(ROOT, 'README-zh.md'))) {
  errors.push('Root legacy README-zh.md is missing from disk (must be preserved).');
}

// 2. Verify each target (root + 6 subpackages)
for (const t of TARGETS) {
  for (const file of STD_READMES) {
    const fullPath = join(t.dir, file);
    if (!existsSync(fullPath)) {
      errors.push(`[${t.name}] Missing required README: ${file}`);
      continue;
    }
    const text = readFileSync(fullPath, 'utf8');
    if (!text.includes(CANONICAL_SWITCHER)) {
      errors.push(`[${t.name}] ${file}: missing canonical 11-language switcher`);
    }
    const h2Count = countH2(text);
    if (h2Count !== t.expectedSections) {
      errors.push(
        `[${t.name}] ${file}: expected ${t.expectedSections} H2 sections, found ${h2Count}`
      );
    }
    for (const cmd of t.installCmds) {
      if (!text.includes(cmd)) {
        errors.push(`[${t.name}] ${file}: missing install command "${cmd}"`);
      }
    }
    for (const key of t.configKeys) {
      if (!text.includes(key)) {
        errors.push(`[${t.name}] ${file}: missing config key "${key}"`);
      }
    }
  }

  if (t.isPackage) {
    const pkgPath = join(t.dir, 'package.json');
    const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
    const files = Array.isArray(pkg.files) ? pkg.files : [];
    if (files.includes('README-zh.md')) {
      errors.push(`[${t.name}] package.json#files must NOT include legacy README-zh.md`);
    }
    for (const file of STD_READMES) {
      if (!files.includes(file)) {
        errors.push(`[${t.name}] package.json#files missing ${file}`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`check-readme-sync: FAIL (${errors.length} issue(s))`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `check-readme-sync: PASS (7 targets, ${TARGETS.length * STD_READMES.length} READMEs, canonical 11-language switcher, section/install/config parity, root legacy README-zh.md preserved on disk, 6 subpackage files[] verified)`
);
