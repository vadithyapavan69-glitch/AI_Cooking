const fs = require('fs');
const path = require('path');

function getRealisticDuration(instruction, actionType) {
  const text = (instruction || '').toLowerCase();
  
  if (text.includes('marinate') || text.includes('marinade')) {
    if (text.includes('30 min') || text.includes('half hour')) return 1800;
    if (text.includes('20 min')) return 1200;
    if (text.includes('15 min')) return 900;
    return 600;
  }
  if (text.includes('soak') || text.includes('soaking')) {
    if (text.includes('30 min')) return 1800;
    if (text.includes('20 min')) return 1200;
    return 600;
  }
  if (text.includes('rest') || text.includes('chill in') || text.includes('hang')) {
    if (text.includes('hours') || text.includes('hour')) return 1800;
    if (text.includes('15 min') || text.includes('20 min')) return 900;
    return 600;
  }
  if (text.includes('knead') || text.includes('dough')) {
    return 300; // 5 mins
  }
  if (text.includes('roll') || text.includes('pleat') || text.includes('shape') || text.includes('divide')) {
    return 240; // 4 mins
  }
  if (text.includes('grind') || text.includes('blend') || text.includes('paste') || text.includes('mortar')) {
    return 180; // 3 mins
  }
  if (text.includes('whisk') || text.includes('mix') || text.includes('sieve') || text.includes('toss')) {
    return 120; // 2 mins
  }
  if (text.includes('cut') || text.includes('chop') || text.includes('rinse') || text.includes('drain')) {
    return 180; // 3 mins
  }
  if (text.includes('tawa') || text.includes('pour') || text.includes('spread') || text.includes('drop')) {
    return 120; // 2 mins
  }
  if (text.includes('garnish') || text.includes('serve') || text.includes('strain') || text.includes('top each') || text.includes('fold into')) {
    return 60; // 1 min
  }
  if (actionType === 'prep') return 180;
  if (actionType === 'assemble' || actionType === 'serve') return 120;
  return 120;
}

// Let's test on the 106 recipes in backend/src/catalogueData.ts
const filePath = path.resolve(__dirname, '../backend/src/catalogueData.ts');
let content = fs.readFileSync(filePath, 'utf8');

// We will parse the recipes JSON from INDIAN_CATALOGUE_RECIPES
const startIdx = content.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const endIdx = content.indexOf('];\n\nexport const CATALOGUE_REVIEWS');

if (startIdx === -1 || endIdx === -1) {
  console.error('Could not locate bounds in backend/src/catalogueData.ts');
  process.exit(1);
}

const jsonText = content.substring(startIdx + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length, endIdx + 1);
const recipes = JSON.parse(jsonText);

let fixedSteps = 0;
for (const recipe of recipes) {
  for (const step of recipe.steps) {
    if (!step.durationSeconds || step.durationSeconds <= 0) {
      step.durationSeconds = getRealisticDuration(step.instruction, step.actionType);
      step.isTimed = true;
      fixedSteps++;
    }
  }
}

console.log(`Updated ${fixedSteps} steps with realistic durations!`);

// Reconstruct file
const updatedContent = content.substring(0, startIdx + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length) +
  JSON.stringify(recipes, null, 2) +
  content.substring(endIdx + 1);

fs.writeFileSync(filePath, updatedContent, 'utf8');
console.log('Saved updated backend/src/catalogueData.ts');

// Also update frontend/src/data/indianCatalogue.ts
const frontPath = path.resolve(__dirname, '../frontend/src/data/indianCatalogue.ts');
let frontContent = fs.readFileSync(frontPath, 'utf8');
const fStart = frontContent.indexOf('export const INDIAN_CATALOGUE_RECIPES: Recipe[] = [');
const fEnd = frontContent.indexOf('];\n\nexport interface CatalogueFilterOptions');

if (fStart !== -1 && fEnd !== -1) {
  const updatedFrontContent = frontContent.substring(0, fStart + 'export const INDIAN_CATALOGUE_RECIPES: Recipe[] = '.length) +
    JSON.stringify(recipes, null, 2) +
    frontContent.substring(fEnd + 1);
  fs.writeFileSync(frontPath, updatedFrontContent, 'utf8');
  console.log('Saved updated frontend/src/data/indianCatalogue.ts');
} else {
  console.error('Could not locate bounds in frontend/src/data/indianCatalogue.ts', { fStart, fEnd });
}

// Also update backend/data/community_recipes.json if it exists
const commPath = path.resolve(__dirname, '../backend/data/community_recipes.json');
if (fs.existsSync(commPath)) {
  const commRecipes = JSON.parse(fs.readFileSync(commPath, 'utf8'));
  const recipeMap = new Map(recipes.map(r => [r.id, r]));
  for (let i = 0; i < commRecipes.length; i++) {
    if (recipeMap.has(commRecipes[i].id)) {
      commRecipes[i] = recipeMap.get(commRecipes[i].id);
    }
  }
  fs.writeFileSync(commPath, JSON.stringify(commRecipes, null, 2), 'utf8');
  console.log('Saved updated backend/data/community_recipes.json');
}
