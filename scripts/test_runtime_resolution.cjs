const path = require('path');

// Test the compiled dist/assets or test via tsx
const { execSync } = require('child_process');

console.log('Testing getVerifiedRecipeVideo resolution with tsx...');
const testRunner = `
import { getVerifiedRecipeVideo, getStepVideoEmbedUrl } from './frontend/src/services/recipeVideoRegistry.js';

const testCases = [
  { recipe: { id: 'ind-hyderabadi-chicken-biryani', name: 'Hyderabadi Chicken Dum Biryani' }, expectedVideoId: 'DCcVzvotemg' },
  { recipe: { id: 'ind-tamil-classic-masala-dosa', name: 'Madras Crispy Masala Dosa' }, expectedVideoId: 'rJSICjc5s84' },
  { recipe: { id: 'ind-tamil-kanchipuram-idli', name: 'Kanchipuram Temple Idli' }, expectedVideoId: 'KAB8fFNInD0' },
  { recipe: { id: 'ind-karnataka-mangalorean-kori-rotti', name: 'Mangalorean Kori Rotti Chicken Curry' }, expectedVideoId: 'zmdp4DmRlIg' },
  { recipe: { id: 'ind-punjabi-paneer-tikka-masala', name: 'Dhaba Paneer Tikka Masala' }, expectedVideoId: 'a30BLUQiFoc' },
  { recipe: { id: 'ind-indo-chinese-egg-fried-rice', name: 'Classic Indo-Chinese Egg Fried Rice' }, expectedVideoId: 'sVWSa558KGE' },
  { recipe: { id: 'custom-generated-recipe-1234', name: 'Random Fusion Dish with No Video' }, expectedVideoId: null }
];

let allOk = true;
for (const tc of testCases) {
  const result = getVerifiedRecipeVideo(tc.recipe as any);
  const actualId = result ? result.videoId : null;
  if (actualId === tc.expectedVideoId) {
    console.log('  PASS: ' + tc.recipe.name + ' -> ' + actualId);
    if (result && result.stepTimestamps) {
      console.log('        Step Timestamps:', JSON.stringify(result.stepTimestamps));
      console.log('        Step 2 URL:', getStepVideoEmbedUrl(result, 2));
    }
  } else {
    console.error('  FAIL: ' + tc.recipe.name + ' Expected: ' + tc.expectedVideoId + ', Got: ' + actualId);
    allOk = false;
  }
}

if (!allOk) process.exit(1);
console.log('ALL RUNTIME RESOLUTION TESTS PASSED!');
`;

const fs = require('fs');
fs.writeFileSync(path.join(__dirname, '../scratch/runtime_video_test.ts'), testRunner);
const output = execSync('npx.cmd tsx scratch/runtime_video_test.ts', { encoding: 'utf8' });
console.log(output);
