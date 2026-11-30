import { Recipe, SupportedLanguage } from './types.js';

export const DEMO_RECIPES_EN: Recipe[] = [
  {
    id: 'sample-tomato-pappu',
    name: 'Andhra Tomato Pappu',
    nameTe: 'ఆంధ్రా టమాటా పప్పు',
    nameHi: 'आंध्रा टमाटर दाल',
    description: 'Classic comforting Andhra home-style dal slow-cooked with fresh ripe tomatoes, green chilies, and aromatic tempering.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    imageSource: {
      source: 'Unsplash',
      originalUrl: 'https://unsplash.com/photos/b9f581a1996d',
      license: 'Unsplash License',
      altText: 'Traditional Andhra style tomato pappu served in a warm bowl'
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Andhra',
    region: 'South Indian',
    state: 'Andhra Pradesh',
    category: 'Curry & Dal',
    dietaryType: 'veg',
    dietPreference: 'veg',
    mealType: 'lunch',
    tags: ['dal', 'pappu', 'tomato', 'andhra', 'healthy', 'comfort-food'],
    availableIngredients: ['Toor Dal', 'Tomatoes', 'Turmeric', 'Green Chilies', 'Oil'],
    missingIngredients: ['Mustard Seeds', 'Curry Leaves', 'Cumin'],
    ingredients: [
      { name: 'Toor Dal', quantity: '1 cup', isAvailable: true },
      { name: 'Ripe Tomatoes', quantity: '3 medium (chopped)', isAvailable: true },
      { name: 'Green Chilies', quantity: '2 (slit)', isAvailable: true },
      { name: 'Turmeric Powder', quantity: '1/2 tsp', isAvailable: true },
      { name: 'Red Chili Powder', quantity: '1 tsp', isAvailable: true },
      { name: 'Salt', quantity: '1 tsp or to taste', isAvailable: true },
      { name: 'Water', quantity: '3 cups', isAvailable: true }
    ],
    equipment: ['Pressure Cooker or Pot', 'Ladle', 'Cutting Board'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Wash and cook the dal.',
        instructionTe: 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.',
        instructionHi: 'दाल को अच्छी तरह धोकर पकाएं।',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'boil',
        ingredientsUsed: ['Toor Dal', 'Water', 'Turmeric Powder'],
        tips: 'Cook dal until soft and easily mashable.',
        tipsTe: 'పప్పు మెత్తగా ఉడికే వరకు ఉంచండి.',
        tipsHi: 'दाल को अच्छी तरह गलने तक पकाएं।'
      },
      {
        stepNumber: 2,
        instruction: 'Add the tomato and spices.',
        instructionTe: 'టమాటా మరియు మసాలా దినుసులు వేయండి.',
        instructionHi: 'टमाटर और मसाले डालें।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['Ripe Tomatoes', 'Green Chilies', 'Red Chili Powder', 'Salt'],
        tips: 'Mash tomatoes slightly to blend with spices.',
        tipsTe: 'టమాటాలు మసాలాలతో చక్కగా కలిసేలా మెదపండి.',
        tipsHi: 'टमाटर को मसालों के साथ अच्छी तरह मैश करें।'
      },
      {
        stepNumber: 3,
        instruction: 'Simmer until cooked.',
        instructionTe: 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.',
        instructionHi: 'पूरी तरह पकने तक धीमी आंच पर पकाएं।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['Toor Dal', 'Ripe Tomatoes'],
        tips: 'Simmer on low flame so all flavors infuse.',
        tipsTe: 'మసాలాల రుచులు చక్కగా కలవడానికి సన్నని మంటపై ఉడికించండి.',
        tipsHi: 'मसालों का स्वाद अच्छी तरह मिलने के लिए धीमी आंच पर पकाएं।'
      }
    ],
    safetyNotes: 'Handle hot pressure cooker carefully.',
    language: 'en',
    isDemo: true
  },
  {
    id: 'demo-tomato-pulao',
    name: 'Spiced Tomato & Onion Pulao',
    description: 'A fragrant, one-pot spiced rice cooked with ripe tomatoes, caramelized onions, and warming whole spices.',
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Indian',
    dietaryType: 'veg',
    availableIngredients: ['rice', 'tomatoes', 'onions', 'oil', 'garlic'],
    missingIngredients: ['cumin seeds', 'cloves', 'salt'],
    ingredients: [
      { name: 'Basmati Rice', quantity: '1 cup (rinsed & drained)', isAvailable: true },
      { name: 'Ripe Tomatoes', quantity: '2 medium (chopped)', isAvailable: true },
      { name: 'Onion', quantity: '1 large (thinly sliced)', isAvailable: true },
      { name: 'Garlic', quantity: '3 cloves (minced)', isAvailable: true },
      { name: 'Cooking Oil / Ghee', quantity: '2 tbsp', isAvailable: true },
      { name: 'Cumin Seeds', quantity: '1 tsp', isAvailable: false },
      { name: 'Cloves & Cardamom', quantity: '2 pieces each', isAvailable: false },
      { name: 'Salt', quantity: '1 tsp or to taste', isAvailable: false },
      { name: 'Water', quantity: '2 cups', isAvailable: true }
    ],
    equipment: ['Medium pot or pressure cooker', 'Cutting board', 'Chef knife', 'Stirring spatula'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Wash and rinse the basmati rice in cool water until the water runs clear. Drain and let it soak for 15 minutes.',
        durationSeconds: 0,
        isTimed: false,
        actionType: 'prep',
        ingredientsUsed: ['Basmati Rice', 'Water'],
        tips: 'Soaking the grains helps them cook evenly and stay fluffy.'
      },
      {
        stepNumber: 2,
        instruction: 'Heat 2 tablespoons of oil in your pot over medium heat. Add cumin seeds, cloves, and sliced onions. Sauté until the onions turn golden brown.',
        durationSeconds: 120,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['Cooking Oil / Ghee', 'Cumin Seeds', 'Cloves & Cardamom', 'Onion'],
        tips: 'Keep stirring gently so the onions brown evenly without burning.'
      },
      {
        stepNumber: 3,
        instruction: 'Add the minced garlic and chopped tomatoes along with 1 tsp salt. Cook until tomatoes turn soft and pulpy.',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['Garlic', 'Ripe Tomatoes', 'Salt'],
        tips: 'The tomatoes are ready when the oil begins to separate around the pan edges.'
      },
      {
        stepNumber: 4,
        instruction: 'Gently fold in the drained rice and toast with the aromatic tomato base for 1 minute to coat every grain.',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        ingredientsUsed: ['Basmati Rice'],
        tips: 'Toasting the rice locks in starches and prevents mushiness.'
      },
      {
        stepNumber: 5,
        instruction: 'Pour in 2 cups of water. Bring to a rolling boil over high heat, then cover with a tight lid, reduce flame to lowest setting, and simmer.',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['Water'],
        tips: 'Do not lift the lid during the simmer to retain precious steam.'
      },
      {
        stepNumber: 6,
        instruction: 'Turn off the heat. Let the pulao rest covered for 5 minutes. Fluff gently with a fork and serve hot with raita or yogurt.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        tips: 'Resting allows the internal steam to settle, yielding separate grains.'
      }
    ],
    safetyNotes: 'Steam builds quickly under the pot lid. Lift lid away from your face when opening.',
    language: 'en',
    isDemo: true
  },
  {
    id: 'demo-crispy-potato-scramble',
    name: 'Golden Spiced Potato & Egg Bhurji',
    description: 'Crispy diced potatoes folded into softly scrambled spiced eggs with caramelized onions and green chilies.',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Fusion',
    dietaryType: 'non-veg',
    availableIngredients: ['potatoes', 'eggs', 'onions', 'oil'],
    missingIngredients: ['turmeric', 'black pepper', 'fresh cilantro'],
    ingredients: [
      { name: 'Potatoes', quantity: '2 medium (finely diced)', isAvailable: true },
      { name: 'Eggs', quantity: '3 large (lightly beaten)', isAvailable: true },
      { name: 'Onion', quantity: '1 small (chopped)', isAvailable: true },
      { name: 'Cooking Oil', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Turmeric Powder', quantity: '1/4 tsp', isAvailable: false },
      { name: 'Black Pepper & Salt', quantity: '1/2 tsp each', isAvailable: false },
      { name: 'Cilantro', quantity: '2 tbsp (freshly chopped)', isAvailable: false }
    ],
    equipment: ['Non-stick skillet or cast-iron pan', 'Whisk or fork', 'Spatula'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Heat oil in a wide skillet over medium-high heat. Add the finely diced potatoes and a pinch of salt. Sauté until golden and crispy.',
        durationSeconds: 240,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['Cooking Oil', 'Potatoes', 'Black Pepper & Salt'],
        tips: 'Cut potatoes into even 1/2-inch cubes so they crisp up fast.'
      },
      {
        stepNumber: 2,
        instruction: 'Push potatoes to one side of the skillet. Add chopped onions and turmeric to the center and sauté until translucent.',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['Onion', 'Turmeric Powder'],
        tips: 'Cooking onions in the remaining oil releases sweetness.'
      },
      {
        stepNumber: 3,
        instruction: 'Pour the beaten eggs across the pan. Lower heat to medium-low and softly fold the eggs into the potatoes until softly set.',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'stir',
        ingredientsUsed: ['Eggs', 'Black Pepper & Salt'],
        tips: 'Remove from heat slightly before eggs look completely dry for a creamy texture.'
      },
      {
        stepNumber: 4,
        instruction: 'Sprinkle freshly ground black pepper and chopped cilantro. Serve warm with toast, paratha, or roti.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['Cilantro'],
        tips: 'Enjoy immediately while hot and fluffy.'
      }
    ],
    safetyNotes: 'Ensure eggs are cooked to at least 160°F (71°C) for food safety.',
    language: 'en',
    isDemo: true
  },
  {
    id: 'demo-garlic-tomato-pasta',
    name: 'Rustic Garlic & Fresh Herb Penne',
    description: 'Quick Italian bistro-style penne tossed in an aromatic garlic-infused olive oil sauce with sweet blistered tomatoes.',
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3d5d62817cc?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'Italian',
    dietaryType: 'veg',
    availableIngredients: ['pasta', 'tomatoes', 'garlic', 'oil'],
    missingIngredients: ['parmesan cheese', 'chili flakes', 'basil'],
    ingredients: [
      { name: 'Penne Pasta', quantity: '200g', isAvailable: true },
      { name: 'Tomatoes', quantity: '3 ripe (roughly diced)', isAvailable: true },
      { name: 'Garlic', quantity: '4 cloves (thinly sliced)', isAvailable: true },
      { name: 'Olive Oil', quantity: '2 tbsp', isAvailable: true },
      { name: 'Red Chili Flakes', quantity: '1/2 tsp', isAvailable: false },
      { name: 'Salt', quantity: '1 tbsp for pasta water', isAvailable: false },
      { name: 'Parmesan / Grated Cheese', quantity: '2 tbsp (optional)', isAvailable: false }
    ],
    equipment: ['Large pasta pot', 'Skillet or sauté pan', 'Colander', 'Tongs'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'Bring 4 cups of well-salted water to a rapid rolling boil in your pot. Add the pasta and cook until al dente.',
        durationSeconds: 480,
        isTimed: true,
        heatLevel: 'high',
        actionType: 'boil',
        ingredientsUsed: ['Penne Pasta', 'Salt'],
        tips: 'Reserve 1/4 cup of the starchy pasta water before draining.'
      },
      {
        stepNumber: 2,
        instruction: 'While pasta is boiling, warm olive oil in a skillet over low heat. Add sliced garlic and chili flakes. Gently sizzle until fragrant and pale gold.',
        durationSeconds: 75,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'cook',
        ingredientsUsed: ['Olive Oil', 'Garlic', 'Red Chili Flakes'],
        tips: 'Keep heat low; garlic turns bitter quickly if browned too dark.'
      },
      {
        stepNumber: 3,
        instruction: 'Toss in the diced tomatoes and a pinch of salt. Sauté over medium heat until the juices blister into a silky sauce.',
        durationSeconds: 150,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['Tomatoes'],
        tips: 'Press tomatoes gently with your spoon to release sweet juices.'
      },
      {
        stepNumber: 4,
        instruction: 'Transfer drained pasta directly into the skillet. Splash in 2 tablespoons of reserved pasta water and toss vigorously for 1 minute until glossy.',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        tips: 'The pasta starch emulsifies with olive oil to create a restaurant-style sauce.'
      },
      {
        stepNumber: 5,
        instruction: 'Garnish with freshly cracked pepper, parmesan cheese if available, and serve steaming hot.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['Parmesan / Grated Cheese']
      }
    ],
    safetyNotes: 'Beware of splattering water when transferring hot pasta into the oil skillet.',
    language: 'en',
    isDemo: true
  }
];

