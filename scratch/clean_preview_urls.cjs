const fs = require('fs');
const cat = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');

const matches = cat.match(/"previewVideoUrl"/g);
console.log('previewVideoUrl count in indianCatalogue.ts:', matches ? matches.length : 0);

if (matches) {
  const updated = cat.replace(/\s*"previewVideoUrl":\s*"[^"]*",?/g, '');
  fs.writeFileSync('frontend/src/data/indianCatalogue.ts', updated, 'utf8');
  console.log('Cleaned previewVideoUrl from indianCatalogue.ts');
}
