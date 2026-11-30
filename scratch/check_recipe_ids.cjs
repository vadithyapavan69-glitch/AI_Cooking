const fs = require('fs');
const content = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');
const idMatches = [...content.matchAll(/"id":\s*"([^"]+)"/g)].map(m => m[1]);
console.log('Total recipe IDs found:', idMatches.length);
const searchTerms = ['dosa', 'biryani', 'butter-chicken', 'pappu', 'paneer', 'samosa', 'dhokla', 'pav-bhaji', 'fish', 'momos', 'gulab-jamun', 'chole', 'chana'];
searchTerms.forEach(term => {
  const matches = idMatches.filter(id => id.toLowerCase().includes(term));
  console.log(`Term "${term}":`, matches);
});
