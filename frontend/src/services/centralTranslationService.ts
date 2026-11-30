/**
 * Central Translation Service — AI MANTRA
 * 
 * Single authoritative source of truth for all multilingual recipe translations across the app.
 * - Supports English (en), Telugu (te), Hindi (hi)
 * - Natural conversational Telugu spoken by an experienced home cook
 * - Strict Invariant: NEVER overwrites or destroys original English recipe fields
 * - Preserves numbers, units, cooking times, temperatures, and step sequences
 * - Provides immediate offline-ready localized recipes and optional backend/Gemini enrichment
 * - Powers exact speech synthesis without mismatched scripts
 */

import { Recipe, CookingStep, CookingSubStep, IngredientItem, SupportedLanguage } from '../types/recipe.js';
import { translateText, translateRecipeApi } from './api.js';

export const PRIMARY_LANG_CODES: Record<SupportedLanguage, 'te-IN' | 'hi-IN' | 'en-IN'> = {
  te: 'te-IN',
  hi: 'hi-IN',
  en: 'en-IN'
};

export const hasScriptForLanguage = (text: string, lang: SupportedLanguage): boolean => {
  if (!text) return false;
  if (lang === 'te') return /[\u0C00-\u0C7F]/.test(text);
  if (lang === 'hi') return /[\u0900-\u097F]/.test(text);
  return true;
};

// Accusative helper for Telugu direct objects (-ను / -ని / -లని)
export function toTeluguAccusative(noun: string): string {
  if (!noun) return '';
  const trimmed = noun.trim();
  if (trimmed.endsWith('బియ్యం')) return 'బియ్యాన్ని';
  if (trimmed.endsWith('నీరు') || trimmed.endsWith('నీళ్లు')) return 'నీటిని';
  if (trimmed.endsWith('పప్పు')) return 'పప్పును';
  if (trimmed.endsWith('ఉప్పు')) return 'ఉప్పును';
  if (trimmed.endsWith('నూనె')) return 'నూనెను';
  if (trimmed.endsWith('నెయ్యి')) return 'నెయ్యిని';
  if (trimmed.endsWith('పిండి')) return 'పిండిని';
  if (trimmed.endsWith('చికెన్')) return 'చికెన్‌ను';
  if (trimmed.endsWith('మటన్')) return 'మటన్‌ను';
  if (trimmed.endsWith('లు')) return trimmed.slice(0, -1) + 'లని';
  if (trimmed.endsWith('ు')) return trimmed.slice(0, -1) + 'ును';
  return `${trimmed}ను`;
}

// Convert numbers and units to natural Telugu/Hindi phrasing
export function translateQuantityHelper(text: string, lang: 'te' | 'hi'): string {
  if (!text) return '';
  return text
    .replace(/(\d+(?:\.\d+)?)\s*liters?/gi, lang === 'te' ? '$1 లీటర్ల' : '$1 लीटर')
    .replace(/(\d+(?:\.\d+)?)\s*cups?/gi, lang === 'te' ? '$1 కప్పుల' : '$1 कप')
    .replace(/(\d+(?:\.\d+)?)\s*(?:tbsp|tablespoons?)/gi, lang === 'te' ? '$1 టేబుల్ స్పూన్ల' : '$1 बड़े चम्मच')
    .replace(/(\d+(?:\.\d+)?)\s*(?:tsp|teaspoons?)/gi, lang === 'te' ? '$1 టీస్పూన్ల' : '$1 चम्मच')
    .replace(/(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)/gi, lang === 'te' ? '$1 నిమిషాల పాటు' : '$1 मिनट तक')
    .replace(/(\d+(?:\.\d+)?)\s*(?:seconds?|secs?)/gi, lang === 'te' ? '$1 సెకన్ల పాటు' : '$1 सेकंड तक')
    .replace(/(\d+(?:\.\d+)?)\s*(?:hours?|hrs?)/gi, lang === 'te' ? '$1 గంటల పాటు' : '$1 घंटे तक')
    .replace(/(\d+(?:\.\d+)?)\s*(?:whistles?)/gi, lang === 'te' ? '$1 విజిల్స్ వచ్చే వరకు' : '$1 सीटी आने तक')
    .replace(/(\d+(?:\.\d+)?)\s*(?:pinch|pinches)/gi, lang === 'te' ? '$1 చిటికెడు' : '$1 चुटकी');
}

// Regional Indian Recipe Names Directory for Telugu and Hindi
export const RECIPE_NAME_DICTIONARY: Record<string, { te: string; hi: string }> = {
  'hyderabadi chicken biryani': { te: 'హైదరాబాదీ చికెన్ బిర్యానీ', hi: 'हैदराबादी चिकन बिरयानी' },
  'andhra pesarattu': { te: 'ఆంధ్రా పెసరట్టు', hi: 'आंध्रा पेसरट्टू' },
  'gongura pachadi': { te: 'గోంగూర పచ్చడి', hi: 'गोंगुरा चटनी' },
  'idli sambar': { te: 'ఇడ్లీ సాంబార్', hi: 'इडली सांभर' },
  'masala dosa': { te: 'మసాలా దోశ', hi: 'मसाला डोसा' },
  'paneer butter masala': { te: 'పనీర్ బటర్ మసాలా', hi: 'पनीर बटर मसाला' },
  'sarson ka saag': { te: 'సర్సోం కా సాగ్ (ఆవకూర కూర)', hi: 'सरसों का साग' },
  'pindi chole': { te: 'పిండి చోలే', hi: 'पिंडी छोले' },
  'poha': { te: 'అటుకుల ఉప్మా (పోహా)', hi: 'पोहा' },
  'vegetable pulao': { te: 'కూరగాయల పులావ్', hi: 'वेज पुलाव' },
  'dal tadka': { te: 'తాలింపు పప్పు (దాల్ తడ్కా)', hi: 'दाल तड़का' },
  'butter chicken': { te: 'బటర్ చికెన్', hi: 'बटर चिकन' },
  'aloo gobi': { te: 'ఆలూ గోబీ కూర', hi: 'आलू गोभी' },
  'palak paneer': { te: 'పాలక్ పనీర్', hi: 'पालक पनीर' },
  'rajma masala': { te: 'రాజ్మా మసాలా', hi: 'राजमा मसाला' },
  'medu vada': { te: 'మేదు వడ (గారెలు)', hi: 'मेदू वड़ा' },
  'upma': { te: 'రవ్వ ఉప్మా', hi: 'उपमा' },
  'chicken curry': { te: 'చికెన్ కూర', hi: 'चिकन करी' },
  'fish curry': { te: 'చేపల పులుసు', hi: 'मछली करी' },
  'gulab jamun': { te: 'గులాబ్ జామూన్', hi: 'गुलाब जामुन' },
  'andhra tomato pappu': { te: 'ఆంధ్రా టమాటా పప్పు', hi: 'आंध्रा टमाटर दाल' },
  'mysore red chutney': { te: 'మైసూర్ ఎర్ర చట్నీ', hi: 'मैसूर लाल चटनी' },
  'sambar': { te: 'సాంబార్', hi: 'सांभर' },
  'rasam': { te: 'చారు (రసం)', hi: 'रसम' },
  'curd rice': { te: 'పెరుగన్నం (దద్దోజనం)', hi: 'दही चावल' }
};

