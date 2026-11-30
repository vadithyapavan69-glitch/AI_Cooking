const fs = require('fs');
const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');
const lines = content.split('\n');
lines.forEach((l, i) => {
  if (l.includes('videoUrl')) {
    console.log(`Line ${i + 1}: ${l.trim()}`);
  }
});
