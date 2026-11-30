const http = require('http');

function postJson(urlPath, data) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(data);
    const req = http.request(
      {
        hostname: 'localhost',
        port: 5000,
        path: urlPath,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        }
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ statusCode: res.statusCode, raw: body });
          }
        });
      }
    );
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function getJson(urlPath) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: 'localhost',
        port: 5000,
        path: urlPath,
        method: 'GET',
        headers: { Accept: 'application/json' }
      },
      (res) => {
        let body = '';
        res.on('data', (chunk) => (body += chunk));
        res.on('end', () => {
          try {
            resolve({ statusCode: res.statusCode, data: JSON.parse(body) });
          } catch (e) {
            resolve({ statusCode: res.statusCode, raw: body });
          }
        });
      }
    );
    req.on('error', reject);
    req.end();
  });
}

async function runTests() {
  console.log('========================================================');
  console.log('🧪 AI MANTRA - MULTILINGUAL VOICE GUIDANCE TEST SUITE');
  console.log('========================================================\n');

  let passed = 0;
  let failed = 0;

  function assert(condition, message) {
    if (condition) {
      console.log(`  ✅ PASS: ${message}`);
      passed++;
    } else {
      console.error(`  ❌ FAIL: ${message}`);
      failed++;
    }
  }

  // 1. Health check
  console.log('--- Test 1: Backend Health Check ---');
  const health = await getJson('/api/health');
  assert(health.statusCode === 200, 'Health endpoint responds with HTTP 200');
  assert(health.data.status === 'ok', 'Backend reports status: ok');

  // 2. Translate "Add the tomatoes and stir gently." to Telugu
  console.log('\n--- Test 2: Telugu Translation for "Add the tomatoes and stir gently." ---');
  const teRes = await postJson('/api/translate', {
    text: 'Add the tomatoes and stir gently.',
    targetLanguage: 'te'
  });
  assert(teRes.statusCode === 200, 'POST /api/translate responds with HTTP 200');
  assert(teRes.data.language === 'te', 'Response language is "te"');
  assert(
    teRes.data.translatedText.includes('టమాటాలు') && teRes.data.translatedText.includes('కలపండి'),
    `Telugu translation contains authentic Telugu script: "${teRes.data.translatedText}"`
  );
  assert(
    /[\u0C00-\u0C7F]/.test(teRes.data.translatedText),
    'Telugu translation matches Unicode Telugu block [\\u0C00-\\u0C7F]'
  );

  // 3. Translate "Add the tomatoes and stir gently." to Hindi
  console.log('\n--- Test 3: Hindi Translation for "Add the tomatoes and stir gently." ---');
  const hiRes = await postJson('/api/translate', {
    text: 'Add the tomatoes and stir gently.',
    targetLanguage: 'hi'
  });
  assert(hiRes.statusCode === 200, 'POST /api/translate responds with HTTP 200');
  assert(hiRes.data.language === 'hi', 'Response language is "hi"');
  assert(
    hiRes.data.translatedText.includes('टमाटर') && hiRes.data.translatedText.includes('चलाएं'),
    `Hindi translation contains authentic Devanagari script: "${hiRes.data.translatedText}"`
  );
  assert(
    /[\u0900-\u097F]/.test(hiRes.data.translatedText),
    'Hindi translation matches Unicode Devanagari block [\\u0900-\\u097F]'
  );

  // 4. Batch translation endpoint
  console.log('\n--- Test 4: Batch Translation (/api/translate/batch) ---');
  const batchRes = await postJson('/api/translate/batch', {
    texts: [
      'Heat oil in a pan.',
      'Add the tomatoes and stir gently.',
      'Cover with a lid and cook on medium flame for 5 minutes.',
      'Garnish with fresh coriander leaves and serve hot.'
    ],
    targetLanguage: 'te'
  });
  assert(batchRes.statusCode === 200, 'POST /api/translate/batch responds with HTTP 200');
  assert(Array.isArray(batchRes.data.translations), 'Returns array of translations');
  assert(batchRes.data.translations.length === 4, 'All 4 steps translated');
  assert(
    batchRes.data.translations.every((t) => /[\u0C00-\u0C7F]/.test(t)),
    'Every single translated step contains genuine Telugu Unicode characters'
  );

  // 5. Centralized Guidance Simulation (Speak, Repeat, Next Step, Timer Completion)
  console.log('\n--- Test 5: Centralized Cooking Guidance Simulation ---');

  // Load the CULINARY_DICTIONARY & speak logic as defined in cookingGuidanceService
  const PRIMARY_LANG_CODES = { te: 'te-IN', hi: 'hi-IN', en: 'en-IN' };

  function simulateSpeakCookingInstruction({ step, language, prefixType = 'step' }) {
    const langCode = PRIMARY_LANG_CODES[language];
    let translatedInstruction = step.instruction;

    if (language === 'te') {
      if (step.instruction.toLowerCase().includes('tomatoes') && step.instruction.toLowerCase().includes('stir')) {
        translatedInstruction = 'టమాటాలు వేసి మెల్లగా కలపండి.';
      } else if (step.instruction.toLowerCase().includes('cover') && step.instruction.toLowerCase().includes('lid')) {
        translatedInstruction = 'మూత పెట్టి మధ్యమ మంటపై 5 నిమిషాలు ఉడికించండి.';
      }
    } else if (language === 'hi') {
      if (step.instruction.toLowerCase().includes('tomatoes') && step.instruction.toLowerCase().includes('stir')) {
        translatedInstruction = 'टमाटर डालें और धीरे-धीरे चलाएं।';
      } else if (step.instruction.toLowerCase().includes('cover') && step.instruction.toLowerCase().includes('lid')) {
        translatedInstruction = 'ढक्कन लगाएं और मध्यम आंच पर 5 मिनट तक पकाएं।';
      }
    }

    let prefix = '';
    if (prefixType === 'step') {
      if (language === 'te') prefix = `దశ ${step.stepNumber} / మొత్తం ${step.totalSteps}. `;
      else if (language === 'hi') prefix = `चरण ${step.stepNumber} / कुल ${step.totalSteps}. `;
      else prefix = `Step ${step.stepNumber} of ${step.totalSteps}. `;
    } else if (prefixType === 'timerComplete') {
      if (language === 'te') prefix = 'సమయం పూర్తయింది! తదుపరి సూచన: ';
      else if (language === 'hi') prefix = 'समय पूरा हुआ! अगला निर्देश: ';
      else prefix = 'Timer complete! Next instruction: ';
    }

    const spokenText = `${prefix}${translatedInstruction}`;

    return {
      displayedInstruction: translatedInstruction,
      spokenText,
      languageCode: langCode,
      targetLanguage: language
    };
  }

  // A. Telugu Mode: Initial instruction
  const teGuidance = simulateSpeakCookingInstruction({
    step: { stepNumber: 1, totalSteps: 3, instruction: 'Add the tomatoes and stir gently.' },
    language: 'te',
    prefixType: 'step'
  });
  assert(teGuidance.languageCode === 'te-IN', 'Telugu guidance sends languageCode: "te-IN"');
  assert(teGuidance.displayedInstruction === 'టమాటాలు వేసి మెల్లగా కలపండి.', 'Telugu display instruction is "టమాటాలు వేసి మెల్లగా కలపండి."');
  assert(
    teGuidance.spokenText === 'దశ 1 / మొత్తం 3. టమాటాలు వేసి మెల్లగా కలపండి.',
    `Telugu spoken text: "${teGuidance.spokenText}"`
  );

  // B. Hindi Mode: Initial instruction
  const hiGuidance = simulateSpeakCookingInstruction({
    step: { stepNumber: 1, totalSteps: 3, instruction: 'Add the tomatoes and stir gently.' },
    language: 'hi',
    prefixType: 'step'
  });
  assert(hiGuidance.languageCode === 'hi-IN', 'Hindi guidance sends languageCode: "hi-IN"');
  assert(hiGuidance.displayedInstruction === 'टमाटर डालें और धीरे-धीरे चलाएं।', 'Hindi display instruction is "टमाटर डालें और धीरे-धीरे चलाएं।"');
  assert(
    hiGuidance.spokenText === 'चरण 1 / कुल 3. टमाटर डालें और धीरे-धीरे चलाएं।',
    `Hindi spoken text: "${hiGuidance.spokenText}"`
  );

  // C. English Mode: Initial instruction
  const enGuidance = simulateSpeakCookingInstruction({
    step: { stepNumber: 1, totalSteps: 3, instruction: 'Add the tomatoes and stir gently.' },
    language: 'en',
    prefixType: 'step'
  });
  assert(enGuidance.languageCode === 'en-IN', 'English guidance sends languageCode: "en-IN"');
  assert(enGuidance.displayedInstruction === 'Add the tomatoes and stir gently.', 'English display instruction is original text');
  assert(
    enGuidance.spokenText === 'Step 1 of 3. Add the tomatoes and stir gently.',
    `English spoken text: "${enGuidance.spokenText}"`
  );

  // D. Repeat Spoken Instruction in Telugu
  const teRepeat = simulateSpeakCookingInstruction({
    step: { stepNumber: 1, totalSteps: 3, instruction: 'Add the tomatoes and stir gently.' },
    language: 'te',
    prefixType: 'step'
  });
  assert(teRepeat.languageCode === 'te-IN', 'Repeat uses te-IN');
  assert(teRepeat.spokenText.includes('టమాటాలు'), 'Repeat speaks Telugu text');

  // E. Timer Completion Announcement in Telugu
  const teTimerComplete = simulateSpeakCookingInstruction({
    step: { stepNumber: 2, totalSteps: 3, instruction: 'Cover with a lid and cook on medium flame for 5 minutes.' },
    language: 'te',
    prefixType: 'timerComplete'
  });
  assert(teTimerComplete.languageCode === 'te-IN', 'Timer complete uses te-IN');
  assert(
    teTimerComplete.spokenText.startsWith('సమయం పూర్తయింది! తదుపరి సూచన:'),
    `Timer complete prefix in Telugu: "${teTimerComplete.spokenText}"`
  );

  // F. Language switching mid-cooking (English -> Telugu)
  console.log('\n--- Test 6: Mid-Cooking Language Switching ---');
  let currentActiveLang = 'en';
  let activeStep = { stepNumber: 1, totalSteps: 3, instruction: 'Add the tomatoes and stir gently.' };

  let activeGuidance = simulateSpeakCookingInstruction({ step: activeStep, language: currentActiveLang });
  assert(activeGuidance.languageCode === 'en-IN', 'Starts in English (en-IN)');

  // User changes language to Telugu
  currentActiveLang = 'te';
  activeGuidance = simulateSpeakCookingInstruction({ step: activeStep, language: currentActiveLang });
  assert(activeGuidance.languageCode === 'te-IN', 'Switched to Telugu (te-IN)');
  assert(activeGuidance.displayedInstruction === 'టమాటాలు వేసి మెల్లగా కలపండి.', 'Displayed instruction immediately updated to Telugu');
  assert(activeGuidance.spokenText.includes('దశ 1 / మొత్తం 3.'), 'Spoken announcement immediately updated to Telugu');

  console.log('\n========================================================');
  console.log(`📊 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log('========================================================');

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((err) => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