export const DEMO_RECIPES_TE: Recipe[] = [
  {
    id: 'sample-tomato-pappu-te',
    name: 'ఆంధ్రా టమాటా పప్పు (Andhra Tomato Pappu)',
    nameTe: 'ఆంధ్రా టమాటా పప్పు',
    nameHi: 'आंध्रा टमाटर दाल',
    description: 'తాజా ఎర్రటి టమాటాలు, పచ్చిమిర్చి మరియు పోపుతో సులభంగా చేసుకునే సంప్రదాయ ఆంధ్రా ఇంటి పప్పు.',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    imageSource: {
      source: 'Unsplash',
      originalUrl: 'https://unsplash.com/photos/b9f581a1996d',
      license: 'Unsplash License',
      altText: 'Traditional Andhra style tomato pappu served in a warm bowl'
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'ఆంధ్రా',
    region: 'South Indian',
    state: 'Andhra Pradesh',
    category: 'పప్పు మరియు కూరలు',
    dietaryType: 'veg',
    dietPreference: 'veg',
    mealType: 'lunch',
    tags: ['పప్పు', 'టమాటా', 'ఆంధ్రా', 'ఆరోగ్యకరం'],
    availableIngredients: ['కందిపప్పు', 'టమాటాలు', 'పసుపు', 'పచ్చిమిర్చి', 'నూనె'],
    missingIngredients: ['ఆవాలు', 'కరివేపాకు', 'జీలకర్ర'],
    ingredients: [
      { name: 'కందిపప్పు (Toor Dal)', quantity: '1 కప్పు', isAvailable: true },
      { name: 'పండిన టమాటాలు (Ripe Tomatoes)', quantity: '3 మధ్యస్థం (తరిగినవి)', isAvailable: true },
      { name: 'పచ్చిమిర్చి (Green Chilies)', quantity: '2 (చీల్చినవి)', isAvailable: true },
      { name: 'పసుపు (Turmeric Powder)', quantity: '1/2 చెంచా', isAvailable: true },
      { name: 'కారం (Red Chili Powder)', quantity: '1 చెంచా', isAvailable: true },
      { name: 'ఉప్పు (Salt)', quantity: 'రుచికి తగినంత', isAvailable: true },
      { name: 'నీరు (Water)', quantity: '3 కప్పులు', isAvailable: true }
    ],
    equipment: ['కుక్కర్ లేదా పాత్ర', 'గరిటె', 'చాకు / కట్టింగ్ బోర్డ్'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.',
        instructionTe: 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.',
        instructionHi: 'दाल को अच्छी तरह धोकर पकाएं।',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'boil',
        ingredientsUsed: ['కందిపప్పు (Toor Dal)', 'నీరు (Water)', 'పసుపు (Turmeric Powder)'],
        tips: 'పప్పు మెత్తగా ఉడికే వరకు ఉంచండి.',
        tipsTe: 'పప్పు మెత్తగా ఉడికే వరకు ఉంచండి.',
        tipsHi: 'दाल को अच्छी तरह गलने तक पकाएं।'
      },
      {
        stepNumber: 2,
        instruction: 'టమాటా మరియు మసాలా దినుసులు వేయండి.',
        instructionTe: 'టమాటా మరియు మసాలా దినుసులు వేయండి.',
        instructionHi: 'टमाटर और मसाले डालें।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['పండిన టమాటాలు (Ripe Tomatoes)', 'పచ్చిమిర్చి (Green Chilies)', 'కారం (Red Chili Powder)', 'ఉప్పు (Salt)'],
        tips: 'టమాటాలు మసాలాలతో చక్కగా కలిసేలా మెదపండి.',
        tipsTe: 'టమాటాలు మసాలాలతో చక్కగా కలిసేలా మెదపండి.',
        tipsHi: 'टमाटर को मसालों के साथ अच्छी तरह मैश करें।'
      },
      {
        stepNumber: 3,
        instruction: 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.',
        instructionTe: 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.',
        instructionHi: 'पूरी तरह पकने तक धीमी आंच पर पकाएं।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['కందిపప్పు (Toor Dal)', 'పండిన టమాటాలు (Ripe Tomatoes)'],
        tips: 'మసాలాల రుచులు చక్కగా కలవడానికి సన్నని మంటపై ఉడికించండి.',
        tipsTe: 'మసాలాల రుచులు చక్కగా కలవడానికి సన్నని మంటపై ఉడికించండి.',
        tipsHi: 'मसालों का स्वाद अच्छी तरह मिलने के लिए धीमी आंच पर पकाएं।'
      }
    ],
    safetyNotes: 'వేడి కుక్కర్ తెరిచేటప్పుడు ఆవిరితో జాగ్రత్త వహించండి.',
    language: 'te',
    isDemo: true
  },
  {
    id: 'demo-tomato-pulao-te',
    name: 'టొమాటో ఉల్లిపాయ పులావ్ (Tomato Onion Pulao)',
    description: 'ఎర్రటి టమోటాలు, వేయించిన ఉల్లిపాయలు మరియు సువాసనగల మసాలా దినుసులతో త్వరగా చేసుకునే రుచికరమైన బియ్యం వంటకం.',
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'ఆంధ్రా రుచులు',
    dietaryType: 'veg',
    availableIngredients: ['బియ్యం', 'టమోటాలు', 'ఉల్లిపాయలు', 'నూనె', 'వెల్లుల్లి'],
    missingIngredients: ['జీలకర్ర', 'లవంగాలు', 'ఉప్పు'],
    ingredients: [
      { name: 'బాస్మతి లేదా సాధారణ బియ్యం', quantity: '1 కప్పు (కడిగి నానబెట్టినది)', isAvailable: true },
      { name: 'ఎర్రటి టమోటాలు', quantity: '2 మధ్యస్థం (తరగినవి)', isAvailable: true },
      { name: 'ఉల్లిపాయ', quantity: '1 పెద్దది (సన్నగా తరిగినది)', isAvailable: true },
      { name: 'వెల్లుల్లి రెబ్బలు', quantity: '3 (సన్నగా తరిగినవి)', isAvailable: true },
      { name: 'నూనె లేదా నెయ్యి', quantity: '2 టేబుల్ స్పూన్లు', isAvailable: true },
      { name: 'జీలకర్ర', quantity: '1 టీస్పూన్', isAvailable: false },
      { name: 'లవంగాలు & యాలకులు', quantity: '2 చొప్పున', isAvailable: false },
      { name: 'ఉప్పు', quantity: 'రుచికి తగినంత', isAvailable: false },
      { name: 'నీరు', quantity: '2 కప్పులు', isAvailable: true }
    ],
    equipment: ['బాణలి లేదా ప్రెషర్ కుక్కర్', 'గరిటె', 'కత్తిపీట లేదా చాకు'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'బియ్యాన్ని నీటిలో శుభ్రంగా కడిగి 15 నిమిషాల పాటు నానబెట్టండి.',
        durationSeconds: 0,
        isTimed: false,
        actionType: 'prep',
        ingredientsUsed: ['బాస్మతి లేదా సాధారణ బియ్యం'],
        tips: 'నానబెట్టడం వల్ల అన్నం మెత్తగా మరియు పొడిపొడిగా వస్తుంది.'
      },
      {
        stepNumber: 2,
        instruction: 'కుక్కర్ లేదా బాణలిలో 2 చెంచాల నూనె వేడి చేయండి. జీలకర్ర, లవంగాలు మరియు సన్నగా తరిగిన ఉల్లిపాయలను వేసి బంగారు రంగు వచ్చేవరకు వేయించండి.',
        durationSeconds: 120,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['నూనె లేదా నెయ్యి', 'జీలకర్ర', 'ఉల్లిపాయ'],
        tips: 'ఉల్లిపాయలు మాడిపోకుండా గరిటెతో కలుపుతూ ఉండండి.'
      },
      {
        stepNumber: 3,
        instruction: 'తరిగిన వెల్లుల్లి మరియు టమోటాలు, కొద్దిగా ఉప్పు వేయండి. టమోటాలు గుజ్జుగా మారే వరకు వేగనివ్వండి.',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['వెల్లుల్లి రెబ్బలు', 'ఎర్రటి టమోటాలు', 'ఉప్పు'],
        tips: 'టమోటాల నుండి నూనె వేరయ్యే వరకు వేయించాలి.'
      },
      {
        stepNumber: 4,
        instruction: 'నానబెట్టిన బియ్యాన్ని వేసి మసాలాతో కలిసేలా 1 నిమిషం పాటు సున్నితంగా వేయించండి.',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        ingredientsUsed: ['బాస్మతి లేదా సాధారణ బియ్యం'],
        tips: 'బియ్యం గింజలు విరగకుండా మెల్లగా కలపండి.'
      },
      {
        stepNumber: 5,
        instruction: '2 కప్పుల నీరు పోసి మరగనివ్వండి. మూత పెట్టి సన్నని మంటపై 10 నిమిషాలు ఉడికించండి.',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['నీరు'],
        tips: 'ఆవిరి బయటకు పోకుండా మూత గట్టిగా పెట్టండి.'
      },
      {
        stepNumber: 6,
        instruction: 'స్టవ్ ఆపి 5 నిమిషాలు అలాగే ఉంచండి. తర్వాత గరిటెతో మెల్లగా కలిపి వేడివేడిగా వడ్డించండి.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        tips: 'పెరుగు పచ్చడి లేదా రైతాతో చాలా రుచిగా ఉంటుంది.'
      }
    ],
    safetyNotes: 'కుక్కర్ లేదా పాత్ర మూత తీసేటప్పుడు వేడి ఆవిరి ముఖంపై పడకుండా జాగ్రత్త పడండి.',
    language: 'te',
    isDemo: true
  },
  {
    id: 'demo-crispy-potato-scramble-te',
    name: 'బంగాళాదుంప గుడ్డు భుర్జీ (Golden Potato & Egg Bhurji)',
    description: 'కరకరలాడే బంగాళాదుంప ముక్కలు, వేయించిన ఉల్లిపాయలు, పచ్చిమిర్చి మరియు మసాలాలతో చేసిన ఘుమఘుమలాడే గుడ్డు భుర్జీ.',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'ఆంధ్రా రుచులు',
    dietaryType: 'non-veg',
    availableIngredients: ['బంగాళాదుంపలు', 'గుడ్లు', 'ఉల్లిపాయలు', 'నూనె', 'పచ్చిమిర్చి'],
    missingIngredients: ['ఉప్పు', 'మిరియాల పొడి', 'కొత్తిమీర'],
    ingredients: [
      { name: 'బంగాళాదుంపలు', quantity: '2 మధ్యస్థం (చిన్న ముక్కలుగా తరగాలి)', isAvailable: true },
      { name: 'గుడ్లు', quantity: '3 (గిలకొట్టినవి)', isAvailable: true },
      { name: 'ఉల్లిపాయ', quantity: '1 చిన్నది (తరగినది)', isAvailable: true },
      { name: 'పచ్చిమిర్చి', quantity: '2 (సన్నగా తరిగినవి)', isAvailable: true },
      { name: 'నూనె లేదా వెన్న', quantity: '1.5 టేబుల్ స్పూన్లు', isAvailable: true },
      { name: 'ఉప్పు & మిరియాల పొడి', quantity: 'రుచికి సరిపడా', isAvailable: false },
      { name: 'కొత్తిమీర', quantity: 'గార్నిష్ కోసం', isAvailable: false }
    ],
    equipment: ['నాన్‌స్టిక్ లేదా ఇనుప బాణలి', 'గరిటె', 'గిన్నె'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'బాణలిలో నూనె వేడి చేయండి. తరిగిన ఉల్లిపాయలు మరియు పచ్చిమిర్చి వేసి 2 నిమిషాలు వేయించండి.',
        durationSeconds: 120,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['నూనె లేదా వెన్న', 'ఉల్లిపాయ', 'పచ్చిమిర్చి'],
        tips: 'ఉల్లిపాయలు లేత బంగారు రంగు వచ్చేవరకు వేయించండి.'
      },
      {
        stepNumber: 2,
        instruction: 'బంగాళాదుంప ముక్కలు మరియు చిటికెడు ఉప్పు వేయండి. బంగాళాదుంపలు కరకరలాడేవరకు 5 నిమిషాలు వేయించండి.',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['బంగాళాదుంపలు', 'ఉప్పు & మిరియాల పొడి'],
        tips: 'మంటను మీడియంలో ఉంచి అప్పుడప్పుడు కలుపుతూ ఉండండి.'
      },
      {
        stepNumber: 3,
        instruction: 'గిలకొట్టిన గుడ్ల మిశ్రమాన్ని పోయండి. మంటను తగ్గించి గుడ్లు మెత్తగా ఉడికేవరకు నెమ్మదిగా కలపండి.',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'stir',
        ingredientsUsed: ['గుడ్లు'],
        tips: 'గుడ్లు గట్టిపడకముందే స్టవ్ ఆపితే జ్యూసీగా ఉంటాయి.'
      },
      {
        stepNumber: 4,
        instruction: 'మిరియాల పొడి మరియు కొత్తిమీర చల్లండి. వేడివేడిగా చపాతీ లేదా అన్నంతో వడ్డించండి.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['కొత్తిమీర', 'ఉప్పు & మిరియాల పొడి']
      }
    ],
    safetyNotes: 'గుడ్లు పచ్చిగా లేకుండా పూర్తిగా ఉడికేలా చూసుకోండి.',
    language: 'te',
    isDemo: true
  },
  {
    id: 'demo-garlic-tomato-pasta-te',
    name: 'వెల్లుల్లి టమోటా పెన్నే పాస్తా (Garlic Tomato Pasta)',
    description: 'వెల్లుల్లి నూనె, తియ్యటి ఎర్రటి టమోటాలు మరియు పచ్చిమిర్చి ఫ్లేక్స్‌తో త్వరగా చేసుకోదగిన సులభమైన పాస్తా.',
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3d5d62817cc?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'ఇటాలియన్ / ఫ్యూజన్',
    dietaryType: 'veg',
    availableIngredients: ['పాస్తా', 'టమోటాలు', 'వెల్లుల్లి', 'నూనె'],
    missingIngredients: ['చీజ్', 'చిల్లీ ఫ్లేక్స్', 'ఉప్పు'],
    ingredients: [
      { name: 'పెన్నే పాస్తా', quantity: '200 గ్రాములు', isAvailable: true },
      { name: 'ఎర్రటి టమోటాలు', quantity: '3 (ముక్కలుగా తరిగినవి)', isAvailable: true },
      { name: 'వెల్లుల్లి', quantity: '4 రెబ్బలు (సన్నని ముక్కలు)', isAvailable: true },
      { name: 'ఆలివ్ లేదా వంట నూనె', quantity: '2 టేబుల్ స్పూన్లు', isAvailable: true },
      { name: 'చిల్లీ ఫ్లేక్స్', quantity: '1/2 టీస్పూన్', isAvailable: false },
      { name: 'ఉప్పు', quantity: 'పాస్తా ఉడికించడానికి', isAvailable: false },
      { name: 'చీజ్ (ఐచ్ఛికం)', quantity: '2 చెంచాలు', isAvailable: false }
    ],
    equipment: ['పాస్తా పాత్ర', 'బాణలి', 'వడకట్టే జల్లెడ'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'పాత్రలో నీరు మరియు కొద్దిగా ఉప్పు వేసి మరిగించండి. పాస్తా వేసి 8 నిమిషాలు ఉడికించి నీరు వడకట్టండి.',
        durationSeconds: 480,
        isTimed: true,
        heatLevel: 'high',
        actionType: 'boil',
        ingredientsUsed: ['పెన్నే పాస్తా', 'ఉప్పు'],
        tips: 'వడకట్టే ముందు కొద్దిగా పాస్తా నీటిని పక్కన పెట్టుకోండి.'
      },
      {
        stepNumber: 2,
        instruction: 'బాణలిలో నూనె వేసి సన్నని మంటపై వెల్లుల్లి, చిల్లీ ఫ్లేక్స్ వేసి సువాసన వచ్చేవరకు వేయించండి.',
        durationSeconds: 75,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'cook',
        ingredientsUsed: ['ఆలివ్ లేదా వంట నూనె', 'వెల్లుల్లి', 'చిల్లీ ఫ్లేక్స్'],
        tips: 'వెల్లుల్లి మాడకుండా మంట తక్కువగా ఉంచండి.'
      },
      {
        stepNumber: 3,
        instruction: 'టమోటా ముక్కలు, ఉప్పు వేసి గుజ్జుగా మారే వరకు 2.5 నిమిషాలు ఉడికించండి.',
        durationSeconds: 150,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['ఎర్రటి టమోటాలు'],
        tips: 'గరిటెతో టమోటాలను నొక్కితే త్వరగా రసం వస్తుంది.'
      },
      {
        stepNumber: 4,
        instruction: 'ఉడికించిన పాస్తాను బాణలిలో వేసి సాస్‌తో బాగా కలిసేలా 1 నిమిషం టాస్ చేయండి.',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        tips: 'పాస్తా నీరు వేస్తే సాస్ చక్కగా అంటుకుంటుంది.'
      },
      {
        stepNumber: 5,
        instruction: 'చీజ్ చల్లుకుని వేడివేడిగా ఆస్వాదించండి.',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['చీజ్ (ఐచ్ఛికం)']
      }
    ],
    safetyNotes: 'వేడి పాస్తా నీటిని వంపేటప్పుడు జాగ్రత్త.',
    language: 'te',
    isDemo: true
  }
];

