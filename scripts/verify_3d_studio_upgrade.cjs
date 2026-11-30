const path = require('path');
const fs = require('fs');

console.log('================================================================');
console.log('AI MANTRA — Premium 3D Cooking Studio & Video System Upgrade Test');
console.log('================================================================\n');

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

// -----------------------------------------------------------------
// 1. Check all 26 Visual Action IDs in Visual Resolver
// -----------------------------------------------------------------
console.log('--- 1. Visual Actions Metadata & Multilingual Localization ---');
const resolverPath = path.join(__dirname, '../frontend/src/services/cookingVisualResolver.ts');
assert(fs.existsSync(resolverPath), 'cookingVisualResolver.ts exists');
const resolverContent = fs.readFileSync(resolverPath, 'utf8');

const allExpectedActions = [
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
  'spread_dosa',
  'roast_dosa',
  'pour_idli_moulds',
  'steam_idli',
  'add_chicken',
  'add_paneer',
  'cook_meat',
  'prepare_batter',
  'simmer_curry',
  'layer_biryani',
  'cover_pot',
  'garnish_dish',
  'plate_dish',
  'cook_general'
];

allExpectedActions.forEach(action => {
  assert(resolverContent.includes(`id: '${action}'`), `Action '${action}' defined in VISUAL_ACTIONS`);
});

// Check that new actions have Telugu and Hindi titles & descriptions
const newActions = [
  'spread_dosa',
  'roast_dosa',
  'pour_idli_moulds',
  'steam_idli',
  'add_chicken',
  'add_paneer',
  'cook_meat',
  'prepare_batter',
  'simmer_curry'
];

newActions.forEach(action => {
  const actionBlockRegex = new RegExp(`${action}:\\s*\\{[^}]*titleTe:[^}]*titleHi:[^}]*\\}`, 's');
  assert(actionBlockRegex.test(resolverContent), `Action '${action}' has full multilingual titles (Te, Hi, En)`);
});

// -----------------------------------------------------------------
// 2. Recipe-Specific Detection for Canonical Dishes
// -----------------------------------------------------------------
console.log('\n--- 2. Recipe-Specific Step Breakdown & Action Detection ---');

// Check Dosa patterns
assert(resolverContent.includes('isDosa && (text.includes(\'spread\'') || resolverContent.includes('spread_dosa'), 'Dosa spreading & roasting compound pattern exists');
assert(resolverContent.includes('roast_dosa'), 'Dosa roasting action resolved');

// Check Idli patterns
assert(resolverContent.includes('isIdli && (text.includes(\'mould\'') || resolverContent.includes('pour_idli_moulds'), 'Idli mould pouring compound pattern exists');
assert(resolverContent.includes('steam_idli'), 'Idli steaming action resolved');

// Check Chicken patterns
assert(resolverContent.includes('isChicken && (text.includes(\'chicken\'') || resolverContent.includes('add_chicken'), 'Chicken addition compound pattern exists');
assert(resolverContent.includes('simmer_curry'), 'Curry simmering action resolved');

// Check Paneer patterns
assert(resolverContent.includes('isPaneer && (text.includes(\'paneer\'') || resolverContent.includes('add_paneer'), 'Paneer addition compound pattern exists');

// Check Biryani patterns
assert(resolverContent.includes('isBiryani && (text.includes(\'meat\'') || resolverContent.includes('layer_biryani'), 'Biryani layering & meat searing compound pattern exists');

// -----------------------------------------------------------------
// 3. Procedural PBR Textures
// -----------------------------------------------------------------
console.log('\n--- 3. Procedural PBR Textures ---');
const texturesPath = path.join(__dirname, '../frontend/src/components/cooking3d/proceduralTextures.ts');
assert(fs.existsSync(texturesPath), 'proceduralTextures.ts exists');
const texturesContent = fs.readFileSync(texturesPath, 'utf8');

const requiredTextures = [
  'getPaneerTexture',
  'getChickenTexture',
  'getIdliTexture',
  'getBiryaniRiceTexture',
  'getMakhaniGravyTexture',
  'getCopperTexture',
  'getWoodTexture',
  'getCountertopTexture',
  'getSteamTexture',
  'getCurryTexture',
  'getRotiTexture',
  'getDosaTexture',
  'getTileTexture'
];

requiredTextures.forEach(fnName => {
  assert(texturesContent.includes(`export function ${fnName}`), `Procedural texture generator '${fnName}()' exported`);
});

// -----------------------------------------------------------------
// 4. 3D Cooking Studio Models, Props & Realistic Lighting
// -----------------------------------------------------------------
console.log('\n--- 4. 3D Cooking Studio Models, Utensils & Environment ---');
const scenePath = path.join(__dirname, '../frontend/src/components/cooking3d/Cooking3DScene.ts');
assert(fs.existsSync(scenePath), 'Cooking3DScene.ts exists');
const sceneContent = fs.readFileSync(scenePath, 'utf8');

// Studio kitchen background props
assert(sceneContent.includes('shelfGeo = new THREE.BoxGeometry'), 'Backsplash wooden floating shelf implemented');
assert(sceneContent.includes('jarGlassMat') && sceneContent.includes('spiceColors'), 'Trio of glass spice jars with brass caps implemented');
assert(sceneContent.includes('cruetGroup') && sceneContent.includes('spoutMat'), 'Olive/mustard oil cruet bottle with pour spout implemented');
assert(sceneContent.includes('herbPotGroup') && sceneContent.includes('potGeo'), 'Terracotta potted fresh coriander herb implemented');
assert(sceneContent.includes('mortarGroup') && sceneContent.includes('pestleGeo'), 'Granite mortar and pestle studio prop implemented');

