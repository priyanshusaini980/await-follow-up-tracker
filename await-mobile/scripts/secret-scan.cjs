// Scan tracked repository text for a small set of high-confidence secret formats.
// Never print matched values.
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const files = execFileSync('git', ['ls-files', '-z'], { cwd: root }).toString().split('\0').filter(Boolean);
const patterns = [
  ['private-key', /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/],
  ['github-token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})\b/],
  ['aws-access-key', /\bAKIA[0-9A-Z]{16}\b/],
  ['openai-key', /\bsk-(?:proj-|svcacct-)?[A-Za-z0-9_-]{35,}\b/],
];
const findings = [];
let scanned = 0;
for (const name of files) {
  const file = path.join(root, name);
  if (!fs.existsSync(file) || !fs.statSync(file).isFile() || fs.statSync(file).size > 10 * 1024 * 1024) continue;
  const data = fs.readFileSync(file);
  if (data.subarray(0, 8192).includes(0)) continue;
  scanned++;
  for (const [kind, pattern] of patterns) if (pattern.test(data.toString('utf8'))) findings.push({ file: name, kind });
}
console.log(JSON.stringify({ scanned, findings }, null, 2));
if (findings.length) process.exitCode = 1;
