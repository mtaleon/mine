import { readFileSync, writeFileSync } from 'fs';
const gradle = readFileSync('android/app/build.gradle', 'utf8');
const ver = gradle.match(/versionName\s+"([^"]+)"/)[1];
let html = readFileSync('www/index.html', 'utf8');
html = html.replace(/>Version [^<]*</, `>Version ${ver}<`);
writeFileSync('www/index.html', html);
let sw = readFileSync('www/sw.js', 'utf8');
sw = sw.replace(/const CACHE_NAME = '[^']*'/,
  `const CACHE_NAME = 'minesweeper-${ver}-${Date.now()}'`);
writeFileSync('www/sw.js', sw);
console.log('version injected:', ver, '+ sw cache busted');
