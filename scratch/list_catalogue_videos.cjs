const fs = require('fs');
const content = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');
const lines = content.split('\n');
let currentId = '';
let currentName = '';
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('"id":')) {
    const m = line.match(/"id":\s*"([^"]+)"/);
    if (m) currentId = m[1];
  }
  if (line.includes('"name":')) {
    const m = line.match(/"name":\s*"([^"]+)"/);
    if (m) currentName = m[1];
  }
  if (line.includes('"videoUrl":')) {
    const m = line.match(/"videoUrl":\s*"([^"]+)"/);
    if (m) {
      console.log(`${currentId} | ${currentName} | ${m[1]}`);
    }
  }
}