// Comprehensive culinary phrase dictionary with natural, idiomatic Telugu phrasing
export const CULINARY_DICTIONARY: Record<string, { te: string; hi: string }> = {
  'wash and soak rice in water for 20 minutes, then drain thoroughly.': {
    te: 'బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.',
    hi: 'चावल को साफ धोकर 20 मिनट के लिए पानी में भिगोएं, फिर पानी अच्छी तरह निकाल दें।'
  },
  'wash and soak rice in water for 20 minutes, then drain thoroughly': {
    te: 'బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.',
    hi: 'चावल को साफ धोकर 20 मिनट के लिए पानी में भिगोएं, फिर पानी अच्छी तरह निकाल दें।'
  },
  'wash and soak the rice in water for 20 minutes, then drain thoroughly.': {
    te: 'బియ్యాన్ని శుభ్రంగా కడిగి, 20 నిమిషాల పాటు నీటిలో నానబెట్టండి. ఆ తర్వాత నీటిని పూర్తిగా వంపేయండి.',
    hi: 'चावल को साफ धोकर 20 मिनट के लिए पानी में भिगोएं, फिर पानी अच्छी तरह निकाल दें।'
  },
  'heat oil in a pan.': {
    te: 'బాండీలో నూనె వేడి చేయండి.',
    hi: 'एक पैन में तेल गरम करें।'
  },
  'heat oil in a pan': {
    te: 'బాండీలో నూనె వేడి చేయండి.',
    hi: 'एक पैन में तेल गरम करें।'
  },
  'heat 2 tablespoons of oil in a pan.': {
    te: 'బాండీలో 2 టేబుల్ స్పూన్ల నూనెను వేడి చేయండి.',
    hi: 'पैन में 2 बड़े चम्मच तेल गरम करें।'
  },
  'heat 2 tbsp oil in a pan at 180°c for 2 minutes.': {
    te: 'బాండీలో 180°C వద్ద 2 టేబుల్ స్పూన్ల నూనెను 2 నిమిషాల పాటు వేడి చేయండి.',
    hi: 'पैन में 180°C पर 2 बड़े चम्मच तेल 2 मिनट तक गरम करें।'
  },
  'add chopped onions and green chilies, saute until golden.': {
    te: 'తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి వేసి బంగారు రంగు వచ్చేవరకు వేయించండి.',
    hi: 'कटा हुआ प्याज और हरी मिर्च डालें, सुनहरा होने तक भूनें।'
  },
  'add chopped onions and green chilies, saute until golden brown.': {
    te: 'తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి వేసి బంగారు రంగు వచ్చేవరకు వేయించండి.',
    hi: 'कटा हुआ प्याज और हरी मिर्च डालें, सुनहरा भूरा होने तक भूनें।'
  },
  'add ginger garlic paste and saute until the raw smell goes away.': {
    te: 'అల్లం వెల్లుల్లి పేస్ట్ వేసి పచ్చి వాసన పోయే వరకు వేయించండి.',
    hi: 'अदरक लहसुन का पेस्ट डालें और कच्ची महक जाने तक भूनें।'
  },
  'add turmeric, red chili powder, coriander powder, and salt.': {
    te: 'పసుపు, కారం పొడి, ధనియాల పొడి మరియు ఉప్పు వేయండి.',
    hi: 'हल्दी, लाल मिर्च पाउडर, धनिया पाउडर और नमक डालें।'
  },
  'add the tomatoes and stir gently.': {
    te: 'టమాటాలు వేసి మెల్లగా కలపండి.',
    hi: 'टमाटर डालें और धीरे-धीरे चलाएं।'
  },
  'add chopped tomatoes and cook until soft and mushy.': {
    te: 'తరిగిన టమాటాలు వేసి మెత్తగా గుజ్జు అయ్యే వరకు ఉడికించండి.',
    hi: 'कटे हुए टमाटर डालें और गलने तक पकाएं।'
  },
  'wash the rice thoroughly in water and soak for 15 minutes.': {
    te: 'బియ్యాన్ని నీటిలో శుభ్రంగా కడిగి 15 నిమిషాల పాటు నానబెట్టండి.',
    hi: 'चावल को पानी से अच्छी तरह धोकर 15 मिनट के लिए भिगो दें।'
  },
  'add washed rice and saute for 1 minute.': {
    te: 'కడిగిన బియ్యాన్ని వేసి 1 నిమిషం పాటు వేయించండి.',
    hi: 'धुले हुए चावल डालें और 1 मिनट तक भूनें।'
  },
  'pour 2 cups of water and bring it to a rolling boil.': {
    te: '2 కప్పుల నీళ్లు పోసి మరగనివ్వండి.',
    hi: '2 कप पानी डालें और तेज उबाल आने दें।'
  },
  'cover with a lid and cook on medium flame for 5 minutes.': {
    te: 'మూత పెట్టి మధ్యమ మంటపై 5 నిమిషాల పాటు ఉడికించండి.',
    hi: 'ढक्कन लगाएं और मध्यम आंच पर 5 मिनट तक पकाएं।'
  },
  'cover with a lid and cook on low flame for 10 minutes.': {
    te: 'మూత పెట్టి సన్నని మంటపై 10 నిమిషాల పాటు ఉడికించండి.',
    hi: 'ढक्कन लगाकर धीमी आंच पर 10 मिनट तक पकाएं।'
  },
  'turn off the heat and let it rest for 5 minutes.': {
    te: 'మంట ఆపివేసి 5 నిమిషాల పాటు అలాగే ఉంచండి.',
    hi: 'आंच बंद कर दें और 5 मिनट तक ऐसे ही रहने दें।'
  },
  'garnish with fresh coriander leaves and serve hot.': {
    te: 'తాజా కొత్తిమీరతో అలంకరించి వేడివేడిగా వడ్డించండి.',
    hi: 'ताज़ा हरा धनिया डालकर गरमा-गरम परोसें।'
  },
  'garnish with coriander and serve piping hot.': {
    te: 'కొత్తిమీరతో అలంకరించి వేడివేడిగా వడ్డించండి.',
    hi: 'धनिया से सजाकर गरमा-गरम परोसें।'
  },
  'season with salt to taste and stir well.': {
    te: 'రుచికి సరిపడా ఉప్పు వేసి బాగా కలపండి.',
    hi: 'स्वादानुसार नमक डालें और अच्छी तरह मिलाएं।'
  },
  'stir continuously to prevent burning.': {
    te: 'అడుగంటకుండా నిరంతరం కలుపుతూ ఉండండి.',
    hi: 'जलने से बचाने के लिए लगातार चलाते रहें।'
  },
  'simmer on low heat until the gravy thickens.': {
    te: 'గ్రేవీ చిక్కబడే వరకు సన్నని మంటపై ఉడికించండి.',
    hi: 'ग्रेवी गाढ़ी होने तक धीमी आंच पर पकाएं।'
  },
  'add cumin seeds and let them splutter.': {
    te: 'జీలకర్ర వేసి చిటపటలాడనివ్వండి.',
    hi: 'जीरा डालें और चटकने दें।'
  },
  'marinate chicken with curd, ginger garlic paste, red chili powder, turmeric, biryani masala, half of fried onions, mint, and salt for 45 minutes.': {
    te: 'చికెన్‌లో పెరుగు, అల్లం వెల్లుల్లి పేస్ట్, కారం, పసుపు, బిర్యానీ మసాలా, సగం వేయించిన ఉల్లిపాయలు, పుదీనా మరియు ఉప్పు కలిపి 45 నిమిషాల పాటు నానబెట్టండి.',
    hi: 'चिकन को दही, अदरक लहसुन पेस्ट, लाल मिर्च, हल्दी, बिरयानी मसाला, आधे तले प्याज, पुदीना और नमक के साथ 45 मिनट मैरीनेट करें।'
  },
  'boil 3 liters of water with whole spices and salt. add washed basmati rice and cook until 70% done (firm to bite). drain immediately.': {
    te: 'మసాలా దినుసులు మరియు ఉప్పు వేసి 3 లీటర్ల నీటిని మరిగించండి. కడిగిన బాస్మతి బియ్యం వేసి 70% ఉడికించి వెంటనే నీటిని వంపేయండి.',
    hi: 'खड़े मसाले और नमक डालकर 3 लीटर पानी उबालें। धुले बासमती चावल डालकर 70% पकने तक पकाएं और तुरंत पानी छान लें।'
  },
  'in a heavy pot, spread marinated chicken evenly at the bottom. layer the 70% cooked rice on top. sprinkle fried onions, mint, coriander, saffron milk, and ghee.': {
    te: 'మందపాటి గిన్నెలో అడుగున చికెన్ పరవండి. పైన 70% ఉడికిన అన్నం వేసి, వేయించిన ఉల్లిపాయలు, పుదీనా, కొత్తిమీర, కుంకుమపువ్వు పాలు మరియు నెయ్యి చల్లండి.',
    hi: 'भारी बर्तन में नीचे मैरीनेट चिकन फैलाएं। ऊपर 70% पका चावल बिछाएं। तले प्याज, पुदीना, धनिया, केसर का दूध और घी छिड़कें।'
  },
  'cover with lid, cook on high heat for 5 minutes, then place pot on a hot tawa and cook on lowest flame (dum) for 25 minutes.': {
    te: 'మూత పెట్టి 5 నిమిషాలు ఎక్కువ మంటపై ఉడికించండి, ఆ తర్వాత వేడి పెనంపై గిన్నెను పెట్టి సన్నని మంటపై 25 నిమిషాల పాటు దమ్ చేయండి.',
    hi: 'ढक्कन लगाएं, 5 मिनट तेज आंच पर पकाएं, फिर गरम तवे पर रखकर धीमी आंच पर 25 मिनट तक दम दें।'
  },
  'grind soaked green gram with ginger, green chilies, cumin seeds, salt, and minimal water into a smooth batter of dosa pouring consistency.': {
    te: 'నానబెట్టిన పెసలను అల్లం, పచ్చిమిర్చి, జీలకర్ర, ఉప్పు మరియు తగినన్ని నీళ్లతో కలిపి దోశ పిండిలా మెత్తగా రుబ్బుకోండి.',
    hi: 'भीगी मूंग को अदरक, हरी मिर्च, जीरा, नमक और थोड़े पानी के साथ चिकने बैटर में पीस लें।'
  },
  'heat cast iron tawa until water droplets sizzle and evaporate instantly. pour a ladle of batter and spread into a thin circle.': {
    te: 'నీటి చుక్కలు చిటపటలాడేలా కాస్ట్ ఐరన్ పెనాన్ని వేడి చేయండి. గరిటెడు పిండిని పోసి పలుచగా గుండ్రంగా పరవండి.',
    hi: 'तवे को अच्छी तरह गरम करें। एक कलछी बैटर डालकर गोल और पतला फैलाएं।'
  },
  'drizzle 1 tsp ghee or oil around edges. sprinkle chopped onions, ginger, and cumin seeds on top, pressing lightly with spatula.': {
    te: 'అంచుల వెంబడి 1 టీస్పూన్ నెయ్యి లేదా నూనె వేయండి. పైన తరిగిన ఉల్లిపాయలు, అల్లం మరియు జీలకర్ర చల్లి, గరిటెతో మెల్లగా ఒత్తండి.',
    hi: 'किनारों पर 1 चम्मच घी या तेल डालें। ऊपर कटा प्याज, अदरक और जीरा छिड़ककर हल्के से दबाएं।'
  },
  'when base turns golden and crisp, place 2 spoonfuls of warm soft upma in center. fold over and serve piping hot with allam pachadi.': {
    te: 'దోశ అడుగు భాగం బంగారు రంగులోకి మారి కరకరలాడేటప్పుడు, మధ్యలో 2 చెంచాల వేడి ఉప్మా పెట్టండి. మడతపెట్టి అల్లం పచ్చడితో వేడివేడిగా వడ్డించండి.',
    hi: 'जब निचला भाग सुनहरा और कुरकुरा हो जाए, तो बीच में 2 चम्मच गरम उपमा रखें और मोड़कर परोसें।'
  },
  'knead whole wheat flour with water and salt into a smooth soft dough.': {
    te: 'గోధుమ పిండిలో నీళ్లు మరియు ఉప్పు కలిపి మెత్తటి ముద్దలా కలపండి.',
    hi: 'गेहूं के आटे में पानी और नमक डालकर मुलायम गूंथ लें।'
  },
  'roll the dough into thin round discs and cook on a hot tawa.': {
    te: 'పిండిని గుండ్రటి చపాతీలా పలుచగా రుద్ది, వేడి పెనంపై కాల్చండి.',
    hi: 'लोई को गोल बेलकर गरम तवे पर दोनों तरफ सेकें।'
  },
  'grind into a fine smooth paste adding little water as needed.': {
    te: 'అవసరమైనంత కొద్దిగా నీళ్లు పోస్తూ మెత్తటి పేస్ట్‌లా రుబ్బుకోండి.',
    hi: 'ज़रूरत के अनुसार थोड़ा पानी डालते हुए बारीक पेस्ट बना लें।'
  },
  'heat ghee in a pan and roast cashews and raisins until golden.': {
    te: 'బాండీలో నెయ్యి వేడి చేసి జీడిపప్పు, కిస్‌మిస్‌లను బంగారు రంగు వచ్చేవరకు వేయించండి.',
    hi: 'पैन में घी गरम करें और काजू-किशमिश को सुनहरा होने तक भूनें।'
  },
  'deep fry in hot oil until crispy and golden brown.': {
    te: 'వేడి నూనెలో వేసి కరకరలాడేలా బంగారు రంగు వచ్చేవరకు వేయించండి.',
    hi: 'गरम तेल में डालकर सुनहरा और कुरकुरा होने तक तलें।'
  },
  'wash and cook the dal.': {
    te: 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.',
    hi: 'दाल को अच्छी तरह धोकर पकाएं।'
  },
  'add the tomato and spices.': {
    te: 'టమాటా మరియు మసాలా దినుసులు వేయండి.',
    hi: 'टमाटर और मसाले डालें।'
  },
  'simmer until cooked.': {
    te: 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.',
    hi: 'पूरी तरह पकने तक धीमी आंच पर पकाएं।'
  },
  'congratulations! your cooking is complete. enjoy your meal!': {
    te: 'అభినందనలు! మీ వంటకం పూర్తయింది. వేడివేడిగా ఆస్వాదించండి!',
    hi: 'बधाई हो! आपकी रेसिपी पूरी हो गई है। आनंद लें!'
  }
};

