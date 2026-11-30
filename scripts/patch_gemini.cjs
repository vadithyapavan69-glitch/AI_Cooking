const fs = require('fs');
const path = require('path');

const geminiFilePath = path.resolve(__dirname, '../backend/src/gemini.ts');
const content = fs.readFileSync(geminiFilePath, 'utf-8');

const markerStart = '// Culinary Translation Dictionary for Telugu (te) and Hindi (hi)';
const markerEnd = 'const TRANSLATIONS_CACHE_FILE = path.resolve(process.cwd(), \'data\', \'translations_cache.json\');';

const idxStart = content.indexOf(markerStart);
if (idxStart === -1) {
  console.error('markerStart not found!');
  process.exit(1);
}

const idxEnd = content.indexOf(markerEnd);
if (idxEnd === -1) {
  console.error('markerEnd not found!');
  process.exit(1);
}

const before = content.slice(0, idxStart);
const after = content.slice(idxEnd);

const middle = `// Re-export central culinary translation helpers from culinaryTranslator
export {
  CULINARY_DICTIONARY,
  translateCulinaryFallback,
  translateRecipeLocally,
  hasScriptForLanguage
};

/**
 * Context-aware Recipe Translator using Gemini.
 * Follows natural Telugu spoken by an experienced home cook:
 * - Natural grammatical inflection (accusative -ను/-ని, locative -లో, instrumental -తో)
 * - Correct culinary loan words in natural Telugu script (బాండీ, పాన్, కుక్కర్, స్పూన్, గ్రేవీ, దోశ, చపాతీ)
 * - Preserves original English recipe fields strictly; populates nameTe, descriptionTe, steps[].instructionTe, steps[].tipsTe, etc.
 * - Never alters quantities, timing, or temperatures.
 */
export async function translateRecipeWithGemini(
  recipe: Recipe,
  targetLanguage: SupportedLanguage
): Promise<Recipe> {
  if (!recipe || targetLanguage === 'en') {
    return recipe;
  }

  // 1. Build an immediate localized baseline with our rich local culinary engine
  const localizedBase = translateRecipeLocally(recipe, targetLanguage);

  const client = getGeminiClient();
  if (!client) {
    return localizedBase;
  }

  const langName = targetLanguage === 'te'
    ? 'natural, conversational Telugu as spoken by an experienced Telugu home cook (e.g. "బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.")'
    : 'natural Hindi in Devanagari script';

  try {
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('Recipe translation timeout')), 10000)
    );

    const promptPayload = {
      name: recipe.name,
      description: recipe.description,
      safetyNotes: recipe.safetyNotes,
      ingredients: (recipe.ingredients || []).map((i) => ({ name: i.name, quantity: i.quantity })),
      steps: (recipe.steps || []).map((s) => ({
        stepNumber: s.stepNumber,
        instruction: s.instruction,
        tips: s.tips,
        visualDescription: s.visualDescription
      }))
    };

    const prompt = \`You are an expert culinary translator and native chef.
Translate the following recipe into \${langName}.
CRITICAL RULES:
1. Translate contextually, not literal word-for-word. Sound like an experienced home cook.
2. PRESERVE ALL NUMBERS, COOKING TIMES, TEMPERATURES, AND QUANTITIES EXACTLY.
3. For Telugu: Use correct Telugu grammar (accusative -ను/-ని, locative -లో, instrumental -తో). Keep familiar loanwords in Telugu script (బాండీ, పాన్, కుక్కర్, స్పూన్, గ్రేవీ, దోశ, చపాతీ).
4. Return ONLY valid JSON matching this schema:
{
  "name": "string (translated recipe title)",
  "description": "string (translated recipe description)",
  "safetyNotes": "string (translated safety notes)",
  "ingredients": [
    { "name": "string (translated ingredient name)", "quantity": "string (quantity with translated units)" }
  ],
  "steps": [
    {
      "stepNumber": number,
      "instruction": "string (translated cooking instruction)",
      "tips": "string (translated chef tip or empty)",
      "visualDescription": "string (translated visual description or empty)"
    }
  ]
}

Recipe to translate:
\${JSON.stringify(promptPayload, null, 2)}\`;

    const interaction = await Promise.race([
      client.interactions.create({
        model: 'gemini-3.8-flash',
        input: prompt,
        response_format: { type: 'text', mime_type: 'application/json' }
      }),
      timeoutPromise
    ]);

    const outputText = interaction.output_text;
    if (!outputText) {
      return localizedBase;
    }

    const parsed = JSON.parse(outputText);
    if (!parsed || typeof parsed !== 'object') {
      return localizedBase;
    }

    const langKey = targetLanguage === 'te' ? 'Te' : 'Hi';

    // Merge translated strings while keeping original English completely untouched!
    const updatedRecipe: Recipe = {
      ...localizedBase,
      [\`name\${langKey}\`]: parsed.name && hasScriptForLanguage(parsed.name, targetLanguage)
        ? parsed.name
        : localizedBase[\`name\${langKey}\` as 'nameTe' | 'nameHi'],
      [\`description\${langKey}\`]: parsed.description && hasScriptForLanguage(parsed.description, targetLanguage)
        ? parsed.description
        : localizedBase[\`description\${langKey}\` as 'descriptionTe' | 'descriptionHi'],
      [\`safetyNotes\${langKey}\`]: parsed.safetyNotes && hasScriptForLanguage(parsed.safetyNotes, targetLanguage)
        ? parsed.safetyNotes
        : localizedBase[\`safetyNotes\${langKey}\` as 'safetyNotesTe' | 'safetyNotesHi'],
      ingredients: (localizedBase.ingredients || []).map((ing, idx) => {
        const transIng = parsed.ingredients?.[idx];
        return {
          ...ing,
          [\`name\${langKey}\`]: transIng?.name && hasScriptForLanguage(transIng.name, targetLanguage)
            ? transIng.name
            : ing[\`name\${langKey}\` as 'nameTe' | 'nameHi'],
          [\`quantity\${langKey}\`]: transIng?.quantity || ing[\`quantity\${langKey}\` as 'quantityTe' | 'quantityHi']
        };
      }),
      steps: (localizedBase.steps || []).map((st, idx) => {
        const transStep = parsed.steps?.find((s: any) => s.stepNumber === st.stepNumber) || parsed.steps?.[idx];
        const newInst = transStep?.instruction && hasScriptForLanguage(transStep.instruction, targetLanguage)
          ? transStep.instruction
          : st[\`instruction\${langKey}\` as 'instructionTe' | 'instructionHi'];
        const newTips = transStep?.tips && hasScriptForLanguage(transStep.tips, targetLanguage)
          ? transStep.tips
          : st[\`tips\${langKey}\` as 'tipsTe' | 'tipsHi'];
        const newVisual = transStep?.visualDescription && hasScriptForLanguage(transStep.visualDescription, targetLanguage)
          ? transStep.visualDescription
          : st[\`visualDescription\${langKey}\` as 'visualDescriptionTe' | 'visualDescriptionHi'];

        if (newInst) {
          const cacheKey = \`\${targetLanguage}:\${st.instruction.trim()}\`;
          backendTranslationCache.set(cacheKey, newInst);
          persistTranslationToDisk(cacheKey, newInst);
        }
        if (st.tips && newTips) {
          const cacheKey = \`\${targetLanguage}:\${st.tips.trim()}\`;
          backendTranslationCache.set(cacheKey, newTips);
          persistTranslationToDisk(cacheKey, newTips);
        }

        return {
          ...st,
          [\`instruction\${langKey}\`]: newInst,
          [\`tips\${langKey}\`]: newTips,
          [\`visualDescription\${langKey}\`]: newVisual
        };
      })
    };

    return updatedRecipe;
  } catch (err: any) {
    console.warn(\`[Gemini Translate Recipe] Falling back to local culinary translation for "\${recipe.name}":\`, err?.message);
    return localizedBase;
  }
}

`;

let updated = before + middle + after;

// Also enhance prompt in translateTextWithGemini
updated = updated.replace(
  'You are an expert culinary translator. Translate the following cooking step instruction or recipe text directly and naturally into',
  'You are an expert culinary translator and experienced home cook. Translate the following cooking instruction into natural, polite'
);

fs.writeFileSync(geminiFilePath, updated, 'utf-8');
console.log('Successfully patched backend/src/gemini.ts');
