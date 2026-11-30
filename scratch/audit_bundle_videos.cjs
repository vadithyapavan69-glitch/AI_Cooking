const fs = require('fs');
const path = require('path');

const distFiles = fs.readdirSync('frontend/dist/assets');
const jsFile = distFiles.find(f => f.endsWith('.js'));
const jsContent = fs.readFileSync(path.join('frontend/dist/assets', jsFile), 'utf8');

console.log('--- DIST BUNDLE AUDIT ---');
console.log('JS Bundle:', jsFile);
console.log('Size:', (jsContent.length / 1024).toFixed(1), 'KB');

// Check for "CLIP" badge
const clipBadgeMatch = jsContent.match(/['"]CLIP['"]/);
console.log('Contains "CLIP" badge string:', !!clipBadgeMatch);

// Check SelectionCardVideoPreview references
const videoPreviewMatch = jsContent.includes('SelectionCardVideoPreview');
console.log('Contains SelectionCardVideoPreview:', videoPreviewMatch);

// Check if RecipeWizard renders img with posterUrl/imageUrl
console.log('Contains meal/diet/region image rendering:', jsContent.includes('group-hover/card:scale-105'));

// Check for video preview sources
const videoFiles = [
  'breakfast-preview.webm',
  'roti-gujarati.webm',
  'snacks-vada.webm',
  'biryani-cooking.webm',
  'bread-tandoor.webm',
  'idiyappam-preview.webm',
  'snacks-paniyaram.webm',
  'sweets-jalebi.webm'
];

let videoReferences = 0;
videoFiles.forEach(vf => {
  if (jsContent.includes(vf)) {
    console.log(`Found reference to ${vf}`);
    videoReferences++;
  }
});

console.log(`Selection card video files referenced in bundle: ${videoReferences}`);

if (!clipBadgeMatch && !videoPreviewMatch && videoReferences === 0) {
  console.log('✅ AUDIT PASSED: All video clips, preview files, and CLIP badges completely purged from selection cards!');
} else {
  console.error('❌ AUDIT FAILED');
  process.exit(1);
}