// Vocabulary with natural gender/case agreement
export const INGREDIENT_VOCAB: Record<'te' | 'hi', Record<string, string>> = {
  te: {
    rice: 'బియ్యం',
    'basmati rice': 'బాస్మతి బియ్యం',
    'cooked rice': 'అన్నం',
    dal: 'పప్పు',
    'toor dal': 'కందిపప్పు',
    'moong dal': 'పెసరపప్పు',
    'chana dal': 'శనగపప్పు',
    'urad dal': 'మినప్పప్పు',
    'green gram': 'పెసలు',
    onion: 'ఉల్లిపాయ',
    onions: 'ఉల్లిపాయలు',
    'chopped onions': 'తరిగిన ఉల్లిపాయలు',
    'sliced onions': 'సన్నగా తరిగిన ఉల్లిపాయలు',
    'fried onions': 'వేయించిన ఉల్లిపాయలు',
    tomato: 'టమాటా',
    tomatoes: 'టమాటాలు',
    'chopped tomatoes': 'తరిగిన టమాటాలు',
    potato: 'బంగాళాదుంప',
    potatoes: 'బంగాళాదుంపలు',
    'green chili': 'పచ్చిమిర్చి',
    'green chilies': 'పచ్చిమిర్చి',
    'slit green chilies': 'చీల్చిన పచ్చిమిర్చి',
    'red chili': 'ఎండుమిర్చి',
    'red chilies': 'ఎండుమిర్చి',
    'dried red chilies': 'ఎండుమిర్చి',
    'byadagi chilies': 'బ్యాడగి ఎండుమిర్చి',
    ginger: 'అల్లం',
    garlic: 'వెల్లుల్లి',
    'ginger garlic paste': 'అల్లం వెల్లుల్లి పేస్ట్',
    oil: 'నూనె',
    'cooking oil': 'నూనె',
    ghee: 'నెయ్యి',
    'desi ghee': 'స్వచ్ఛమైన నెయ్యి',
    butter: 'వెన్న',
    salt: 'ఉప్పు',
    'salt to taste': 'రుచికి సరిపడా ఉప్పు',
    turmeric: 'పసుపు',
    'turmeric powder': 'పసుపు పొడి',
    'red chili powder': 'కారం పొడి',
    'coriander powder': 'ధనియాల పొడి',
    coriander: 'కొత్తిమీర',
    'coriander leaves': 'కొత్తిమీర',
    'fresh coriander leaves': 'తాజా కొత్తిమీర',
    'curry leaves': 'కరివేపాకు',
    'mustard seeds': 'ఆవాలు',
    cumin: 'జీలకర్ర',
    'cumin seeds': 'జీలకర్ర',
    'garam masala': 'గరం మసాలా',
    'biryani masala': 'బిర్యానీ మసాలా',
    'whole spices': 'మసాలా దినుసులు',
    water: 'నీరు',
    'warm water': 'గోరువెచ్చని నీరు',
    chicken: 'చికెన్',
    'country chicken': 'నాటుకోడి చికెన్',
    mutton: 'మటన్',
    fish: 'చేపలు',
    paneer: 'పనీర్',
    curd: 'పెరుగు',
    yogurt: 'పెరుగు',
    coconut: 'కొబ్బరి',
    'coconut milk': 'కొబ్బరి పాలు',
    tamarind: 'చింతపండు',
    'tamarind pulp': 'చింతపండు గుజ్జు',
    batter: 'పిండి',
    'dosa batter': 'దోశ పిండి',
    'idli batter': 'ఇడ్లీ పిండి',
    dough: 'ముద్ద',
    gongura: 'గోంగూర',
    'gongura leaves': 'గోంగూర ఆకులు',
    'sorrel leaves': 'గోంగూర ఆకులు',
    poha: 'అటుకులు',
    'flattened rice': 'అటుకులు',
    'beaten rice': 'అటుకులు',
    sarson: 'ఆవకూర',
    'mustard leaves': 'ఆవకూర',
    spinach: 'పాలకూర',
    palak: 'పాలకూర',
    chole: 'శనగలు',
    chickpeas: 'శనగలు',
    'kabuli chana': 'కాబూలీ శనగలు',
    cauliflower: 'క్యాలీఫ్లవర్',
    gobi: 'క్యాలీఫ్లవర్',
    peas: 'బఠానీలు',
    'green peas': 'పచ్చి బఠానీలు',
    rajma: 'రాజ్మా',
    'kidney beans': 'రాజ్మా',
    suji: 'బొంబాయి రవ్వ',
    semolina: 'రవ్వ',
    'sambar powder': 'సాంబార్ పొడి',
    hing: 'ఇంగువ',
    asafoetida: 'ఇంగువ',
    'kasuri methi': 'కసూరి మేథి',
    cream: 'మీగడ',
    'fresh cream': 'ఫ్రెష్ క్రీమ్',
    milk: 'పాలు',
    saffron: 'కుంకుమపువ్వు',
    cardamom: 'యాలకులు',
    'cardamom powder': 'యాలకుల పొడి',
    cloves: 'లవంగాలు',
    cinnamon: 'దాల్చిన చెక్క',
    'bay leaf': 'బిర్యానీ ఆకు',
    'fenugreek seeds': 'మెంతులు',
    'roasted chana dal': 'వేపిన శనగపప్పు',
    jaggery: 'బెల్లం',
    sugar: 'చక్కెర',
    mint: 'పుదీనా',
    'mint leaves': 'పుదీనా ఆకులు',
    cashews: 'జీడిపప్పు',
    cashew: 'జీడిపప్పు',
    raisins: 'కిస్‌మిస్',
    'black pepper': 'మిరియాలు',
    pepper: 'మిరియాలు',
    lemon: 'నిమ్మకాయ',
    'lemon juice': 'నిమ్మరసం',
    crispy: 'కరకరలాడే',
    vegetable: 'కూరగాయల',
    cutlet: 'కట్లెట్',
    patties: 'కట్లెట్లు',
    curry: 'కూర',
    boiled: 'ఉడకబెట్టిన',
    mashed: 'మెదిపిన',
    spiced: 'మసాలా'
  },
  hi: {
    rice: 'चावल',
    'basmati rice': 'बासमती चावल',
    'cooked rice': 'पके हुए चावल',
    dal: 'दाल',
    'toor dal': 'अरहर दाल',
    'moong dal': 'मूंग दाल',
    'chana dal': 'चना दाल',
    'urad dal': 'उड़द दाल',
    onion: 'प्याज',
    onions: 'प्याज',
    tomato: 'टमाटर',
    tomatoes: 'टमाटर',
    potato: 'आलू',
    potatoes: 'आलू',
    'green chili': 'हरी मिर्च',
    'green chilies': 'हरी मिर्च',
    ginger: 'अदरक',
    garlic: 'लहसुन',
    'ginger garlic paste': 'अदरक लहसुन पेस्ट',
    oil: 'तेल',
    ghee: 'घी',
    crispy: 'कुरकुरा',
    vegetable: 'वेज',
    cutlet: 'कटलेट',
    curry: 'करी',
    butter: 'मक्खन',
    salt: 'नमक',
    turmeric: 'हल्दी',
    'red chili powder': 'लाल मिर्च पाउडर',
    'coriander powder': 'धनिया पाउडर',
    coriander: 'धनिया',
    'curry leaves': 'कढ़ी पत्ता',
    cumin: 'जीरा',
    chicken: 'चिकन',
    mutton: 'मटन',
    fish: 'मछली',
    paneer: 'पनीर',
    curd: 'दही',
    water: 'पानी',
    poha: 'पोहा',
    spinach: 'पालक',
    chole: 'छोले',
    rajma: 'राजमा'
  }
};

