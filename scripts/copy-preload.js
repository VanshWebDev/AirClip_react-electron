// scripts/copy-preload.js
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '../dist-electron/electron/preload.js');
const dest = path.join(__dirname, '../dist-electron/preload.js');

fs.copyFileSync(src, dest);
console.log('Preload script copied.');