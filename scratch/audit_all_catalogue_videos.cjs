const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

// Parse recipes
const regex = /"id":\s*"([^"]+)"[\s\S]*?"name":\s*"([^"]+)"[\s\S]*?"videoUrl":\s*"([^"]+)"([\s\S]*?"videoAttribution":\s*"([^"]+)")?/g;

let m;
const list = [];
while ((m = regex.exec(content)) !== null) {
  list.push({
    id: m[1],
    name: m[2],
    videoUrl: m[3],
    attribution: m[5] || ''
  });
}

console.log(`Found ${list.length} recipes with videoUrl:`);
list.forEach(item => {
  console.log(`- [${item.id}] ${item.name}`);
  console.log(`  videoUrl: ${item.videoUrl}`);
  console.log(`  attribution: ${item.attribution}`);
});
