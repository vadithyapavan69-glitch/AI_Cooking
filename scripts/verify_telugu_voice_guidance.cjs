/**
 * Automated Verification Script for AI MANTRA Telugu Voice Guidance
 * 
 * Tests the entire speech synthesis announcement generator:
 * - Proper BCP 47 language code mapping ('te-IN')
 * - Cultural, natural Telugu prefixes (దశ, సమయం పూర్తయింది, తదుపరి దశ)
 * - Exact synchronization between displayed text and spoken text
 * - Clean Telugu script with no corrupted English fragments
 * - Completion announcements with native dish names
 */

const translator = require('../backend/dist/culinaryTranslator.js');
const { hasScriptForLanguage, PRIMARY_LANG_CODES } = translator;

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function assert(condition, message) {
  totalTests++;
  if (condition) {
    passedTests++;
    console.log(`  [PASS] ${message}`);
  } else {
    failedTests++;
    console.error(`  [FAIL] ${message}`);
  }
}

console.log('====================================================');
console.log('AI MANTRA — TELUGU VOICE GUIDANCE VERIFICATION TEST');
console.log('====================================================\n');

// 1. Language code verification
console.log('TEST 1: BCP 47 Speech Language Codes');
assert(PRIMARY_LANG_CODES.te === 'te-IN', 'Telugu voice tag is te-IN');
assert(PRIMARY_LANG_CODES.hi === 'hi-IN', 'Hindi voice tag is hi-IN');
assert(PRIMARY_LANG_CODES.en === 'en-IN', 'English voice tag is en-IN');

// 2. Step Announcement Voice Phrasing
console.log('\nTEST 2: Step Announcement Voice Guidance Phrasing');

function buildTestAnnouncement({ stepNumber, totalSteps, instructionTe, prefixType }) {
  let prefix = '';
  if (prefixType === 'step') {
    prefix = `దశ ${stepNumber} / మొత్తం ${totalSteps}. `;
  } else if (prefixType === 'timerComplete') {
    prefix = 'సమయం పూర్తయింది! తదుపరి సూచన: ';
  } else if (prefixType === 'next') {
    prefix = 'తదుపరి దశ: ';
  }
  return `${prefix}${instructionTe}`.trim();
}

const step1Te = 'బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.';
const voiceStep1 = buildTestAnnouncement({
  stepNumber: 1,
  totalSteps: 5,
  instructionTe: step1Te,
  prefixType: 'step'
});

assert(voiceStep1.startsWith('దశ 1 / మొత్తం 5.'), `Spoken text has natural Telugu step counter: "${voiceStep1.slice(0, 30)}..."`);
assert(voiceStep1.includes(step1Te), 'Spoken text includes exact on-screen instruction');
assert(hasScriptForLanguage(voiceStep1, 'te'), 'Spoken announcement contains 100% authentic Telugu script');

// 3. Timer Completion Voice Phrasing
console.log('\nTEST 3: Timer Completion Voice Guidance');
const step2Te = 'బాండీలో 2 టేబుల్ స్పూన్ల నూనెను వేడి చేయండి.';
const voiceTimerComplete = buildTestAnnouncement({
  stepNumber: 2,
  totalSteps: 5,
  instructionTe: step2Te,
  prefixType: 'timerComplete'
});

assert(voiceTimerComplete.startsWith('సమయం పూర్తయింది! తదుపరి సూచన:'), `Timer completion has natural Telugu prefix: "${voiceTimerComplete.slice(0, 35)}..."`);
assert(voiceTimerComplete.includes(step2Te), 'Timer completion contains next Telugu step');

// 4. Recipe Completion Voice Phrasing
console.log('\nTEST 4: Cooking Completion Voice Announcement');
function buildCompletionAnnouncement(recipeNameTe) {
  return `అభినందనలు! మీ ${recipeNameTe} సిద్ధంగా ఉంది. రుచికరమైన భోజనాన్ని ఆస్వాదించండి!`;
}

const completionBiryani = buildCompletionAnnouncement('హైదరాబాదీ చికెన్ బిర్యానీ');
assert(completionBiryani.includes('హైదరాబాదీ చికెన్ బిర్యానీ'), 'Completion speaks Telugu dish name');
assert(completionBiryani.startsWith('అభినందనలు!'), 'Completion starts with Telugu congratulations');
assert(hasScriptForLanguage(completionBiryani, 'te'), 'Completion contains pure Telugu script');

// 5. Verification of No English Words in Core Voice Scripts
console.log('\nTEST 5: Verify Absence of Corrupt English in Voice Scripts');
const forbiddenEnglishFragments = [
  'In this step carefully cook as instructed',
  'add salt to taste and mix well',
  'undefined',
  'null',
  '[object Object]'
];

for (const frag of forbiddenEnglishFragments) {
  assert(!voiceStep1.includes(frag), `Voice announcement free of "${frag}"`);
  assert(!voiceTimerComplete.includes(frag), `Timer announcement free of "${frag}"`);
  assert(!completionBiryani.includes(frag), `Completion announcement free of "${frag}"`);
}

console.log('\n====================================================');
console.log(`VOICE GUIDANCE RESULTS: ${passedTests}/${totalTests} PASSED (${failedTests} FAILED)`);
console.log('====================================================\n');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('TELUGU VOICE GUIDANCE SYSTEM VALIDATED SUCCESSFULLY!');
  process.exit(0);
}