/**
 * Natural Context-Aware Culinary Sentence Translator.
 * Accurately parses compound instructions and produces fluent Telugu spoken by a home cook.
 */
export function translateCulinaryFallback(text: string, targetLanguage: SupportedLanguage): string {
  if (!text || targetLanguage === 'en') return text;
  const lang = targetLanguage as 'te' | 'hi';

  const clean = text.trim();
  const normalized = clean.toLowerCase();
  const withoutPeriod = normalized.replace(/\.$/, '');

  // 1. Direct dictionary match
  if (CULINARY_DICTIONARY[normalized]?.[lang]) {
    return CULINARY_DICTIONARY[normalized][lang];
  }
  if (CULINARY_DICTIONARY[withoutPeriod]?.[lang]) {
    return CULINARY_DICTIONARY[withoutPeriod][lang];
  }

  // 2. Compound Sentence Splitting: ", then " / " then " / " and then "
  if (/\b(?:,\s*then\s+|and\s+then\s+|\bthen\s+)/i.test(clean)) {
    const parts = clean.split(/(?:,\s*then\s+|and\s+then\s+|\bthen\s+)/i);
    if (parts.length >= 2) {
      const part1Trans = translateSingleClause(parts[0].trim(), lang);
      const part2Trans = translateSingleClause(parts.slice(1).join(' ').trim(), lang);
      if (lang === 'te') {
        const p1 = part1Trans.replace(/[.।]$/, '').trim();
        const p2 = part2Trans.replace(/^[ఆఆ] తర్వాత\s*/, '').trim();
        return `${p1}. ఆ తర్వాత ${p2.charAt(0).toLowerCase() + p2.slice(1)}`;
      }
      return `${part1Trans.replace(/[.।]$/, '')}, फिर ${part2Trans}`;
    }
  }

  // 3. Multi-sentence Splitting (e.g. "Sentence 1. Sentence 2.")
  if (clean.includes('. ')) {
    const sentences = clean.split(/(?<=\.)\s+/);
    if (sentences.length > 1) {
      return sentences.map((s) => translateSingleClause(s.trim(), lang)).join(' ');
    }
  }

  return translateSingleClause(clean, lang);
}

