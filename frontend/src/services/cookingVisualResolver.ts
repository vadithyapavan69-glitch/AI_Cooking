import { CookingStep, CookingSubStep, Recipe, SupportedLanguage } from '../types/recipe.js';

export type VisualActionId =
  | 'wash_vegetables'
  | 'chop_vegetables'
  | 'pour_oil'
  | 'add_spices'
  | 'stir_masala'
  | 'fry_saute'
  | 'boil_simmer'
  | 'grind_chutney'
  | 'soak_ingredients'
  | 'knead_dough'
  | 'roll_roti'
  | 'cook_roti'
  | 'spread_dosa'
  | 'roast_dosa'
  | 'pour_idli_moulds'
  | 'steam_idli'
  | 'add_chicken'
  | 'add_paneer'
  | 'cook_meat'
  | 'prepare_batter'
  | 'simmer_curry'
  | 'layer_biryani'
  | 'cover_pot'
  | 'garnish_dish'
  | 'plate_dish'
  | 'cook_general';

export interface VisualActionInfo {
  id: VisualActionId;
  titleEn: string;
  titleTe: string;
  titleHi: string;
  descriptionEn: string;
  descriptionTe: string;
  descriptionHi: string;
  sceneType: 'cutting_board' | 'pan' | 'pot' | 'blender' | 'tawa' | 'bowl' | 'platter' | 'plate' | 'colander' | 'steamer';
  defaultDurationSeconds: number;
}

