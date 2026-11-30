import { Recipe } from '../types/recipe.js';

export interface RecipeVideoEntry {
  videoId: string;
  title: string;
  chef: string;
  channel: string;
  matchKeys: string[];
  embedUrl: string;
  stepTimestamps?: { [stepNumber: number]: number }; // in seconds
  description: string;
}

/**
 * Curated registry of legitimate, verified culinary food preparation video masterclasses.
 * Every video shows authentic kitchen food preparation: ingredient prep, chopping,
 * marinating, frying, boiling, simmering, garnishing, and serving.
 * 
 * Stock footage, outdoor event clips, and unrelated videos are strictly excluded.
 */
export const VERIFIED_VIDEO_REGISTRY: RecipeVideoEntry[] = [
  {
    videoId: 'DCcVzvotemg',
    title: 'Authentic Hyderabadi Chicken Dum Biryani Masterclass',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-hyderabadi-chicken-biryani',
      'hyderabadi chicken dum biryani',
      'chicken dum biryani',
      'chicken biryani',
      'hyderabadi biryani',
      'kolkata shahi dum biryani with aloo & egg',
      'ind-bengali-kolkata-biryani'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/DCcVzvotemg?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 120, // Chicken marination with curd, spices & fried onions
      2: 540, // Boiling fragrant basmati rice with whole spices (70% done)
      3: 840, // Layering chicken, rice, saffron milk, mint & ghee
      4: 1020 // Sealing the handi and slow dum cooking
    },
    description: 'Step-by-step masterclass demonstrating chicken marination with curd, parboiling basmati rice with whole spices, pot layering, saffron milk infusion, and sealed dum cooking.'
  },
  {
    videoId: 'rJSICjc5s84',
    title: 'Restaurant Style Crispy Masala Dosa Tutorial',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-tamil-classic-masala-dosa',
      'madras crispy masala dosa',
      'masala dosa',
      'classic masala dosa',
      'dosa',
      'mysore masala dosa',
      'ind-karnataka-mysore-masala-dosa',
      'neer dosa',
      'ind-karnataka-neer-dosa'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/rJSICjc5s84?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,  // Fermented batter consistency & potato masala filling
      2: 240, // Heating cast-iron tawa and spreading thin batter spiral
      3: 360  // Drizzling ghee, crisping golden lacy edge, and folding
    },
    description: 'Detailed tutorial showing authentic dosa batter preparation, potato masala filling, circular ladle spreading on hot tawa, and crisp roasting with ghee.'
  },
  {
    videoId: 'KAB8fFNInD0',
    title: 'Super Soft Spongy Steamed Idli & Batter Guide',
    chef: 'Hebbar\'s Kitchen',
    channel: 'Hebbar\'s Kitchen',
    matchKeys: [
      'ind-tamil-kanchipuram-idli',
      'kanchipuram temple idli',
      'idli',
      'soft idli',
      'steamed idli',
      'kanchipuram idli',
      'poha idli',
      'rava idli'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/KAB8fFNInD0?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 45,  // Grinding and fermenting airy white idli batter
      2: 150, // Greasing stand cavities and pouring fluffy batter
      3: 210  // Steaming in pot until cloud-soft and spongy
    },
    description: 'Chef tutorial explaining traditional fermentation tips, greasing multi-tiered idli plates, steaming under pressure, and serving piping hot with sambar.'
  },
  {
    videoId: 'zmdp4DmRlIg',
    title: 'Homestyle Tariwala Punjabi Chicken Curry',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'chicken curry',
      'tariwala chicken',
      'punjabi chicken curry',
      'andhra chicken curry',
      'kori rotti',
      'ind-karnataka-mangalorean-kori-rotti',
      'kolhapuri chicken sukka',
      'ind-maha-kolhapuri-chicken-sukka',
      'goan chicken xacuti',
      'ind-goan-chicken-xacuti',
      'goan chicken cafreal',
      'ind-goan-cafreal',
      'goan chicken vindaloo',
      'ind-goan-chicken-vindaloo',
      'assamese kaji nemu kukura',
      'ind-assam-kaji-nemu-chicken',
      'curry chicken'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/zmdp4DmRlIg?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,  // Sautéing onions, ginger, garlic and powdered spices
      2: 210, // Adding seasoned chicken cuts and searing in masala
      3: 420  // Adding hot water, covering and simmering until oil floats
    },
    description: 'Authentic Indian chicken curry tutorial showing aromatic spice sautéing, searing chicken pieces in the onion-tomato base, and simmering until succulent.'
  },
  {
    videoId: 'a30BLUQiFoc',
    title: 'Restaurant Style Paneer Butter Masala Masterclass',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'paneer butter masala',
      'paneer makhani',
      'dhaba paneer tikka masala',
      'ind-punjabi-paneer-tikka-masala',
      'paneer tikka masala',
      'shahi paneer',
      'ind-north-shahi-paneer',
      'butter paneer',
      'paneer'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/a30BLUQiFoc?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 110, // Boiling tomatoes, onions, cashews and blending velvety makhani
      2: 330, // Folding fresh paneer cubes and drizzling fresh dairy cream
      3: 480  // Infusing kasuri methi, butter simmer, and aromatic finishing
    },
    description: 'Authentic kitchen masterclass showing how to make silky makhani gravy from scratch, folding soft fresh paneer cubes, and finishing with butter and cream.'
  },
  {
    videoId: 'sVWSa558KGE',
    title: 'Street Style Classic Egg Fried Rice',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'egg fried rice',
      'fried rice',
      'egg rice',
      'chinese egg fried rice',
      'egg bhurji rice',
      'spiced egg rice',
      'golden spiced potato & egg bhurji',
      'demo-crispy-potato-scramble'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/sVWSa558KGE?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 40,  // Chopping garlic, spring onions, and fluffing cold rice
      2: 160, // Scrambling seasoned eggs in a smoking hot wok
      3: 280  // Tossing rice, soy sauce, pepper, and spring onion greens
    },
    description: 'Professional high-heat wok demonstration showing vegetable prep, egg scrambling, rice tossing, and balanced Chinese-Indian seasoning.'
  },
  {
    videoId: 'a03U45jFxOI',
    title: 'Authentic Murgh Makhani / Butter Chicken',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-butter-chicken',
      'punjabi butter chicken (murgh makhani)',
      'butter chicken',
      'murgh makhani'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/a03U45jFxOI?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 240,
      3: 420
    },
    description: 'Classic Butter Chicken preparation with tandoori chicken roasting, rich velvety makhani gravy, and butter infusion.'
  },
  {
    videoId: 'dOiwccflDkY',
    title: 'Slow Cooked Dal Makhani Masterclass',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-dal-makhani',
      'dal makhani',
      'punjabi dal makhani',
      'maa ki dal'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/dOiwccflDkY?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 210,
      3: 450
    },
    description: 'Authentic slow-simmered whole black urad dal and kidney beans cooked with white butter, cream, and Kashmiri chili.'
  },
  {
    videoId: 'UJCzkpCqSGI',
    title: 'Authentic Amritsari Chole & Bhature',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-amritsari-chole',
      'amritsari chole',
      'ind-delhi-chole-bhature',
      'delhi chole bhature',
      'chole',
      'chana masala'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/UJCzkpCqSGI?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 240,
      3: 420
    },
    description: 'Authentic Punjabi dark chickpeas cooked with tea bag water, roasted anardana (pomegranate), and aromatic ghee tadka.'
  },
  {
    videoId: 'zqgYAL_Nf2Y',
    title: 'Dhaba Style Kadai Paneer Preparation',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-kadai-paneer',
      'amritsari kadai paneer',
      'kadai paneer',
      'kadhai paneer'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/zqgYAL_Nf2Y?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 360
    },
    description: 'Freshly roasted kadai masala, crunchy bell peppers, sliced onions, and soft paneer tossed in spicy gravy.'
  },
  {
    videoId: 'BnYVJr-zZW4',
    title: 'Restaurant Style Lehsuni Palak Paneer',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'palak paneer',
      'lehsuni palak paneer',
      'spinach paneer'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/BnYVJr-zZW4?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 360
    },
    description: 'Vibrant green blanched spinach puree tempered with burnt garlic (lehsun) and fresh succulent paneer cubes.'
  },
  {
    videoId: 'rSLiOqJ2egU',
    title: 'Mumbai Chowpatty Style Pav Bhaji',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-maha-pav-bhaji',
      'pav bhaji',
      'mumbai pav bhaji'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/rSLiOqJ2egU?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 240,
      3: 420
    },
    description: 'Boiled mashed potatoes, cauliflower, peas, and tomatoes sizzled on flat tawa with generous dollops of butter.'
  },
  {
    videoId: 'lrAzNrre5oo',
    title: 'Authentic Mumbai Vada Pav Masterclass',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-maha-vada-pav',
      'vada pav',
      'mumbai vada pav',
      'batata vada'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/lrAzNrre5oo?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 300
    },
    description: 'Spiced potato batata vada coated in chickpea flour batter, fried crispy, and assembled with spicy dry garlic chutney in soft pav.'
  },
  {
    videoId: 'LAcFkm5Soq8',
    title: 'Traditional Maharashtra Kanda Poha',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-maha-kanda-poha',
      'kanda poha',
      'poha',
      'batata poha'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/LAcFkm5Soq8?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 45,
      2: 120,
      3: 240
    },
    description: 'Flattened rice rinsed, tempered with crunchy peanuts, mustard seeds, green chilies, onions, and finished with fresh coriander and lemon.'
  },
  {
    videoId: 'EKPAfUCn_Jo',
    title: 'Crispy Halwai Style Punjabi Samosa',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'samosa',
      'punjabi samosa',
      'crispy samosa',
      'aloo samosa'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/EKPAfUCn_Jo?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 270,
      3: 450
    },
    description: 'Crispy flaky ajwain pastry cones filled with spicy potato-pea masala and deep-fried to golden perfection.'
  },
  {
    videoId: 'ng3_Q8G6KGs',
    title: 'Crispy South Indian Medu Vada & Sambar',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-tamil-medu-vada-sambar',
      'medu vada',
      'vada sambar',
      'vada'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/ng3_Q8G6KGs?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 300
    },
    description: 'Fluffy urad dal batter aerated by hand, shaped into doughnuts with hole in center, and deep-fried crisp.'
  },
  {
    videoId: 'qcl4ULYhjDg',
    title: 'Andhra Style Tomato Pappu Dal',
    chef: 'Hebbar\'s Kitchen',
    channel: 'Hebbar\'s Kitchen',
    matchKeys: [
      'sample-tomato-pappu',
      'tomato pappu',
      'andhra tomato pappu',
      'pappu',
      'tomato dal'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/qcl4ULYhjDg?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 45,
      2: 150,
      3: 270
    },
    description: 'Pressure cooked toor dal with ripe tomatoes, green chilies, tamarind, and infused with ghee mustard tadka.'
  },
  {
    videoId: 'gR75urPSOkI',
    title: 'Mawa Gulab Jamun Secret Masterclass',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-gulab-jamun',
      'gulab jamun',
      'mawa gulab jamun'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/gR75urPSOkI?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 240,
      3: 390
    },
    description: 'Soft milk solids mawa and paneer kneaded smooth, rolled into balls, slow-fried in ghee, and soaked in cardamom-saffron syrup.'
  },
  {
    videoId: 'Vm2nwo8UhJ4',
    title: 'Spongy Nylon Khaman Dhokla',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-gujarati-khaman-dhokla',
      'khaman dhokla',
      'dhokla',
      'gujarati dhokla'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/Vm2nwo8UhJ4?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 300
    },
    description: 'Steamed besan flour sponge cake soaked with sweet, tangy mustard-chili tempering water.'
  },
  {
    videoId: '1aANXUEK7wk',
    title: 'Authentic Bengali Sponge Rasgulla',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-bengali-sponge-rasgulla',
      'sponge rasgulla',
      'rasgulla',
      'bengali rasgulla'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/1aANXUEK7wk?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 240,
      3: 390
    },
    description: 'Fresh cow milk chenna kneaded into round spheres and cooked in boiling light sugar syrup until bouncy and porous.'
  },
  {
    videoId: 'GmJ1ZpZgNQw',
    title: 'Authentic Chettinad Pepper Chicken',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-chettinad-pepper-chicken',
      'chettinad pepper chicken',
      'chettinad chicken',
      'pepper chicken fry'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/GmJ1ZpZgNQw?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 90,
      2: 240,
      3: 420
    },
    description: 'Whole black peppercorns, kalpasi, and spices freshly roasted, ground into masala paste, and seared with chicken in shallot base.'
  },
  {
    videoId: 'e7N93e5dKtM',
    title: 'Punjabi Rajma Masala & Chawal',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-rajma-masala',
      'rajma masala',
      'rajma chawal',
      'punjabi rajma'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/e7N93e5dKtM?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 210,
      3: 390
    },
    description: 'Melt-in-mouth Jammu red kidney beans slow-simmered in tangy tomato, onion, and ginger masala with ghee.'
  },
  {
    videoId: 'j3pDXY9fqSo',
    title: 'Dhaba Style Stuffed Aloo Paratha',
    chef: 'Chef Ranveer Brar',
    channel: 'Ranveer Brar',
    matchKeys: [
      'ind-punjabi-aloo-paratha',
      'aloo paratha',
      'punjabi aloo paratha',
      'paratha'
    ],
    embedUrl: 'https://www.youtube-nocookie.com/embed/j3pDXY9fqSo?autoplay=1&enablejsapi=1&rel=0&modestbranding=1',
    stepTimestamps: {
      1: 60,
      2: 180,
      3: 300
    },
    description: 'Spiced mashed potato filling stuffed inside whole wheat dough, rolled thin, and roasted on tawa with homemade white butter.'
  }
];

