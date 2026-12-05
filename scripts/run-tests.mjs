import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('node_modules', '.cache', 'test-build');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'package.json'), JSON.stringify({ type: 'commonjs' }));

const tscBin = path.resolve('node_modules', 'typescript', 'bin', 'tsc');
execFileSync(process.execPath, [tscBin, '-p', 'tsconfig.test.json'], { stdio: 'inherit' });
execFileSync(process.execPath, [path.join(outDir, 'tests', 'chkoba.test.js')], { stdio: 'inherit' });
