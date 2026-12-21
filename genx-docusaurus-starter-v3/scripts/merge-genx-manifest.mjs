import fs from 'node:fs';
import path from 'node:path';

const manifestArg = process.argv[2] || './genx-merge-manifest.json';
const manifestPath = path.resolve(process.cwd(), manifestArg);

if (!fs.existsSync(manifestPath)) {
  console.error(`Manifest not found: ${manifestPath}`);
  console.error('Download genx-merge-manifest.json from /genx-merge first, or pass its path.');
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
const allowedPrefixes = ['docs/', 'static/img/', 'static/pdf/'];
let written = 0;

for (const entry of manifest.files || []) {
  const rel = String(entry.path || '').replace(/^\/+/, '');
  if (!rel || rel.includes('..') || !allowedPrefixes.some((p) => rel.startsWith(p))) {
    console.warn(`Skipped unsafe path: ${entry.path}`);
    continue;
  }
  const dest = path.resolve(process.cwd(), rel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (entry.encoding === 'base64') {
    fs.writeFileSync(dest, Buffer.from(entry.content || '', 'base64'));
  } else {
    fs.writeFileSync(dest, entry.content || '', 'utf8');
  }
  written++;
  console.log(`Merged: ${rel}`);
}

console.log(`Safe merge complete (${written} file(s) written; existing unlisted pages preserved).`);
