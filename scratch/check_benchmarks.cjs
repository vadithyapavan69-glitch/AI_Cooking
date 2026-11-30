const fs = require('fs');
const content = fs.readFileSync('frontend/src/data/benchmarkRecipes.ts', 'utf8');
const idMatches = content.match(/"id":\s*"([^"]+)"/g) || [];
console.log('Total recipe IDs in benchmarkRecipes.ts:', idMatches.length);

const recipes = [];
const lines = content.split('\n');
let curId = '', curName = '', hasVid = false, curVid = '';
for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  if (line.includes('"id":')) {
    const m = line.match(/"id":\s*"([^"]+)"/);
    if (m) curId = m[1];
  }
  if (line.includes('"name":')) {
    const m = line.match(/"name":\s*"([^"]+)"/);
    if (m && !curName) curName = m[1];
  }
  if (line.includes('"videoUrl":')) {
    const m = line.match(/"videoUrl":\s*"([^"]+)"/);
    if (m) { hasVid = true; curVid = m[1]; }
  }
  if (line.includes('},') && line.trim() === '},' && curId) {
    recipes.push({ id: curId, name: curName, hasVid, videoUrl: curVid });
    curId = ''; curName = ''; hasVid = false; curVid = '';
  }
}
console.log('Benchmark recipes:', recipes);