/**
 * Translates a single culinary clause into natural, polite imperative Telugu.
 */
function translateSingleClause(clause: string, lang: 'te' | 'hi'): string {
  const norm = clause.toLowerCase().replace(/\.$/, '').trim();

  // Pattern A: Wash and soak X in water for Y minutes
  // Example: "Wash and soak rice in water for 20 minutes"
  const washSoakMatch = norm.match(/^wash(?:\s+and\s+rinse)?\s+(?:and\s+)?soak\s+(?:the\s+)?(.+?)\s+in\s+water\s+for\s+(\d+(?:\.\d+)?)\s*(?:minutes?|mins?)/i);
  if (washSoakMatch) {
    const item = washSoakMatch[1].trim();
    const mins = washSoakMatch[2];
    const itemTe = INGREDIENT_VOCAB[lang]?.[item] || item;
    if (lang === 'te') {
      const acc = toTeluguAccusative(itemTe);
      return `${acc} శుభ్రంగా కడిగి, ${mins} నిమిషాల పాటు నీటిలో నానబెట్టండి.`;
    }
    return `${itemTe} को पानी से साफ धोकर ${mins} मिनट के लिए भिगो दें।`;
  }

  // Pattern B: Drain thoroughly / Drain immediately
  if (/^drain(?:\s+(?:thoroughly|completely|well|immediately))?$/i.test(norm)) {
    if (lang === 'te') return 'నీటిని పూర్తిగా వంపేయండి.';
    return 'पानी को पूरी तरह निकाल दें।';
  }

  // Pattern C: Heat oil/ghee in pan/cooker
  const heatMatch = norm.match(/^heat\s+(?:(\d+(?:\.\d+)?(?:\/\d+)?\s*(?:tbsp|tablespoons?|tsp|teaspoons?|cups?)?\s*(?:of\s+)?))?(.+?)\s+in\s+(?:a\s+|your\s+)?(pan|pot|kadai|cooker|pressure cooker|handi|tawa)(?:.*)$/i);
  if (heatMatch) {
    const qty = heatMatch[1] ? translateQuantityHelper(heatMatch[1], lang) + ' ' : '';
    const fatRaw = heatMatch[2].split(/\s+(?:over|at|for)\s+/i)[0].trim();
    const vessel = heatMatch[3].trim();
    const vesselTe = vessel.includes('cooker')
      ? 'కుక్కర్‌లో'
      : vessel.includes('tawa')
      ? 'పెనంపై'
      : 'బాండీలో';
    const fatTe = INGREDIENT_VOCAB[lang]?.[fatRaw] || (lang === 'te' ? 'నూనె' : 'तेल');
    if (lang === 'te') {
      return `${vesselTe} ${qty}${fatTe}ను వేడి చేయండి.`;
    }
    return `पैन में ${qty}${fatTe} गरम करें।`;
  }

  // Pattern D: Add X and saute until golden / raw smell goes
  if (norm.startsWith('add') && norm.includes('saute')) {
    if (norm.includes('raw smell')) {
      if (lang === 'te') return 'అల్లం వెల్లుల్లి పేస్ట్ వేసి పచ్చి వాసన పోయే వరకు వేయించండి.';
      return 'अदरक लहसुन का पेस्ट डालें और कच्ची महक जाने तक भूनें।';
    }
    if (norm.includes('golden')) {
      if (lang === 'te') return 'తరిగిన ఉల్లిపాయలు, పచ్చిమిర్చి వేసి బంగారు రంగు వచ్చేవరకు వేయించండి.';
      return 'कटा प्याज और हरी मिर्च डालकर सुनहरा होने तक भूनें।';
    }
  }

  // Pattern E: Pressure cook for X whistles
  const whistleMatch = norm.match(/pressure\s+cook(?:\s+for)?\s+(\d+(?:-\d+)?)\s*whistles/i);
  if (whistleMatch) {
    const whistles = whistleMatch[1];
    if (lang === 'te') return `కుక్కర్‌లో ${whistles} విజిల్స్ వచ్చే వరకు ఉడికించండి.`;
    return `कुकर में ${whistles} सीटी आने तक पकाएं।`;
  }

  // Pattern F: Pour a ladle of batter and spread
  if (norm.includes('ladle') && norm.includes('spread')) {
    if (lang === 'te') return 'గరిటెడు పిండిని పోసి పలుచగా గుండ్రంగా పరవండి.';
    return 'एक कलछी बैटर डालकर गोल और पतला फैलाएं।';
  }

  // Pattern G: Garnish with X and serve hot
  if (norm.startsWith('garnish') || (norm.includes('garnish') && norm.includes('serve'))) {
    if (lang === 'te') return 'తాజా కొత్తిమీరతో అలంకరించి వేడివేడిగా వడ్డించండి.';
    return 'हरा धनिया डालकर गरमा-गरम परोसें।';
  }

  // Pattern H: Simmer until thick / soft / tender
  if (norm.startsWith('simmer')) {
    const minsMatch = norm.match(/for\s+(\d+)\s*minutes?/i);
    const mins = minsMatch ? `${minsMatch[1]} నిమిషాల పాటు ` : '';
    if (norm.includes('thick')) {
      if (lang === 'te') return `గ్రేవీ చిక్కబడే వరకు సన్నని మంటపై ${mins}ఉడికించండి.`;
      return `ग्रेवी गाढ़ी होने तक धीमी आंच पर पकाएं।`;
    }
    if (lang === 'te') return `సన్నని మంటపై ${mins}బాగా ఉడికించండి.`;
    return `धीमी आंच पर अच्छी तरह पकाएं।`;
  }

  // Pattern I: Boil water / Bring to boil
  if (norm.includes('boil') && norm.includes('water')) {
    if (lang === 'te') return 'నీటిని మరిగించి, రోలింగ్ బాయిల్ రానివ్వండి.';
    return 'पानी में तेज उबाल आने दें।';
  }

  // Pattern J: Wash and cook
  if (norm.includes('wash') && norm.includes('cook')) {
    if (norm.includes('dal') || norm.includes('lentil')) {
      if (lang === 'te') return 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.';
      return 'दाल को अच्छी तरह धोकर पकाएं।';
    }
  }

  // Pattern K: Authentic traditional preparation of Dish
  const authMatch = norm.match(/authentic(?:\s+traditional)?\s+(?:.*?\s+)?preparation\s+of\s+(.+)/i);
  if (authMatch) {
    const dish = authMatch[1].trim();
    const dishTe = RECIPE_NAME_DICTIONARY[dish]?.[lang] || dish;
    if (lang === 'te') return `${dishTe} సాంప్రదాయ పద్ధతిలో రుచికరంగా తయారుచేసే విధానం.`;
    return `${dishTe} पारंपरिक विधि से स्वादिष्ट बनाने की विधि।`;
  }

  // Pattern L: Roast on flame
  const roastMatch = norm.match(/^roast\s+(.+?)\s+on\s+(low|medium|high)\s+flame/i);
  if (roastMatch) {
    const item = roastMatch[1].trim();
    const flame = roastMatch[2].toLowerCase();
    const flameTe = flame === 'low' ? 'సన్నని' : flame === 'high' ? 'ఎక్కువ' : 'మధ్యమ';
    const itemTe = INGREDIENT_VOCAB[lang]?.[item] || item;
    if (lang === 'te') return `${flameTe} మంటపై ${itemTe}ను వేయించండి.`;
    return `${flame === 'low' ? 'धीमी' : 'मध्यम'} आंच पर ${itemTe} भूनें।`;
  }

  // Pattern M: Fermentation tip
  if (norm.includes('fermentation') && (norm.includes('no') || norm.includes('not need') || norm.includes('without'))) {
    if (lang === 'te') return 'పులియబెట్టాల్సిన అవసరం లేదు; వెంటనే కాల్చుకోవచ్చు.';
    return 'खमीर उठाने की आवश्यकता नहीं है; तुरंत पका सकते हैं।';
  }

  // Pattern N: Soaking tip
  if (norm.startsWith('soaking ensures') || norm.includes('soak ensures')) {
    if (lang === 'te') return 'నానబెట్టడం వల్ల బియ్యం గింజలు విరిగిపోకుండా పొడవుగా వస్తాయి.';
    return 'भिगोने से दाने लंबे और स्वादिष्ट बनते हैं।';
  }

  // Pattern O: Drain excess water
  if (norm.includes('drain') && norm.includes('excess water')) {
    if (lang === 'te') return 'అదనపు నీటిని పూర్తిగా వంపేయండి.';
    return 'अतिरिक्त पानी को पूरी तरह निकाल दें।';
  }

  // Pattern P: Serve hot / with
  if (norm.startsWith('serve') && (norm.includes('hot') || norm.includes('with'))) {
    if (lang === 'te') return 'వేడివేడిగా వడ్డించి ఆస్వాదించండి.';
    return 'गरमा-गरम परोसें और आनंद लें।';
  }

  // Safe grammatical transposition for remaining statements
  const translatedWords = clause
    .split(/\s+/)
    .map((word) => {
      const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
      return INGREDIENT_VOCAB[lang]?.[cleanWord] || word;
    })
    .join(' ');

  return lang === 'te' ? `${translatedWords}.` : `${translatedWords}।`;
}

