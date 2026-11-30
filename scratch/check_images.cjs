const fs = require('fs');

const cat = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');

const eastMatch = cat.match(/\{[^}]*?"name":\s*"([^"]+)"[^}]*?"region":\s*"East & Northeast"[^}]*?"imageUrl":\s*"([^"]+)"/g);

console.log('Matches found for East & Northeast:');
const matches = [];
const regex = /"name":\s*"([^"]+)"[\s\S]*?"imageUrl":\s*"([^"]+)"[\s\S]*?"region":\s*"East & Northeast"/g;
let m;
while ((m = regex.exec(cat)) !== null) {
  matches.push({ name: m[1], imageUrl: m[2] });
}

console.log(matches.slice(0, 8));
