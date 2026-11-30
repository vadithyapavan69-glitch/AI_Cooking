const fs = require('fs');
const cat = fs.readFileSync('frontend/src/data/indianCatalogue.ts', 'utf8');

const regex = /"name":\s*"([^"]+)"[\s\S]*?"imageUrl":\s*"([^"]+)"[\s\S]*?"category":\s*"Sweets & Desserts"/g;
let m;
while ((m = regex.exec(cat)) !== null) {
  console.log({ name: m[1], imageUrl: m[2] });
}