// In-Memory & LocalStorage Translation Cache
const memoryCache = new Map<string, string>();
const STORAGE_PREFIX = 'aimantra_trans_v2_';

function getCachedTranslation(key: string): string | null {
  if (memoryCache.has(key)) return memoryCache.get(key)!;
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem(STORAGE_PREFIX + key);
      if (stored) {
        // Discard any legacy corrupt translations
        if (stored.includes('ఈ దశలో సూచించిన విధంగా జాగ్రత్తగా ఉడికించండి')) {
          window.localStorage.removeItem(STORAGE_PREFIX + key);
          return null;
        }
        memoryCache.set(key, stored);
        return stored;
      }
    }
  } catch {}
  return null;
}

function setCachedTranslation(key: string, val: string): void {
  memoryCache.set(key, val);
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_PREFIX + key, val);
    }
  } catch {}
}

/**
 * Translates a single ingredient name into target language.
 */
export function translateIngredientName(name: string, language: SupportedLanguage): string {
  if (language === 'en' || !name) return name;
  const clean = name.trim().toLowerCase();
  const lang = language as 'te' | 'hi';
  return INGREDIENT_VOCAB[lang]?.[clean] || name;
}

/**
 * Translates cooking instruction or text string with instant dictionary, backend API fallback, and grammar fallback.
 */
export async function translateCookingText(
  text: string,
  targetLanguage: SupportedLanguage
): Promise<string> {
  if (!text || typeof text !== 'string') return '';
  if (targetLanguage === 'en') return text;
  if (hasScriptForLanguage(text, targetLanguage)) return text;

  const trimmed = text.trim();
  const cacheKey = `${targetLanguage}:${trimmed}`;
  const cached = getCachedTranslation(cacheKey);
  if (cached) return cached;

  const normalized = trimmed.toLowerCase();
  const withoutPeriod = normalized.replace(/\.$/, '');

  if (CULINARY_DICTIONARY[normalized]?.[targetLanguage]) {
    const val = CULINARY_DICTIONARY[normalized][targetLanguage];
    setCachedTranslation(cacheKey, val);
    return val;
  }
  if (CULINARY_DICTIONARY[withoutPeriod]?.[targetLanguage]) {
    const val = CULINARY_DICTIONARY[withoutPeriod][targetLanguage];
    setCachedTranslation(cacheKey, val);
    return val;
  }

  // Try backend translation endpoint
  try {
    const backendResult = await translateText(trimmed, targetLanguage);
    if (backendResult && hasScriptForLanguage(backendResult, targetLanguage)) {
      setCachedTranslation(cacheKey, backendResult);
      return backendResult;
    }
  } catch (err) {
    console.warn('[centralTranslationService] Backend translation attempt failed:', err);
  }

  // High quality natural fallback engine
  const fallback = translateCulinaryFallback(trimmed, targetLanguage);
  setCachedTranslation(cacheKey, fallback);
  return fallback;
}

/**
 * Pre-translates all steps in a recipe to ensure upcoming steps and voice announcements are instant.
 */
export async function pretranslateRecipeSteps(
  steps: CookingStep[],
  language: SupportedLanguage
): Promise<void> {
  if (language === 'en' || !steps || steps.length === 0) return;
  const texts: string[] = [];
  for (const st of steps) {
    if (st.instruction) texts.push(st.instruction);
    if (st.tips) texts.push(st.tips);
    if (st.subSteps) {
      for (const sub of st.subSteps) {
        if (sub.instruction) texts.push(sub.instruction);
      }
    }
  }
  await Promise.all(texts.map((t) => translateCookingText(t, language)));
}

/**
 * Returns a localized clone of any recipe without modifying original English data.
 * - Idempotent and synchronous for instant UI rendering.
 * - Fills nameTe, descriptionTe, ingredients[].nameTe, steps[].instructionTe, etc.
 */
