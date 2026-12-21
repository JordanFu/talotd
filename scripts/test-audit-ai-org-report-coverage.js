const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { applyFormalRunWindow } = require('./audit-ai-org-report-coverage');

const root = path.resolve(__dirname, '..');
const qualityDir = path.join(root, 'specials', 'ai-org-talent-mechanism', 'quality');
const generatedFiles = [
  path.join(qualityDir, '2026-08-28-coverage-audit.md'),
  path.join(qualityDir, 'coverage-latest.md'),
];
const snapshots = new Map(generatedFiles.map((file) => [
  file,
  fs.existsSync(file) ? fs.readFileSync(file) : null,
]));

let output;
try {
  output = execFileSync(process.execPath, [path.join(__dirname, 'audit-ai-org-report-coverage.js')], {
    cwd: root,
    env: {
      ...process.env,
      REPORT_DATE: '2026-08-28',
      AUDIT_START_DATE: '2026-08-28',
    },
    encoding: 'utf8',
  });
} finally {
  for (const [file, snapshot] of snapshots) {
    if (snapshot === null) fs.rmSync(file, { force: true });
    else fs.writeFileSync(file, snapshot);
  }
}

assert.match(output, /日期范围：2026-08-28 至 2026-08-28/);
assert.match(output, /已发现日报日期：1 天/);
assert.equal(
  applyFormalRunWindow('non-decision', '2026-09-21', '2026-09-21', 9),
  'scheduled',
  '正式窗口前的当日 fallback 不得列为历史待重跑',
);
assert.equal(
  applyFormalRunWindow('non-decision', '2026-09-21', '2026-09-21', 18),
  'non-decision',
  '正式窗口后仍只有 fallback 时必须列为 non-decision',
);

console.log('AI org coverage window count ok');

// A day without a directory is scheduled before 18:00, but missing after the deadline.
const futureDate = '2099-01-01';
const futureFiles = [path.join(qualityDir, `${futureDate}-coverage-audit.md`), path.join(qualityDir, 'coverage-latest.md')];
const futureSnapshots = new Map(futureFiles.map((file) => [file, fs.existsSync(file) ? fs.readFileSync(file) : null]));
assert.ok(!fs.existsSync(path.join(root, 'specials', 'ai-org-talent-mechanism', futureDate)));
try {
  const env = { ...process.env, REPORT_DATE: futureDate, AUDIT_START_DATE: futureDate, STRICT_COVERAGE_AUDIT: '1' };
  const early = execFileSync(process.execPath, [path.join(__dirname, 'audit-ai-org-report-coverage.js')], { cwd: root, env: { ...env, REPORT_HOUR: '9' }, encoding: 'utf8' });
  assert.match(early, /缺失日期：无/);
  assert.match(early, /2099-01-01 \| scheduled/);
  assert.throws(() => execFileSync(process.execPath, [path.join(__dirname, 'audit-ai-org-report-coverage.js')], { cwd: root, env: { ...env, REPORT_HOUR: '18' }, stdio: 'pipe' }), (error) => error.status === 1 && /缺失日期：2099-01-01/.test(error.stdout.toString()));
} finally {
  for (const [file, snapshot] of futureSnapshots) {
    if (snapshot === null) fs.rmSync(file, { force: true });
    else fs.writeFileSync(file, snapshot);
  }
}
console.log('AI org absent-day scheduling boundary ok');
