const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const jsFiles = [
  'data.js',
  'ui.js',
  'app.js',
  'commerce.js',
  'i18n.js',
  'lib/db.js',
  'api/calendar.js',
  'api/verify-payment.js'
];

for (const f of jsFiles) {
  const full = path.join(root, f);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing required file: ${f}`);
  }
  execFileSync(process.execPath, ['--check', full], { stdio: 'inherit' });
}

const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const htmlIds = new Set([...html.matchAll(/id="([^"]+)"/g)].map((m) => m[1]));
const dynamicIds = new Set([
  'btnModalPlayVoice', 'modalWaveform', 'modalVinylDisc',
  'btnModalPlaySong', 'songProgressFill', 'stampPrometido', 'btnDownloadVoucher'
]);

for (const f of ['data.js', 'ui.js', 'app.js', 'commerce.js', 'i18n.js']) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  for (const m of code.matchAll(/getElementById\(['"]([^'"]+)['"]\)/g)) {
    if (!htmlIds.has(m[1]) && !dynamicIds.has(m[1])) {
      throw new Error(`Missing DOM ID "${m[1]}" referenced in ${f}`);
    }
  }
}

console.log(`Build check passed: ${jsFiles.length} JS modules verified & all DOM IDs matched.`);
