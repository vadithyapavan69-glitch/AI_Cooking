const fs = require('fs');
const path = require('path');

const dir = './frontend/public/videos/previews';
const files = fs.readdirSync(dir);

console.log('Files in previews dir:');
files.forEach(f => {
  const stat = fs.statSync(path.join(dir, f));
  console.log(`- ${f}: ${(stat.size / 1024).toFixed(1)} KB`);
});
