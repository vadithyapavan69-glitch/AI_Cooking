const fs = require('fs');
const path = require('path');

// Image pools for regional dishes
const IMAGES = {
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  rice: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
  curry_chicken: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
  curry_veg: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  dosa: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  idli: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
  fish: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  prawn: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
  roti: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
  snack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  sweet: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80'
};

const rawRecipes = [
  // =========================================================================
  // SOUTH INDIAN (32 Recipes)
  // =========================================================================
  {
    id: 'ind-hyderabadi-chicken-biryani',
    name: 'Hyderabadi Chicken Dum Biryani',
    nameTe: 'హైదరాబాదీ చికెన్ దమ్ బిర్యానీ',
    nameHi: 'हैदराबादी चिकन दम बिरयानी',
    description: 'World-renowned royal Hyderabadi basmati rice layered with marinated spiced chicken, golden brown onions, saffron milk, and fresh herbs cooked on gentle dum steam.',
    imageUrl: IMAGES.biryani,
    prepTimeMinutes: 30, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['biryani', 'hyderabadi', 'dum', 'chicken', 'aromatic', 'royal'],
    ingredients: [
      { name: 'Basmati Rice', quantity: '500g', isAvailable: true },
      { name: 'Chicken (Curry Cut)', quantity: '700g', isAvailable: true },
      { name: 'Thick Yogurt (Curd)', quantity: '1 cup', isAvailable: true },
      { name: 'Onions (Fried golden)', quantity: '3 large', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '2 tbsp', isAvailable: true },
      { name: 'Shahi Biryani Masala', quantity: '2 tsp', isAvailable: false },
      { name: 'Pure Ghee', quantity: '3 tbsp', isAvailable: true },
      { name: 'Fresh Mint & Coriander leaves', quantity: '1/2 cup', isAvailable: false }
    ],
    equipment: ['Heavy Bottom Handi', 'Colander', 'Flat Tawa'],
    steps: [
      { instruction: 'Marinate chicken with yogurt, ginger garlic paste, red chili powder, turmeric, biryani masala, half of fried onions, mint, and salt for 45 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Curd marinades break down muscle fibers to keep the chicken tender and juicy.' },
      { instruction: 'Boil 3 liters of water with whole spices and salt. Add washed basmati rice and cook until 70% done (firm to bite). Drain immediately.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Do not overcook; the rice completes cooking inside the steam seal.' },
      { instruction: 'In a heavy pot, spread marinated chicken evenly at the bottom. Layer the 70% cooked rice on top. Sprinkle fried onions, mint, coriander, saffron milk, and ghee.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Seal tightly with aluminum foil or dough to lock the steam completely.' },
      { instruction: 'Cover with lid, cook on high heat for 5 minutes, then place pot on a hot tawa and cook on lowest flame (dum) for 25 minutes.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Let the pot rest 10 minutes before fluffing gently from the sides with a flat spatula.' }
    ],
    rating: 4.9, ratingsCount: 182, reviewsCount: 46
  },
  {
    id: 'ind-andhra-gongura-mutton',
    name: 'Andhra Gongura Mutton Curry',
    nameTe: 'ఆంధ్రా గోంగూర మటన్ కర్రీ',
    nameHi: 'आंध्रा गोंगुरा मटन करी',
    description: 'Iconic spicy and tangy Andhra culinary treasure blending tender bone-in mutton with fresh sorrel leaves (gongura), red chilies, and aromatic spices.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 40, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['andhra', 'spicy', 'tangy', 'gongura', 'mutton', 'authentic'],
    ingredients: [
      { name: 'Mutton (Cut into medium pieces)', quantity: '500g', isAvailable: true },
      { name: 'Fresh Red Sorrel / Gongura leaves', quantity: '3 bunches', isAvailable: false },
      { name: 'Onions (finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Guntur Red Chili Powder', quantity: '2 tsp', isAvailable: true },
      { name: 'Coriander & Cumin Powder', quantity: '1.5 tsp', isAvailable: false },
      { name: 'Cooking Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Pan', 'Ladle'],
    steps: [
      { instruction: 'In a pressure cooker, heat 2 tbsp oil, sauté onions and green chilies until soft, add ginger garlic paste, mutton, chili powder, turmeric, and salt. Sauté for 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sautéing sears the mutton and seals in the natural flavors.' },
      { instruction: 'Add 1.5 cups water, close pressure cooker, and cook for 5 to 6 whistles until mutton is fork-tender.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Ensure whistles match meat quality; young lamb cooks faster than mature goat meat.' },
      { instruction: 'In a separate pan, sauté cleaned gongura leaves with 2 green chilies in 1 tsp oil until soft. Mash coarsely with a wooden spoon.', durationSeconds: 240, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Do not blend into a smooth paste; coarse texture gives authentic rustic mouthfeel.' },
      { instruction: 'Add mashed gongura to the cooked mutton along with coriander powder and garam masala. Simmer on low flame for 8 minutes until oil separates.', durationSeconds: 480, isTimed: true, heatLevel: 'simmer', actionType: 'simmer', tips: 'Pairs heavenly with hot steamed rice and raw onion slices.' }
    ],
    rating: 4.8, ratingsCount: 94, reviewsCount: 28
  },
  {
    id: 'ind-telangana-sarva-pindi',
    name: 'Telangana Sarva Pindi',
    nameTe: 'తెలంగాణ సర్వ పిండి',
    nameHi: 'तेलंगाना सर्व पिंडी',
    description: 'Crisp, savory traditional Telangana delicacy made with rice flour, chana dal, crushed peanuts, sesame seeds, and fresh aromatics.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Telangana', region: 'South Indian', state: 'Telangana', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['telangana', 'sarvapindi', 'snack', 'crispy', 'vegan', 'gluten-free'],
    ingredients: [
      { name: 'Rice Flour', quantity: '2 cups', isAvailable: true },
      { name: 'Chana Dal (Soaked 1 hour)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Roasted Peanuts (crushed)', quantity: '2 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds', quantity: '1 tbsp', isAvailable: false },
      { name: 'Finely Chopped Onion', quantity: '1 medium', isAvailable: true },
      { name: 'Cooking Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Kadai / Pan', 'Mixing Bowl'],
    steps: [
      { instruction: 'In a bowl, mix rice flour, soaked chana dal, crushed peanuts, sesame seeds, chopped onion, green chili paste, curry leaves, chili powder, and cumin. Knead with warm water into soft dough.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Keep the dough moist so it does not crack while pressing onto the pan.' },
      { instruction: 'Grease a cool pan with 1 tbsp oil. Take a large ball of dough and press it evenly with wet fingers into a 1/4-inch circular disc.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Press thinner around perimeter for maximum crispness.' },
      { instruction: 'Make 4-5 holes in the dough with your finger and add a few drops of oil into each hole. Cover with lid and cook on medium-low flame for 8-10 minutes.', durationSeconds: 540, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'The oil in holes fries the pancake from inside out.' },
      { instruction: 'Remove lid, cook for 1 minute until bottom is deep golden brown and crispy. Slide onto plate and enjoy with tea.', durationSeconds: 60, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Let pan cool before pressing the next round.' }
    ],
    rating: 4.8, ratingsCount: 78, reviewsCount: 22
  },
  {
    id: 'ind-hyderabadi-khatti-dal',
    name: 'Hyderabadi Khatti Dal',
    nameTe: 'హైదరాబాదీ ఖట్టీ దాల్',
    nameHi: 'हैदराबादी खट्टी दाल',
    description: 'Comforting, tangy yellow toor dal tempered with garlic, cumin, mustard seeds, curry leaves, and simmered with sour tamarind pulp and fresh tomatoes.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['dal', 'hyderabadi', 'khatti', 'tamarind', 'tangy', 'comfort-food'],
    ingredients: [
      { name: 'Toor Dal (Pigeon Peas)', quantity: '1 cup', isAvailable: true },
      { name: 'Ripe Tomatoes (Chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Tamarind Pulp', quantity: '2 tbsp', isAvailable: false },
      { name: 'Garlic Cloves (Crushed)', quantity: '6 cloves', isAvailable: true },
      { name: 'Mustard Seeds & Cumin Seeds', quantity: '1 tsp each', isAvailable: false },
      { name: 'Oil or Ghee', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Tadka Pan', 'Masher'],
    steps: [
      { instruction: 'Pressure cook toor dal with tomatoes, turmeric, green chilies, and 2.5 cups water for 4 whistles until completely tender. Mash smoothly.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Whisk well so tomatoes blend into a velvet consistency.' },
      { instruction: 'Add tamarind extract, red chili powder, and salt. Simmer on medium heat for 6 minutes until tamarind raw flavor dissolves.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Adjust tamarind to achieve signature Hyderabadi tartness.' },
      { instruction: 'In a small pan, heat oil or ghee. Splutter mustard seeds, cumin, crushed garlic, dry red chilies, and curry leaves until golden.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Slightly crush garlic cloves with peel on for deeper flavor.' },
      { instruction: 'Pour the sizzling tadka over the dal and cover with lid immediately for 2 minutes to trap aromatics.', durationSeconds: 120, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Serve alongside rice and tala hua gosht or aloo fry.' }
    ],
    rating: 4.9, ratingsCount: 112, reviewsCount: 35
  },
  {
    id: 'ind-hyderabadi-mirchi-ka-salan',
    name: 'Hyderabadi Mirchi Ka Salan',
    nameTe: 'హైదరాబాదీ మిర్చి కా సాలన్',
    nameHi: 'हैदराबादी मिर्ची का सालन',
    description: 'Traditional royal curry made with large mild green chilies simmered in a luscious gravy of roasted peanuts, sesame seeds, coconut, and tamarind.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'dinner',
    tags: ['salan', 'hyderabadi', 'biryani-side', 'peanut-gravy', 'spicy-tangy'],
    ingredients: [
      { name: 'Large Mild Green Chilies', quantity: '8 large', isAvailable: false },
      { name: 'Peanuts (Roasted)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Sesame Seeds (Roasted)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Desiccated Coconut (Roasted)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Onions (Caramelized)', quantity: '2 medium', isAvailable: true },
      { name: 'Tamarind Pulp', quantity: '2 tbsp', isAvailable: false },
      { name: 'Cooking Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Kadai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Dry roast peanuts, sesame seeds, and coconut. Grind with caramelized onions and a little water into a silky smooth paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Roast sesame on low heat so it does not turn bitter.' },
      { instruction: 'Slit chilies lengthwise (deseed if very hot). Sauté in 1 tbsp hot oil for 3 minutes until skins blister lightly. Remove and set aside.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Light blistering develops smoky flavor without making chilies soggy.' },
      { instruction: 'In the same oil, add mustard and cumin seeds. Add ginger garlic paste, ground paste, turmeric, chili powder, and sauté for 5 minutes until oil emerges.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cook the paste thoroughly so peanut and sesame oils release.' },
      { instruction: 'Add tamarind extract, 1.5 cups water, and fried chilies. Simmer covered on low heat for 12 minutes until gravy thickens and oil floats.', durationSeconds: 720, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'The quintessential accompaniment for Hyderabadi Dum Biryani.' }
    ],
    rating: 4.8, ratingsCount: 82, reviewsCount: 24
  },
  {
    id: 'ind-andhra-chepala-pulusu',
    name: 'Andhra Chepala Pulusu',
    nameTe: 'ఆంధ్రా చేపల పులుసు',
    nameHi: 'आंध्रा चेपला पुलुसु',
    description: 'Classic fiery and tangy coastal Andhra fish stew cooked with fish steaks, thick tamarind pulp, roasted fenugreek powder, and seasoned on low heat.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['fish', 'andhra', 'tangy', 'seafood', 'spicy', 'tamarind'],
    ingredients: [
      { name: 'Fish Steaks (Rohu or Murrel)', quantity: '600g', isAvailable: true },
      { name: 'Tamarind Paste', quantity: '3 tbsp', isAvailable: false },
      { name: 'Onions (finely chopped)', quantity: '2 large', isAvailable: true },
      { name: 'Tomatoes (pureed)', quantity: '2', isAvailable: true },
      { name: 'Roasted Fenugreek & Mustard Powder', quantity: '1 tsp', isAvailable: false },
      { name: 'Spicy Guntur Chili Powder', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Clay Pot or Wide Kadai', 'Wooden Spatula'],
    steps: [
      { instruction: 'Marinate fish steaks with 1/2 tsp turmeric, 1 tsp chili powder, and 1/2 tsp salt for 15 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Salt and turmeric eliminate any raw fish aroma.' },
      { instruction: 'Heat oil in a clay pot. Sauté onions, green chilies, and ginger garlic paste until onions turn deep golden brown.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'A clay pot imparts traditional earthy aroma.' },
      { instruction: 'Add tomato puree, chili powder, and coriander powder. Cook until oil separates. Pour in strained tamarind water and 1 cup water. Bring to a rolling boil.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'The broth must boil vigorously before fish is added.' },
      { instruction: 'Gently slide in fish steaks. Add roasted fenugreek-mustard powder. Swirl pan by handles (avoid spoons). Simmer covered for 12-14 minutes.', durationSeconds: 780, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Tastes even richer when rested overnight as fish marinates in tangy pulusu.' }
    ],
    rating: 4.8, ratingsCount: 86, reviewsCount: 26
  },
  {
    id: 'ind-bagara-rice-dalcha',
    name: 'Bagara Rice with Dalcha',
    nameTe: 'బగారా అన్నం & దాల్చా',
    nameHi: 'बगारा राइस और दालचा',
    description: 'Delectable Telangana festive spiced ghee rice infused with whole spices and mint, served with mutton or chana dal bottle-gourd dalcha.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Telangana', region: 'South Indian', state: 'Telangana', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['telangana', 'bagara', 'rice', 'dalcha', 'hyderabadi', 'wedding-special'],
    ingredients: [
      { name: 'Basmati or Sona Masoori Rice', quantity: '2 cups', isAvailable: true },
      { name: 'Chana Dal & Toor Dal (for Dalcha)', quantity: '1/2 cup each', isAvailable: true },
      { name: 'Bottle Gourd (Kaddu - diced)', quantity: '1 cup', isAvailable: false },
      { name: 'Onions (sliced)', quantity: '2 medium', isAvailable: true },
      { name: 'Shahi Jeera & Whole Spices', quantity: '1 tbsp', isAvailable: false },
      { name: 'Pure Ghee & Oil', quantity: '2 tbsp each', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Rice Pot'],
    steps: [
      { instruction: 'In a pot, heat ghee and oil. Sauté shahi jeera, bay leaf, cloves, cardamom, cinnamon, and sliced onions until translucent and light golden.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not brown onions deeply; bagara rice should maintain its light cream-golden tone.' },
      { instruction: 'Add ginger garlic paste, fresh mint, and coriander. Sauté for 1 minute until fragrant. Add 3.5 cups water and salt, bring to a rapid boil.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Mint gives bagara rice its signature Telangana aroma.' },
      { instruction: 'Add soaked and drained rice. Cover with tight lid, cook on medium heat for 8 minutes, then reduce to lowest flame for 6 minutes.', durationSeconds: 840, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Leave covered for 5 minutes after turning off heat before fluffing.' },
      { instruction: 'For Dalcha: Cook chana and toor dal with diced bottle gourd, turmeric, and chili powder. Add tamarind pulp, season with cumin-garlic tadka, and serve hot.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Bottle gourd should be tender but retain its shape.' }
    ],
    rating: 4.8, ratingsCount: 92, reviewsCount: 30
  },
  {
    id: 'ind-andhra-royyala-iguru',
    name: 'Andhra Royyala Iguru (Prawn Fry Masala)',
    nameTe: 'ఆంధ్రా రొయ్యల ఇగురు',
    nameHi: 'आंध्रा रोय्याला इगुरु',
    description: 'Juicy coastal prawns sautéed in caramelized onions, ginger-garlic paste, curry leaves, and freshly ground spicy Andhra pepper masala.',
    imageUrl: IMAGES.prawn,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 3, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['prawns', 'andhra', 'iguru', 'spicy', 'coastal', 'masala'],
    ingredients: [
      { name: 'Prawns (Cleaned and deveined)', quantity: '400g', isAvailable: true },
      { name: 'Onions (finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Tomatoes (finely chopped)', quantity: '1 large', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1 tbsp', isAvailable: true },
      { name: 'Fresh Curry Leaves', quantity: '2 sprigs', isAvailable: false },
      { name: 'Freshly Crushed Black Pepper', quantity: '1 tsp', isAvailable: false }
    ],
    equipment: ['Cast Iron Kadai', 'Spatula'],
    steps: [
      { instruction: 'Marinate cleaned prawns with turmeric, 1/2 tsp chili powder, and salt for 10 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Devein thoroughly to remove the black grit line.' },
      { instruction: 'Heat oil in kadai. Add curry leaves and chopped onions. Sauté until onions are deep caramelized brown.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Well-browned onions form the luscious semi-dry base for the iguru.' },
      { instruction: 'Add ginger garlic paste, chopped tomato, remaining chili powder, and coriander powder. Cook until tomatoes are mashed and oil separates.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Keep stirring gently so masala cooks without scorching.' },
      { instruction: 'Add prawns and sauté on high heat for 3 minutes. Reduce heat, sprinkle black pepper and garam masala. Cook for 4-5 minutes until prawns curl into "C" shape.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not overcook prawns; 6-7 minutes total keeps them succulent and tender.' }
    ],
    rating: 4.8, ratingsCount: 68, reviewsCount: 19
  },
  {
    id: 'ind-hyderabadi-double-ka-meetha',
    name: 'Hyderabadi Double Ka Meetha',
    nameTe: 'హైదరాబాదీ డబుల్ కా మీఠా',
    nameHi: 'हैदराबादी डबल का मीठा',
    description: 'Rich royal Hyderabadi dessert made from crispy ghee-fried bread soaked in fragrant saffron-cardamom spiced evaporated milk (rabri) and garnished with slivered nuts.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 10, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['dessert', 'hyderabadi', 'sweet', 'shahi-tukda', 'festive', 'ghee'],
    ingredients: [
      { name: 'White Bread Slices', quantity: '6 slices', isAvailable: true },
      { name: 'Full Cream Milk', quantity: '3 cups', isAvailable: true },
      { name: 'Sugar', quantity: '3/4 cup', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '4 tbsp', isAvailable: true },
      { name: 'Green Cardamom Powder', quantity: '1/2 tsp', isAvailable: false },
      { name: 'Saffron Strands', quantity: '1 pinch', isAvailable: false }
    ],
    equipment: ['Frying Pan', 'Saucepan'],
    steps: [
      { instruction: 'In a saucepan, simmer full cream milk with saffron and cardamom powder on medium-low flame until reduced to half (rabri consistency).', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Scrape the cream sides back into the milk for rich texture.' },
      { instruction: 'In another pan, boil sugar with 1/2 cup water for 4 minutes to prepare a single-thread sugar syrup.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Syrup should be warm when dipping bread.' },
      { instruction: 'Heat ghee in a pan. Fry bread triangles on both sides until evenly golden brown and very crisp. Drain on paper towel.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Air-drying bread slices for 30 minutes before frying reduces ghee absorption.' },
      { instruction: 'Dip crispy bread in warm sugar syrup for 20 seconds, arrange in serving dish, and pour rich saffron rabri on top. Garnish with nuts.', durationSeconds: 120, isTimed: true, heatLevel: 'off', actionType: 'serve', tips: 'Can be served warm or chilled according to preference.' }
    ],
    rating: 4.9, ratingsCount: 104, reviewsCount: 31
  },
  {
    id: 'ind-andhra-tomato-pappu',
    name: 'Andhra Tomato Pappu',
    nameTe: 'ఆంధ్రా టమాటో పప్పు',
    nameHi: 'आंध्रा टमाटर दाल',
    description: 'Everyday soul food of Andhra households—yellow toor dal cooked with ripe tomatoes, green chilies, garlic, and tempered with mustard, cumin, and curry leaves.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['dal', 'pappu', 'andhra', 'comfort-food', 'vegan', 'easy'],
    ingredients: [
      { name: 'Toor Dal (Kandi Pappu)', quantity: '1 cup', isAvailable: true },
      { name: 'Juicy Red Tomatoes', quantity: '3 medium', isAvailable: true },
      { name: 'Green Chilies (slit)', quantity: '4', isAvailable: true },
      { name: 'Garlic Cloves (Crushed)', quantity: '5', isAvailable: true },
      { name: 'Mustard Seeds & Cumin', quantity: '1 tsp each', isAvailable: false },
      { name: 'Ghee or Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Tadka Pan', 'Pappu Gutti'],
    steps: [
      { instruction: 'Add toor dal, chopped tomatoes, onion, green chilies, turmeric, and 2.5 cups water into pressure cooker. Cook for 4 whistles until very soft.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Using ripe country tomatoes gives natural pleasant tartness.' },
      { instruction: 'Release pressure, add 1 tsp salt, and mash the dal and tomatoes thoroughly with a traditional wooden pappu gutti or whisk.', durationSeconds: 120, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Mashing releases the pectin from tomatoes into the dal broth.' },
      { instruction: 'Heat ghee in a tadka pan. Add mustard seeds, cumin, crushed garlic cloves, dry red chilies, and curry leaves. Sauté until garlic turns golden brown.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'A pinch of hing in tadka aids digestion.' },
      { instruction: 'Pour sizzling tadka into mashed dal, stir well, and serve hot with steamed rice, ghee, and papad.', durationSeconds: 60, isTimed: true, heatLevel: 'off', actionType: 'serve', tips: 'Best enjoyed with a dollop of fresh melted ghee.' }
    ],
    rating: 4.9, ratingsCount: 130, reviewsCount: 38
  },
  {
    id: 'ind-andhra-kodi-vepudu',
    name: 'Andhra Kodi Vepudu',
    nameTe: 'ఆంధ్రా కోడి వేపుడు',
    nameHi: 'आंध्रा कोडी वेपुडु',
    description: 'Spicy, dry-roasted Andhra chicken fry packed with robust flavors of caramelized onions, fresh ginger-garlic, black pepper, and roasted spices.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chicken-fry', 'andhra', 'spicy', 'vepudu', 'starter', 'dry-fry'],
    ingredients: [
      { name: 'Chicken (Bone-in, small pieces)', quantity: '600g', isAvailable: true },
      { name: 'Onions (sliced)', quantity: '2 large', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Guntur Red Chili Powder', quantity: '2 tsp', isAvailable: true },
      { name: 'Fresh Curry Leaves', quantity: '3 sprigs', isAvailable: false },
      { name: 'Black Pepper & Coriander Powder', quantity: '1.5 tsp each', isAvailable: false }
    ],
    equipment: ['Cast Iron Kadai', 'Ladle'],
    steps: [
      { instruction: 'Marinate chicken pieces with turmeric, 1 tsp chili powder, 1 tsp ginger garlic paste, and 1/2 tsp salt for 20 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Small bone-in pieces cook quickly and absorb spices thoroughly.' },
      { instruction: 'Heat oil in a heavy kadai. Add lots of curry leaves and sliced onions. Sauté until onions are golden brown and sweet.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Caramelizing onions is crucial for rich flavor without bitterness.' },
      { instruction: 'Add remaining ginger garlic paste and sauté for 1 minute. Add marinated chicken and fry on high heat for 5 minutes until chicken turns white.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'High heat seals in juices before slow roasting.' },
      { instruction: 'Cover and cook on low heat for 12 minutes without adding water. Once cooked, open lid, add crushed black pepper, coriander powder, and fry until completely dry and dark brown.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Garnish with fresh fried curry leaves and lemon wedges.' }
    ],
    rating: 4.8, ratingsCount: 98, reviewsCount: 32
  },
  {
    id: 'ind-pesarattu-upma',
    name: 'Andhra Pesarattu Upma',
    nameTe: 'ఆంధ్రా పెసరట్టు ఉప్మా',
    nameHi: 'आंध्रा पेसरट्टू उपमा',
    description: 'Wholesome, protein-rich whole green gram (moong dal) crepe filled with hot savory semolina upma, chopped onions, and spicy ginger chutney.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['pesarattu', 'upma', 'andhra', 'breakfast', 'protein-rich', 'healthy'],
    ingredients: [
      { name: 'Whole Green Moong Dal', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Ginger', quantity: '2 inch piece', isAvailable: true },
      { name: 'Green Chilies', quantity: '4', isAvailable: true },
      { name: 'Cumin Seeds', quantity: '1.5 tsp', isAvailable: false },
      { name: 'Chopped Raw Onions', quantity: '1 cup', isAvailable: true },
      { name: 'Pre-cooked Rava Upma', quantity: '1 cup', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Mixer Grinder', 'Spatula'],
    steps: [
      { instruction: 'Grind soaked green moong dal with ginger, green chilies, cumin seeds, salt, and 1/2 cup water into a smooth pouring batter. No fermentation needed.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Unlike rice-urad batter, pesarattu batter is ready to cook immediately without fermenting.' },
      { instruction: 'Heat a cast iron tawa until water droplets sizzle. Pour a ladleful of batter in the center and spread in quick concentric circles into a thin crepe.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Keep heat medium-high for even crispness.' },
      { instruction: 'Drizzle 1 tsp ghee around edges. Sprinkle finely chopped raw onions, cumin seeds, and place 2 tbsp warm upma in the center. Cook for 2 minutes until bottom is golden.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Press onions gently into batter with spatula so they stick.' },
      { instruction: 'Fold the crepe over the upma and slide onto plate. Serve sizzling hot with spicy ginger chutney (Allam Pachadi) and coconut chutney.', durationSeconds: 30, isTimed: true, heatLevel: 'off', actionType: 'serve', tips: 'Known as MLA Pesarattu in Andhra Pradesh.' }
    ],
    rating: 4.9, ratingsCount: 110, reviewsCount: 34
  },
  {
    id: 'ind-hyderabadi-haleem',
    name: 'Hyderabadi Haleem',
    nameTe: 'హైదరాబాదీ హలీమ్',
    nameHi: 'हैदराबादी हलीम',
    description: 'Nutritious, GI-tagged royal Hyderabadi stew slow-cooked with tender mutton, broken wheat, lentils, pure ghee, and warming whole spices.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 30, cookTimeMinutes: 60, servings: 4, difficulty: 'Hard',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['haleem', 'hyderabadi', 'ramadan', 'slow-cooked', 'mutton', 'rich'],
    ingredients: [
      { name: 'Boneless Mutton', quantity: '500g', isAvailable: true },
      { name: 'Broken Wheat (Dalia)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Mixed Lentils (Chana, Urad, Moong)', quantity: '2 tbsp each', isAvailable: false },
      { name: 'Pure Desi Ghee', quantity: '5 tbsp', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '2 tbsp', isAvailable: true },
      { name: 'Fried Onions (Birista)', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Heavy Handi', 'Wooden Pestle (Ghota)'],
    steps: [
      { instruction: 'Cook soaked broken wheat and mixed lentils in pressure cooker with 3 cups water for 5 whistles until completely soft. Mash into smooth porridge.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Thoroughly cooked wheat gives haleem its signature silky stretch.' },
      { instruction: 'In another cooker, heat 2 tbsp ghee, add mutton, ginger garlic paste, red chili powder, turmeric, and 2 cups water. Pressure cook for 8 whistles until mutton falls apart.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Mutton must be shredded and thoroughly tender.' },
      { instruction: 'Combine cooked mutton and wheat-lentil mash in a heavy handi. Vigorously pound and mash with a wooden pestle (ghota) while cooking on low flame for 20 minutes.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'Continuous pounding creates the famous elastic, fibrous texture.' },
      { instruction: 'Stir in remaining ghee, garam masala, and simmer 5 minutes. Garnish with golden fried onions, roasted cashews, mint, and lemon wedges.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Squeeze fresh lemon right before tasting to balance the rich ghee.' }
    ],
    rating: 4.9, ratingsCount: 135, reviewsCount: 40
  },
  {
    id: 'ind-andhra-gutti-vankaya',
    name: 'Andhra Gutti Vankaya Kura (Stuffed Brinjal Curry)',
    nameTe: 'గుత్తి వంకాయ కూర',
    nameHi: 'गुत्ती वंकाया कूरा',
    description: 'Tender baby eggplants slit crosswise and stuffed with freshly ground sesame-peanut-coriander masala, slow-cooked in a tangy tamarind gravy.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['gutti-vankaya', 'andhra', 'brinjal', 'stuffed', 'peanut-sesame', 'traditional'],
    ingredients: [
      { name: 'Small Purple Eggplants (Baby Brinjals)', quantity: '8', isAvailable: true },
      { name: 'Roasted Peanuts', quantity: '3 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds', quantity: '2 tbsp', isAvailable: false },
      { name: 'Desiccated Coconut', quantity: '2 tbsp', isAvailable: false },
      { name: 'Coriander Seeds & Cumin', quantity: '1 tbsp each', isAvailable: false },
      { name: 'Tamarind Pulp', quantity: '2 tbsp', isAvailable: false },
      { name: 'Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Roast peanuts, sesame seeds, coconut, coriander seeds, and dry chilies. Grind with ginger, garlic, and onions into a thick fragrant stuffing paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Keep the stuffing thick so it stays securely inside the brinjals.' },
      { instruction: 'Slit baby brinjals crosswise keeping stems intact. Soak in salted water for 5 minutes, pat dry, and stuff each eggplant generously with the ground masala.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Salted water prevents eggplants from oxidizing and turning bitter.' },
      { instruction: 'Heat oil in kadai. Place stuffed brinjals gently and fry on medium heat for 6 minutes, rolling them so skins blister evenly.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Blistering the outer skin creates deep smoky sweetness.' },
      { instruction: 'Add remaining masala paste, tamarind extract, 1 cup water, and salt. Cover and simmer on low heat for 15 minutes until brinjals are meltingly tender.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Oil floating to the top signals perfect doneness.' }
    ],
    rating: 4.8, ratingsCount: 89, reviewsCount: 25
  },
  {
    id: 'ind-ulava-charu',
    name: 'Andhra Ulava Charu (Horsegram Stew)',
    nameTe: 'ఉలవ చారు',
    nameHi: 'उलवा चारु',
    description: 'Centuries-old royal Andhra delicacy made by slow-simmering horsegram broth until thick, velvety, and dark, tempered with ghee and served with fresh cream.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['ulava-charu', 'andhra', 'horsegram', 'traditional', 'healthy', 'ghee'],
    ingredients: [
      { name: 'Horsegram (Ulavalu - soaked overnight)', quantity: '1.5 cups', isAvailable: false },
      { name: 'Tamarind Paste', quantity: '2 tbsp', isAvailable: false },
      { name: 'Onions (finely chopped)', quantity: '1 medium', isAvailable: true },
      { name: 'Fresh Cream or Butter', quantity: '2 tbsp', isAvailable: true },
      { name: 'Mustard Seeds, Cumin & Garlic', quantity: '1 tsp each', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Heavy Saucepan', 'Strainer'],
    steps: [
      { instruction: 'Pressure cook soaked horsegram with 5 cups water for 7-8 whistles until soft. Strain and collect the deep brown nutrient-rich broth.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not discard the cooked beans; they can be tempered into a sundal snack.' },
      { instruction: 'Simmer the collected horsegram broth in a heavy pan on low heat until it reduces by half into a thick, glossy soup consistency.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Slow reduction develops rich, savory umami depth.' },
      { instruction: 'Add tamarind extract, red chili powder, and salt. Simmer for another 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'The soup should coat the back of a wooden spoon.' },
      { instruction: 'Heat ghee in a small pan, fry mustard seeds, cumin, crushed garlic, and curry leaves. Pour over charu. Serve hot over steamed rice topped with fresh cream.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'A spoonful of fresh cream or homemade butter on hot rice is customary.' }
    ],
    rating: 4.8, ratingsCount: 74, reviewsCount: 20
  },
  {
    id: 'ind-crispy-masala-dosa',
    name: 'Crispy Masala Dosa',
    nameTe: 'క్రిస్పీ మసాలా దోశ',
    nameHi: 'क्रिस्पी मसाला डोसा',
    description: 'Golden, paper-crisp fermented rice and lentil crepe stuffed with spiced potato masala and served with aromatic sambar and fresh coconut chutney.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 20, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['dosa', 'masala-dosa', 'south-indian', 'breakfast', 'fermented', 'crispy'],
    ingredients: [
      { name: 'Fermented Dosa Batter', quantity: '3 cups', isAvailable: true },
      { name: 'Boiled Potatoes (mashed)', quantity: '3 large', isAvailable: true },
      { name: 'Onions (sliced)', quantity: '1 large', isAvailable: true },
      { name: 'Mustard Seeds & Curry Leaves', quantity: '1 tsp & 1 sprig', isAvailable: false },
      { name: 'Turmeric & Green Chilies', quantity: '1/2 tsp & 2 chilies', isAvailable: true },
      { name: 'Ghee or Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Ladle', 'Dosa Turner'],
    steps: [
      { instruction: 'Prepare potato filling: Heat 1 tbsp oil, splutter mustard seeds and curry leaves. Sauté onions and green chilies until translucent.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Keep onions soft and sweet.' },
      { instruction: 'Add mashed potatoes, turmeric, 1/4 cup water, and salt. Simmer 3 minutes into a moist, spreadable filling.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'A moist filling keeps the dosa juicy inside.' },
      { instruction: 'Heat seasoned tawa on medium-high. Pour ladle of batter, spread in circular motion. Drizzle 1 tsp ghee around edges.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Cast iron pans give the best golden crunch.' },
      { instruction: 'Cook until bottom turns deep golden-brown. Place potato masala in center, fold in half or roll into cylinder. Serve hot.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve immediately with steaming sambar.' }
    ],
    rating: 4.9, ratingsCount: 180, reviewsCount: 52
  },
  {
    id: 'ind-traditional-medu-vada',
    name: 'Traditional Medu Vada & Sambar',
    nameTe: 'సాంబార్ వడ (మెదు వడ)',
    nameHi: 'मेदु वड़ा और सांभर',
    description: 'Golden, doughnut-shaped crispy lentil fritters fluffy and airy inside, served soaked in piping hot vegetable sambar with fresh coconut chutney.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['vada', 'sambar-vada', 'south-indian', 'breakfast', 'crispy', 'fluffy'],
    ingredients: [
      { name: 'White Urad Dal (Soaked)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Onions (finely chopped)', quantity: '1 small', isAvailable: true },
      { name: 'Whole Black Peppercorns & Cumin', quantity: '1 tsp each', isAvailable: false },
      { name: 'Curry Leaves & Ginger', quantity: '10 leaves & 1 inch ginger', isAvailable: false },
      { name: 'Oil for Deep Frying', quantity: '2 cups', isAvailable: true }
    ],
    equipment: ['Mixer / Wet Grinder', 'Deep Kadai', 'Slotted Spoon'],
    steps: [
      { instruction: 'Drain soaked urad dal completely. Grind with only 2-3 tbsp chilled water into a thick, fluffy, aerated batter.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'A drop of batter should float on a cup of water.' },
      { instruction: 'Beat batter with hand for 2 minutes to incorporate air. Fold in chopped onions, green chilies, ginger, whole peppercorns, cumin, curry leaves, and salt.', durationSeconds: 120, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Aerating the batter guarantees pillow-soft centers.' },
      { instruction: 'Heat oil on medium flame. Wet hands with water, take a ball of batter, shape into doughnut with hole in center, and slide gently into hot oil.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Water prevents batter from clinging to palms.' },
      { instruction: 'Fry on medium flame for 4-5 minutes, turning occasionally until golden brown and super crispy. Drain and serve with hot sambar.', durationSeconds: 270, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Avoid high heat so centers cook thoroughly.' }
    ],
    rating: 4.9, ratingsCount: 125, reviewsCount: 36
  },
  {
    id: 'ind-chettinad-chicken-curry',
    name: 'Chettinad Chicken Curry',
    nameTe: 'చెట్టినాడు చికెన్ కర్రీ',
    nameHi: 'चेट्टीनाड चिकन करी',
    description: 'Fiery, aromatic Tamil Chettinad specialty cooked with bone-in chicken in freshly dry-roasted and stone-ground spices with fennel, black pepper, and curry leaves.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Chettinad', region: 'South Indian', state: 'Tamil Nadu', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chettinad', 'spicy', 'black-pepper', 'tamil', 'chicken', 'traditional'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '600g', isAvailable: true },
      { name: 'Shallots (Sambar onions)', quantity: '1 cup', isAvailable: true },
      { name: 'Tomatoes', quantity: '2 chopped', isAvailable: true },
      { name: 'Black Peppercorns & Fennel seeds', quantity: '1 tbsp & 1 tsp', isAvailable: false },
      { name: 'Fresh Coconut (grated)', quantity: '3 tbsp', isAvailable: false },
      { name: 'Gingelly / Sesame Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Kadai / Heavy Pot', 'Spice Grinder'],
    steps: [
      { instruction: 'Dry roast peppercorns, coriander seeds, fennel, cumin, dry red chilies, star anise, and coconut until fragrant. Grind to fine Chettinad masala paste with little water.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Roasting spices fresh is the signature of Chettinad cuisine.' },
      { instruction: 'Heat sesame oil in kadai. Add curry leaves, shallots, and sauté until translucent. Add ginger garlic paste and chopped tomatoes, cooking until mushy.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Shallots provide natural body and mild sweetness.' },
      { instruction: 'Add chicken pieces and turmeric. Sauté on high heat for 4 minutes until chicken is sealed. Stir in the freshly ground Chettinad masala paste.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Sautéing coats each piece in spice oil.' },
      { instruction: 'Add 1.5 cups water and salt. Cover with lid and simmer on low-medium flame for 18-20 minutes until chicken is tender and dark gravy emerges.', durationSeconds: 1100, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Best enjoyed with flaky Malabar parotta or warm rice.' }
    ],
    rating: 4.8, ratingsCount: 96, reviewsCount: 29
  },
  {
    id: 'ind-tamil-sambar',
    name: 'Authentic Tamil Sambar',
    nameTe: 'తమిళ సాంబార్',
    nameHi: 'पारंपरिक तमिल सांभर',
    description: 'Hearty Tamil lentil stew simmered with drumsticks, shallots, yellow pumpkin, tamarind, and fragrant freshly pounded coriander-chana dal sambar powder.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['sambar', 'tamil', 'drumstick', 'shallots', 'tamarind', 'staple'],
    ingredients: [
      { name: 'Toor Dal', quantity: '1 cup', isAvailable: true },
      { name: 'Shallots (Peeled)', quantity: '15 small', isAvailable: true },
      { name: 'Drumstick (cut into 2-inch pieces)', quantity: '1 large', isAvailable: false },
      { name: 'Sambar Powder', quantity: '2 tbsp', isAvailable: false },
      { name: 'Tamarind Pulp', quantity: '2 tbsp', isAvailable: false },
      { name: 'Mustard Seeds, Fenugreek & Hing', quantity: '1 tsp & 1 pinch', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Saucepan', 'Tadka Pan'],
    steps: [
      { instruction: 'Pressure cook toor dal with turmeric and 2.5 cups water for 4 whistles until completely soft. Whisk smoothly.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Cook dal until it dissolves without gritty lumps.' },
      { instruction: 'In a pot, boil drumsticks, shallots, and diced vegetables in 1.5 cups water with salt and turmeric until tender.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overboil drumsticks or they will split open.' },
      { instruction: 'Add tamarind pulp and sambar powder. Simmer for 5 minutes until raw tamarind taste is gone. Pour in the cooked mashed dal and boil together for 3 minutes.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Pounded sambar powder releases essential spice oils.' },
      { instruction: 'In a small pan, heat ghee or oil. Splutter mustard seeds, fenugreek seeds, dry red chilies, hing, and curry leaves. Pour over sambar. Garnish with coriander.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Fenugreek gives signature south Indian sambar aroma.' }
    ],
    rating: 4.9, ratingsCount: 140, reviewsCount: 42
  },
  {
    id: 'ind-tomato-rasam',
    name: 'Tomato Rasam',
    nameTe: 'టమోటో రసం',
    nameHi: 'टमाटर रसम',
    description: 'Therapeutic, piping hot South Indian broth infused with crushed tomatoes, garlic, black peppercorns, cumin, tamarind, and fresh coriander leaves.',
    imageUrl: IMAGES.soup,
    prepTimeMinutes: 10, cookTimeMinutes: 12, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['rasam', 'tomato-rasam', 'pepper', 'digestive', 'south-indian', 'soup'],
    ingredients: [
      { name: 'Ripe Country Tomatoes (mashed)', quantity: '3 large', isAvailable: true },
      { name: 'Tamarind Water', quantity: '1/2 cup (light extract)', isAvailable: false },
      { name: 'Black Peppercorns & Cumin Seeds', quantity: '1 tbsp each (coarsely pounded)', isAvailable: false },
      { name: 'Garlic (crushed with skin)', quantity: '6 cloves', isAvailable: true },
      { name: 'Mustard Seeds & Dry Red Chilies', quantity: '1 tsp & 2 chilies', isAvailable: false },
      { name: 'Pure Desi Ghee', quantity: '1 tbsp', isAvailable: true }
    ],
    equipment: ['Saucepan (Eeya Chombu or Steel Pot)', 'Tadka Pan'],
    steps: [
      { instruction: 'In a pot, combine mashed tomatoes, tamarind water, turmeric, salt, slit green chili, and 2 cups water. Simmer on medium flame for 6 minutes.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Country tomatoes have high natural acidity ideal for rasam.' },
      { instruction: 'Add freshly crushed black pepper, cumin, and garlic. Simmer gently until frothy foam rises to the top.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'NEVER boil rasam rapidly after adding pepper-cumin or it loses its fragrance.' },
      { instruction: 'Heat ghee in tadka pan. Splutter mustard seeds, hing, dry red chilies, and curry leaves. Pour immediately into the frothing rasam.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Turn off heat the moment it turns frothy.' },
      { instruction: 'Garnish with generous handful of chopped fresh coriander stems and leaves. Cover pot immediately to trap the medicinal steam.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Drink as soothing soup or pour over hot rice with ghee.' }
    ],
    rating: 4.9, ratingsCount: 165, reviewsCount: 48
  },
  {
    id: 'ind-ven-pongal',
    name: 'Ven Pongal with Ghee & Cashews',
    nameTe: 'వెన్ పొంగల్',
    nameHi: 'वेन पोंगल',
    description: 'Creamy, comforting South Indian breakfast dish made with cooked raw rice and yellow moong dal, lavishly tempered with ghee, cashews, cumin, ginger, and black pepper.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 3, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['pongal', 'ven-pongal', 'ghee', 'cashews', 'moong-dal', 'temple-food'],
    ingredients: [
      { name: 'Raw Rice', quantity: '1 cup', isAvailable: true },
      { name: 'Yellow Moong Dal (Split moong)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '4 tbsp', isAvailable: true },
      { name: 'Whole Black Peppercorns', quantity: '1 tsp', isAvailable: false },
      { name: 'Cumin Seeds', quantity: '1.5 tsp', isAvailable: false },
      { name: 'Cashews (Halved)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Fresh Ginger (finely chopped)', quantity: '1 tbsp', isAvailable: true },
      { name: 'Curry Leaves & Hing', quantity: '2 sprigs & 1 pinch', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Small Frying Pan'],
    steps: [
      { instruction: 'Dry roast moong dal in a pan on low flame for 2 minutes until fragrant (do not brown). Mix with washed rice.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Roasting moong dal gives irresistible nutty aroma.' },
      { instruction: 'Add rice and roasted dal to cooker with 4.5 cups water and 1 tsp salt. Pressure cook for 4-5 whistles until very soft and mushy.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Extra water is key to getting the melting temple-style texture.' },
      { instruction: 'In a small pan, heat generous ghee. Add cashews and fry until golden. Add cumin seeds, whole peppercorns, chopped ginger, hing, and curry leaves until crackling.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Whole peppercorns provide bursts of heat that cut through rich ghee.' },
      { instruction: 'Pour the hot ghee tadka over the mashed rice-dal. Stir thoroughly until ghee coats every grain. Serve hot with coconut chutney and sambar.', durationSeconds: 60, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Best eaten steaming hot right out of the pot.' }
    ],
    rating: 4.9, ratingsCount: 155, reviewsCount: 44
  },
  {
    id: 'ind-idli-coconut-chutney',
    name: 'Steamed Idli with Coconut Chutney',
    nameTe: 'ఇడ్లీ & కొబ్బరి చట్నీ',
    nameHi: 'इडली और नारियल चटनी',
    description: 'Pillow-soft, feather-light steamed fermented rice-lentil cakes served with freshly grated spicy coconut chutney and aromatic sambar.',
    imageUrl: IMAGES.idli,
    prepTimeMinutes: 10, cookTimeMinutes: 12, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['idli', 'steamed', 'healthy', 'oil-free', 'breakfast', 'fermented'],
    ingredients: [
      { name: 'Fermented Idli Batter', quantity: '3 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1 cup', isAvailable: false },
      { name: 'Roasted Chana Dal (Dalia)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Green Chilies & Ginger', quantity: '2 chilies & 1/2 inch ginger', isAvailable: true },
      { name: 'Mustard Seeds & Curry Leaves', quantity: '1 tsp & 1 sprig', isAvailable: false }
    ],
    equipment: ['Idli Steamer & Plates', 'Mixer Grinder'],
    steps: [
      { instruction: 'Grease idli plates with a drop of oil. Gently mix fermented batter with ladle and pour into moulds.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not over-mix fermented batter or air pockets will collapse.' },
      { instruction: 'Steam in preheated idli cooker on medium-high flame for 10-12 minutes until toothpick inserted in center comes out clean.', durationSeconds: 660, isTimed: true, heatLevel: 'high', actionType: 'cook', tips: 'Allow to rest 2 minutes after opening steamer before demoulding.' },
      { instruction: 'Prepare Chutney: Blend grated coconut, roasted chana dal, green chilies, ginger, salt, and 1/3 cup water into a smooth paste. Temper with mustard and curry leaves in oil.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Use fresh grated coconut for best sweetness.' },
      { instruction: 'Dip a spoon in water and scoop soft idlis out of plates. Serve piping hot with freshly tempered coconut chutney.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Dip in ghee and podi for extra flavor.' }
    ],
    rating: 4.9, ratingsCount: 170, reviewsCount: 50
  },
  {
    id: 'ind-karnataka-bisi-bele-bath',
    name: 'Bisi Bele Bath',
    nameTe: 'బిసి బేళె బాత్',
    nameHi: 'बिसी बेले भात',
    description: 'Iconic Karnataka one-pot comfort food made with rice, toor dal, mixed vegetables, tamarind, and freshly ground spicy-sweet Bisi Bele Bath masala with ghee.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['karnataka', 'bisi-bele-bath', 'rice', 'dal', 'one-pot', 'comfort-food'],
    ingredients: [
      { name: 'Sona Masoori Rice', quantity: '1 cup', isAvailable: true },
      { name: 'Toor Dal', quantity: '1/2 cup', isAvailable: true },
      { name: 'Diced Vegetables (Carrots, Beans, Peas)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Bisi Bele Bath Masala Powder', quantity: '2.5 tbsp', isAvailable: false },
      { name: 'Tamarind Pulp & Jaggery', quantity: '2 tbsp tamarind & 1 tsp jaggery', isAvailable: false },
      { name: 'Pure Desi Ghee & Cashews', quantity: '3 tbsp ghee & 2 tbsp cashews', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Tempering Pan'],
    steps: [
      { instruction: 'Cook rice and toor dal together in pressure cooker with 4 cups water and 1/2 tsp turmeric for 4 whistles until very soft and slightly mushy.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Slightly overcooking rice and dal gives the quintessential velvety texture.' },
      { instruction: 'Boil carrots, beans, peas, and potatoes in 1.5 cups water with salt until tender.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Cook vegetables until just tender to preserve texture.' },
      { instruction: 'Combine cooked vegetables, tamarind extract, jaggery, and bisi bele bath masala with the cooked rice-dal. Add 1 cup water and simmer on low for 6 minutes.', durationSeconds: 360, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'A tiny pinch of jaggery balances the spice and tamarind.' },
      { instruction: 'Heat ghee in a pan, fry mustard seeds, curry leaves, and cashews until golden. Pour over simmering bath and stir. Serve with potato chips and raita.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Bisi Bele translates to "hot lentil rice"; eat piping hot.' }
    ],
    rating: 4.8, ratingsCount: 90, reviewsCount: 27
  },
  {
    id: 'ind-karnataka-mysore-masala-dosa',
    name: 'Mysore Masala Dosa',
    nameTe: 'మైసూర్ మసాలా దోశ',
    nameHi: 'मैसूर मसाला डोसा',
    description: 'Crisp on the outside, fluffy inside dosa lined with fiery red garlic-chana dal chutney, stuffed with spiced potato mash, and roasted generously in pure butter.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['mysore-dosa', 'karnataka', 'red-chutney', 'butter', 'breakfast', 'crispy'],
    ingredients: [
      { name: 'Dosa Batter', quantity: '3 cups', isAvailable: true },
      { name: 'Mysore Red Chutney (Garlic, Byadagi chilies, Roasted dal)', quantity: '1/2 cup', isAvailable: false },
      { name: 'Spiced Potato Masala', quantity: '2 cups', isAvailable: true },
      { name: 'White Butter (Benne) or Ghee', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Ladle', 'Spatula'],
    steps: [
      { instruction: 'Prepare red chutney: Grind soaked Byadagi red chilies, garlic, roasted chana dal, cumin, tamarind, and salt into a thick, vibrant red spread.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Byadagi chilies provide rich red color with mild sweet heat.' },
      { instruction: 'Heat seasoned cast iron tawa. Pour ladle of batter, spread into a slightly thicker dosa than normal.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Mysore dosa is crisp on the outside but stays spongy inside.' },
      { instruction: 'Generously spread 1 tbsp red chutney all over the top. Add a cube of white butter (benne). Place potato filling across center.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Butter melts with red chutney to create signature Mysore flavor.' },
      { instruction: 'Cook until underside is dark golden-brown. Fold into half and serve sizzling hot with coconut chutney.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve straight off the tawa.' }
    ],
    rating: 4.9, ratingsCount: 135, reviewsCount: 39
  },
  {
    id: 'ind-mangalorean-fish-curry',
    name: 'Mangalorean Fish Curry (Meen Gassi)',
    nameTe: 'మంగళూరు చేపల కూర',
    nameHi: 'मंगलोरियन फिश करी (मीन गस्सी)',
    description: 'Coastal Karnataka coconut-based curry simmered with kingfish or pomfret, ground Byadagi chilies, coriander seeds, fenugreek, and tart kokum.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['mangalorean', 'fish-curry', 'gassi', 'coconut', 'kokum', 'coastal'],
    ingredients: [
      { name: 'Kingfish / Seer Fish (Surmai)', quantity: '500g steaks', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'Byadagi & Guntur Dry Red Chilies', quantity: '6 each', isAvailable: false },
      { name: 'Coriander Seeds, Cumin & Fenugreek', quantity: '1 tbsp, 1 tsp, 1/4 tsp', isAvailable: false },
      { name: 'Kokum Petals (soaked) or Tamarind', quantity: '4 petals', isAvailable: false },
      { name: 'Coconut Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Clay Pot or Kadai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Dry roast red chilies, coriander seeds, cumin, fenugreek, and peppercorns. Grind with fresh coconut, garlic, turmeric, and water into fine, silky masala paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grind paste extra fine for smooth velvety gravy.' },
      { instruction: 'Heat coconut oil in clay pot. Sauté sliced shallots and green chilies until soft.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Coconut oil gives authentic Mangalorean coastal aroma.' },
      { instruction: 'Add ground coconut-spice paste, soaked kokum with its water, and 1.5 cups water. Bring to a rolling boil and simmer 5 minutes.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Kokum provides bright, fruity acidity that cuts through coconut richness.' },
      { instruction: 'Gently slide in fish steaks. Simmer on low heat for 8-10 minutes without stirring with spoon (swirl pan gently). Serve with neer dosa or boiled rice.', durationSeconds: 540, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Pairs divinely with soft lacy neer dosa.' }
    ],
    rating: 4.8, ratingsCount: 76, reviewsCount: 22
  },
  {
    id: 'ind-karnataka-mysore-pak',
    name: 'Traditional Mysore Pak',
    nameTe: 'మైసూర్ పాక్',
    nameHi: 'मैसूर पाक',
    description: 'Iconic royal Karnataka sweet crafted from roasted gram flour (besan), pure bubbling desi ghee, and sugar syrup, melting delicately on the tongue.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 6, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['mysore-pak', 'karnataka', 'sweet', 'ghee', 'besan', 'festive'],
    ingredients: [
      { name: 'Besan (Gram Flour - sifted)', quantity: '1 cup', isAvailable: true },
      { name: 'Pure Desi Ghee (Melted & hot)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Sugar', quantity: '1.5 cups', isAvailable: true },
      { name: 'Water', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Heavy Kadai', 'Small pan for warming ghee', 'Greased tray'],
    steps: [
      { instruction: 'Sift besan twice to remove all lumps. Mix with 1/4 cup melted ghee into a smooth paste without any dry flour.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Mixing besan with ghee first prevents lumps when added to hot syrup.' },
      { instruction: 'In a heavy kadai, boil sugar and 1/2 cup water until it reaches one-string consistency (soft sticky thread between fingers).', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Check consistency carefully; too hard will make dry crumbly sweet.' },
      { instruction: 'Slowly pour the besan-ghee paste into hot syrup, stirring continuously on medium flame. Keep remaining ghee hot in a separate pan on lowest heat.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Continuous stirring prevents scorching at the bottom.' },
      { instruction: 'Gradually add hot ghee 2 tablespoons at a time, stirring as the mixture froths and absorbs the ghee. When mixture turns honeycomb-porous and leaves sides of pan, pour immediately into greased tray. Cut into diamonds when warm.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Pouring hot ghee into besan creates the classic porous honeycomb texture.' }
    ],
    rating: 4.9, ratingsCount: 115, reviewsCount: 33
  },
  {
    id: 'ind-karnataka-akki-rotti',
    name: 'Akki Rotti with Coconut Chutney',
    nameTe: 'అక్కి రొట్టి',
    nameHi: 'अक्की रोटी',
    description: 'Crisp and wholesome Karnataka gluten-free flatbread prepared from rice flour, grated coconut, chopped onions, dill leaves, and green chilies, patted by hand.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['akki-rotti', 'karnataka', 'rice-flour', 'dill-leaves', 'breakfast', 'gluten-free'],
    ingredients: [
      { name: 'Rice Flour', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1/2 cup', isAvailable: false },
      { name: 'Onions (finely chopped)', quantity: '1 medium', isAvailable: true },
      { name: 'Fresh Dill Leaves (Sabsige Soppu)', quantity: '1/4 cup chopped', isAvailable: false },
      { name: 'Green Chilies & Cumin', quantity: '2 chilies & 1 tsp cumin', isAvailable: true },
      { name: 'Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa / Greased Foil', 'Mixing Bowl'],
    steps: [
      { instruction: 'In a bowl, mix rice flour, grated coconut, onions, chopped dill leaves, green chilies, cumin seeds, and salt. Knead with warm water into soft dough.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Dill leaves provide the signature aromatic flavor of Karnataka akki rotti.' },
      { instruction: 'Grease a banana leaf, butter paper, or cold tawa. Pat a ball of dough with wet fingers into a thin circular flatbread. Make 3 small holes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Pasting thinner around edges makes it delightfully crunchy.' },
      { instruction: 'Transfer onto hot tawa, add a few drops of oil into the holes and around edges. Cover with lid and cook on medium flame for 2-3 minutes.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Covering helps the steam cook the rice flour completely.' },
      { instruction: 'Flip rotti and cook the other side uncovered for 1-2 minutes until golden brown spots appear. Serve hot with butter and spicy coconut chutney.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Serve with dollop of fresh churned white butter.' }
    ],
    rating: 4.8, ratingsCount: 65, reviewsCount: 18
  },
  {
    id: 'ind-kerala-appam-stew',
    name: 'Kerala Appam with Vegetable Stew',
    nameTe: 'కేరళ ఆప్పం & వెజ్ స్టూ',
    nameHi: 'केरल अप्पम और वेजिटेबल स्टू',
    description: 'Lacy, fermented rice and coconut milk hoppers with fluffy soft centers, paired with fragrant, mildly spiced coconut milk vegetable stew.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 3, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['kerala', 'appam', 'stew', 'coconut-milk', 'vegan', 'breakfast', 'mild'],
    ingredients: [
      { name: 'Fermented Appam Batter', quantity: '3 cups', isAvailable: true },
      { name: 'Thick & Thin Coconut Milk', quantity: '1 cup thin & 1/2 cup thick', isAvailable: true },
      { name: 'Diced Potatoes, Carrots & Green Peas', quantity: '1.5 cups', isAvailable: true },
      { name: 'Sliced Onions & Green Chilies', quantity: '1 onion & 3 slit chilies', isAvailable: true },
      { name: 'Whole Spices (Cardamom, Cinnamon, Cloves)', quantity: '2 each', isAvailable: false },
      { name: 'Coconut Oil & Curry Leaves', quantity: '2 tbsp oil & 2 sprigs', isAvailable: false }
    ],
    equipment: ['Appa Chatti (Curved Pan)', 'Saucepan'],
    steps: [
      { instruction: 'In saucepan, heat coconut oil. Sauté whole spices, curry leaves, ginger, slit green chilies, and sliced onions until soft and translucent.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Kerala stew is white; do not brown onions or add turmeric.' },
      { instruction: 'Add diced vegetables, thin coconut milk, and salt. Cover and simmer for 10 minutes until vegetables are cooked through.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Thin coconut milk allows vegetables to cook without curdling.' },
      { instruction: 'Turn heat to lowest, stir in thick coconut milk and fresh curry leaves. Heat gently for 1 minute (do not boil). Turn off heat.', durationSeconds: 90, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Boiling thick coconut milk causes separation; warm gently.' },
      { instruction: 'Heat appa chatti, pour a ladle of batter, swirl pan once to spread edges thin, cover and cook on medium flame for 2-3 minutes until center puffs.', durationSeconds: 150, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Only swirl once; excess swirling disrupts the soft pillowy center.' }
    ],
    rating: 4.9, ratingsCount: 95, reviewsCount: 28
  },
  {
    id: 'ind-kerala-malabar-biryani',
    name: 'Malabar Chicken Biryani (Thalassery Biryani)',
    nameTe: 'మలబార్ చికెన్ బిర్యానీ',
    nameHi: 'मालाबार चिकन बिरयानी',
    description: 'Iconic North Kerala biryani cooked with fragrant small-grain Jeerakasala (Khaima) rice, chicken cooked in green masala, fried cashews, and golden raisins.',
    imageUrl: IMAGES.biryani,
    prepTimeMinutes: 25, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['malabar', 'biryani', 'thalassery', 'jeerakasala', 'chicken', 'ghee'],
    ingredients: [
      { name: 'Khaima / Jeerakasala Rice', quantity: '500g', isAvailable: false },
      { name: 'Chicken (Cut into pieces)', quantity: '600g', isAvailable: true },
      { name: 'Onions (Thinly sliced & fried)', quantity: '4 large', isAvailable: true },
      { name: 'Green Chilies, Garlic & Ginger (Crushed)', quantity: '8 chilies, 10 cloves, 2 inch ginger', isAvailable: true },
      { name: 'Tomatoes', quantity: '2 chopped', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '4 tbsp', isAvailable: true },
      { name: 'Cashews & Golden Raisins', quantity: '2 tbsp each', isAvailable: false }
    ],
    equipment: ['Heavy Bottom Deg / Handi', 'Frying Pan'],
    steps: [
      { instruction: 'In a pot, heat 2 tbsp ghee. Sauté crushed green chili-ginger-garlic paste and sliced onions until translucent. Add tomatoes, turmeric, chicken, and salt. Cook covered for 15 minutes without adding water.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Chicken releases its own juices to form a rich, thick gravy.' },
      { instruction: 'In another pot, heat 2 tbsp ghee. Sauté whole spices and drained Jeerakasala rice for 2 minutes. Add 3.5 cups boiling water and salt. Cook until water is absorbed and rice is 90% done.', durationSeconds: 480, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Small grain Khaima rice absorbs ghee and aromas better than basmati.' },
      { instruction: 'Layer the cooked chicken gravy at the bottom of a heavy handi. Cover with the fragrant ghee rice. Top with golden fried onions, fried cashews, raisins, and fresh coriander.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Sprinkle 1 tsp garam masala on top before sealing.' },
      { instruction: 'Seal handi with foil and lid. Cook on lowest dum heat for 15 minutes. Gently mix layers while serving with date chutney and pickle.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Serve with fresh raita and coconut chammanthi.' }
    ],
    rating: 4.9, ratingsCount: 110, reviewsCount: 35
  },
  {
    id: 'ind-kerala-meen-pollichathu',
    name: 'Kerala Meen Pollichathu',
    nameTe: 'కేరళ మీన్ పొల్లిచ్చతు',
    nameHi: 'केरल मीन पोलिचतु',
    description: 'Whole fish marinated in spices, wrapped in softened banana leaves with spicy shallot-tomato-kokum masala, and pan-fried gently on a tawa.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 2, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['kerala', 'fish', 'banana-leaf', 'pollichathu', 'coastal', 'specialty'],
    ingredients: [
      { name: 'Whole Pearl Spot / Pomfret (scored)', quantity: '2 fish (300g each)', isAvailable: true },
      { name: 'Shallots (finely chopped)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Fresh Banana Leaves', quantity: '2 large pieces', isAvailable: false },
      { name: 'Tomatoes & Ginger Garlic', quantity: '2 tomatoes & 1 tbsp paste', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '3 tbsp oil & 2 sprigs', isAvailable: false }
    ],
    equipment: ['Flat Tawa', 'Kadai', 'Kitchen Twine'],
    steps: [
      { instruction: 'Marinate scored fish with chili powder, turmeric, pepper, and lemon juice. Shallow fry for 2 minutes per side in coconut oil (half cooked).', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not fully cook the fish; it finishes inside the leaf packet.' },
      { instruction: 'In same pan, sauté shallots, curry leaves, ginger, garlic, and tomatoes with chili powder and salt until thick, dark masala forms.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'The masala should be semi-dry so it clings to the fish.' },
      { instruction: 'Wilt banana leaves over open flame for 5 seconds to make pliable. Place half of masala on leaf, lay fish on top, cover with remaining masala, and wrap tightly with twine.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Wilting prevents the leaf from tearing when folded.' },
      { instruction: 'Place wrapped packets on hot tawa greased with coconut oil. Cover and cook on low heat for 6-7 minutes on each side until leaf turns dark and aromatic.', durationSeconds: 800, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Unwrap at the table to release the sensational burst of aroma.' }
    ],
    rating: 4.9, ratingsCount: 84, reviewsCount: 26
  },
  {
    id: 'ind-kerala-avial',
    name: 'Kerala Avial',
    nameTe: 'కేరళ అవియల్',
    nameHi: 'केरल अवियल',
    description: 'Traditional Onam feast dish comprising assorted country vegetables cooked in a rich coarsely ground coconut, cumin, green chili paste, finished with sour yogurt and raw coconut oil.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['avial', 'kerala', 'onam', 'sadya', 'coconut', 'vegetables', 'healthy'],
    ingredients: [
      { name: 'Mixed Vegetables (Carrot, Drumstick, Raw Banana, Ash Gourd, Beans)', quantity: '3 cups cut into 2-inch batons', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'Green Chilies & Cumin Seeds', quantity: '4 chilies & 1 tsp cumin', isAvailable: true },
      { name: 'Whisked Sour Curd (Yogurt)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Virgin Coconut Oil & Curry Leaves', quantity: '2 tbsp oil & 2 sprigs', isAvailable: false }
    ],
    equipment: ['Clay Pot / Kadai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Cut all vegetables into uniform 2-inch long thick batons. Cook in 1/2 cup water with turmeric and salt until just tender (do not mash).', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Uniform cuts ensure even cooking of different root vegetables.' },
      { instruction: 'Coarsely crush grated coconut, cumin seeds, and green chilies in mixer without adding water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not grind smooth; texture should be coarse and grainy.' },
      { instruction: 'Add coarse coconut paste to cooked vegetables. Mix gently and cook on low flame for 3 minutes until raw smell disappears.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Stir gently to avoid breaking cooked vegetable batons.' },
      { instruction: 'Turn off heat. Stir in whisked sour curd, drizzle raw virgin coconut oil, and scatter fresh curry leaves. Cover pot immediately.', durationSeconds: 60, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Raw coconut oil poured at the very end provides the signature Sadya aroma.' }
    ],
    rating: 4.8, ratingsCount: 92, reviewsCount: 28
  },
  {
    id: 'ind-kerala-puttu-kadala',
    name: 'Kerala Puttu and Kadala Curry',
    nameTe: 'పుట్టు & కడల కర్రీ',
    nameHi: 'पुट्टू और कडाला करी',
    description: 'Cylindrical steamed rice flour and grated coconut towers served with spicy, roasted coconut black chickpea (kadala) curry.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 3, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['puttu', 'kadala-curry', 'kerala', 'breakfast', 'steamed', 'chickpeas'],
    ingredients: [
      { name: 'Coarse Rice Flour for Puttu', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1 cup', isAvailable: false },
      { name: 'Black Chickpeas (Kala Chana - soaked)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Onions, Ginger & Garlic', quantity: '1 onion, 1 tbsp ginger-garlic', isAvailable: true },
      { name: 'Roasted Coconut & Coriander Powder', quantity: '3 tbsp & 1 tbsp', isAvailable: false },
      { name: 'Coconut Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Puttu Maker (Kudam & Kutti)', 'Pressure Cooker'],
    steps: [
      { instruction: 'Pressure cook soaked black chickpeas with 3 cups water and salt for 6 whistles until tender.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Black chickpeas take longer than white chana; soak at least 8 hours.' },
      { instruction: 'Sauté onions, ginger, garlic, tomatoes, and roasted coconut paste in coconut oil. Add cooked chickpeas with broth and simmer for 10 minutes into a rich brown gravy.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Mashing a ladle of chickpeas thickens the gravy naturally.' },
      { instruction: 'For Puttu: Sprinkle water on rice flour and mix with fingers until crumbly and moist (holding shape when squeezed in palm).', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not make dough; it must remain moist like wet beach sand.' },
      { instruction: 'Layer puttu cylindrical mould with 1 tbsp coconut, 4 tbsp moist rice flour, alternating layers. Steam over boiling water for 6-7 minutes. Push out gently and serve with kadala curry.', durationSeconds: 420, isTimed: true, heatLevel: 'high', actionType: 'cook', tips: 'Steady steam escaping from top holes indicates puttu is cooked.' }
    ],
    rating: 4.9, ratingsCount: 105, reviewsCount: 33
  },
  {
    id: 'ind-tamil-chettinad-pepper-mushroom',
    name: 'Chettinad Pepper Mushroom',
    nameTe: 'చెట్టినాడు మిరియాల మష్రూమ్',
    nameHi: 'चेट्टीनाड काली मिर्च मशरूम',
    description: 'Earthy button mushrooms stir-fried in freshly roasted black peppercorns, fennel seeds, shallots, and fragrant curry leaves in cold-pressed sesame oil.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Chettinad', region: 'South Indian', state: 'Tamil Nadu', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'dinner',
    tags: ['mushroom', 'chettinad', 'pepper', 'spicy', 'vegan', 'side-dish'],
    ingredients: [
      { name: 'Fresh Button Mushrooms (quartered)', quantity: '400g', isAvailable: true },
      { name: 'Shallots (Sambar onions - chopped)', quantity: '1 cup', isAvailable: true },
      { name: 'Whole Black Peppercorns (Coarsely crushed)', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Fennel Seeds & Cumin', quantity: '1 tsp each', isAvailable: false },
      { name: 'Ginger Garlic Paste', quantity: '1 tbsp', isAvailable: true },
      { name: 'Curry Leaves & Sesame Oil', quantity: '2 sprigs & 2 tbsp oil', isAvailable: false }
    ],
    equipment: ['Cast Iron Kadai', 'Wooden Spatula'],
    steps: [
      { instruction: 'Heat sesame oil in kadai. Splutter fennel seeds and curry leaves. Sauté shallots and ginger garlic paste until translucent.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sesame oil enhances the earthy flavor of mushrooms.' },
      { instruction: 'Add chopped tomatoes, turmeric, and coriander powder. Sauté for 3 minutes until oil separates.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Tomatoes provide slight tang that balances pepper.' },
      { instruction: 'Add quartered mushrooms and salt. Stir-fry on high flame for 4 minutes. Mushrooms will release their moisture.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Do not add water; mushrooms cook in their own natural water.' },
      { instruction: 'Add freshly crushed black pepper and toss on high heat for 3 minutes until moisture evaporates and mushrooms are glossy and coated.', durationSeconds: 180, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Crush peppercorns freshly for punchy aroma.' }
    ],
    rating: 4.8, ratingsCount: 68, reviewsCount: 19
  },
  {
    id: 'ind-tamil-kothu-parotta',
    name: 'Madurai Kothu Parotta (Egg & Chicken)',
    nameTe: 'మధురై కొత్తు పరోటా',
    nameHi: 'मदुरै कोथू परोटा',
    description: 'Iconic Madurai street food prepared by vigorously mincing flaky layered parotta on a hot griddle with spiced chicken salna, beaten eggs, onions, and curry leaves.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 10, cookTimeMinutes: 15, servings: 2, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Snacks & Street Food',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['kothu-parotta', 'madurai', 'street-food', 'shredded-bread', 'egg', 'spicy'],
    ingredients: [
      { name: 'Layered Malabar Parottas (Shredded into bite-sized pieces)', quantity: '4 parottas', isAvailable: true },
      { name: 'Eggs (beaten)', quantity: '2', isAvailable: true },
      { name: 'Cooked Chicken Gravy (Salna)', quantity: '1 cup', isAvailable: true },
      { name: 'Onions (finely chopped)', quantity: '1 large', isAvailable: true },
      { name: 'Tomatoes & Green Chilies', quantity: '1 tomato & 2 slit chilies', isAvailable: true },
      { name: 'Curry Leaves & Oil', quantity: '2 sprigs & 2 tbsp oil', isAvailable: false }
    ],
    equipment: ['Heavy Flat Tawa', 'Two Metal Spatulas / Dough Cutters'],
    steps: [
      { instruction: 'Tear or cut parottas into small 1-inch ribbons and pieces.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Using day-old parottas gives better texture that absorbs gravy easily.' },
      { instruction: 'Heat oil on wide tawa. Sauté onions, green chilies, and curry leaves for 2 minutes. Add tomatoes, chili powder, and pinch of salt.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'High heat gives authentic street-side wok flavor.' },
      { instruction: 'Push masala to side, pour beaten eggs on tawa, scramble softly, then mix together with the masala. Add shredded parotta pieces.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Do not overcook eggs before adding parotta.' },
      { instruction: 'Pour chicken salna over the parotta. Using two sharp metal spatulas or cups, vigorously chop and shred the parotta rhythmically against the hot tawa for 3-4 minutes until piping hot and shredded.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'stir', tips: 'The rhythmic chopping sound is the hallmark of Madurai street vendors.' }
    ],
    rating: 4.9, ratingsCount: 142, reviewsCount: 41
  },
  {
    id: 'ind-kerala-kadala-curry',
    name: 'Kerala Black Chickpea Kadala Curry',
    nameTe: 'కేరళ కడల కర్రీ',
    nameHi: 'केरल कडाला करी',
    description: 'Black chickpeas slow-cooked in a fragrant roasted coconut gravy with shallots, fennel, coriander, mustard seeds, and curry leaves.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['kadala', 'kerala', 'chickpeas', 'roasted-coconut', 'vegan', 'high-protein'],
    ingredients: [
      { name: 'Black Chickpeas (Soaked overnight)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut (Roasted dark)', quantity: '1 cup', isAvailable: false },
      { name: 'Shallots (sliced)', quantity: '1 cup', isAvailable: true },
      { name: 'Coriander & Chili Powder', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '2 tbsp oil & 2 sprigs', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Pan'],
    steps: [
      { instruction: 'Roast grated coconut with shallots, curry leaves, and fennel on medium flame until deep dark brown. Add coriander and chili powder, roast 30 seconds, then grind to fine oily paste.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Roasting coconut dark gives signature mahogany color and nutty aroma.' },
      { instruction: 'Pressure cook soaked black chickpeas with 3 cups water and salt for 6 whistles until completely soft.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Ensure chickpeas are fork-tender.' },
      { instruction: 'Combine ground roasted coconut paste with cooked chickpeas and their broth in a pot. Simmer for 8 minutes until gravy thickens.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Mash a few chickpeas with back of ladle to thicken.' },
      { instruction: 'Heat coconut oil in small pan, splutter mustard seeds, shallots, dry red chilies, and curry leaves. Pour over curry and serve hot with puttu or appam.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Pairs exceptionally well with steamed puttu or Kerala parotta.' }
    ],
    rating: 4.8, ratingsCount: 88, reviewsCount: 26
  },
  {
    id: 'ind-karnataka-neer-dosa',
    name: 'Mangalorean Neer Dosa',
    nameTe: 'నీర్ దోశ',
    nameHi: 'नीर डोसा',
    description: 'Delicate, lace-like melt-in-mouth rice crepes made without fermentation from a water-thin batter, served with coconut chutney or spicy fish gassi.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 10, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['neer-dosa', 'karnataka', 'mangalorean', 'soft', 'lacy', 'gluten-free'],
    ingredients: [
      { name: 'Raw Rice (Soaked 4 hours)', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1/4 cup', isAvailable: false },
      { name: 'Water', quantity: '3 cups (to make thin batter)', isAvailable: true },
      { name: 'Salt', quantity: '1 tsp', isAvailable: true }
    ],
    equipment: ['Cast Iron or Non-Stick Tawa', 'Mixer Grinder', 'Ladle'],
    steps: [
      { instruction: 'Grind soaked raw rice and grated coconut with 1 cup water into an ultra-smooth paste. Add remaining 2 cups water and salt to achieve milk-thin pouring consistency.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Neer means "water"; batter should be thin like whole milk.' },
      { instruction: 'Heat seasoned tawa on high. Pour a ladleful of thin batter starting from edges towards center (like rava dosa). Do not spread with ladle.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Batter will form tiny holes and bubbles instantly.' },
      { instruction: 'Cover with lid immediately and steam on medium-high flame for 1-1.5 minutes until surface is cooked and edges curl away from tawa.', durationSeconds: 90, isTimed: true, heatLevel: 'high', actionType: 'cook', tips: 'Neer dosa is only cooked on one side; do not flip.' },
      { instruction: 'Gently fold into quarters (triangle) while on tawa and slide onto plate. Do not stack hot dosas directly on top of each other.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Serve with spicy fish gassi or sweet coconut jaggery mixture.' }
    ],
    rating: 4.8, ratingsCount: 94, reviewsCount: 29
  }
];

console.log('Processed ' + rawRecipes.length + ' baseline recipes.');