export const DEMO_RECIPES_HI: Recipe[] = [
  {
    id: 'sample-tomato-pappu-hi',
    name: 'आंध्रा टमाटर दाल (Andhra Tomato Pappu)',
    nameTe: 'ఆంధ్రా టమాటా పప్పు',
    nameHi: 'आंध्रा टमाटर दाल',
    description: 'पके हुए लाल टमाटर, हरी मिर्च और पारंपरिक तड़के के साथ बनने वाली आंध्र शैली की स्वादिष्ट दाल।',
    imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    imageSource: {
      source: 'Unsplash',
      originalUrl: 'https://unsplash.com/photos/b9f581a1996d',
      license: 'Unsplash License',
      altText: 'Traditional Andhra style tomato pappu served in a warm bowl'
    },
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'आंध्रा',
    region: 'South Indian',
    state: 'Andhra Pradesh',
    category: 'दाल और करी',
    dietaryType: 'veg',
    dietPreference: 'veg',
    mealType: 'lunch',
    tags: ['दाल', 'टमाटर', 'आंध्रा', 'पौष्टिक'],
    availableIngredients: ['अरहर दाल', 'टमाटर', 'हल्दी', 'हरी मिर्च', 'तेल'],
    missingIngredients: ['राई', 'कढ़ी पत्ता', 'जीरा'],
    ingredients: [
      { name: 'अरहर (तुअर) दाल (Toor Dal)', quantity: '1 कप', isAvailable: true },
      { name: 'पके टमाटर (Ripe Tomatoes)', quantity: '3 मध्यम (कटे हुए)', isAvailable: true },
      { name: 'हरी मिर्च (Green Chilies)', quantity: '2 (चीरी हुई)', isAvailable: true },
      { name: 'हल्दी पाउडर (Turmeric Powder)', quantity: '1/2 छोटा चम्मच', isAvailable: true },
      { name: 'लाल मिर्च पाउडर (Red Chili Powder)', quantity: '1 छोटा चम्मच', isAvailable: true },
      { name: 'नमक (Salt)', quantity: 'स्वादानुसार', isAvailable: true },
      { name: 'पानी (Water)', quantity: '3 कप', isAvailable: true }
    ],
    equipment: ['प्रेशर कुकर या बर्तन', 'करछुल', 'चॉपिंग बोर्ड'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'दाल को अच्छी तरह धोकर पकाएं।',
        instructionTe: 'పప్పును శుభ్రంగా కడిగి ఉడికించండి.',
        instructionHi: 'दाल को अच्छी तरह धोकर पकाएं।',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'boil',
        ingredientsUsed: ['अरहर (तुअर) दाल (Toor Dal)', 'पानी (Water)', 'हल्दी पाउडर (Turmeric Powder)'],
        tips: 'दाल को अच्छी तरह गलने तक पकाएं।',
        tipsTe: 'పప్పు మెత్తగా ఉడికే వరకు ఉంచండి.',
        tipsHi: 'दाल को अच्छी तरह गलने तक पकाएं।'
      },
      {
        stepNumber: 2,
        instruction: 'टमाटर और मसाले डालें।',
        instructionTe: 'టమాటా మరియు మసాలా దినుసులు వేయండి.',
        instructionHi: 'टमाटर और मसाले डालें।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['पके टमाटर (Ripe Tomatoes)', 'हरी मिर्च (Green Chilies)', 'लाल मिर्च पाउडर (Red Chili Powder)', 'नमक (Salt)'],
        tips: 'टमाटर को मसालों के साथ अच्छी तरह मैश करें।',
        tipsTe: 'టమాటాలు మసాలాలతో చక్కగా కలిసేలా మెదపండి.',
        tipsHi: 'टमाटर को मसालों के साथ अच्छी तरह मैश करें।'
      },
      {
        stepNumber: 3,
        instruction: 'पूरी तरह पकने तक धीमी आंच पर पकाएं।',
        instructionTe: 'బాగా ఉడికే వరకు సన్నని మంటపై ఉడికించండి.',
        instructionHi: 'पूरी तरह पकने तक धीमी आंच पर पकाएं।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['अरहर (तुअर) दाल (Toor Dal)', 'पके टमाटर (Ripe Tomatoes)'],
        tips: 'मसालों का स्वाद अच्छी तरह मिलने के लिए धीमी आंच पर पकाएं।',
        tipsTe: 'మసాలాల రుచులు చక్కగా కలవడానికి సన్నని మంటపై ఉడికించండి.',
        tipsHi: 'मसालों का स्वाद अच्छी तरह मिलने के लिए धीमी आंच पर पकाएं।'
      }
    ],
    safetyNotes: 'गरम कुकर खोलते समय भाप से सावधान रहें।',
    language: 'hi',
    isDemo: true
  },
  {
    id: 'demo-tomato-pulao-hi',
    name: 'मसालेदार टमाटर प्याज पुलाव (Tomato Onion Pulao)',
    description: 'पके हुए टमाटर, भुने हुए प्याज और खुशबूदार मसालों से बना झटपट और स्वादिष्ट वन-पॉट पुलाव।',
    imageUrl: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    totalTimeMinutes: 30,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'भारतीय',
    dietaryType: 'veg',
    availableIngredients: ['चावल', 'टमाटर', 'प्याज', 'तेल', 'लहसुन'],
    missingIngredients: ['जीरा', 'लौंग', 'नमक'],
    ingredients: [
      { name: 'बासमती या सादा चावल', quantity: '1 कप (धोया और भिगोया हुआ)', isAvailable: true },
      { name: 'पके लाल टमाटर', quantity: '2 मध्यम (बारीक कटे)', isAvailable: true },
      { name: 'प्याज', quantity: '1 बड़ा (बारीक लंबा कटा)', isAvailable: true },
      { name: 'लहसुन की कलियां', quantity: '3 (बारीक कटी हुई)', isAvailable: true },
      { name: 'खाना पकाने का तेल या घी', quantity: '2 बड़े चम्मच', isAvailable: true },
      { name: 'जीरा', quantity: '1 छोटा चम्मच', isAvailable: false },
      { name: 'लौंग और इलायची', quantity: '2-2 नग', isAvailable: false },
      { name: 'नमक', quantity: 'स्वादानुसार', isAvailable: false },
      { name: 'पानी', quantity: '2 कप', isAvailable: true }
    ],
    equipment: ['कड़ाही या प्रेशर कुकर', 'करछुल (स्पैटुला)', 'चाकू और चॉपिंग बोर्ड'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'चावल को साफ पानी से 2-3 बार धो लें और 15 मिनट के लिए पानी में भिगोकर रख दें।',
        durationSeconds: 0,
        isTimed: false,
        actionType: 'prep',
        ingredientsUsed: ['बासमती या सादा चावल'],
        tips: 'भिगोने से चावल के दाने खिले-खिले और लंबे बनते हैं।'
      },
      {
        stepNumber: 2,
        instruction: 'कुकर या पैन में 2 चम्मच तेल गरम करें। जीरा, लौंग और कटा हुआ प्याज डालें। प्याज को सुनहरा भूरा होने तक भूनें।',
        durationSeconds: 120,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['खाना पकाने का तेल या घी', 'जीरा', 'प्याज'],
        tips: 'लगातार चलाते रहें ताकि प्याज जले नहीं और समान रूप से सिके।'
      },
      {
        stepNumber: 3,
        instruction: 'बारीक कटा लहसुन, टमाटर और स्वादानुसार नमक डालें। टमाटर के नरम और तेल छोड़ने तक पकाएं।',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['लहसुन की कलियां', 'पके लाल टमाटर', 'नमक'],
        tips: 'टमाटर को चम्मच से हल्का दबाएं जिससे ग्रेवी अच्छी बने।'
      },
      {
        stepNumber: 4,
        instruction: 'भीगे हुए चावल का पानी छानकर कुकर में डालें। मसालों के साथ 1 मिनट तक हल्के हाथ से भूनें।',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        ingredientsUsed: ['बासमती या सादा चावल'],
        tips: 'हल्के हाथ से चलाएं ताकि चावल के दाने टूटे नहीं।'
      },
      {
        stepNumber: 5,
        instruction: '2 कप पानी डालें और उबाल आने दें। ढक्कन लगाकर धीमी आंच पर 10 मिनट तक पकने दें।',
        durationSeconds: 600,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'simmer',
        ingredientsUsed: ['पानी'],
        tips: 'भाप को अंदर रखने के लिए ढक्कन बीच में न खोलें।'
      },
      {
        stepNumber: 6,
        instruction: 'गैस बंद कर दें और 5 मिनट तक ऐसे ही रहने दें। कांटेदार चम्मच से हल्का हिलाएं और गरमा-गरम परोसें।',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        tips: 'रायता या ताजे दही के साथ इसका स्वाद लाजवाब लगता है।'
      }
    ],
    safetyNotes: 'कुकर खोलते समय भाप से सावधान रहें। ढक्कन हमेशा अपने चेहरे से दूर खोलें।',
    language: 'hi',
    isDemo: true
  },
  {
    id: 'demo-crispy-potato-scramble-hi',
    name: 'मसालेदार आलू अंडा भुर्जी (Golden Spiced Potato & Egg Bhurji)',
    description: 'कुरकुरे कटे आलू, भुने हुए प्याज, हरी मिर्च और मसालों के साथ बनाई गई गरमा-गरम स्वादिष्ट अंडा भुर्जी।',
    imageUrl: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 8,
    cookTimeMinutes: 12,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'भारतीय',
    dietaryType: 'non-veg',
    availableIngredients: ['आलू', 'अंडे', 'प्याज', 'तेल', 'हरी मिर्च'],
    missingIngredients: ['नमक', 'काली मिर्च', 'धनिया पत्ती'],
    ingredients: [
      { name: 'आलू', quantity: '2 मध्यम (छोटे टुकड़ों में कटे)', isAvailable: true },
      { name: 'अंडे', quantity: '3 (अच्छी तरह फेंटे हुए)', isAvailable: true },
      { name: 'प्याज', quantity: '1 बारीक कटा', isAvailable: true },
      { name: 'हरी मिर्च', quantity: '2 (बारीक कटी)', isAvailable: true },
      { name: 'तेल या मक्खन', quantity: '1.5 बड़े चम्मच', isAvailable: true },
      { name: 'नमक व काली मिर्च', quantity: 'स्वादानुसार', isAvailable: false },
      { name: 'हरा धनिया', quantity: 'गार्निश के लिए', isAvailable: false }
    ],
    equipment: ['पैन या कड़ाही', 'करछुल', 'कटोरा'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'पैन में तेल गरम करें। कटा प्याज और हरी मिर्च डालकर 2 मिनट तक भूनें।',
        durationSeconds: 120,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['तेल या मक्खन', 'प्याज', 'हरी मिर्च'],
        tips: 'प्याज को हल्का गुलाबी होने तक भूनें।'
      },
      {
        stepNumber: 2,
        instruction: 'कटे हुए आलू और चुटकी भर नमक डालें। आलू के कुरकुरे होने तक 5 मिनट भूनें।',
        durationSeconds: 300,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'fry',
        ingredientsUsed: ['आलू', 'नमक व काली मिर्च'],
        tips: 'मध्यम आंच पर भूनें ताकि आलू अंदर से पकें और बाहर से क्रिस्पी रहें।'
      },
      {
        stepNumber: 3,
        instruction: 'फेंटे हुए अंडे पैन में डालें। धीमी आंच पर अंडों को आलू के साथ हल्के हाथ से मिलाएं जब तक अंडे पक न जाएं।',
        durationSeconds: 90,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'stir',
        ingredientsUsed: ['अंडे'],
        tips: 'अंडों को ज्यादा न सुखाएं, वे नरम और मलाईदार रहने चाहिए।'
      },
      {
        stepNumber: 4,
        instruction: 'ऊपर से कुटी काली मिर्च और ताजा धनिया डालें। रोटी, परांठे या टोस्ट के साथ गरमा-गरम परोसें।',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['हरा धनिया', 'नमक व काली मिर्च']
      }
    ],
    safetyNotes: 'अंडों को कच्चा न छोड़ें, अच्छी तरह पकने दें।',
    language: 'hi',
    isDemo: true
  },
  {
    id: 'demo-garlic-tomato-pasta-hi',
    name: 'लहसुनी टमाटर पास्ता (Rustic Garlic & Tomato Penne)',
    description: 'धीमी आंच पर पके सुगंधित लहसुन, ताजे टमाटरों की ग्रेवी और ऑलिव ऑयल में बना लाजवाब पास्ता।',
    imageUrl: 'https://images.unsplash.com/photo-1621996346565-e3d5d62817cc?auto=format&fit=crop&w=800&q=80',
    prepTimeMinutes: 5,
    cookTimeMinutes: 15,
    totalTimeMinutes: 20,
    servings: 2,
    difficulty: 'Easy',
    cuisine: 'इटैलियन / फ्यूजन',
    dietaryType: 'veg',
    availableIngredients: ['पास्ता', 'टमाटर', 'लहसुन', 'तेल'],
    missingIngredients: ['चीज', 'चिली फ्लेक्स', 'नमक'],
    ingredients: [
      { name: 'पेने पास्ता', quantity: '200 ग्राम', isAvailable: true },
      { name: 'पके लाल टमाटर', quantity: '3 (बारीक कटे)', isAvailable: true },
      { name: 'लहसुन', quantity: '4 कलियां (बारीक कटी)', isAvailable: true },
      { name: 'ऑलिव ऑयल या तेल', quantity: '2 बड़े चम्मच', isAvailable: true },
      { name: 'चिली फ्लेक्स', quantity: '1/2 छोटा चम्मच', isAvailable: false },
      { name: 'नमक', quantity: 'पास्ता उबालने के लिए', isAvailable: false },
      { name: 'चीज (वैकल्पिक)', quantity: '2 चम्मच कद्दूकस', isAvailable: false }
    ],
    equipment: ['बड़ा बर्तन', 'पैन', 'छलनी'],
    steps: [
      {
        stepNumber: 1,
        instruction: 'बर्तन में पानी और नमक डालकर उबालें। पास्ता डालें और 8 मिनट तक अल-दंते होने तक उबालें। छान लें।',
        durationSeconds: 480,
        isTimed: true,
        heatLevel: 'high',
        actionType: 'boil',
        ingredientsUsed: ['पेने पास्ता', 'नमक'],
        tips: 'छानने से पहले 1/4 कप पास्ता का पानी अलग रख लें।'
      },
      {
        stepNumber: 2,
        instruction: 'पैन में तेल गरम करें। धीमी आंच पर लहसुन और चिली फ्लेक्स डालकर हल्का सुनहरा होने तक भूनें।',
        durationSeconds: 75,
        isTimed: true,
        heatLevel: 'low',
        actionType: 'cook',
        ingredientsUsed: ['ऑलिव ऑयल या तेल', 'लहसुन', 'चिली फ्लेक्स'],
        tips: 'आंच धीमी रखें ताकि लहसुन कड़वा न हो जाए।'
      },
      {
        stepNumber: 3,
        instruction: 'कटे टमाटर और चुटकी भर नमक डालें। 2.5 मिनट तक टमाटर के नरम और सॉस बनने तक पकाएं।',
        durationSeconds: 150,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'cook',
        ingredientsUsed: ['पके लाल टमाटर'],
        tips: 'चम्मच से टमाटर को दबाएं जिससे गाढ़ा सॉस बने।'
      },
      {
        stepNumber: 4,
        instruction: 'उबला पास्ता पैन में डालें। आरक्षित पास्ता का पानी डालकर 1 मिनट तक अच्छी तरह मिलाएं।',
        durationSeconds: 60,
        isTimed: true,
        heatLevel: 'medium',
        actionType: 'stir',
        tips: 'स्टार्च वाला पानी सॉस को पास्ता पर अच्छी तरह लपेट देता है।'
      },
      {
        stepNumber: 5,
        instruction: 'ऊपर से चीज डालकर गरमा-गरम परोसें।',
        durationSeconds: 0,
        isTimed: false,
        heatLevel: 'off',
        actionType: 'serve',
        ingredientsUsed: ['चीज (वैकल्पिक)']
      }
    ],
    safetyNotes: 'गर्म पास्ता छानते समय भाप से सावधान रहें।',
    language: 'hi',
    isDemo: true
  }
];

export function getDemoRecipesForLanguage(language: SupportedLanguage = 'en'): Recipe[] {
  if (language === 'te') {
    return DEMO_RECIPES_TE;
  }
  if (language === 'hi') {
    return DEMO_RECIPES_HI;
  }
  return DEMO_RECIPES_EN;
}