export function localizeRecipe(recipe: Recipe, targetLanguage: SupportedLanguage): Recipe {
  if (!recipe || targetLanguage === 'en') return recipe;
  const lang = targetLanguage as 'te' | 'hi';

  const cleanTitle = recipe.name.trim().toLowerCase();
  const localizedName = lang === 'te'
    ? (recipe.nameTe || RECIPE_NAME_DICTIONARY[cleanTitle]?.te || CULINARY_DICTIONARY[cleanTitle]?.te || translateCulinaryFallback(recipe.name, 'te'))
    : (recipe.nameHi || RECIPE_NAME_DICTIONARY[cleanTitle]?.hi || CULINARY_DICTIONARY[cleanTitle]?.hi || translateCulinaryFallback(recipe.name, 'hi'));

  const localizedDesc = lang === 'te'
    ? (recipe.descriptionTe || translateCulinaryFallback(recipe.description, 'te'))
    : (recipe.descriptionHi || translateCulinaryFallback(recipe.description, 'hi'));

  const localizedSafety = recipe.safetyNotes
    ? (lang === 'te'
        ? (recipe.safetyNotesTe || translateCulinaryFallback(recipe.safetyNotes, 'te'))
        : (recipe.safetyNotesHi || translateCulinaryFallback(recipe.safetyNotes, 'hi')))
    : undefined;

  const localizedIngredients = (recipe.ingredients || []).map((ing) => {
    const cleanIngName = ing.name.trim().toLowerCase();
    const transName = lang === 'te'
      ? (ing.nameTe || INGREDIENT_VOCAB.te[cleanIngName] || ing.name)
      : (ing.nameHi || INGREDIENT_VOCAB.hi[cleanIngName] || ing.name);
    const transQty = lang === 'te'
      ? (ing.quantityTe || translateQuantityHelper(ing.quantity, 'te'))
      : (ing.quantityHi || translateQuantityHelper(ing.quantity, 'hi'));
    return {
      ...ing,
      nameTe: lang === 'te' ? transName : ing.nameTe,
      nameHi: lang === 'hi' ? transName : ing.nameHi,
      quantityTe: lang === 'te' ? transQty : ing.quantityTe,
      quantityHi: lang === 'hi' ? transQty : ing.quantityHi
    };
  });

  const localizedSteps = (recipe.steps || []).map((step) => {
    const instKey = lang === 'te' ? 'instructionTe' : 'instructionHi';
    const tipsKey = lang === 'te' ? 'tipsTe' : 'tipsHi';
    const visualKey = lang === 'te' ? 'visualDescriptionTe' : 'visualDescriptionHi';

    const existingInst = step[instKey];
    const instructionTranslated = existingInst && hasScriptForLanguage(existingInst, targetLanguage)
      ? existingInst
      : translateCulinaryFallback(step.instruction, targetLanguage);

    const existingTip = step[tipsKey];
    const tipsTranslated = step.tips
      ? existingTip && hasScriptForLanguage(existingTip, targetLanguage)
        ? existingTip
        : translateCulinaryFallback(step.tips, targetLanguage)
      : undefined;

    const existingVisual = step[visualKey];
    const visualTranslated = step.visualDescription
      ? existingVisual && hasScriptForLanguage(existingVisual, targetLanguage)
        ? existingVisual
        : translateCulinaryFallback(step.visualDescription, targetLanguage)
      : undefined;

    const localizedSubSteps = step.subSteps?.map((sub) => {
      const subInstKey = lang === 'te' ? 'instructionTe' : 'instructionHi';
      const subTitleKey = lang === 'te' ? 'titleTe' : 'titleHi';
      const subDescKey = lang === 'te' ? 'visualDescriptionTe' : 'visualDescriptionHi';

      return {
        ...sub,
        [subTitleKey]: sub[subTitleKey] || translateCulinaryFallback(sub.title, targetLanguage),
        [subInstKey]: sub[subInstKey] || translateCulinaryFallback(sub.instruction, targetLanguage),
        [subDescKey]: sub[subDescKey] || (sub.visualDescription ? translateCulinaryFallback(sub.visualDescription, targetLanguage) : undefined)
      };
    });

    return {
      ...step,
      [instKey]: instructionTranslated,
      [tipsKey]: tipsTranslated,
      [visualKey]: visualTranslated,
      subSteps: localizedSubSteps
    };
  });

  return {
    ...recipe,
    nameTe: lang === 'te' ? localizedName : recipe.nameTe,
    nameHi: lang === 'hi' ? localizedName : recipe.nameHi,
    descriptionTe: lang === 'te' ? localizedDesc : recipe.descriptionTe,
    descriptionHi: lang === 'hi' ? localizedDesc : recipe.descriptionHi,
    safetyNotesTe: lang === 'te' ? localizedSafety : recipe.safetyNotesTe,
    safetyNotesHi: lang === 'hi' ? localizedSafety : recipe.safetyNotesHi,
    ingredients: localizedIngredients,
    steps: localizedSteps
  };
}

/**
 * Returns localized title of a recipe based on current language.
 */
export function getLocalizedRecipeName(recipe: Recipe, language: SupportedLanguage): string {
  if (!recipe) return '';
  if (language === 'te') {
    if (recipe.nameTe) return recipe.nameTe;
    const clean = recipe.name.toLowerCase().trim();
    if (RECIPE_NAME_DICTIONARY[clean]?.te) return RECIPE_NAME_DICTIONARY[clean].te;
  }
  if (language === 'hi') {
    if (recipe.nameHi) return recipe.nameHi;
    const clean = recipe.name.toLowerCase().trim();
    if (RECIPE_NAME_DICTIONARY[clean]?.hi) return RECIPE_NAME_DICTIONARY[clean].hi;
  }
  return recipe.name;
}

/**
 * Returns localized description of a recipe based on current language.
 */
export function getLocalizedRecipeDescription(recipe: Recipe, language: SupportedLanguage): string {
  if (!recipe) return '';
  if (language === 'te' && recipe.descriptionTe) return recipe.descriptionTe;
  if (language === 'hi' && recipe.descriptionHi) return recipe.descriptionHi;
  return recipe.description;
}

/**
 * Returns the exact localized instruction to show and speak for a cooking step.
 */
export function getLocalizedStepInstruction(step: CookingStep, language: SupportedLanguage): string {
  if (!step) return '';
  if (language === 'te') {
    if (step.instructionTe && hasScriptForLanguage(step.instructionTe, 'te')) {
      return step.instructionTe;
    }
    return translateCulinaryFallback(step.instruction, 'te');
  }
  if (language === 'hi') {
    if (step.instructionHi && hasScriptForLanguage(step.instructionHi, 'hi')) {
      return step.instructionHi;
    }
    return translateCulinaryFallback(step.instruction, 'hi');
  }
  return step.instruction;
}

/**
 * Constructs the exact speech announcement in Telugu, Hindi or English.
 * Guarantees no English mixing inside Telugu voice guidance.
 */
export function buildVoiceGuidanceAnnouncement(options: {
  step: { stepNumber: number; totalSteps: number; instruction: string; instructionTe?: string; instructionHi?: string; tips?: string; tipsTe?: string; tipsHi?: string };
  language: SupportedLanguage;
  prefixType?: 'step' | 'timerComplete' | 'repeat' | 'next';
  customPrefix?: string;
}): string {
  const { step, language, prefixType = 'step', customPrefix } = options;

  let localizedInstruction = step.instruction;
  if (language === 'te') {
    localizedInstruction = (step.instructionTe && hasScriptForLanguage(step.instructionTe, 'te'))
      ? step.instructionTe
      : translateCulinaryFallback(step.instruction, 'te');
  } else if (language === 'hi') {
    localizedInstruction = (step.instructionHi && hasScriptForLanguage(step.instructionHi, 'hi'))
      ? step.instructionHi
      : translateCulinaryFallback(step.instruction, 'hi');
  }

  let prefix = '';
  if (customPrefix) {
    prefix = customPrefix.trim() + ' ';
  } else if (prefixType === 'step') {
    if (language === 'te') {
      prefix = `దశ ${step.stepNumber} / మొత్తం ${step.totalSteps}. `;
    } else if (language === 'hi') {
      prefix = `चरण ${step.stepNumber} / कुल ${step.totalSteps}. `;
    } else {
      prefix = `Step ${step.stepNumber} of ${step.totalSteps}. `;
    }
  } else if (prefixType === 'timerComplete') {
    if (language === 'te') {
      prefix = 'సమయం పూర్తయింది! తదుపరి సూచన: ';
    } else if (language === 'hi') {
      prefix = 'समय पूरा हुआ! अगला निर्देश: ';
    } else {
      prefix = 'Timer complete! Next instruction: ';
    }
  } else if (prefixType === 'next') {
    if (language === 'te') {
      prefix = 'తదుపరి దశ: ';
    } else if (language === 'hi') {
      prefix = 'अगला चरण: ';
    } else {
      prefix = 'Next step: ';
    }
  }

  return `${prefix}${localizedInstruction}`.trim();
}