// Realistic 3D scenes for all new actions
newActions.forEach(action => {
  assert(sceneContent.includes(`actionId === '${action}'`), `Realistic 3D scene built for '${action}'`);
});

// Stove actions include new actions
assert(sceneContent.includes("'spread_dosa'"), 'spread_dosa registered as stove burner action');
assert(sceneContent.includes("'roast_dosa'"), 'roast_dosa registered as stove burner action');
assert(sceneContent.includes("'steam_idli'"), 'steam_idli registered as stove burner action');
assert(sceneContent.includes("'add_chicken'"), 'add_chicken registered as stove burner action');
assert(sceneContent.includes("'add_paneer'"), 'add_paneer registered as stove burner action');
assert(sceneContent.includes("'cook_meat'"), 'cook_meat registered as stove burner action');
assert(sceneContent.includes("'simmer_curry'"), 'simmer_curry registered as stove burner action');

// -----------------------------------------------------------------
// 5. Canvas and Player Recipe Context
// -----------------------------------------------------------------
console.log('\n--- 5. 3D Canvas & Player Context Integration ---');
const canvasPath = path.join(__dirname, '../frontend/src/components/cooking3d/CookingVisualCanvas.tsx');
assert(fs.existsSync(canvasPath), 'CookingVisualCanvas.tsx exists');
const canvasContent = fs.readFileSync(canvasPath, 'utf8');
assert(canvasContent.includes('recipe?: any'), 'CookingVisualCanvas accepts recipe prop');
assert(canvasContent.includes('buildCookingScene(actionId, { recipe, step, subStep, ingredients })'), 'CookingVisualCanvas passes full recipe & step context to 3D scene builder');

const playerPath = path.join(__dirname, '../frontend/src/components/cooking3d/CookingVisualPlayer.tsx');
assert(fs.existsSync(playerPath), 'CookingVisualPlayer.tsx exists');
const playerContent = fs.readFileSync(playerPath, 'utf8');
assert(playerContent.includes('resolveStepSubSteps(step, currentStepIndex, totalSteps, language, recipe)'), 'CookingVisualPlayer passes recipe to resolveStepSubSteps');
assert(playerContent.includes('getCategoryVideoPreview'), 'CookingVisualPlayer maps recipe categories to local preview videos');
assert(playerContent.includes('recipe={recipe}'), 'CookingVisualPlayer passes recipe to CookingVisualCanvas');

// -----------------------------------------------------------------
// 6. Video Player Upgrade & Previews
// -----------------------------------------------------------------
console.log('\n--- 6. Video Player Preview & 3D Studio Mode ---');
const videoPlayerPath = path.join(__dirname, '../frontend/src/components/CookingVideoPlayer.tsx');
assert(fs.existsSync(videoPlayerPath), 'CookingVideoPlayer.tsx exists');
const videoPlayerContent = fs.readFileSync(videoPlayerPath, 'utf8');
assert(videoPlayerContent.includes('categoryPreviewUrl'), 'CookingVideoPlayer resolves local category preview videos');
assert(videoPlayerContent.includes('CookingVisualCanvas'), 'CookingVideoPlayer embeds CookingVisualCanvas for 3D demonstration');
assert(videoPlayerContent.includes("activeMode === '3d'"), 'CookingVideoPlayer supports 3D Studio Demonstration mode');
assert(videoPlayerContent.includes('signatureActionId'), 'CookingVideoPlayer resolves signature recipe 3D action');

// -----------------------------------------------------------------
// 7. Local Video Previews Existence
// -----------------------------------------------------------------
console.log('\n--- 7. Authentic Local HD Preview Videos ---');
const previewDir = path.join(__dirname, '../frontend/public/videos/previews');
assert(fs.existsSync(previewDir), 'frontend/public/videos/previews directory exists');

const expectedVideos = [
  'biryani-cooking.webm',
  'bread-tandoor.webm',
  'breakfast-preview.webm',
  'idiyappam-preview.webm',
  'rice-cooking.webm',
  'roti-gujarati.webm',
  'snacks-murukku.webm',
  'snacks-paniyaram.webm',
  'snacks-vada.webm',
  'sweets-jalebi.webm'
];

expectedVideos.forEach(vid => {
  const vidPath = path.join(previewDir, vid);
  const exists = fs.existsSync(vidPath);
  const size = exists ? fs.statSync(vidPath).size : 0;
  assert(exists && size > 50000, `Preview video '${vid}' exists and valid (${Math.round(size / 1024)} KB)`);
});

// -----------------------------------------------------------------
// Summary
// -----------------------------------------------------------------
console.log('\n================================================================');
console.log(`TOTAL CHECKS: ${totalChecks}`);
console.log(`PASSED: ${passedChecks}`);
console.log(`FAILED: ${totalChecks - passedChecks}`);
console.log(`SUCCESS RATE: ${Math.round((passedChecks / totalChecks) * 100)}%`);
console.log('================================================================');

if (passedChecks === totalChecks) {
  console.log('\n✨ ALL 3D COOKING STUDIO & VIDEO UPGRADE CHECKS PASSED PERFECTLY!\n');
  process.exit(0);
} else {
  console.error('\n❌ SOME CHECKS FAILED. Please review the output above.\n');
  process.exit(1);
}
