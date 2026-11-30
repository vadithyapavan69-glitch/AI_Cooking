const fs = require('fs');
const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

const regex = /"id":\s*"([^"]+)"[\s\S]*?"name":\s*"([^"]+)"[\s\S]*?"previewVideoUrl":\s*"([^"]+)"/g;
let match;
const found = [];
while ((match = regex.exec(content)) !== null) {
  found.push({ id: match[1], name: match[2], previewVideoUrl: match[3] });
}

console.log('Total with previewVideoUrl:', found.length);
found.forEach(f => console.log(`- [${f.id}] ${f.name} => ${f.previewVideoUrl}`));
