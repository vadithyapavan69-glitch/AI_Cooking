// Prototype of Comprehensive Culinary Translation Engine for Telugu and Hindi

const INGREDIENT_TRANSLATIONS = {
  te: {
    'dal': 'పప్పు',
    'the dal': 'పప్పును',
    'lentils': 'పప్పు',
    'toor dal': 'కందిపప్పు',
    'moong dal': 'పెసరపప్పు',
    'chana dal': 'శనగపప్పు',
    'tomato': 'టమాటా',
    'the tomato': 'టమాటాలు',
    'tomatoes': 'టమాటాలు',
    'the tomatoes': 'టమాటాలు',
    'spices': 'మసాలా దినుసులు',
    'the spices': 'మసాలాలు',
    'onion': 'ఉల్లిపాయ',
    'the onion': 'ఉల్లిపాయను',
    'onions': 'ఉల్లిపాయలు',
    'the onions': 'ఉల్లిపాయలు',
    'chopped onions': 'తరిగిన ఉల్లిపాయలు',
    'sliced onions': 'సన్నగా తరిగిన ఉల్లిపాయలు',
    'green chili': 'పచ్చిమిర్చి',
    'green chilies': 'పచ్చిమిర్చి',
    'ginger garlic paste': 'అల్లం వెల్లుల్లి పేస్ట్',
    'ginger': 'అల్లం',
    'garlic': 'వెల్లుల్లి',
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
    'coriander leaves': 'కొత్తిమీర',
    'fresh coriander leaves': 'తాజా కొత్తిమీర',
    'fresh coriander': 'కొత్తిమీర',
    'coriander': 'కొత్తిమీర',
    'curry leaves': 'కరివేపాకు',
    'cumin seeds': 'జీలకర్ర',
    'mustard seeds': 'ఆవాలు',
    'water': 'నీళ్లు',
    'cool water': 'చల్లని నీళ్లు',
    'rice': 'బియ్యం',
    'basmati rice': 'బాస్మతి బియ్యం',
    'cooked rice': 'ఉడికించిన అన్నం',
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
    'tamarind pulp': 'చింతపండు రసం'
  },
  hi: {
    'dal': 'दाल',
    'the dal': 'दाल को',
    'lentils': 'दाल',
    'toor dal': 'अरहर दाल',
    'moong dal': 'मूंग दाल',
    'chana dal': 'चना दाल',
    'tomato': 'टमाटर',
    'the tomato': 'टमाटर',
    'tomatoes': 'टमाटर',
    'the tomatoes': 'टमाटर',
    'spices': 'मसाले',
    'the spices': 'मसाले',
    'onion': 'प्याज',
    'the onion': 'प्याज',
    'onions': 'प्याज',
    'the onions': 'प्याज',
    'chopped onions': 'कटा हुआ प्याज',
    'sliced onions': 'बारीक कटा प्याज',
    'green chili': 'हरी मिर्च',
    'green chilies': 'हरी मिर्च',
    'ginger garlic paste': 'अदरक लहसुन पेस्ट',
    'ginger': 'अदरक',
    'garlic': 'लहसुन',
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
    'coriander leaves': 'हरा धनिया',
    'fresh coriander leaves': 'ताजा हरा धनिया',
    'fresh coriander': 'हरा धनिया',
    'coriander': 'धनिया',
    'curry leaves': 'कढ़ी पत्ता',
    'cumin seeds': 'जीरा',
    'mustard seeds': 'राई',
    'water': 'पानी',
    'rice': 'चावल',
    'basmati rice': 'बासमती चावल',
    'cooked rice': 'पका हुआ चावल',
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
    'tamarind pulp': 'इमली का गूदा'
  }
};

const ACTION_PATTERNS = [
  // 1. Wash and cook
  {
    regex: /^wash(?:\s+and\s+rinse)?(?:\s+the)?\s+(.+?)\s+and\s+cook(?:\s+it)?\.?$/i,
    translate: (matches, lang) => {
      const item = matches[1].toLowerCase().trim();
      const translatedItem = INGREDIENT_TRANSLATIONS[lang]?.[item] || INGREDIENT_TRANSLATIONS[lang]?.[`the ${item}`] || item;
      if (lang === 'te') {
        const itemWithAccusative = translatedItem.endsWith('ు') ? translatedItem.slice(0, -1) + 'ును' : `${translatedItem}ను`;
        return `${itemWithAccusative} శుభ్రంగా కడిగి ఉడికించండి.`;
      }
      return `${translatedItem} को अच्छी तरह धोकर पकाएं।`;
    }
  },
  // 2. Add X and Y / Add X
  {
    regex: /^add(?:\s+the)?\s+(.+?)(?:\s+and\s+(.+?))?\.?$/i,
    translate: (matches, lang) => {
      const item1 = matches[1].toLowerCase().trim();
      const item2 = matches[2] ? matches[2].toLowerCase().trim() : null;
      const trans1 = INGREDIENT_TRANSLATIONS[lang]?.[item1] || INGREDIENT_TRANSLATIONS[lang]?.[`the ${item1}`] || item1;
      if (item2) {
        const trans2 = INGREDIENT_TRANSLATIONS[lang]?.[item2] || INGREDIENT_TRANSLATIONS[lang]?.[`the ${item2}`] || item2;
        if (lang === 'te') return `${trans1} మరియు ${trans2} వేయండి.`;
        return `${trans1} और ${trans2} डालें।`;
      }
      if (lang === 'te') return `${trans1} వేయండి.`;
      return `${trans1} डालें।`;
    }
  },
  // 3. Simmer until cooked / Simmer until soft
  {
    regex: /^simmer(?:\s+on\s+low\s+heat|\s+on\s+low\s+flame)?\s+until\s+(cooked|soft|tender|thick|thickens)\.?$/i,
    translate: (matches, lang) => {
      const condition = matches[1].toLowerCase();
      if (lang === 'te') {
        if (condition === 'thick' || condition === 'thickens') return 'గ్రేవీ చిక్కబడే వరకు సన్నని మంటపై మరిగించండి.';
        if (condition === 'soft' || condition === 'tender') return 'ముక్కలు మెత్తబడే వరకు సన్నని మంటపై ఉడికించండి.';
        return 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.';
      }
      if (condition === 'thick' || condition === 'thickens') return 'ग्रेवी गाढ़ी होने तक धीमी आंच पर पकाएं।';
      return 'पूरी तरह पकने तक धीमी आंच पर पकाएं।';
    }
  }
];

function testPattern(sentence, lang) {
  for (const p of ACTION_PATTERNS) {
    const m = sentence.trim().match(p.regex);
    if (m) {
      return p.translate(m, lang);
    }
  }
  return null;
}

console.log('--- Step 1: Wash and cook the dal. ---');
console.log('TE:', testPattern('Wash and cook the dal.', 'te'));
console.log('HI:', testPattern('Wash and cook the dal.', 'hi'));

console.log('--- Step 2: Add the tomato and spices. ---');
console.log('TE:', testPattern('Add the tomato and spices.', 'te'));
console.log('HI:', testPattern('Add the tomato and spices.', 'hi'));

console.log('--- Step 3: Simmer until cooked. ---');
console.log('TE:', testPattern('Simmer until cooked.', 'te'));
console.log('HI:', testPattern('Simmer until cooked.', 'hi'));
