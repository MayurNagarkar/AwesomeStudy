import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const zipArg = process.argv[2];
if (!zipArg) {
  console.error('Usage: npm run genx:merge -- <path-to-genx-zip>');
  process.exit(1);
}

const zipPath = path.resolve(process.cwd(), zipArg);
if (!fs.existsSync(zipPath)) {
  console.error(`ZIP file not found: ${zipPath}`);
  process.exit(1);
}

const tempDir = fs.mkdtempSync(path.join(process.cwd(), '.genx-extract-'));

try {
  if (process.platform === 'win32') {
    execFileSync('powershell', [
      '-NoProfile',
      '-Command',
      `Expand-Archive -Path "${zipPath}" -DestinationPath "${tempDir}" -Force`
    ], { stdio: 'inherit' });
  } else {
    execFileSync('unzip', ['-o', zipPath, '-d', tempDir], { stdio: 'inherit' });
  }

  const copyRecursive = (src, dest) => {
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);
      if (entry.isDirectory()) {
        fs.mkdirSync(destPath, { recursive: true });
        copyRecursive(srcPath, destPath);
      } else {
        fs.mkdirSync(path.dirname(destPath), { recursive: true });
        fs.copyFileSync(srcPath, destPath);
      }
    }
  };

  for (const topDir of ['docs', 'static']) {
    const srcTop = path.join(tempDir, topDir);
    if (fs.existsSync(srcTop)) {
      copyRecursive(srcTop, path.join(process.cwd(), topDir));
      console.log(`Merged ${topDir}/`);
    }
  }
  console.log('Gen-X ZIP merge complete.');
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