export const VISUAL_ACTIONS: Record<VisualActionId, VisualActionInfo> = {
  wash_vegetables: {
    id: 'wash_vegetables',
    titleEn: 'Wash & Rinse Ingredients',
    titleTe: 'పదార్థాలను శుభ్రంగా కడగడం',
    titleHi: 'सामग्री को अच्छी तरह धोना',
    descriptionEn: 'Rinse fresh vegetables or grains under cool running water to clean thoroughly.',
    descriptionTe: 'కూరగాయలు లేదా బియ్యాన్ని చల్లటి స్వచ్ఛమైన నీటితో శుభ్రంగా కడగండి.',
    descriptionHi: 'ताजी सब्जियों या अनाज को बहते साफ पानी से अच्छी तरह धोएं।',
    sceneType: 'colander',
    defaultDurationSeconds: 4
  },
  chop_vegetables: {
    id: 'chop_vegetables',
    titleEn: 'Peel & Chop Vegetables',
    titleTe: 'కూరగాయలను తరిగి సిద్ధం చేయడం',
    titleHi: 'सब्जियों को छीलकर काटना',
    descriptionEn: 'Slice and dice vegetables evenly on the cutting board for uniform cooking.',
    descriptionTe: 'కూరగాయలు సమానంగా ఉడకడానికి చెక్క పీటపై సమాన ముక్కలుగా తరగండి.',
    descriptionHi: 'सब्जियां एकसमान पकें इसलिए चॉपिंग बोर्ड पर बराबर टुकड़ों में काटें।',
    sceneType: 'cutting_board',
    defaultDurationSeconds: 4
  },
  pour_oil: {
    id: 'pour_oil',
    titleEn: 'Heat Oil or Ghee',
    titleTe: 'నూనె లేదా నెయ్యి వేడి చేయడం',
    titleHi: 'तेल या घी गरम करना',
    descriptionEn: 'Pour cooking oil or pure desi ghee into the pan and let it shimmer gently.',
    descriptionTe: 'బాణలిలో వంట నూనె లేదా స్వచ్ఛమైన నెయ్యి వేసి వేడెక్కనివ్వండి.',
    descriptionHi: 'कड़ाही में कुकिंग ऑयल या शुद्ध देसी घी डालकर हल्का गरम होने दें।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  add_spices: {
    id: 'add_spices',
    titleEn: 'Add Whole Spices & Seasoning',
    titleTe: 'మసాలా దినుసులు & పోపు వేయడం',
    titleHi: 'खड़े मसाले और तड़का डालना',
    descriptionEn: 'Sizzle whole spices, mustard seeds, and aromatics until they crackle fragrantly.',
    descriptionTe: 'ఆవాలు, జీలకర్ర మరియు సుగంధ మసాలా దినుసులు చిటపటలాడే వరకు వేయించండి.',
    descriptionHi: 'राई, जीरा और खड़े मसाले डालें और खुशबू आने तक चटकने दें।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  stir_masala: {
    id: 'stir_masala',
    titleEn: 'Stir & Combine Masala',
    titleTe: 'మసాలా మిశ్రమాన్ని కలపడం',
    titleHi: 'मसाला अच्छी तरह चलाना',
    descriptionEn: 'Gently fold and stir spices and sauces in a circular motion so flavors blend.',
    descriptionTe: 'రుచులు చక్కగా మిళితమయ్యేలా గరిటెతో మసాలాను గుండ్రంగా కలపండి.',
    descriptionHi: 'स्वाद एकसार होने के लिए कलछी से मसाले को गोल घुमाते हुए चलाएं।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  fry_saute: {
    id: 'fry_saute',
    titleEn: 'Sauté Onions & Aromatics',
    titleTe: 'ఉల్లిపాయలు & మసాలాలు వేయించడం',
    titleHi: 'प्याज और सब्जियां भूनना',
    descriptionEn: 'Sauté sliced onions on medium heat until translucent and golden brown.',
    descriptionTe: 'ఉల్లిపాయ ముక్కలు బంగారు రంగు వచ్చేవరకు మధ్యస్థ మంటపై వేయించండి.',
    descriptionHi: 'मध्यम आंच पर प्याज को सुनहरा और पारदर्शी होने तक भूनें।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  boil_simmer: {
    id: 'boil_simmer',
    titleEn: 'Boil & Gentle Simmer',
    titleTe: 'నీరు లేదా పప్పును ఉడికించడం',
    titleHi: 'उबालना और धीमी आंच पर पकाना',
    descriptionEn: 'Bring water or broth to a rolling boil with active bubbles, then lower heat.',
    descriptionTe: 'నీటిని మరిగించి, బుడగలు వచ్చాక మంటను తగ్గించి ఉడకనివ్వండి.',
    descriptionHi: 'पानी या तरी में तेज उबाल आने दें, फिर आंच धीमी कर पकने दें।',
    sceneType: 'pot',
    defaultDurationSeconds: 4
  },
  grind_chutney: {
    id: 'grind_chutney',
    titleEn: 'Grind into Smooth Paste',
    titleTe: 'మిక్సీలో మెత్తని పేస్ట్‌గా రుబ్బడం',
    titleHi: 'मिक्सर में बारीक पीसना',
    descriptionEn: 'Pulse in the mixer grinder until transformed into a silky, vibrant paste.',
    descriptionTe: 'మిక్సీ జార్‌లో పదార్ధాలు మెత్తగా, చిక్కని పేస్ట్‌గా మారే వరకు రుబ్బండి.',
    descriptionHi: 'मिक्सर ग्राइंडर चलाकर सामग्री को एकदम चिकना और गाढ़ा पीस लें।',
    sceneType: 'blender',
    defaultDurationSeconds: 4
  },
  soak_ingredients: {
    id: 'soak_ingredients',
    titleEn: 'Soak in Warm Water',
    titleTe: 'గోరువెచ్చని నీటిలో నానబెట్టడం',
    titleHi: 'गुनगुने पानी में भिगोना',
    descriptionEn: 'Submerge dried chilies, lentils, or tamarind in warm water to soften.',
    descriptionTe: 'ఎండుమిర్చి, పప్పు లేదా చింతపండు మెత్తబడేలా గోరువెచ్చని నీటిలో నానబెట్టండి.',
    descriptionHi: 'सूखी मिर्च, दाल या इमली को नरम होने के लिए गुनगुने पानी में भिगोएं।',
    sceneType: 'bowl',
    defaultDurationSeconds: 4
  },
  knead_dough: {
    id: 'knead_dough',
    titleEn: 'Knead Soft Dough',
    titleTe: 'పిండిని మెత్తగా కలపడం',
    titleHi: 'नरम आटा गूंथना',
    descriptionEn: 'Press, stretch, and fold the flour and water into a smooth, elastic dough ball.',
    descriptionTe: 'పిండిని నీటితో కలిపి, ఒత్తి మృదువైన ముద్దగా పిసకండి.',
    descriptionHi: 'आटे और पानी को दबाते हुए लचीला और एकदम मुलायम गूंथें।',
    sceneType: 'platter',
    defaultDurationSeconds: 4
  },
  roll_roti: {
    id: 'roll_roti',
    titleEn: 'Roll Flatbread with Pin',
    titleTe: 'చపాతీని గుండ్రంగా రుద్దడం',
    titleHi: 'रोटी या चपाती बेलना',
    descriptionEn: 'Roll the dough ball back and forth with a rolling pin into a thin, even circle.',
    descriptionTe: 'చపాతీ కర్రతో పిండి ముద్దను సమానమైన పలుచని వృత్తాకారంలో రుద్దండి.',
    descriptionHi: 'बेलन की मदद से लोई को चारों तरफ से बराबर और गोल बेलें।',
    sceneType: 'platter',
    defaultDurationSeconds: 4
  },
  cook_roti: {
    id: 'cook_roti',
    titleEn: 'Cook & Puff on Hot Tawa',
    titleTe: 'పెనంపై కాల్చి పొంగించడం',
    titleHi: 'तवे पर सेंकना और फुलाना',
    descriptionEn: 'Cook flatbread on a hot cast-iron tawa until golden blisters form and it puffs.',
    descriptionTe: 'వేడి పెనంపై చపాతీని రెండు వైపులా కాల్చి, బుడగలు వచ్చి పొంగేలా చేయండి.',
    descriptionHi: 'गरम तवे पर रोटी को दोनों तरफ चित्ती पड़ने और फूलने तक सेकें।',
    sceneType: 'tawa',
    defaultDurationSeconds: 4
  },
  spread_dosa: {
    id: 'spread_dosa',
    titleEn: 'Spread Dosa Batter on Tawa',
    titleTe: 'పెనంపై దోశ పిండిని గుండ్రంగా తిప్పడం',
    titleHi: 'तवे पर डोसा बैटर फैलाना',
    descriptionEn: 'Pour fermented batter in center of hot cast-iron tawa and swirl outwards into a paper-thin spiral disc.',
    descriptionTe: 'వేడి పెనం మధ్యలో దోశ పిండిని వేసి, గరిటెతో లోపలి నుండి బయటికి గుండ్రంగా పలుచగా తిప్పండి.',
    descriptionHi: 'गरम तवे के बीच में बैटर डालें और कलछी से गोल घुमाते हुए पतला डोसा फैलाएं।',
    sceneType: 'tawa',
    defaultDurationSeconds: 4
  },
  roast_dosa: {
    id: 'roast_dosa',
    titleEn: 'Roast with Ghee & Fold Crispy Dosa',
    titleTe: 'నెయ్యితో దోరగా కాల్చి మడత పెట్టడం',
    titleHi: 'घी डालकर करारा सेंकना और मोड़ना',
    descriptionEn: 'Drizzle golden ghee along edges until lacy and crisp, then slide spatula underneath and fold golden brown.',
    descriptionTe: 'అంచుల వెంట నెయ్యి వేసి బంగారు రంగులో కరకరలాడే వరకు కాల్చి, అట్లకాడతో దోశను మడత పెట్టండి.',
    descriptionHi: 'किनारों पर घी डालें और सुनहरा करारा होने तक सेकें, फिर कलछी से मोड़ लें।',
    sceneType: 'tawa',
    defaultDurationSeconds: 4
  },
  pour_idli_moulds: {
    id: 'pour_idli_moulds',
    titleEn: 'Pour Batter into Idli Moulds',
    titleTe: 'ఇడ్లీ ప్లేట్లలో పిండి పోయడం',
    titleHi: 'इडली के सांचों में बैटर डालना',
    descriptionEn: 'Lightly grease idli stand plates with oil and ladle fluffy fermented batter into each concave cavity.',
    descriptionTe: 'ఇడ్లీ రేకులకు నూనె రాసి, గుంటలలోకి ఉబ్బిన పులిసిన పిండిని సమానంగా పోయండి.',
    descriptionHi: 'इडली की प्लेटों पर तेल लगाकर चिकना करें और सांचों में फूला हुआ बैटर भरें।',
    sceneType: 'steamer',
    defaultDurationSeconds: 4
  },
  steam_idli: {
    id: 'steam_idli',
    titleEn: 'Steam in Steamer until Fluffy',
    titleTe: 'ఇడ్లీ పాత్రలో ఆవిరిపై ఉడికించడం',
    titleHi: 'स्टीमर में भाप से पकाना',
    descriptionEn: 'Place idli stand into boiling steamer pot, cover tightly, and steam until soft, cloud-like, and fluffy.',
    descriptionTe: 'ఇడ్లీ స్టాండును ఆవిరి పాత్రలో ఉంచి, మూత పెట్టి మల్లెపూవులా మెత్తగా ఉడికించండి.',
    descriptionHi: 'इडली स्टैंड को स्टीमर में रखकर ढक्कन लगाएं और एकदम रुई जैसी स्पंजी इडली बनने तक भाप दें।',
    sceneType: 'steamer',
    defaultDurationSeconds: 4
  },
  add_chicken: {
    id: 'add_chicken',
    titleEn: 'Add Chicken Pieces to Masala',
    titleTe: 'మసాలాలో చికెన్ ముక్కలు వేయడం',
    titleHi: 'मसाले में चिकन के टुकड़े डालना',
    descriptionEn: 'Drop fresh seasoned chicken pieces into sizzling onion-tomato base to sear and absorb deep spices.',
    descriptionTe: 'నూనెలో వేగుతున్న ఉల్లిపాయ-టమాటా మసాలాలో శుభ్రం చేసిన చికెన్ ముక్కలను వేయండి.',
    descriptionHi: 'भुनते हुए प्याज-टमाटर के मसाले में चिकन के टुकड़े डालें ताकि मसाले अच्छी तरह समा जाएं।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  add_paneer: {
    id: 'add_paneer',
    titleEn: 'Add Soft Paneer Cubes & Cream',
    titleTe: 'మృదువైన పనీర్ ముక్కలు & మీగడ వేయడం',
    titleHi: 'नरम पनीर के टुकड़े और मलाई डालना',
    descriptionEn: 'Gently fold fresh velvety paneer cubes into rich makhani gravy and drizzle silky fresh cream.',
    descriptionTe: 'చిక్కని మఖనీ గ్రేవీలో మెత్తని పనీర్ ముక్కలు వేసి, పైన స్వచ్ఛమైన మీగడ లేదా క్రీమ్ కలపండి.',
    descriptionHi: 'गाढ़ी मखनी ग्रेवी में ताजा पनीर के टुकड़े डालें और ऊपर से ताजी मलाई या क्रीम मिलाएं।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  cook_meat: {
    id: 'cook_meat',
    titleEn: 'Sear & Brown Meat in Handi',
    titleTe: 'హండీలో మాంసాన్ని దోరగా వేయించడం',
    titleHi: 'हांड़ी में गोश्त को अच्छी तरह भूनना',
    descriptionEn: 'Sear spiced meat on high flame with whole spices until deeply browned and flavorful.',
    descriptionTe: 'మసాలా దినుసులతో పాటు మాంసాన్ని నూనెలో నల్లబడకుండా మంచి సువాసన వచ్చే వరకు వేయించండి.',
    descriptionHi: 'खड़े मसालों के साथ गोश्त को तेज आंच पर अच्छी तरह तेल छूटने तक भूनें।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  prepare_batter: {
    id: 'prepare_batter',
    titleEn: 'Whisk & Ferment Batter',
    titleTe: 'పిండిని చిలకడం & సిద్ధం చేయడం',
    titleHi: 'बैटर को फेंटना और तैयार करना',
    descriptionEn: 'Whisk fermented rice and dal batter to incorporate air for light, spongy delicacies.',
    descriptionTe: 'బియ్యం-మినప పిండిని గరిటెతో బాగా కలిపి, గాలి చొరబడేలా చిలకండి.',
    descriptionHi: 'चावल और उड़द दाल के बैटर को अच्छी तरह फेंटें ताकि व्यंजन एकदम हल्का और स्पंजी बने।' ,
    sceneType: 'bowl',
    defaultDurationSeconds: 4
  },
  simmer_curry: {
    id: 'simmer_curry',
    titleEn: 'Simmer Gravy until Oil Floats',
    titleTe: 'నూనె పైకి తేలేవరకు గ్రేవీని ఉడికించడం',
    titleHi: 'तेल ऊपर आने तक तरी को पकाना',
    descriptionEn: 'Simmer the rich spiced curry on medium-low flame until fragrant and oil separates at the surface.',
    descriptionTe: 'మసాలా కూరను సన్నని మంటపై ఉడికించి, నూనె పైకి తేలి చక్కని చిక్కదనం వచ్చేవరకు ఉంచండి.',
    descriptionHi: 'मसालेदार तरी को धीमी आंच पर तब तक पकाएं जब तक ऊपर रोगन (तेल) न आ जाए।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  },
  layer_biryani: {
    id: 'layer_biryani',
    titleEn: 'Layer Rice & Spiced Masala',
    titleTe: 'బిర్యానీ రైస్ & మసాలా లేయరింగ్',
    titleHi: 'चावल और मसाले की परत लगाना',
    descriptionEn: 'Spoon aromatic spiced gravy and fluffy saffron basmati rice in alternating layers.',
    descriptionTe: 'హండీలో సుగంధ మసాలా గ్రేవీ మరియు పొడవాటి బాస్మతి అన్నాన్ని వరుసలుగా పేర్చండి.',
    descriptionHi: 'हांड़ी में खुशबूदार मसाला और बासमती चावल की एक के बाद एक परत बिछाएं।',
    sceneType: 'pot',
    defaultDurationSeconds: 4
  },
  cover_pot: {
    id: 'cover_pot',
    titleEn: 'Cover & Dum Cook on Low Heat',
    titleTe: 'మూత పెట్టి దమ్ చేయడం',
    titleHi: 'ढक्कन लगाकर दम पर पकाना',
    descriptionEn: 'Seal the pot tightly with a heavy lid and cook on low heat to lock in aromas.',
    descriptionTe: 'ఆవిరి బయటకు పోకుండా మూతను గట్టిగా మూసి, సన్నని మంటపై దమ్ చేయండి.',
    descriptionHi: 'खुशबू अंदर रखने के लिए भारी ढक्कन से कसकर ढकें और धीमी आंच पर दम दें।',
    sceneType: 'pot',
    defaultDurationSeconds: 4
  },
  garnish_dish: {
    id: 'garnish_dish',
    titleEn: 'Garnish with Fresh Herbs',
    titleTe: 'కొత్తిమీర, పుదీనాతో అలంకరణ',
    titleHi: 'ताजा धनिए और पुदीने से सजाना',
    descriptionEn: 'Scatter finely chopped coriander leaves, mint, or fried onions over the hot dish.',
    descriptionTe: 'తాజా కొత్తిమీర, పుదీనా ఆకులు లేదా వేయించిన ఉల్లిపాయలను పైన చల్లండి.',
    descriptionHi: 'बारीक कटा हरा धनिया, पुदीना या तली प्याज ऊपर से बुरकें।',
    sceneType: 'plate',
    defaultDurationSeconds: 4
  },
  plate_dish: {
    id: 'plate_dish',
    titleEn: 'Plate & Serve Hot',
    titleTe: 'వడ్డించే ప్లేట్‌లో అమర్చడం',
    titleHi: 'प्लेट में गर्मागर्म परोसना',
    descriptionEn: 'Transfer the aromatic finished delicacy to a serving platter and serve fresh.',
    descriptionTe: 'తాజాగా తయారైన వేడివేడి వంటకాన్ని అందంగా వడ్డించే ప్లేట్‌లోకి తీసుకోండి.',
    descriptionHi: 'तैयार लजीज व्यंजन को सर्विंग प्लेट में निकालें और गर्मागर्म परोसें।',
    sceneType: 'plate',
    defaultDurationSeconds: 4
  },
  cook_general: {
    id: 'cook_general',
    titleEn: 'Simmer on Cooking Stove',
    titleTe: 'పొయ్యిపై వంట చేయడం',
    titleHi: 'चूल्हे पर पकाना',
    descriptionEn: 'Maintain gentle cooking heat, stirring occasionally for even flavor infusion.',
    descriptionTe: 'మంటను సరిచూస్తూ, అడుగంటకుండా అప్పుడప్పుడు కలుపుతూ ఉడికించండి.',
    descriptionHi: 'धीमी आंच पर पकने दें और बीच-बीच में चलाते रहें ताकि मसाला लगे नहीं।',
    sceneType: 'pan',
    defaultDurationSeconds: 4
  }
};

/**
 * Detect the best visual action from a text instruction, actionType, and optional recipe context.
 */
export function detectVisualAction(instruction: string, actionType?: string, recipe?: Partial<Recipe>): VisualActionId {
  const text = (instruction || '').toLowerCase();
  const recipeName = (recipe?.name || '').toLowerCase();
  const isDosa = recipeName.includes('dosa') || text.includes('dosa');
  const isIdli = recipeName.includes('idli') || text.includes('idli');
  const isChicken = recipeName.includes('chicken') || text.includes('chicken');
  const isPaneer = recipeName.includes('paneer') || text.includes('paneer');
  const isBiryani = recipeName.includes('biryani') || recipeName.includes('pulao') || text.includes('biryani');

  // 1. Dosa specific actions
  if (isDosa) {
    if (text.includes('pour') || text.includes('spread') || text.includes('spiral') || text.includes('ladle') || text.includes('circle')) {
      return 'spread_dosa';
    }
    if (text.includes('roast') || text.includes('crisp') || text.includes('flip') || text.includes('fold') || text.includes('golden') || text.includes('ghee')) {
      return 'roast_dosa';
    }
  }

  // 2. Idli specific actions
  if (isIdli) {
    if (text.includes('grease') || text.includes('mould') || text.includes('mold') || text.includes('plate') || text.includes('pour')) {
      return 'pour_idli_moulds';
    }
    if (text.includes('steam') || text.includes('steamer') || text.includes('cooker') || text.includes('whistle') || text.includes('fluffy')) {
      return 'steam_idli';
    }
  }

  // 3. Chicken & Meat specific actions
  if (isChicken && (text.includes('chicken') || text.includes('pieces') || text.includes('marinat') || text.includes('sear'))) {
    return 'add_chicken';
  }
  if (text.includes('mutton') || text.includes('lamb') || text.includes('meat') || text.includes('keema') || text.includes('gosht')) {
    return 'cook_meat';
  }

  // 4. Paneer specific actions
  if (isPaneer && (text.includes('paneer') || text.includes('cubes') || text.includes('cream') || text.includes('makhani') || text.includes('butter'))) {
    return 'add_paneer';
  }

  // 5. Biryani specific actions
  if (isBiryani) {
    if (text.includes('layer') || (text.includes('rice') && text.includes('masala'))) {
      return 'layer_biryani';
    }
    if (text.includes('dum') || text.includes('seal') || text.includes('cover')) {
      return 'cover_pot';
    }
  }

  // 6. Batter preparation
  if ((text.includes('batter') || text.includes('ferment')) && (text.includes('whisk') || text.includes('mix') || text.includes('prepare') || text.includes('rest'))) {
    return 'prepare_batter';
  }

  // 7. General spread or roast dosa fallback if not caught above
  if (text.includes('dosa') && (text.includes('spread') || text.includes('pour'))) {
    return 'spread_dosa';
  }
  if (text.includes('dosa') && (text.includes('crisp') || text.includes('roast') || text.includes('fold'))) {
    return 'roast_dosa';
  }

  // 8. Specific specialized preparations
  if (text.includes('grind') || text.includes('blend') || text.includes('paste') || text.includes('chutney') || text.includes('mixer')) {
    return 'grind_chutney';
  }

  if (text.includes('soak') || text.includes('warm water') || text.includes('submerge')) {
    return 'soak_ingredients';
  }

  if (text.includes('knead') || (text.includes('dough') && (text.includes('flour') || text.includes('pliable')))) {
    return 'knead_dough';
  }

  if (text.includes('roll') && (text.includes('roti') || text.includes('chapati') || text.includes('pin') || text.includes('circle') || text.includes('flatbread'))) {
    return 'roll_roti';
  }

  if (text.includes('puff') || (text.includes('tawa') && (text.includes('roti') || text.includes('cook') || text.includes('flip')))) {
    return 'cook_roti';
  }

  if (text.includes('layer') && (text.includes('biryani') || text.includes('rice') || text.includes('masala'))) {
    return 'layer_biryani';
  }

  if (text.includes('cover') && (text.includes('dum') || text.includes('lid') || text.includes('seal') || text.includes('tight'))) {
    return 'cover_pot';
  }

  // 9. Vegetable preparation
  if (text.includes('wash') || text.includes('rinse') || text.includes('drain')) {
    return 'wash_vegetables';
  }

  if (
    text.includes('chop') ||
    text.includes('dice') ||
    text.includes('peel') ||
    text.includes('slice') ||
    text.includes('cut') ||
    text.includes('julienne')
  ) {
    return 'chop_vegetables';
  }

  // 10. Pan cooking steps
  if (
    text.includes('heat oil') ||
    text.includes('add oil') ||
    text.includes('heat ghee') ||
    text.includes('pour oil') ||
    text.includes('tablespoon oil') ||
    text.includes('tbsp oil')
  ) {
    return 'pour_oil';
  }

  if (
    text.includes('spice') ||
    text.includes('mustard') ||
    text.includes('cumin') ||
    text.includes('cardamom') ||
    text.includes('clove') ||
    text.includes('temper') ||
    text.includes('tadka') ||
    text.includes('turmeric') ||
    text.includes('chili powder')
  ) {
    return 'add_spices';
  }

  if (
    text.includes('saute') ||
    text.includes('sauté') ||
    text.includes('onion') ||
    text.includes('golden brown') ||
    text.includes('translucent') ||
    text.includes('fry')
  ) {
    return 'fry_saute';
  }

  if (text.includes('stir') || text.includes('mix') || text.includes('fold') || text.includes('whisk') || text.includes('toss')) {
    return 'stir_masala';
  }

  if (
    text.includes('simmer') &&
    (text.includes('curry') || text.includes('gravy') || text.includes('oil separates') || text.includes('low heat') || text.includes('tender'))
  ) {
    return 'simmer_curry';
  }

  if (text.includes('boil') || text.includes('simmer') || text.includes('bubble') || text.includes('stew') || text.includes('water')) {
    return 'boil_simmer';
  }

  if (text.includes('garnish') || text.includes('coriander') || text.includes('mint leaves') || text.includes('cilantro')) {
    return 'garnish_dish';
  }

  if (
    text.includes('serve') ||
    text.includes('plate') ||
    text.includes('platter') ||
    text.includes('hot with') ||
    text.includes('enjoy') ||
    text.includes('warm')
  ) {
    return 'plate_dish';
  }

  // Fallback by actionType
  switch (actionType) {
    case 'prep':
      return 'chop_vegetables';
    case 'boil':
      return 'boil_simmer';
    case 'fry':
      return 'fry_saute';
    case 'stir':
      return 'stir_masala';
    case 'simmer':
      return 'simmer_curry';
    case 'serve':
      return 'plate_dish';
    default:
      return 'cook_general';
  }
}

/**
 * Resolves a list of CookingSubStep objects for any given CookingStep.
 * If the step has explicit subSteps defined, returns them directly.
 * Otherwise, intelligently synthesizes structured sub-steps from the step text.
 */
export function resolveStepSubSteps(
  step: CookingStep,
  stepIndex: number,
  totalSteps: number,
  language: SupportedLanguage,
  recipe?: Partial<Recipe>
): CookingSubStep[] {
  // If the step already has verified explicit sub-steps, use them!
  if (step.subSteps && step.subSteps.length > 0) {
    return step.subSteps;
  }

  const instruction = step.instruction || '';
  const stepNum = step.stepNumber || stepIndex + 1;
  const text = instruction.toLowerCase();
  const recipeName = (recipe?.name || '').toLowerCase();
  const isDosa = recipeName.includes('dosa') || text.includes('dosa');
  const isIdli = recipeName.includes('idli') || text.includes('idli');
  const isChicken = recipeName.includes('chicken') || text.includes('chicken');
  const isPaneer = recipeName.includes('paneer') || text.includes('paneer');
  const isBiryani = recipeName.includes('biryani') || recipeName.includes('pulao') || text.includes('biryani');

  // Recipe Specific Pattern 1: Dosa - Spreading batter & roasting crispy with fold
  if (isDosa && (text.includes('spread') || text.includes('pour') || text.includes('batter') || text.includes('tawa') || text.includes('crisp'))) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('spread_dosa', language),
        instruction: 'Pour fermented batter in center of hot tawa and swirl outwards into a paper-thin circular disc.',
        instructionTe: 'వేడి పెనం మధ్యలో దోశ పిండిని పోసి, గరిటెతో గుండ్రంగా పలుచగా తిప్పండి.',
        instructionHi: 'गरम तवे के बीच में बैटर डालें और कलछी से गोल घुमाते हुए पतला डोसा फैलाएं।',
        visualAction: 'spread_dosa',
        visualDescription: getActionDescription('spread_dosa', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('roast_dosa', language),
        instruction: 'Drizzle ghee around perimeter, roast until golden brown and crispy, then fold carefully.',
        instructionTe: 'అంచుల వెంట నెయ్యి వేసి, బంగారు రంగులో కరకరలాడే వరకు కాల్చి, అట్లకాడతో మడత పెట్టండి.',
        instructionHi: 'किनारों पर घी डालें, सुनहरा और करारा होने तक सेकें और फिर मोड़ लें।',
        visualAction: 'roast_dosa',
        visualDescription: getActionDescription('roast_dosa', language)
      }
    ];
  }

  // Recipe Specific Pattern 2: Idli - Pouring batter into moulds & steaming in pot
  if (isIdli && (text.includes('mould') || text.includes('mold') || text.includes('plate') || text.includes('steam') || text.includes('cooker'))) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('pour_idli_moulds', language),
        instruction: 'Grease the idli stand cavities lightly with oil and ladle fluffy fermented batter into each mould.',
        instructionTe: 'ఇడ్లీ ప్లేట్లకు నూనె రాసి, గుంటలలోకి పులిసిన పిండిని సమానంగా పోయండి.',
        instructionHi: 'इडली के सांचों पर हल्का तेल लगाएं और फूला हुआ बैटर भरें।',
        visualAction: 'pour_idli_moulds',
        visualDescription: getActionDescription('pour_idli_moulds', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('steam_idli', language),
        instruction: 'Place idli stand into boiling steamer, cover with lid, and steam on medium flame until soft and fluffy.',
        instructionTe: 'ఇడ్లీ స్టాండును ఆవిరి పాత్రలో ఉంచి, మూత పెట్టి మల్లెపూవులా మెత్తగా ఉడికించండి.',
        instructionHi: 'इडली स्टैंड को स्टीमर में रखकर ढक्कन लगाएं और रुई जैसी स्पंजी होने तक भाप में पकाएं।',
        visualAction: 'steam_idli',
        visualDescription: getActionDescription('steam_idli', language)
      }
    ];
  }

  // Recipe Specific Pattern 3: Chicken Curry - Adding chicken pieces & simmering rich gravy
  if (isChicken && (text.includes('chicken') || text.includes('pieces') || text.includes('marinat')) && (text.includes('add') || text.includes('cook') || text.includes('simmer') || text.includes('tender'))) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('add_chicken', language),
        instruction: 'Add fresh seasoned chicken pieces to the sizzling onion-tomato base and sear on medium-high heat.',
        instructionTe: 'వేగిన ఉల్లిపాయ-టమాటా మసాలాలో చికెన్ ముక్కలను వేసి దోరగా వేయించండి.',
        instructionHi: 'भुने हुए प्याज-टमाटर के मसाले में चिकन के टुकड़े डालें और मध्यम आंच पर भूनें।',
        visualAction: 'add_chicken',
        visualDescription: getActionDescription('add_chicken', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('simmer_curry', language),
        instruction: 'Cover with lid and simmer gently until chicken is tender, succulent, and oil separates at the surface.',
        instructionTe: 'మూత పెట్టి సన్నని మంటపై చికెన్ మెత్తగా ఉడికి, నూనె పైకి తేలేవరకు ఉంచండి.',
        instructionHi: 'ढक्कन लगाकर धीमी आंच पर पकाएं जब तक चिकन गल न जाए और तरी पर तेल न तैरने लगे।',
        visualAction: 'simmer_curry',
        visualDescription: getActionDescription('simmer_curry', language)
      }
    ];
  }

  // Recipe Specific Pattern 4: Paneer Butter Masala - Adding paneer cubes & simmering rich makhani gravy
  if (isPaneer && (text.includes('paneer') || text.includes('cream') || text.includes('butter') || text.includes('makhani'))) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('add_paneer', language),
        instruction: 'Gently fold soft fresh paneer cubes and a swirl of fresh cream into the bubbling makhani sauce.',
        instructionTe: 'ఉడుకుతున్న మఖనీ గ్రేవీలో మెత్తని పనీర్ ముక్కలు మరియు తాజా మీగడను కలపండి.',
        instructionHi: 'खौलती हुई मखनी ग्रेवी में ताजा पनीर के टुकड़े और मलाई डालकर हल्के हाथों से मिलाएं।',
        visualAction: 'add_paneer',
        visualDescription: getActionDescription('add_paneer', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('simmer_curry', language),
        instruction: 'Simmer on low heat for 3-4 minutes so the paneer absorbs the aromatic buttery tomato sauce.',
        instructionTe: 'పనీర్ ముక్కలకు మసాలా పట్టేలా సన్నని మంటపై 3-4 నిమిషాలు ఉడకనివ్వండి.',
        instructionHi: 'धीमी आंच पर 3-4 मिनट तक पकाएं ताकि पनीर में मसाले का स्वाद अच्छी तरह रच जाए।',
        visualAction: 'simmer_curry',
        visualDescription: getActionDescription('simmer_curry', language)
      }
    ];
  }

  // Recipe Specific Pattern 5: Biryani - Searing meat/chicken & spices
  if (isBiryani && (text.includes('meat') || text.includes('chicken') || text.includes('mutton')) && (text.includes('saute') || text.includes('fry') || text.includes('cook') || text.includes('masala'))) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('add_spices', language),
        instruction: 'Sizzle whole bay leaves, star anise, cardamom, and cinnamon in hot ghee until fragrant.',
        instructionTe: 'వేడి నెయ్యిలో బిర్యానీ ఆకు, యాలకులు, దాల్చినచెక్క వేసి సువాసన వచ్చే వరకు వేయించండి.',
        instructionHi: 'गरम घी में तेजपत्ता, इलायची और दालचीनी डालकर खुशबू आने तक तड़काएं।',
        visualAction: 'add_spices',
        visualDescription: getActionDescription('add_spices', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('cook_meat', language),
        instruction: 'Add spiced meat and sear over medium-high heat until richly browned and aromatic.',
        instructionTe: 'మసాలా పట్టిన మాంసాన్ని వేసి రంగు మారే వరకు దోరగా వేయించండి.',
        instructionHi: 'मसालेदार गोश्त डालकर तेज आंच पर अच्छी तरह तेल छूटने तक भूनें।',
        visualAction: 'cook_meat',
        visualDescription: getActionDescription('cook_meat', language)
      }
    ];
  }

  // Check for common compound patterns in Indian cooking instructions:
  // Pattern A: "Wash ... and chop / dice / peel"
  if (
    (instruction.toLowerCase().includes('wash') || instruction.toLowerCase().includes('rinse')) &&
    (instruction.toLowerCase().includes('chop') || instruction.toLowerCase().includes('peel') || instruction.toLowerCase().includes('slice') || instruction.toLowerCase().includes('dice'))
  ) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('wash_vegetables', language),
        instruction: 'Wash and rinse the fresh ingredients thoroughly under running water.',
        instructionTe: 'తాజా కూరగాయలు లేదా పదార్ధాలను నీటితో శుభ్రంగా కడగండి.',
        instructionHi: 'ताजा सामग्री को बहते साफ पानी से अच्छी तरह धोएं।',
        visualAction: 'wash_vegetables',
        visualDescription: getActionDescription('wash_vegetables', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('chop_vegetables', language),
        instruction: 'Peel and chop the vegetables evenly on the cutting board for uniform cooking.',
        instructionTe: 'కూరగాయలను సమానమైన ముక్కలుగా తరగండి.',
        instructionHi: 'सब्जियों को छीलकर चॉपिंग बोर्ड पर एकसमान आकार में काटें।',
        visualAction: 'chop_vegetables',
        visualDescription: getActionDescription('chop_vegetables', language)
      }
    ];
  }

  // Pattern B: "Heat oil / ghee ... and add spices / temper"
  if (
    (instruction.toLowerCase().includes('heat') && (instruction.toLowerCase().includes('oil') || instruction.toLowerCase().includes('ghee'))) &&
    (instruction.toLowerCase().includes('spice') || instruction.toLowerCase().includes('mustard') || instruction.toLowerCase().includes('cumin') || instruction.toLowerCase().includes('add'))
  ) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('pour_oil', language),
        instruction: 'Add oil or ghee to the cooking vessel and heat over medium flame.',
        instructionTe: 'బాణలిలో నూనె లేదా నెయ్యి వేసి వేడెక్కనివ్వండి.',
        instructionHi: 'कड़ाही में तेल या घी डालकर मध्यम आंच पर गरम करें।',
        visualAction: 'pour_oil',
        visualDescription: getActionDescription('pour_oil', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('add_spices', language),
        instruction: 'Add whole spices and seasoning, letting them sizzle and release their aroma.',
        instructionTe: 'మసాలా దినుసులు వేసి చిటపటలాడే వరకు వేయించండి.',
        instructionHi: 'खड़े मसाले और तड़का डालकर खुशबू आने तक भूनें।',
        visualAction: 'add_spices',
        visualDescription: getActionDescription('add_spices', language)
      }
    ];
  }

  // Pattern C: "Add onions ... and saute / fry until golden"
  if (
    instruction.toLowerCase().includes('onion') &&
    (instruction.toLowerCase().includes('saute') || instruction.toLowerCase().includes('sauté') || instruction.toLowerCase().includes('brown') || instruction.toLowerCase().includes('golden'))
  ) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('fry_saute', language),
        instruction: 'Add sliced onions and sauté on medium heat until golden brown.',
        instructionTe: 'ఉల్లిపాయ ముక్కలు వేసి దోరగా వేయించండి.',
        instructionHi: 'कटे हुए प्याज डालकर सुनहरा होने तक भूनें।',
        visualAction: 'fry_saute',
        visualDescription: getActionDescription('fry_saute', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('stir_masala', language),
        instruction: 'Stir continuously to ensure even browning and prevent sticking.',
        instructionTe: 'అడుగంటకుండా గరిటెతో సమానంగా కలపండి.',
        instructionHi: 'लगातार चलाते रहें ताकि प्याज जले नहीं और बराबर भुने।',
        visualAction: 'stir_masala',
        visualDescription: getActionDescription('stir_masala', language)
      }
    ];
  }

  // Pattern D: "Layer rice ... cover and cook / dum"
  if (
    (instruction.toLowerCase().includes('layer') || instruction.toLowerCase().includes('biryani')) &&
    (instruction.toLowerCase().includes('cover') || instruction.toLowerCase().includes('dum') || instruction.toLowerCase().includes('simmer'))
  ) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('layer_biryani', language),
        instruction: 'Spread alternating layers of spiced vegetable masala and fragrant basmati rice.',
        instructionTe: 'మసాలా మరియు బాస్మతి అన్నాన్ని వరుసలుగా పేర్చండి.',
        instructionHi: 'मसाला और बासमती चावल की तह दर तह परत बिछाएं।',
        visualAction: 'layer_biryani',
        visualDescription: getActionDescription('layer_biryani', language)
      },
      {
        subStepNumber: `${stepNum}.2`,
        title: getActionTitle('cover_pot', language),
        instruction: 'Cover tightly with heavy lid and dum cook on low heat to seal in flavors.',
        instructionTe: 'మూత పెట్టి సన్నని మంటపై దమ్ చేయండి.',
        instructionHi: 'ढक्कन लगाकर धीमी आंच पर दम दें ताकि खुशबू रचे-बसे।',
        visualAction: 'cover_pot',
        visualDescription: getActionDescription('cover_pot', language)
      }
    ];
  }

  // Pattern E: "Knead ... and roll / rest"
  if (
    instruction.toLowerCase().includes('knead') &&
    (instruction.toLowerCase().includes('dough') || instruction.toLowerCase().includes('water'))
  ) {
    return [
      {
        subStepNumber: `${stepNum}.1`,
        title: getActionTitle('knead_dough', language),
        instruction: 'Add water gradually to the flour and knead into a pliable, smooth dough.',
        instructionTe: 'నీటిని కొద్దికొద్దిగా కలుపుతూ పిండిని మృదువుగా పిసకండి.',
        instructionHi: 'धीरे-धीरे पानी डालते हुए नरम और लचीला आटा गूंथ लें।',
        visualAction: 'knead_dough',
        visualDescription: getActionDescription('knead_dough', language)
      }
    ];
  }

  // Default single sub-step mapped to the best detected action
  const actionId = (step.visualAction as VisualActionId) || detectVisualAction(instruction, step.actionType, recipe);

  return [
    {
      subStepNumber: `${stepNum}.1`,
      title: getActionTitle(actionId, language),
      instruction: step.instruction,
      instructionTe: step.instructionTe,
      instructionHi: step.instructionHi,
      visualAction: actionId,
      visualDescription: getActionDescription(actionId, language)
    }
  ];
}

/**
 * Returns localized action title.
 */
export function getActionTitle(actionId: VisualActionId, language: SupportedLanguage): string {
  const info = VISUAL_ACTIONS[actionId] || VISUAL_ACTIONS.cook_general;
  if (language === 'te') return info.titleTe;
  if (language === 'hi') return info.titleHi;
  return info.titleEn;
}

/**
 * Returns localized one-sentence visual description.
 */
export function getActionDescription(actionId: VisualActionId, language: SupportedLanguage): string {
  const info = VISUAL_ACTIONS[actionId] || VISUAL_ACTIONS.cook_general;
  if (language === 'te') return info.descriptionTe;
  if (language === 'hi') return info.descriptionHi;
  return info.descriptionEn;
}
