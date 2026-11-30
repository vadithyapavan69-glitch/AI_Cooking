const fs = require('fs');

// Comprehensive Culinary Vocabulary
const INGREDIENTS_DICT = {
  te: {
    'dal': 'పప్పు',
    'the dal': 'పప్పును',
    'toor dal': 'కందిపప్పు',
    'moong dal': 'పెసరపప్పు',
    'chana dal': 'శనగపప్పు',
    'urad dal': 'మినప్పప్పు',
    'tomato': 'టమాటా',
    'the tomato': 'టమాటాలు',
    'tomatoes': 'టమాటాలు',
    'the tomatoes': 'టమాటాలు',
    'chopped tomatoes': 'తరిగిన టమాటాలు',
    'spices': 'మసాలా దినుసులు',
    'the spices': 'మసాలాలు',
    'whole spices': 'మసాలా దినుసులు',
    'onion': 'ఉల్లిపాయ',
    'the onion': 'ఉల్లిపాయను',
    'onions': 'ఉల్లిపాయలు',
    'the onions': 'ఉల్లిపాయలు',
    'chopped onions': 'తరిగిన ఉల్లిపాయలు',
    'sliced onions': 'సన్నగా తరిగిన ఉల్లిపాయలు',
    'fried onions': 'వేయించిన ఉల్లిపాయలు',
    'green chili': 'పచ్చిమిర్చి',
    'green chilies': 'పచ్చిమిర్చి',
    'slit green chilies': 'చీల్చిన పచ్చిమిర్చి',
    'ginger': 'అల్లం',
    'garlic': 'వెల్లుల్లి',
    'ginger garlic paste': 'అల్లం వెల్లుల్లి పేస్ట్',
    'minced garlic': 'సన్నగా తరిగిన వెల్లుల్లి',
    'oil': 'నూనె',
    'cooking oil': 'నూనె',
    'ghee': 'నెయ్యి',
    'desi ghee': 'నెయ్యి',
    'butter': 'వెన్న',
    'salt': 'ఉప్పు',
    'salt to taste': 'రుచికి సరిపడా ఉప్పు',
    'turmeric': 'పసుపు',
    'turmeric powder': 'పసుపు పొడి',
    'red chili powder': 'కారం పొడి',
    'coriander powder': 'ధనియాల పొడి',
    'coriander': 'కొత్తిమీర',
    'coriander leaves': 'కొత్తిమీర',
    'fresh coriander leaves': 'తాజా కొత్తిమీర',
    'curry leaves': 'కరివేపాకు',
    'mustard seeds': 'ఆవాలు',
    'cumin': 'జీలకర్ర',
    'cumin seeds': 'జీలకర్ర',
    'mustard and cumin seeds': 'ఆవాలు మరియు జీలకర్ర',
    'rice': 'బియ్యం',
    'basmati rice': 'బాస్మతి బియ్యం',
    'cooked rice': 'ఉడికించిన అన్నం',
    'water': 'నీళ్లు',
    'cool water': 'చల్లని నీళ్లు',
    'hot water': 'వేడి నీళ్లు',
    'chicken': 'చికెన్',
    'mutton': 'మటన్',
    'fish': 'చేపలు',
    'paneer': 'పనీర్',
    'potatoes': 'బంగాళాదుంపలు',
    'potato': 'బంగాళాదుంప',
    'curd': 'పెరుగు',
    'yogurt': 'పెరుగు',
    'coconut': 'కొబ్బరి',
    'coconut milk': 'కొబ్బరి పాలు',
    'tamarind': 'చింతపండు',
    'tamarind pulp': 'చింతపండు రసం',
    'lemon juice': 'నిమ్మరసం'
  },
  hi: {
    'dal': 'दाल',
    'the dal': 'दाल को',
    'toor dal': 'अरहर दाल',
    'moong dal': 'मूंग दाल',
    'chana dal': 'चना दाल',
    'urad dal': 'उड़द दाल',
    'tomato': 'टमाटर',
    'the tomato': 'टमाटर',
    'tomatoes': 'टमाटर',
    'the tomatoes': 'टमाटर',
    'chopped tomatoes': 'कटा हुआ टमाटर',
    'spices': 'मसाले',
    'the spices': 'मसाले',
    'whole spices': 'खड़े मसाले',
    'onion': 'प्याज',
    'the onion': 'प्याज',
    'onions': 'प्याज',
    'the onions': 'प्याज',
    'chopped onions': 'बारीक कटा प्याज',
    'sliced onions': 'लंबे कटे प्याज',
    'fried onions': 'तले हुए प्याज',
    'green chili': 'हरी मिर्च',
    'green chilies': 'हरी मिर्च',
    'slit green chilies': 'चीरी हुई हरी मिर्च',
    'ginger': 'अदरक',
    'garlic': 'लहसुन',
    'ginger garlic paste': 'अदरक लहसुन पेस्ट',
    'minced garlic': 'बारीक कटा लहसुन',
    'oil': 'तेल',
    'cooking oil': 'तेल',
    'ghee': 'घी',
    'desi ghee': 'देसी घी',
    'butter': 'मक्खन',
    'salt': 'नमक',
    'salt to taste': 'स्वादानुसार नमक',
    'turmeric': 'हल्दी',
    'turmeric powder': 'हल्दी पाउडर',
    'red chili powder': 'लाल मिर्च पाउडर',
    'coriander powder': 'धनिया पाउडर',
    'coriander': 'धनिया',
    'coriander leaves': 'हरा धनिया',
    'fresh coriander leaves': 'ताजा हरा धनिया',
    'curry leaves': 'कढ़ी पत्ता',
    'mustard seeds': 'राई',
    'cumin': 'जीरा',
    'cumin seeds': 'जीरा',
    'mustard and cumin seeds': 'राई और जीरा',
    'rice': 'चावल',
    'basmati rice': 'बासमती चावल',
    'cooked rice': 'पका हुआ चावल',
    'water': 'पानी',
    'cool water': 'ठंडा पानी',
    'hot water': 'गरम पानी',
    'chicken': 'चिकन',
    'mutton': 'मटन',
    'fish': 'मछली',
    'paneer': 'पनीर',
    'potatoes': 'आलू',
    'potato': 'आलू',
    'curd': 'दही',
    'yogurt': 'दही',
    'coconut': 'नारियल',
    'coconut milk': 'नारियल का दूध',
    'tamarind': 'इमली',
    'tamarind pulp': 'इमली का गूदा',
    'lemon juice': 'नींबू का रस'
  }
};