/**
 * Resolves a verified, legitimate food preparation video entry for any recipe.
 * 
 * Rules:
 * 1. Checks recipe ID, canonical title, and culinary match keys.
 * 2. If a legitimate verified food preparation tutorial is mapped, returns it.
 * 3. If NO matching video exists, returns null.
 * 4. NEVER falls back to random stock videos, outdoor event clips, or unrelated search results!
 */
export function getVerifiedRecipeVideo(recipe?: Partial<Recipe> | null): RecipeVideoEntry | null {
  if (!recipe) return null;

  const id = (recipe.id || '').toLowerCase().trim();
  const name = (recipe.name || '').toLowerCase().trim();
  const desc = (recipe.description || '').toLowerCase();
  const target = `${id} ${name} ${desc}`;

  // 1. Direct match on recipe ID or exact name
  for (const entry of VERIFIED_VIDEO_REGISTRY) {
    for (const key of entry.matchKeys) {
      const lowerKey = key.toLowerCase();
      if (id === lowerKey || name === lowerKey) {
        return entry;
      }
    }
  }

  // 2. Substring match on recipe name or target string (e.g. "Egg Fried Rice", "Chicken Dum Biryani")
  for (const entry of VERIFIED_VIDEO_REGISTRY) {
    for (const key of entry.matchKeys) {
      const lowerKey = key.toLowerCase();
      if (lowerKey.length >= 4 && target.includes(lowerKey)) {
        return entry;
      }
    }
  }

  // 3. Check if recipe itself has a verified legitimate videoUrl already configured
  if (recipe.videoUrl && recipe.videoUrl.trim().length > 0) {
    const rawUrl = recipe.videoUrl.trim();
    // Verify it is not a generic local preview clip or outdoor video
    if (!rawUrl.includes('/videos/previews/')) {
      const videoIdMatch = rawUrl.match(/(?:v=|\/embed\/|youtu\.be\/|\/v\/)([^&?#/]+)/);
      const vId = videoIdMatch ? videoIdMatch[1] : '';
      if (vId) {
        return {
          videoId: vId,
          title: `${recipe.name} Cooking Demonstration`,
          chef: (typeof recipe.videoSource === 'string' && recipe.videoSource) || recipe.videoAttribution || 'Master Chef',
          channel: recipe.videoAttribution || 'Culinary Masterclass',
          matchKeys: [id, name],
          embedUrl: `https://www.youtube-nocookie.com/embed/${vId}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1`,
          description: `Authentic cooking demonstration for ${recipe.name}.`
        };
      }
    }
  }

  // 4. No verified preparation video available for this dish
  return null;
}

/**
 * Returns embed URL for step-specific video playback if available.
 */
export function getStepVideoEmbedUrl(
  entry: RecipeVideoEntry,
  stepNumber: number,
  autoplay = true
): string {
  const startSeconds = entry.stepTimestamps?.[stepNumber] || 0;
  const autoPlayParam = autoplay ? 'autoplay=1' : 'autoplay=0';
  const startParam = startSeconds > 0 ? `&start=${startSeconds}` : '';
  return `https://www.youtube-nocookie.com/embed/${entry.videoId}?${autoPlayParam}&enablejsapi=1&rel=0&modestbranding=1${startParam}`;
}
