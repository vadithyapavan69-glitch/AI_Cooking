const path = require('path');
const fs = require('fs');

console.log('=====================================================');
console.log('AI MANTRA - 3D Cooking Visuals Comprehensive Test');
console.log('=====================================================\n');

let totalChecks = 0;
let passedChecks = 0;

function assert(condition, message) {
  totalChecks++;
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passedChecks++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
  }
}

// 1. Check frontend benchmark recipes file
const frontendBenchmarkPath = path.join(__dirname, '../frontend/src/data/benchmarkRecipes.ts');
assert(fs.existsSync(frontendBenchmarkPath), 'frontend/src/data/benchmarkRecipes.ts exists');

const frontendBenchmarkContent = fs.readFileSync(frontendBenchmarkPath, 'utf8');
assert(frontendBenchmarkContent.includes('benchmark-mysore-red-chutney'), 'Contains benchmark-mysore-red-chutney');
assert(frontendBenchmarkContent.includes('benchmark-vegetable-dum-biryani'), 'Contains benchmark-vegetable-dum-biryani');
assert(frontendBenchmarkContent.includes('benchmark-soft-phulka-roti'), 'Contains benchmark-soft-phulka-roti');

// 2. Check 3D Visual Resolver
const resolverPath = path.join(__dirname, '../frontend/src/services/cookingVisualResolver.ts');
assert(fs.existsSync(resolverPath), 'frontend/src/services/cookingVisualResolver.ts exists');

const resolverContent = fs.readFileSync(resolverPath, 'utf8');
const expectedActions = [
  'wash_vegetables',
  'chop_vegetables',
  'pour_oil',
  'add_spices',
  'stir_masala',
  'fry_saute',
  'boil_simmer',
  'grind_chutney',
  'soak_ingredients',
  'knead_dough',
  'roll_roti',
  'cook_roti',
  'layer_biryani',
  'cover_pot',
  'garnish_dish',
  'plate_dish',
  'cook_general'
];

expectedActions.forEach(action => {
  assert(resolverContent.includes(`id: '${action}'`), `Action '${action}' defined in VISUAL_ACTIONS with metadata`);
});

// 3. Check Procedural 3D Scene builder
const sceneBuilderPath = path.join(__dirname, '../frontend/src/components/cooking3d/Cooking3DScene.ts');
assert(fs.existsSync(sceneBuilderPath), 'Cooking3DScene.ts exists');
const sceneBuilderContent = fs.readFileSync(sceneBuilderPath, 'utf8');

expectedActions.forEach(action => {
  assert(sceneBuilderContent.includes(`actionId === '${action}'`) || action === 'cook_general', `Procedural 3D scene implemented for '${action}'`);
});

// 4. Check Procedural Textures
const texturesPath = path.join(__dirname, '../frontend/src/components/cooking3d/proceduralTextures.ts');
assert(fs.existsSync(texturesPath), 'proceduralTextures.ts exists');
const texturesContent = fs.readFileSync(texturesPath, 'utf8');
assert(texturesContent.includes('getWoodTexture'), 'getWoodTexture procedural canvas generator exists');
assert(texturesContent.includes('getCountertopTexture'), 'getCountertopTexture procedural canvas generator exists');
assert(texturesContent.includes('getSteamTexture'), 'getSteamTexture procedural canvas generator exists');
assert(texturesContent.includes('getCurryTexture'), 'getCurryTexture procedural canvas generator exists');
assert(texturesContent.includes('getRotiTexture'), 'getRotiTexture procedural canvas generator exists');

// 5. Check CookingVisualPlayer & Canvas
const playerPath = path.join(__dirname, '../frontend/src/components/cooking3d/CookingVisualPlayer.tsx');
assert(fs.existsSync(playerPath), 'CookingVisualPlayer.tsx exists');
const playerContent = fs.readFileSync(playerPath, 'utf8');
assert(playerContent.includes('CookingVisualCanvas'), 'CookingVisualPlayer embeds CookingVisualCanvas');
assert(playerContent.includes('CookingVisualFallback'), 'CookingVisualPlayer embeds CookingVisualFallback');
assert(playerContent.includes('handleReplay'), 'CookingVisualPlayer has Replay controls');
assert(playerContent.includes('handleNextSubStep'), 'CookingVisualPlayer has Sub-step controls');
assert(playerContent.includes('toggleFullscreen'), 'CookingVisualPlayer has Fullscreen toggle');

// 6. Check CookScreen integration
const cookScreenPath = path.join(__dirname, '../frontend/src/components/CookScreen.tsx');
const cookScreenContent = fs.readFileSync(cookScreenPath, 'utf8');
assert(cookScreenContent.includes('<CookingVisualPlayer'), 'CookScreen integrates <CookingVisualPlayer');
assert(cookScreenContent.includes('activeSubStep'), 'CookScreen manages activeSubStep state');

// 7. Check Multilingual i18n Translations
const translationsPath = path.join(__dirname, '../frontend/src/i18n/translations.ts');
const translationsContent = fs.readFileSync(translationsPath, 'utf8');
assert(translationsContent.includes('cookingVisualTitle: string'), 'Translations interface defines cookingVisualTitle');
assert(translationsContent.includes('cookingVisualTitle: \'3D Cooking Visual Guide\''), 'English translation for cookingVisualTitle exists');
assert(translationsContent.includes('cookingVisualTitle: \'3D వంట దృశ్య గైడ్\''), 'Telugu translation for cookingVisualTitle exists');
assert(translationsContent.includes('cookingVisualTitle: \'3D कुकिंग विज़ुअल गाइड\''), 'Hindi translation for cookingVisualTitle exists');

console.log('\n=====================================================');
console.log(`Results: ${passedChecks}/${totalChecks} checks passed (${Math.round((passedChecks/totalChecks)*100)}%)`);
console.log('=====================================================');

if (passedChecks === totalChecks) {
  process.exit(0);
} else {
  process.exit(1);
}