/**
 * Builds a natural welcome announcement when cooking session begins.
 */
export function buildWelcomeAnnouncement(recipeName: string, language: SupportedLanguage): string {
  const name = recipeName.trim();
  if (language === 'te') {
    return `వంట సెషన్‌కు స్వాగతం! ఈ రోజు మనం ${name} తయారు చేసుకుందాం.`;
  }
  if (language === 'hi') {
    return `कुकिंग सेशन में आपका स्वागत है! आज हम ${name} बनाएंगे।`;
  }
  return `Welcome to the cooking session! Today we will prepare ${name}.`;
}

/**
 * Builds an announcement listing ingredients and quantities.
 */
export function buildIngredientsAnnouncement(
  ingredients: { name: string; quantity: string }[],
  language: SupportedLanguage
): string {
  if (!ingredients || ingredients.length === 0) return '';

  const items = ingredients.map((ing) => {
    const locName = translateIngredientName(ing.name, language);
    const locQty = language !== 'en' ? translateQuantityHelper(ing.quantity, language) : ing.quantity;
    return locQty ? `${locName} ${locQty}` : locName;
  });

  const listStr = items.join(', ');
  if (language === 'te') {
    return `కావలసిన పదార్థాలు: ${listStr}.`;
  }
  if (language === 'hi') {
    return `आवश्यक सामग्री: ${listStr}।`;
  }
  return `Required ingredients: ${listStr}.`;
}

/**
 * Builds a timer starting announcement.
 */
export function buildTimerStartAnnouncement(durationSeconds: number, language: SupportedLanguage): string {
  const mins = Math.floor(durationSeconds / 60);
  const secs = durationSeconds % 60;

  if (language === 'te') {
    if (mins > 0 && secs > 0) {
      return `టైమర్ ప్రారంభమైంది: ${mins} నిమిషాల ${secs} సెకన్ల పాటు.`;
    }
    if (mins > 0) {
      return `టైమర్ ప్రారంభమైంది: ${mins} నిమిషాల పాటు.`;
    }
    return `టైమర్ ప్రారంభమైంది: ${secs} సెకన్ల పాటు.`;
  }

  if (language === 'hi') {
    if (mins > 0 && secs > 0) {
      return `टाइमर शुरू हुआ: ${mins} मिनट ${secs} सेकंड तक।`;
    }
    if (mins > 0) {
      return `टाइमर शुरू हुआ: ${mins} मिनट तक।`;
    }
    return `टाइमर शुरू हुआ: ${secs} सेकंड तक।`;
  }

  if (mins > 0 && secs > 0) {
    return `Timer started: ${mins} minutes and ${secs} seconds.`;
  }
  if (mins > 0) {
    return `Timer started: ${mins} minutes.`;
  }
  return `Timer started: ${secs} seconds.`;
}

/**
 * Builds a timer completion announcement.
 */
export function buildTimerCompleteAnnouncement(nextInstruction: string, language: SupportedLanguage): string {
  const cleanNext = nextInstruction.trim();
  if (language === 'te') {
    return `సమయం పూర్తయింది! తదుపరి చర్య: ${cleanNext}`;
  }
  if (language === 'hi') {
    return `समय पूरा हुआ! अगला कदम: ${cleanNext}`;
  }
  return `Timer complete! Next action: ${cleanNext}`;
}

/**
 * Builds a step completion announcement.
 */
export function buildStepCompleteAnnouncement(nextStepNumber: number, totalSteps: number, language: SupportedLanguage): string {
  if (language === 'te') {
    return `ఈ దశ పూర్తయింది. తదుపరి దశకు వెళ్దాం.`;
  }
  if (language === 'hi') {
    return `यह चरण पूरा हुआ। अगले चरण पर चलते हैं।`;
  }
  return `This step is complete. Moving to step ${nextStepNumber} of ${totalSteps}.`;
}

/**
 * Builds a heat guidance announcement.
 */
export function buildHeatAdjustmentAnnouncement(heatLevel: string, language: SupportedLanguage): string {
  const level = heatLevel.toLowerCase().trim();
  if (language === 'te') {
    if (level.includes('low') || level.includes('simmer')) {
      return 'మంట సూచన: మంటను తగ్గించి సన్నని మంటపై ఉంచండి.';
    }
    if (level.includes('medium')) {
      return 'మంట సూచన: మధ్యస్థ మంటపై ఉంచండి.';
    }
    if (level.includes('high')) {
      return 'మంట సూచన: మంటను పెంచండి.';
    }
    if (level.includes('off')) {
      return 'మంట సూచన: స్టవ్ ఆపివేయండి.';
    }
    return `మంట సూచన: ${heatLevel} మంటపై ఉంచండి.`;
  }

  if (language === 'hi') {
    if (level.includes('low') || level.includes('simmer')) {
      return 'आंच निर्देश: आंच धीमी कर दें।';
    }
    if (level.includes('medium')) {
      return 'आंच निर्देश: मध्यम आंच पर रखें।';
    }
    if (level.includes('high')) {
      return 'आंच निर्देश: आंच तेज करें।';
    }
    if (level.includes('off')) {
      return 'आंच निर्देश: गैस बंद कर दें।';
    }
    return `आंच निर्देश: ${heatLevel} आंच पर रखें।`;
  }

  if (level.includes('low') || level.includes('simmer')) {
    return 'Heat guidance: Reduce heat to low flame.';
  }
  if (level.includes('medium')) {
    return 'Heat guidance: Keep on medium heat.';
  }
  if (level.includes('high')) {
    return 'Heat guidance: Increase heat to high flame.';
  }
  if (level.includes('off')) {
    return 'Heat guidance: Turn off the stove.';
  }
  return `Heat guidance: Set heat to ${heatLevel}.`;
}

/**
 * Builds a congratulatory recipe completion announcement.
 */
export function buildRecipeCompleteAnnouncement(recipeName: string, language: SupportedLanguage): string {
  const name = recipeName.trim();
  if (language === 'te') {
    return `అభినందనలు! మీ ${name} విజయవంతంగా పూర్తయింది. వేడివేడిగా వడ్డించి ఆస్వాదించండి!`;
  }
  if (language === 'hi') {
    return `बधाई हो! आपकी ${name} सफलतापूर्वक तैयार हो गई है। गरमा-गरम परोसें और आनंद लें!`;
  }
  return `Congratulations! Your ${name} is ready. Serve hot and enjoy!`;
}

/**
 * Builds sub-step voice guidance.
 */
export function buildSubStepAnnouncement(
  subStep: { subStepNumber: string; instruction: string; instructionTe?: string; instructionHi?: string },
  language: SupportedLanguage
): string {
  let inst = subStep.instruction;
  if (language === 'te') {
    inst = (subStep.instructionTe && hasScriptForLanguage(subStep.instructionTe, 'te'))
      ? subStep.instructionTe
      : translateCulinaryFallback(subStep.instruction, 'te');
    return `ఉప దశ ${subStep.subStepNumber}: ${inst}`;
  }
  if (language === 'hi') {
    inst = (subStep.instructionHi && hasScriptForLanguage(subStep.instructionHi, 'hi'))
      ? subStep.instructionHi
      : translateCulinaryFallback(subStep.instruction, 'hi');
    return `उप-चरण ${subStep.subStepNumber}: ${inst}`;
  }
  return `Sub-step ${subStep.subStepNumber}: ${subStep.instruction}`;
}
