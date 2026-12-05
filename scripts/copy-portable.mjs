import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('dist-portable', 'index.html');
const destDir = path.resolve('public', 'downloads');
const dest = path.join(destDir, 'Chkoba-Offline.html');

if (!fs.existsSync(src)) {
  console.error('Portable build output missing at', src);
  process.exit(1);
}

fs.mkdirSync(destDir, { recursive: true });
fs.copyFileSync(src, dest);
console.log('Copied portable offline edition to', dest);
