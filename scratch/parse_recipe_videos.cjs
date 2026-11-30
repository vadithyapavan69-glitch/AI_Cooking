const fs = require('fs');

const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

// Accurate parser by splitting on recipe items
const rawItems = content.split(/\n\s*\{\s*\n\s*"id":\s*"/).slice(1);

const parsed = [];

for (const raw of rawItems) {
  const block = '{"id":"' + raw.split(/\n\s*\},?\s*\n/)[0] + '\n}';
  const idMatch = raw.match(/^([^"]+)"/);
  const nameMatch = raw.match(/"name":\s*"([^"]+)"/);
  const videoUrlMatch = raw.match(/"videoUrl":\s*"([^"]+)"/);
  const videoSourceMatch = raw.match(/"videoSource":\s*"([^"]+)"/);
  const videoAttributionMatch = raw.match(/"videoAttribution":\s*"([^"]+)"/);

  if (idMatch && nameMatch) {
    parsed.push({
      id: idMatch[1],
      name: nameMatch[1],
      videoUrl: videoUrlMatch ? videoUrlMatch[1] : undefined,
      videoSource: videoSourceMatch ? videoSourceMatch[1] : undefined,
      videoAttribution: videoAttributionMatch ? videoAttributionMatch[1] : undefined
    });
  }
}

console.log(`Total parsed recipes: ${parsed.length}`);
const withVid = parsed.filter(p => p.videoUrl);
console.log(`Recipes with videoUrl: ${withVid.length}`);

withVid.forEach((r, idx) => {
  console.log(`${idx + 1}. [${r.id}] ${r.name}`);
  console.log(`   Video: ${r.videoUrl}`);
  console.log(`   Source: ${r.videoSource || 'N/A'}`);
  console.log(`   Attribution: ${r.videoAttribution || 'N/A'}\n`);
});
