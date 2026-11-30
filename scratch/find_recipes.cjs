const fs = require('fs');
const content = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');

// Match recipe id and name at top level of each recipe
const recipeRegex = /\{\s*"id":\s*"([^"]+)",\s*"name":\s*"([^"]+)"/g;
let match;
const recipes = [];
while ((match = recipeRegex.exec(content)) !== null) {
  recipes.push({ id: match[1], name: match[2] });
}
console.log('Total top-level recipes found:', recipes.length);

const targets = ['biryani', 'dosa', 'idli', 'chicken', 'paneer', 'fried rice', 'egg'];
recipes.forEach(r => {
  const lower = r.name.toLowerCase();
  for (const t of targets) {
    if (lower.includes(t)) {
      console.log(`Matched [${t}]: ${r.id} -> ${r.name}`);
    }
  }
});
