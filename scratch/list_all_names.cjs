const fs = require('fs');
const content = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');
const idMatches = [...content.matchAll(/"id":\s*"([^"]+)",\s*"name":\s*"([^"]+)"/g)].map(m => ({ id: m[1], name: m[2] }));
console.log(JSON.stringify(idMatches, null, 2));