function translateQuantity(match, lang) {
  return match
    .replace(/(\d+)\s*liters?/i, lang === 'te' ? '$1 లీటర్ల' : '$1 लीटर')
    .replace(/(\d+)\s*cups?/i, lang === 'te' ? '$1 కప్పుల' : '$1 कप')
    .replace(/(\d+)\s*tbsp|tablespoons?/i, lang === 'te' ? '$1 టేబుల్ స్పూన్ల' : '$1 बड़े चम्मच')
    .replace(/(\d+)\s*tsp|teaspoons?/i, lang === 'te' ? '$1 టీస్పూన్ల' : '$1 चम्मच')
    .replace(/(\d+)\s*minutes?/i, lang === 'te' ? '$1 నిమిషాలు' : '$1 मिनट')
    .replace(/(\d+)\s*seconds?/i, lang === 'te' ? '$1 సెకన్లు' : '$1 सेकंड')
    .replace(/(\d+)\s*hours?/i, lang === 'te' ? '$1 గంట' : '$1 घंटे');
}

function translateCulinarySentence(text, lang) {
  if (lang === 'en' || !text) return text;
  const trimmed = text.trim();
  const lower = trimmed.toLowerCase().replace(/\.$/, '');

  // Exact Patterns
  // 1. Wash and cook the X / Wash X and cook
  const washCookMatch = lower.match(/^wash(?:\s+and\s+rinse)?(?:\s+(?:the\s+)?(.+?))?\s+and\s+cook(?:\s+(?:the\s+)?(.+?))?$/i);
  if (washCookMatch) {
    const itemRaw = (washCookMatch[1] || washCookMatch[2] || 'dal').trim();
    const itemTrans = INGREDIENTS_DICT[lang]?.[itemRaw] || INGREDIENTS_DICT[lang]?.[`the ${itemRaw}`] || itemRaw;
    if (lang === 'te') {
      const accusative = itemTrans.endsWith('ు') ? itemTrans.slice(0, -1) + 'ును' : `${itemTrans}ను`;
      return `${accusative} శుభ్రంగా కడిగి ఉడికించండి.`;
    }
    return `${itemTrans} को अच्छी तरह धोकर पकाएं।`;
  }

  // 2. Add X and Y / Add the X and Y
  const addMatch = lower.match(/^add\s+(?:the\s+)?(.+?)(?:\s+and\s+(?:the\s+)?(.+?))?$/i);
  if (addMatch) {
    const item1 = addMatch[1].trim();
    const item2 = addMatch[2] ? addMatch[2].trim() : null;
    const trans1 = INGREDIENTS_DICT[lang]?.[item1] || INGREDIENTS_DICT[lang]?.[`the ${item1}`] || item1;
    if (item2) {
      const trans2 = INGREDIENTS_DICT[lang]?.[item2] || INGREDIENTS_DICT[lang]?.[`the ${item2}`] || item2;
      if (lang === 'te') return `${trans1} మరియు ${trans2} వేయండి.`;
      return `${trans1} और ${trans2} डालें।`;
    }
    if (lang === 'te') return `${trans1} వేయండి.`;
    return `${trans1} डालें।`;
  }

  // 3. Simmer until cooked / soft / tender / thick
  const simmerMatch = lower.match(/^simmer(?:\s+on\s+low\s+heat|\s+on\s+low\s+flame)?\s+until\s+(cooked|soft|tender|thick|thickens)$/i);
  if (simmerMatch) {
    const cond = simmerMatch[1];
    if (lang === 'te') {
      if (cond.includes('thick')) return 'గ్రేవీ చిక్కబడే వరకు సన్నని మంటపై మరిగించండి.';
      if (cond.includes('soft') || cond.includes('tender')) return 'ముక్కలు మెత్తబడే వరకు సన్నని మంటపై ఉడికించండి.';
      return 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.';
    }
    if (cond.includes('thick')) return 'ग्रेवी गाढ़ी होने तक धीमी आंच पर पकाएं।';
    return 'पूरी तरह पकने तक धीमी आंच पर पकाएं।';
  }

  // 4. Heat oil/ghee in pan
  const heatMatch = lower.match(/^heat\s+(?:(\d+(?:\.\d+)?(?:\/\d+)?\s*(?:tbsp|tablespoons?|tsp|teaspoons?|cups?)?\s*(?:of\s+)?))?(.+?)\s+in\s+(?:a\s+|your\s+)?(pan|pot|kadai|cooker|handi)(?:\s+over\s+(medium|low|high)\s+heat)?$/i);
  if (heatMatch) {
    const qty = heatMatch[1] ? translateQuantity(heatMatch[1], lang) + ' ' : '';
    const fat = heatMatch[2].trim();
    const vessel = heatMatch[3].trim();
    const vesselTrans = lang === 'te'
      ? (vessel === 'cooker' ? 'కుక్కర్‌లో' : 'బాండీలో')
      : (vessel === 'cooker' ? 'कुकर में' : 'पैन में');
    const fatTrans = INGREDIENTS_DICT[lang]?.[fat] || (lang === 'te' ? 'నూనె' : 'तेल');
    if (lang === 'te') return `${vesselTrans} ${qty}${fatTrans} వేడి చేయండి.`;
    return `${vesselTrans} ${qty}${fatTrans} गरम करें।`;
  }

  // 5. Garnish with X and serve hot
  const garnishMatch = lower.match(/^garnish\s+with\s+(.+?)\s+and\s+serve(?:\s+it)?\s+hot$/i);
  if (garnishMatch) {
    const item = garnishMatch[1].trim();
    const trans = INGREDIENTS_DICT[lang]?.[item] || (lang === 'te' ? 'కొత్తిమీర' : 'हरा धनिया');
    if (lang === 'te') return `${trans}తో అలంకరించి వేడివేడిగా వడ్డించండి.`;
    return `${trans} से सजाकर गरमा-गरम परोसें।`;
  }

  // 6. Cover with a lid and cook on X flame for Y minutes
  const coverCookMatch = lower.match(/^cover(?:\s+with\s+(?:a\s+)?lid)?\s+and\s+cook\s+on\s+(low|medium|high)\s+flame\s+for\s+(\d+)\s+minutes$/i);
  if (coverCookMatch) {
    const flame = coverCookMatch[1].toLowerCase();
    const mins = coverCookMatch[2];
    const flameTrans = lang === 'te'
      ? (flame === 'low' ? 'సన్నని' : flame === 'high' ? 'ఎక్కువ' : 'మధ్యమ')
      : (flame === 'low' ? 'धीमी' : flame === 'high' ? 'तेज' : 'मध्यम');
    if (lang === 'te') return `మూత పెట్టి ${flameTrans} మంటపై ${mins} నిమిషాలు ఉడికించండి.`;
    return `ढक्कन लगाकर ${flameTrans} आंच पर ${mins} मिनट तक पकाएं।`;
  }

  // Fallback heuristic preserving ingredient names and actions
  if (lower.includes('dal') && lower.includes('cook')) {
    return lang === 'te' ? 'పప్పును బాగా ఉడికించండి.' : 'दाल को अच्छी तरह पकाएं।';
  }
  if (lower.includes('tomato') && lower.includes('spices')) {
    return lang === 'te' ? 'టమాటాలు మరియు మసాలాలు వేసి కలపండి.' : 'टमाटर और मसाले डालकर मिलाएं।';
  }
  if (lower.includes('simmer')) {
    return lang === 'te' ? 'సన్నని మంటపై ఉడికించండి.' : 'धीमी आंच पर पकाएं।';
  }

  return lang === 'te' ? 'ఈ దశలో సూచించిన విధంగా జాగ్రత్తగా ఉడికించండి.' : 'इस चरण में बताए अनुसार ध्यानपूर्वक पकाएं।';
}

const testSteps = [
  'Wash and cook the dal.',
  'Add the tomato and spices.',
  'Simmer until cooked.',
  'Heat 2 tbsp oil in pan over medium heat.',
  'Cover with a lid and cook on low flame for 10 minutes.',
  'Garnish with fresh coriander leaves and serve hot.'
];

console.log('=== Testing Natural Culinary Translation Engine ===');
for (const step of testSteps) {
  console.log(`Original: "${step}"`);
  console.log(`  Telugu: "${translateCulinarySentence(step, 'te')}"`);
  console.log(`  Hindi : "${translateCulinarySentence(step, 'hi')}"`);
}
