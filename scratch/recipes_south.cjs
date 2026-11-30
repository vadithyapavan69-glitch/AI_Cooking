const IMAGES = {
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  rice: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
  curry_chicken: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
  curry_mutton: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  curry_veg: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  dosa: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
  idli: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
  vada: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  fish: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  prawn: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
  roti: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
  snack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  sweet: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
};

const recipes = [
  // 1. Telangana / Hyderabadi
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
      { name: 'Thick Curd (Yogurt)', quantity: '1 cup', isAvailable: true },
      { name: 'Fried Onions (Birista)', quantity: '3 large onions', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '2 tbsp', isAvailable: true },
      { name: 'Shahi Biryani Masala', quantity: '2 tsp', isAvailable: false },
      { name: 'Pure Desi Ghee', quantity: '3 tbsp', isAvailable: true },
      { name: 'Fresh Mint & Coriander leaves', quantity: '1/2 cup each', isAvailable: false }
    ],
    equipment: ['Heavy Bottom Handi', 'Colander', 'Flat Tawa'],
    steps: [
      { instruction: 'Marinate chicken with curd, ginger garlic paste, red chili powder, turmeric, biryani masala, half of fried onions, mint, and salt for 45 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Curd marinades break down muscle fibers to keep the chicken tender and juicy.' },
      { instruction: 'Boil 3 liters of water with whole spices and salt. Add washed basmati rice and cook until 70% done (firm to bite). Drain immediately.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Do not overcook; the rice completes cooking inside the steam seal.' },
      { instruction: 'In a heavy pot, spread marinated chicken evenly at the bottom. Layer the 70% cooked rice on top. Sprinkle fried onions, mint, coriander, saffron milk, and ghee.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Seal tightly with aluminum foil or dough to lock the steam completely.' },
      { instruction: 'Cover with lid, cook on high heat for 5 minutes, then place pot on a hot tawa and cook on lowest flame (dum) for 25 minutes.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Let the pot rest 10 minutes before fluffing gently from the sides with a flat spatula.' }
    ],
    rating: 4.9, ratingsCount: 182, reviewsCount: 46
  },
  {
    id: 'ind-telangana-bagara-rice',
    name: 'Telangana Bagara Rice',
    nameTe: 'తెలంగాణ బగారా అన్నం',
    nameHi: 'तेलंगाना बगारा राइस',
    description: 'Fragrant Telangana celebration rice tempered in pure ghee with whole aromatic spices, mint, coriander, green chilies, and onions, paired with spicy dalcha or chicken curry.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Telangana', region: 'South Indian', state: 'Telangana', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['bagara', 'telangana', 'fragrant-rice', 'ghee', 'spiced'],
    ingredients: [
      { name: 'Basmati or Sona Masoori Rice', quantity: '2 cups', isAvailable: true },
      { name: 'Pure Desi Ghee & Oil', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Whole Garam Masala (Bay leaf, Shahjeera, Cloves, Cardamom)', quantity: '1 tbsp', isAvailable: true },
      { name: 'Onions (Sliced)', quantity: '2 medium', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Fresh Mint & Coriander leaves', quantity: '1/2 cup', isAvailable: false },
      { name: 'Slit Green Chilies', quantity: '4', isAvailable: true }
    ],
    equipment: ['Pressure Cooker or Heavy Pot'],
    steps: [
      { instruction: 'Wash and soak rice in water for 20 minutes, then drain thoroughly.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Soaking ensures long, separate grains.' },
      { instruction: 'Heat ghee and oil in cooker. Splutter shahjeera, bay leaf, cinnamon, cardamom, and cloves until aromatic.', durationSeconds: 45, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Shahjeera is essential for the authentic Hyderabadi/Telangana aroma.' },
      { instruction: 'Add sliced onions and green chilies. Sauté until golden brown. Add ginger garlic paste, mint, and coriander, cooking until raw aroma dissipates.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Browning onions deeply gives Bagara rice its warm golden hue.' },
      { instruction: 'Add soaked rice and gently roast for 1 minute. Pour 3.5 cups water and salt. Pressure cook for 2 whistles on medium flame, or cover and cook until liquid absorbs.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Fluff gently with a fork and serve hot with Dalcha or Chicken Curry.' }
    ],
    rating: 4.8, ratingsCount: 94, reviewsCount: 22
  },
  {
    id: 'ind-hyderabadi-mirchi-ka-salan',
    name: 'Hyderabadi Mirchi Ka Salan',
    nameTe: 'హైదరాబాదీ మిర్చి కా సాలన్',
    nameHi: 'हैदराबादी मिर्ची का सालन',
    description: 'The quintessential accompaniment for biryani: large mild green peppers simmered in a velvety, tangy gravy of roasted sesame, peanuts, dry coconut, and tamarind.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['salan', 'hyderabadi', 'biryani-side', 'peanut', 'sesame', 'tangy'],
    ingredients: [
      { name: 'Bhavnagri or Mild Long Green Chilies', quantity: '8-10', isAvailable: true },
      { name: 'Peanuts (Roasted)', quantity: '3 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds & Grated Dry Coconut', quantity: '2 tbsp each', isAvailable: false },
      { name: 'Tamarind Pulp', quantity: '3 tbsp', isAvailable: true },
      { name: 'Onions (Sliced & fried)', quantity: '2 large', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1 tbsp', isAvailable: true },
      { name: 'Mustard, Cumin, Nigella, & Fenugreek seeds', quantity: '1 tsp total', isAvailable: true }
    ],
    equipment: ['Heavy Pan', 'Mixer Grinder'],
    steps: [
      { instruction: 'Dry roast peanuts, sesame seeds, and dry coconut until fragrant and golden. Blend with fried onions, ginger garlic paste, and water into a fine paste.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Roasting at low temperature prevents sesame seeds from turning bitter.' },
      { instruction: 'Slit green chilies lengthwise, remove seeds if desired. Shallow fry in 2 tbsp hot oil until blisters appear on the skin, then set aside.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Blistering softens the chilies and releases delicious pepper essence.' },
      { instruction: 'In same oil, add mustard seeds, cumin, kalonji, and curry leaves. Pour in the blended paste, turmeric, chili powder, and coriander powder. Sauté until oil separates.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cook the paste slowly until oil droplets float to the top.' },
      { instruction: 'Stir in tamarind pulp, 1.5 cups water, and fried chilies. Simmer covered on low heat for 12 minutes until gravy becomes thick, glossy, and fragrant.', durationSeconds: 720, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'The salan tastes even more spectacular after resting for a few hours.' }
    ],
    rating: 4.8, ratingsCount: 112, reviewsCount: 31
  },
  {
    id: 'ind-telangana-natu-kodi-pulusu',
    name: 'Telangana Natu Kodi Pulusu',
    nameTe: 'తెలంగాణ నాటు కోడి పులుసు',
    nameHi: 'तेलंगाना नाटू कोडी पुलुसु',
    description: 'Rustic Telangana country chicken curry simmered in an earthy, fiery gravy seasoned with stone-ground coriander, roasted poppy seeds, and fresh curry leaves. Best with Sarva Pindi or Garelu.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 40, servings: 4, difficulty: 'Medium',
    cuisine: 'Telangana', region: 'South Indian', state: 'Telangana', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'lunch',
    tags: ['natu-kodi', 'country-chicken', 'telangana', 'spicy-gravy', 'traditional'],
    ingredients: [
      { name: 'Country Chicken (Natu Kodi, cut small)', quantity: '800g', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '3 medium', isAvailable: true },
      { name: 'Ginger Garlic Paste (Fresh)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Spicy Red Chili Powder & Turmeric', quantity: '2.5 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Telangana Garam Masala & Coriander Powder', quantity: '2 tbsp', isAvailable: false },
      { name: 'Gasagasalu (Poppy seeds paste)', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Oil & Curry Leaves', quantity: '3 tbsp & 3 sprigs', isAvailable: true }
    ],
    equipment: ['Pressure Cooker or Heavy Cast Iron Handi'],
    steps: [
      { instruction: 'Marinate country chicken with turmeric, 1 tsp chili powder, ginger garlic paste, and salt for 20 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Country chicken is naturally firmer than broiler and requires longer slow-cooking.' },
      { instruction: 'Heat oil in pressure cooker. Add curry leaves, green chilies, and onions. Sauté until translucent brown.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'A generous amount of onions provides the foundation for the thick pulusu.' },
      { instruction: 'Add marinated chicken and sear on high flame for 6 minutes until chicken shrinks and juices evaporate.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Searing locks in the rustic poultry flavors.' },
      { instruction: 'Add red chili powder, coriander powder, poppy seeds paste, and 2.5 cups water. Pressure cook for 5-6 whistles until chicken is fork tender. Finish with garam masala and fresh coriander.', durationSeconds: 1200, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve steaming hot with Telangana Sarva Pindi or hot rice with ghee.' }
    ],
    rating: 4.9, ratingsCount: 145, reviewsCount: 38
  },
  {
    id: 'ind-hyderabadi-haleem',
    name: 'Hyderabadi Shahi Haleem',
    nameTe: 'హైదరాబాదీ షాహీ హలీమ్',
    nameHi: 'हैदराबादी शाही हलीम',
    description: 'Centuries-old Hyderabadi culinary heritage dish: tender meat slow-cooked for hours with broken wheat, lentils, pure ghee, and warming royal spices until it achieves a silky, comforting texture.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 30, cookTimeMinutes: 90, servings: 6, difficulty: 'Hard',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['haleem', 'hyderabadi', 'shahi', 'ramadan', 'slow-cooked', 'ghee'],
    ingredients: [
      { name: 'Mutton (Boneless & marrow bones)', quantity: '600g', isAvailable: true },
      { name: 'Broken Wheat (Daliya, soaked)', quantity: '1 cup', isAvailable: true },
      { name: 'Mixed Lentils (Chana, Moong, Masoor, Urad)', quantity: '1/2 cup total', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '1/2 cup', isAvailable: true },
      { name: 'Fried Onions (Birista)', quantity: '1 cup', isAvailable: true },
      { name: 'Ginger Garlic Paste & Green Chilies', quantity: '2 tbsp & 4 chilies', isAvailable: true },
      { name: 'Potli Masala & Royal Spices (Rose petals, Kabab chini)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Fried Cashews, Mint, & Lemon wedges', quantity: 'For garnish', isAvailable: false }
    ],
    equipment: ['Heavy Bottom Pot', 'Wooden Masher (Ghotna) or Hand Blender'],
    steps: [
      { instruction: 'Pressure cook mutton with ginger garlic paste, half of the ghee, turmeric, chili powder, and salt with 3 cups water until meltingly tender (8 whistles).', durationSeconds: 1200, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Separate bones and shred the meat completely.' },
      { instruction: 'In another pot, boil soaked broken wheat and mixed lentils with 4 cups water until soft and mushy.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Cook lentils until completely mashed.' },
      { instruction: 'Combine shredded mutton, broth, and cooked wheat-lentil mixture in a heavy pot. Use wooden masher or blender pulses to crush into a cohesive, velvety paste.', durationSeconds: 600, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'Mashing continuously builds the signature silky, stretchy Haleem texture.' },
      { instruction: 'Add remaining ghee, fried onions, mint, and spices. Cook on low heat while stirring continuously for 20 minutes. Garnish with crisp cashews, birista, and lemon juice.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Top with a spoonful of hot ghee just before serving.' }
    ],
    rating: 5.0, ratingsCount: 210, reviewsCount: 64
  },
  {
    id: 'ind-telangana-sarva-pindi',
    name: 'Telangana Sarva Pindi',
    nameTe: 'తెలంగాణ సర్వపిండి',
    nameHi: 'तेलंगाना सर्वपिंडी',
    description: 'Crispy, savory Telangana skillet pancake made with spiced rice flour, soaked chana dal, peanuts, sesame seeds, curry leaves, and green chilies, pressed thin into an iron pan.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 3, difficulty: 'Easy',
    cuisine: 'Telangana', region: 'South Indian', state: 'Telangana', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['sarva-pindi', 'telangana', 'crispy-snack', 'rice-flour', 'healthy'],
    ingredients: [
      { name: 'Rice Flour', quantity: '2 cups', isAvailable: true },
      { name: 'Chana Dal (Soaked for 1 hour)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Raw Peanuts (Coarsely crushed)', quantity: '3 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds', quantity: '2 tbsp', isAvailable: false },
      { name: 'Onion (Finely chopped)', quantity: '1 medium', isAvailable: true },
      { name: 'Green Chilies & Ginger (Minced)', quantity: '2 chilies & 1 inch', isAvailable: true },
      { name: 'Curry Leaves & Coriander', quantity: 'Finely chopped', isAvailable: false },
      { name: 'Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Pan or Kadai with Lid'],
    steps: [
      { instruction: 'In a bowl, mix rice flour, soaked chana dal, crushed peanuts, sesame seeds, onions, chilies, ginger, herbs, chili powder, and salt. Add warm water gradually to form a pliable, soft dough.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not make dough too wet; it should be soft enough to press with fingers.' },
      { instruction: 'Grease a cold cast-iron pan with 1 tbsp oil. Take a large ball of dough and press it thin and evenly across the bottom and sides using fingers.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Make 4-5 small holes in the pressed pancake to pour oil drops for even crisping.' },
      { instruction: 'Pour a few drops of oil into each hole and around the edges. Cover with lid and cook on medium-low flame for 7-8 minutes.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Cooking on low flame makes it golden and crackling crisp.' },
      { instruction: 'Remove lid, cook for another 2 minutes until bottom is golden brown and crisp. Slide onto plate and cool slightly before crunching.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Enjoy with fresh homemade curd or spicy tomato chutney.' }
    ],
    rating: 4.8, ratingsCount: 76, reviewsCount: 19
  },
  {
    id: 'ind-hyderabadi-khatti-dal',
    name: 'Hyderabadi Khatti Dal',
    nameTe: 'హైదరాబాదీ ఖట్టీ దాల్',
    nameHi: 'हैदराबादी खट्टी दाल',
    description: 'Soulful Hyderabadi yellow toor dal simmered with ripe tomatoes, tamarind pulp, green chilies, and garlic, finished with a fragrant crackling tempering of mustard, cumin, and curry leaves.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['khatti-dal', 'hyderabadi', 'tangy', 'tamarind', 'everyday-comfort'],
    ingredients: [
      { name: 'Toor Dal (Pigeon Peas)', quantity: '1 cup', isAvailable: true },
      { name: 'Ripe Tomatoes (Chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Tamarind Paste or Extract', quantity: '2 tbsp', isAvailable: true },
      { name: 'Garlic Cloves (Crushed)', quantity: '6-7 cloves', isAvailable: true },
      { name: 'Green Chilies (Slit)', quantity: '3', isAvailable: true },
      { name: 'Mustard Seeds, Cumin & Dried Red Chilies', quantity: '1 tsp each', isAvailable: true },
      { name: 'Curry Leaves & Coriander', quantity: '2 sprigs', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Tadka Pan'],
    steps: [
      { instruction: 'Pressure cook toor dal with tomatoes, turmeric, green chilies, 1 tsp ginger garlic paste, and 2.5 cups water for 4 whistles until soft. Mash smoothly.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Mashing while hot gives a smooth, consistent base.' },
      { instruction: 'Add tamarind extract, salt, and 1 cup water to mashed dal. Simmer on medium-low flame for 6-8 minutes until raw tamarind taste disappears.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Adjust water to reach pouring dal consistency.' },
      { instruction: 'In a tadka pan, heat 2 tbsp oil or ghee. Add mustard seeds, cumin seeds, dry red chilies, crushed garlic, and curry leaves. Fry until garlic is light golden.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Crushed garlic in tempering provides signature Hyderabadi punch.' },
      { instruction: 'Pour the crackling tadka immediately into the simmering dal and cover with lid to trap the aroma. Garnish with coriander.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Serve with steamed rice, tala hua gosht (fried mutton), or roasted papad.' }
    ],
    rating: 4.8, ratingsCount: 98, reviewsCount: 27
  },
  {
    id: 'ind-hyderabadi-double-ka-meetha',
    name: 'Hyderabadi Double Ka Meetha',
    nameTe: 'హైదరాబాదీ డబుల్ కా మీఠా',
    nameHi: 'हैदराबादी डबल का मीठा',
    description: 'Nawabi dessert made with golden ghee-fried bread slices soaked in saffron and cardamom scented milk syrup, enriched with rabri, almonds, and pistachios.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Hyderabadi', region: 'South Indian', state: 'Telangana', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['double-ka-meetha', 'hyderabadi-dessert', 'royal-sweet', 'shahi-tukda', 'ghee'],
    ingredients: [
      { name: 'White Milk Bread (Crusts removed, sliced)', quantity: '6 slices', isAvailable: true },
      { name: 'Pure Desi Ghee (For frying)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Full Cream Milk', quantity: '3 cups', isAvailable: true },
      { name: 'Sugar', quantity: '3/4 cup', isAvailable: true },
      { name: 'Saffron Strands & Cardamom Powder', quantity: 'A pinch & 1/2 tsp', isAvailable: false },
      { name: 'Khoya / Mawa or Condensed Milk', quantity: '1/4 cup', isAvailable: false },
      { name: 'Silvered Almonds & Pistachios', quantity: '2 tbsp', isAvailable: false }
    ],
    equipment: ['Frying Pan', 'Saucepan'],
    steps: [
      { instruction: 'Air-dry bread slices for 30 minutes so they absorb less ghee. Shallow fry in ghee on medium flame until deep golden and crispy on both sides.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Drying stale bread slightly creates maximum crispness.' },
      { instruction: 'In a saucepan, reduce full cream milk by half with sugar, crushed cardamom, saffron, and crumbled khoya until thick and creamy.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Stir regularly to prevent milk sticking to bottom.' },
      { instruction: 'Arrange crispy fried bread slices in a shallow serving dish. Pour the warm thickened saffron milk evenly over the slices.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Bread will gently drink in the rabri and swell into luscious pillows.' },
      { instruction: 'Garnish generously with toasted almonds, pistachios, and silver vark. Serve warm or chilled.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Refrigerate for 2 hours if you prefer a firm, cold pudding texture.' }
    ],
    rating: 4.9, ratingsCount: 130, reviewsCount: 34
  },

  // 2. Andhra Pradesh
  {
    id: 'ind-andhra-gongura-mutton',
    name: 'Andhra Gongura Mutton Curry',
    nameTe: 'ఆంధ్రా గోంగూర మటన్ కర్రీ',
    nameHi: 'आंध्रा गोंगुरा मटन करी',
    description: 'Iconic spicy and tangy Andhra culinary treasure blending tender bone-in mutton with fresh sorrel leaves (gongura), red chilies, and aromatic spices.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 20, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'lunch',
    tags: ['gongura', 'andhra', 'mutton', 'tangy', 'fiery', 'sorrel'],
    ingredients: [
      { name: 'Mutton (Cut into pieces)', quantity: '600g', isAvailable: true },
      { name: 'Fresh Red Sorrel Leaves (Gongura)', quantity: '3 cups packed', isAvailable: false },
      { name: 'Onions (Chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Andhra Spicy Chili Powder & Turmeric', quantity: '2 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Coriander & Cumin Powder', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Oil & Green Chilies', quantity: '3 tbsp & 4 chilies', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Pan'],
    steps: [
      { instruction: 'Pressure cook mutton with half the ginger garlic paste, turmeric, salt, and 1.5 cups water for 5 whistles until tender.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Retain the mutton broth to cook the gravy.' },
      { instruction: 'Heat 1 tbsp oil in a pan, add washed gongura leaves and green chilies. Sauté on medium flame until leaves wilt completely and turn soft. Cool and grind to a coarse paste.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Red stem gongura gives superior tanginess compared to green stem.' },
      { instruction: 'In a pot, heat remaining oil, sauté onions until light golden. Add ginger garlic paste, chili powder, coriander powder, and cooked mutton. Fry for 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Roast mutton pieces well with the spices.' },
      { instruction: 'Add ground gongura paste and remaining mutton broth. Simmer for 10-12 minutes on low flame until oil surfaces and gravy turns deep olive-brown.', durationSeconds: 660, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with hot steamed rice and a spoonful of cold pressed sesame oil or ghee.' }
    ],
    rating: 4.9, ratingsCount: 168, reviewsCount: 42
  },
  {
    id: 'ind-andhra-royyala-vepudu',
    name: 'Andhra Royyala Vepudu (Prawn Fry)',
    nameTe: 'ఆంధ్రా రొయ్యల వేపుడు',
    nameHi: 'आंध्रा रोय्याला वेपुडू (झींगा फ्राई)',
    description: 'Coastal Andhra delicacy of succulent prawns tossed with caramelized onions, freshly ground black pepper, crushed garlic, and curry leaves in a spicy semi-dry roast.',
    imageUrl: IMAGES.prawn,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish',
    mealType: 'dinner',
    tags: ['royyala-vepudu', 'prawn-roast', 'andhra-coastal', 'spicy-seafood'],
    ingredients: [
      { name: 'Prawns (Cleaned & deveined)', quantity: '400g', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '2 large', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Freshly ground Black Pepper & Red Chili Powder', quantity: '1 tsp & 1.5 tsp', isAvailable: true },
      { name: 'Curry Leaves', quantity: '3 sprigs', isAvailable: false },
      { name: 'Garam Masala & Coriander Leaves', quantity: '1 tsp & 2 tbsp', isAvailable: true },
      { name: 'Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Kadai or Wok'],
    steps: [
      { instruction: 'Marinate prawns with turmeric, 1/2 tsp chili powder, lemon juice, and salt for 10 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not over-marinate prawns in acid to keep them tender.' },
      { instruction: 'Heat 1 tbsp oil in a wide pan, sear prawns on high flame for 2-3 minutes until they curl pink and release water. Drain and reserve prawns.', durationSeconds: 180, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Flash cooking prawns first prevents them from becoming rubbery.' },
      { instruction: 'In same pan, add remaining oil and curry leaves. Sauté onions and green chilies until deep golden brown. Stir in ginger garlic paste and sauté 1 minute.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Dark golden onions create the rich masala coating.' },
      { instruction: 'Add chili powder, coriander powder, black pepper, and seared prawns. Toss on high heat for 3-4 minutes until masala clings tightly to prawns. Finish with garam masala.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Enjoy as an appetizer or alongside Pappu Charu and rice.' }
    ],
    rating: 4.8, ratingsCount: 110, reviewsCount: 33
  },
  {
    id: 'ind-andhra-chepala-pulusu',
    name: 'Nellore Chepala Pulusu',
    nameTe: 'నెల్లూరు చేపల పులుసు',
    nameHi: 'नेल्लूर चेपाला पुलुसु (मछली करी)',
    description: 'Renowned Nellore style fish curry cooked in an earthen clay pot with fresh sea fish, tangy ripe tamarind, fenugreek, and mustard powder. Tastes best the next day.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['chepala-pulusu', 'nellore', 'fish-curry', 'claypot', 'tamarind', 'tangy'],
    ingredients: [
      { name: 'Fresh Fish Steaks (Korameenu or Rohu)', quantity: '600g', isAvailable: true },
      { name: 'Tamarind (Soaked in warm water)', quantity: 'Lemon-sized ball', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Tomatoes (Mashed)', quantity: '2 small', isAvailable: true },
      { name: 'Roasted Fenugreek & Mustard Powder', quantity: '1 tsp', isAvailable: false },
      { name: 'Spicy Red Chili Powder & Turmeric', quantity: '2 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Sesame or Peanut Oil', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Clay Pot (Matti Kunda) or Wide Heavy Pot'],
    steps: [
      { instruction: 'Clean fish slices gently with salt and turmeric water. Extract thick tamarind juice with 2 cups warm water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Earthen clay pots distribute heat evenly and infuse mineral richness.' },
      { instruction: 'Heat oil in clay pot. Splutter mustard seeds, fenugreek seeds, and curry leaves. Add onions and green chilies, sautéing until translucent.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not burn fenugreek seeds or they will impart bitterness.' },
      { instruction: 'Add tomatoes, turmeric, and chili powder. Cook until oil separates. Pour in tamarind extract, 1 cup water, and salt. Bring to rolling boil.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Let tamarind broth boil vigorously before adding delicate fish.' },
      { instruction: 'Slide fish pieces gently into boiling gravy. Cover and cook on medium flame for 12 minutes without stirring with spoon (swirl pot with handles). Sprinkle fenugreek-mustard powder and rest.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Rest for at least 4 hours so fish absorbs full sourness and spice.' }
    ],
    rating: 4.9, ratingsCount: 154, reviewsCount: 41
  },
  {
    id: 'ind-andhra-pesarattu-upma',
    name: 'Andhra MLA Pesarattu with Upma',
    nameTe: 'ఆంధ్రా ఎంఎల్ఏ పెసరట్టు ఉప్మా',
    nameHi: 'आंध्रा पेसरट्टू उपमा',
    description: 'Wholesome protein-packed whole green gram crepes stuffed with buttery semolina upma, finely chopped ginger, cumin, and onions, served with spicy ginger chutney (Allam Pachadi).',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['pesarattu', 'upma', 'andhra-breakfast', 'protein-rich', 'green-gram', 'allam-pachadi'],
    ingredients: [
      { name: 'Whole Green Gram (Moong Dal, soaked 6 hrs)', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Ginger & Green Chilies', quantity: '2 inch & 3 chilies', isAvailable: true },
      { name: 'Cumin Seeds', quantity: '1 tbsp', isAvailable: true },
      { name: 'Cooked Semolina Upma', quantity: '1.5 cups', isAvailable: true },
      { name: 'Finely chopped Onions & Coriander', quantity: '1 cup', isAvailable: true },
      { name: 'Ghee or Oil for roasting', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Dosa Tawa', 'Mixer Grinder', 'Flat Spatula'],
    steps: [
      { instruction: 'Grind soaked green gram with ginger, green chilies, cumin seeds, salt, and minimal water into a smooth batter of dosa pouring consistency.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Pesarattu batter needs no fermentation; you can cook immediately.' },
      { instruction: 'Heat cast iron tawa until water droplets sizzle and evaporate instantly. Pour a ladle of batter and spread into a thin circle.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Cast iron imparts crisp edges and rustic texture.' },
      { instruction: 'Drizzle 1 tsp ghee or oil around edges. Sprinkle chopped onions, ginger, and cumin seeds on top, pressing lightly with spatula.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Pressing onions firmly ensures they caramelize in the ghee.' },
      { instruction: 'When base turns golden and crisp, place 2 spoonfuls of warm soft upma in center. Fold over and serve piping hot with Allam Pachadi.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'serve', tips: 'Allam (ginger) chutney is the signature pairing that elevates Pesarattu.' }
    ],
    rating: 4.8, ratingsCount: 135, reviewsCount: 30
  },
  {
    id: 'ind-andhra-gutti-vankaya',
    name: 'Andhra Gutti Vankaya Kura',
    nameTe: 'గుత్తి వంకాయ కూర',
    nameHi: 'गुत्ती वंकाया कूरा (भरवां बैंगन)',
    description: 'Tender baby eggplants stuffed with a roasted paste of peanuts, sesame, desiccated coconut, coriander, and spices, simmered in a luscious tamarind-infused gravy.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['gutti-vankaya', 'stuffed-brinjal', 'andhra', 'peanut-sesame', 'traditional'],
    ingredients: [
      { name: 'Small Purple Brinjals (Slit + shape intact)', quantity: '8-10', isAvailable: true },
      { name: 'Roasted Peanuts & White Sesame', quantity: '3 tbsp & 2 tbsp', isAvailable: true },
      { name: 'Dry Coconut (Grated)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Coriander & Cumin Seeds', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Onion (Chopped) & Ginger Garlic Paste', quantity: '1 large & 1 tbsp', isAvailable: true },
      { name: 'Tamarind Pulp', quantity: '2 tbsp', isAvailable: true },
      { name: 'Oil', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadai with tight lid'],
    steps: [
      { instruction: 'Dry roast peanuts, sesame seeds, coriander, cumin, dry coconut, and dried red chilies. Blend with onions, ginger garlic paste, salt, and little water into thick masala paste.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Keep the paste thick so it stays inside the slit eggplants.' },
      { instruction: 'Slit brinjals into four quarters from base keeping stems intact. Soak in salted water for 5 minutes, dry, and stuff generously with the ground masala.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Salt water prevents eggplants from turning dark and bitter.' },
      { instruction: 'Heat oil in kadai. Place stuffed eggplants and fry gently on medium flame for 5 minutes, turning occasionally until skin wrinkles.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Frying in oil seals the stuffing inside.' },
      { instruction: 'Add remaining masala paste, tamarind pulp, and 1 cup water. Cover and simmer on low heat for 15 minutes until brinjals are melt-in-mouth tender and oil floats on top.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Pairs exceptionally well with Bagara rice or hot jowar roti.' }
    ],
    rating: 4.8, ratingsCount: 122, reviewsCount: 35
  },
  {
    id: 'ind-andhra-pappu-charu',
    name: 'Andhra Pappu Charu',
    nameTe: 'ఆంధ్రా పప్పు చారు',
    nameHi: 'आंध्रा पप्पू चारू',
    description: 'Comforting Andhra staple dal stew cooked with toor dal, drumsticks, shallots, ripe tomatoes, tamarind, and a touch of jaggery, finished with a sizzling mustard-curry leaf tempering.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['pappu-charu', 'andhra-dal', 'drumstick', 'tamarind', 'home-comfort'],
    ingredients: [
      { name: 'Toor Dal (Cooked & mashed)', quantity: '1 cup', isAvailable: true },
      { name: 'Drumsticks (Cut into 2-inch pieces)', quantity: '2 sticks', isAvailable: true },
      { name: 'Shallots (Small onions) & Tomatoes', quantity: '8 shallots & 2 tomatoes', isAvailable: true },
      { name: 'Tamarind Juice', quantity: '3 tbsp', isAvailable: true },
      { name: 'Sambar/Rasam Powder & Turmeric', quantity: '1 tbsp & 1/2 tsp', isAvailable: true },
      { name: 'Jaggery', quantity: '1 tsp', isAvailable: true },
      { name: 'Ghee or Oil for tempering', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Deep Pot', 'Tadka Pan'],
    steps: [
      { instruction: 'In a deep pot, boil drumstick pieces, shallots, tomatoes, and green chilies with 2 cups water, turmeric, and salt until drumsticks are tender.', durationSeconds: 480, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Cooking drumsticks in broth infuses authentic regional sweetness.' },
      { instruction: 'Add mashed toor dal, tamarind juice, sambar powder, jaggery, and 2 cups water. Mix thoroughly.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'A hint of jaggery balances the tartness of tamarind perfectly.' },
      { instruction: 'Bring to a vigorous rolling boil and simmer on medium flame for 10 minutes until aromatic froth settles.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Pappu charu should be light and soupy, not thick like sambar.' },
      { instruction: 'Heat ghee in tadka pan, crackle mustard seeds, cumin, dried red chilies, crushed garlic, and curry leaves. Pour over boiling charu and cover.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Serve with steamed rice, potato fry, and crispy appalam.' }
    ],
    rating: 4.8, ratingsCount: 89, reviewsCount: 21
  },
  {
    id: 'ind-andhra-tomato-rasam',
    name: 'Andhra Miriyala Tomato Rasam',
    nameTe: 'ఆంధ్రా మిరియాల టొమాటో రసం',
    nameHi: 'आंध्रा काली मिर्च टमाटर रसम',
    description: 'Invigorating and digestive broth brewed from ripe tomatoes, crushed black peppercorns, cumin, garlic, tamarind, and fresh coriander leaves.',
    imageUrl: IMAGES.soup,
    prepTimeMinutes: 10, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['rasam', 'pepper-rasam', 'andhra', 'digestive', 'immunity', 'soup'],
    ingredients: [
      { name: 'Ripe Juicy Tomatoes (Crushed)', quantity: '3 large', isAvailable: true },
      { name: 'Black Peppercorns & Cumin Seeds (Crushed)', quantity: '1.5 tsp each', isAvailable: true },
      { name: 'Garlic Cloves (Crushed with peel)', quantity: '6 cloves', isAvailable: true },
      { name: 'Tamarind Water', quantity: '2 tbsp', isAvailable: true },
      { name: 'Turmeric & Asafoetida (Hing)', quantity: '1/4 tsp each', isAvailable: true },
      { name: 'Ghee & Mustard Seeds', quantity: '1.5 tbsp & 1 tsp', isAvailable: true },
      { name: 'Fresh Coriander (Leaves & Stems)', quantity: '1/2 cup', isAvailable: false }
    ],
    equipment: ['Saucepan or Eeya Chombu (Tin vessel)'],
    steps: [
      { instruction: 'In a pot, combine crushed tomatoes, tamarind water, crushed pepper-cumin-garlic powder, turmeric, hing, salt, and 3 cups water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Bruising garlic with skin on releases intense aromatic oils.' },
      { instruction: 'Bring to a boil on medium heat and cook for 8 minutes until raw smell disappears and tomatoes soften completely.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not boil vigorously after froth appears.' },
      { instruction: 'In small pan, heat ghee, splutter mustard seeds, dry red chili, and curry leaves. Pour into simmering rasam.', durationSeconds: 45, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Tempering in pure desi ghee enhances the medicinal aroma.' },
      { instruction: 'Turn off heat the moment frothy bubbles cover the surface. Stir in chopped coriander stems and cover immediately.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Sip hot from a tumbler on a rainy evening or pour over rice.' }
    ],
    rating: 4.8, ratingsCount: 95, reviewsCount: 24
  },
  {
    id: 'ind-andhra-ulava-charu',
    name: 'Andhra Ulava Charu (Horsegram Soup)',
    nameTe: 'ఆంధ్రా ఉలవ చారు',
    nameHi: 'आंध्रा उलवा चारू (कुल्थी सूप)',
    description: 'Traditional slow-reduced nutrient-dense broth extracted from brown horsegram lentils, seasoned with tamarind, caramelized onions, and fresh cream/butter.',
    imageUrl: IMAGES.soup,
    prepTimeMinutes: 20, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Andhra', region: 'South Indian', state: 'Andhra Pradesh', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['ulava-charu', 'horsegram', 'andhra-heritage', 'protein', 'creamy'],
    ingredients: [
      { name: 'Horsegram (Ulavalu, soaked overnight)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Tamarind Pulp', quantity: '3 tbsp', isAvailable: true },
      { name: 'Onions (Thinly sliced)', quantity: '1 large', isAvailable: true },
      { name: 'Red Chili Powder & Cumin-Coriander powder', quantity: '1.5 tsp & 1 tbsp', isAvailable: true },
      { name: 'Ghee or Fresh Butter (Vennapoosa)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Curry leaves & Mustard seeds', quantity: 'For tempering', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Heavy Bottom Pot'],
    steps: [
      { instruction: 'Pressure cook soaked horsegram with 5 cups water for 8 whistles until soft. Strain and collect the dark brown concentrated broth.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'The boiled horsegram can be tempered as a dry guggillu snack.' },
      { instruction: 'In a pot, boil the horsegram broth with tamarind pulp, chili powder, coriander powder, and salt. Reduce by 30% on medium flame.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Slow reduction deepens the earthy chocolate-brown color.' },
      { instruction: 'Heat ghee in a pan, fry sliced onions until deep brown. Add mustard seeds and curry leaves. Pour into reducing broth.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Caramelized onions provide rich rustic sweetness.' },
      { instruction: 'Simmer for 5 more minutes until glossy and slightly thickened. Serve steaming hot with rice and a dollop of fresh white butter (Vennapoosa).', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'A royal banquet dish in coastal Andhra.' }
    ],
    rating: 4.9, ratingsCount: 110, reviewsCount: 29
  },

  // 3. Tamil Nadu
  {
    id: 'ind-chettinad-pepper-chicken',
    name: 'Chettinad Pepper Chicken Fry',
    nameTe: 'చెట్టినాడు పెప్పర్ చికెన్',
    nameHi: 'चेट्टीनाड पेप्पर चिकन फ्राई',
    description: 'Fiery and aromatic dry roast chicken prepared with stone-ground Tellicherry black peppercorns, fennel seeds, star anise, kalpasi (black stone flower), and shallots.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chettinad', 'pepper-chicken', 'tamil-nadu', 'spicy-roast', 'kalpasi'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '600g', isAvailable: true },
      { name: 'Black Peppercorns (Whole)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Fennel Seeds (Saunf) & Cumin', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Shallots (Sambar onions, sliced)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Kalpasi (Stone flower) & Star Anise', quantity: '1 small piece each', isAvailable: false },
      { name: 'Curry Leaves', quantity: '3 sprigs', isAvailable: false },
      { name: 'Sesame (Gingelly) Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Kadai', 'Spice Grinder'],
    steps: [
      { instruction: 'Dry roast black peppercorns, fennel seeds, cumin seeds, and kalpasi in a pan for 2 minutes. Coarsely grind into fresh Chettinad masala powder.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'prep', tips: 'Kalpasi gives authentic Chettinad restaurant aroma.' },
      { instruction: 'Heat gingelly oil in iron kadai. Add cinnamon, star anise, and curry leaves. Sauté shallots until deep golden brown.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Shallots provide natural sweetness balancing the fiery pepper.' },
      { instruction: 'Add ginger garlic paste and chicken pieces. Sear on high flame for 5 minutes until chicken turns white on outside.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Searing retains juices inside the meat.' },
      { instruction: 'Stir in ground pepper masala, turmeric, and salt with 1/2 cup water. Cover and cook on medium flame for 12 minutes until chicken is tender and masala clings dry to each piece.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Garnish with plenty of crisp fried curry leaves.' }
    ],
    rating: 4.9, ratingsCount: 175, reviewsCount: 45
  },
  {
    id: 'ind-tamil-classic-masala-dosa',
    name: 'Madras Crispy Masala Dosa',
    nameTe: 'మద్రాస్ మసాలా దోశ',
    nameHi: 'मद्रास क्रिस्पी मसाला डोसा',
    description: 'Golden, paper-crisp fermented rice and urad dal crepe smeared with spicy red chili chutney, wrapped around spiced potato onion masala, served with coconut chutney and hot sambar.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['masala-dosa', 'tamil-nadu', 'madras', 'breakfast', 'crispy', 'potato-masala'],
    ingredients: [
      { name: 'Fermented Dosa Batter', quantity: '4 cups', isAvailable: true },
      { name: 'Potatoes (Boiled & crumbled)', quantity: '4 medium', isAvailable: true },
      { name: 'Onions (Thinly sliced)', quantity: '2 medium', isAvailable: true },
      { name: 'Mustard Seeds & Urad Dal', quantity: '1 tsp each', isAvailable: true },
      { name: 'Green Chilies & Ginger (Minced)', quantity: '2 chilies & 1 inch', isAvailable: true },
      { name: 'Red Chili-Garlic Chutney', quantity: '3 tbsp', isAvailable: false },
      { name: 'Pure Desi Ghee or Sesame Oil', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Dosa Tawa', 'Ladle', 'Flat Spatula'],
    steps: [
      { instruction: 'For potato filling: Heat 1 tbsp oil, splutter mustard seeds, urad dal, curry leaves, ginger, and green chilies. Sauté onions until soft. Add boiled crumbled potatoes, turmeric, salt, and splash of water. Mash lightly.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Keep potato filling soft and moist so it spreads easily.' },
      { instruction: 'Heat seasoned cast iron tawa until water sizzles. Pour a ladleful of batter in center and swirl outward in concentric circles to form a thin crepe.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Wipe tawa with an oiled onion half between dosas for perfect release.' },
      { instruction: 'Drizzle generous spoonful of ghee around edges and in center. Spread 1 tsp red chili garlic paste over the surface. Cook until bottom turns deep mahogany crisp.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Ghee caramelizes the fermented sugars creating supreme crunch.' },
      { instruction: 'Place a portion of potato masala in center, fold edges over into a cylinder or triangle, and slide onto plate. Serve instantly with sambar and coconut chutney.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Dosa must be eaten immediately while steaming and crackling.' }
    ],
    rating: 4.9, ratingsCount: 220, reviewsCount: 58
  },
  {
    id: 'ind-tamil-kanchipuram-idli',
    name: 'Kanchipuram Temple Idli',
    nameTe: 'కాంచీపురం ఇడ్లీ',
    nameHi: 'कांचीपुरम इडली',
    description: 'Heritage temple steamed rice cakes seasoned with black pepper, cumin, dry ginger (sukku), curry leaves, and ghee, steamed traditionally in bamboo baskets lined with banana leaves.',
    imageUrl: IMAGES.idli,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['kanchipuram-idli', 'temple-food', 'tamil-nadu', 'steamed', 'spiced'],
    ingredients: [
      { name: 'Raw Rice & Boiled Rice', quantity: '1 cup each', isAvailable: true },
      { name: 'Whole Urad Dal', quantity: '1 cup', isAvailable: true },
      { name: 'Black Peppercorns & Cumin (Coarsely crushed)', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Dry Ginger Powder (Sukku) & Hing', quantity: '1/2 tsp & 1/4 tsp', isAvailable: false },
      { name: 'Ghee & Cashew halves', quantity: '3 tbsp & 15 cashews', isAvailable: true },
      { name: 'Curry Leaves', quantity: '2 sprigs chopped', isAvailable: false }
    ],
    equipment: ['Idli Steamer or Tumblers lined with banana leaf'],
    steps: [
      { instruction: 'Grind soaked rice and urad dal coarsely (slightly grainier than normal idli batter). Ferment overnight for 10 hours.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Coarse texture gives Kanchipuram idli its distinct toothsome bite.' },
      { instruction: 'Heat ghee in a pan, fry cashews until golden. Add crushed black pepper, cumin seeds, curry leaves, sukku powder, and hing. Turn off heat.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Frying spices in ghee blooms their temple fragrance.' },
      { instruction: 'Fold the ghee tempering and salt into the fermented batter. Grease idli molds or small stainless steel tumblers with ghee.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Line molds with banana leaf strips for authentic temple aroma.' },
      { instruction: 'Pour batter into molds and steam on high flame for 15-18 minutes until a toothpick inserted comes out clean. Rest 3 minutes before unmolding.', durationSeconds: 960, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Serve with spicy coconut chutney or idli podi with sesame oil.' }
    ],
    rating: 4.8, ratingsCount: 92, reviewsCount: 23
  },
  {
    id: 'ind-tamil-medu-vada-sambar',
    name: 'Crispy Medu Vada with Tiffin Sambar',
    nameTe: 'మేదు వడ మరియు సాంబారు',
    nameHi: 'मेदु वड़ा और सांभर',
    description: 'Golden doughnut-shaped fritters with a crackling crisp exterior and fluffy, cloud-like center, spiced with peppercorns, ginger, and curry leaves, dunked in piping hot tiffin sambar.',
    imageUrl: IMAGES.vada,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['medu-vada', 'sambar-vada', 'tiffin', 'crispy', 'golden'],
    ingredients: [
      { name: 'Whole White Urad Dal (Soaked 2 hours)', quantity: '2 cups', isAvailable: true },
      { name: 'Green Chilies & Ginger (Finely chopped)', quantity: '2 chilies & 1 inch', isAvailable: true },
      { name: 'Whole Black Peppercorns & Cumin', quantity: '1 tsp each', isAvailable: true },
      { name: 'Curry Leaves & Fresh Coconut Bits', quantity: '2 tbsp each', isAvailable: false },
      { name: 'Oil (For deep frying)', quantity: '3 cups', isAvailable: true },
      { name: 'Fresh Hot Tiffin Sambar', quantity: '3 cups', isAvailable: true }
    ],
    equipment: ['Wet Grinder or Heavy Mixer', 'Deep Frying Kadai'],
    steps: [
      { instruction: 'Grind soaked urad dal with minimal drops of ice water into a thick, fluffy, aerated batter. Beat with hand for 3 minutes until light.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Batter is ready when a small drop floats in a bowl of water.' },
      { instruction: 'Fold in green chilies, ginger, black peppercorns, cumin seeds, coconut bits, curry leaves, and salt just before frying.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Adding salt early can release moisture and make batter watery.' },
      { instruction: 'Wet palms with water, take a lemon-sized ball of batter, flatten on fingers, make a hole in center with thumb, and slide gently into hot oil.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Hot oil around 180°C ensures crispy crust without soaking oil.' },
      { instruction: 'Deep fry on medium flame for 4-5 minutes, turning occasionally until golden brown and crackling. Drain and serve hot with sambar.', durationSeconds: 270, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Dunk vadas in warm water for 10 seconds before putting in sambar for ultimate Sambar Vada.' }
    ],
    rating: 4.9, ratingsCount: 164, reviewsCount: 44
  },
  {
    id: 'ind-tamil-ven-pongal',
    name: 'Ghee Ven Pongal',
    nameTe: 'నెయ్యి వెన్ పొంగల్',
    nameHi: 'घी वेन पोंगल',
    description: 'Silky, comforting porridge of rice and split yellow moong dal cooked to buttery softness, lavishly tempered in pure ghee with whole black peppercorns, cumin, ginger, and golden cashews.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['ven-pongal', 'tamil-nadu', 'comfort-food', 'ghee', 'moong-dal', 'cashews'],
    ingredients: [
      { name: 'Raw Rice (Sona Masoori or Ponni)', quantity: '1 cup', isAvailable: true },
      { name: 'Yellow Moong Dal (Split)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '4 tbsp', isAvailable: true },
      { name: 'Cashew nuts (Split)', quantity: '15 nuts', isAvailable: true },
      { name: 'Black Peppercorns & Cumin Seeds', quantity: '1 tsp & 1.5 tsp', isAvailable: true },
      { name: 'Fresh Ginger (Finely minced) & Hing', quantity: '1.5 tbsp & 1/4 tsp', isAvailable: true },
      { name: 'Curry Leaves', quantity: '2 sprigs', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Tadka Pan'],
    steps: [
      { instruction: 'Dry roast moong dal in a pan on medium-low flame for 3 minutes until aromatic but not browned. Wash with rice.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Light roasting gives nutty fragrance and prevents sticky texture.' },
      { instruction: 'In pressure cooker, combine washed rice and dal with 4.5 cups water and salt. Pressure cook for 4-5 whistles until very soft and mushy.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Higher water ratio gives signature melt-in-mouth creamy consistency.' },
      { instruction: 'Heat generous ghee in tadka pan. Add cashews and fry to golden perfection. Add black peppercorns, cumin seeds, minced ginger, hing, and curry leaves. Sauté 30 seconds.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not skimp on ghee; it defines the soul of Pongal.' },
      { instruction: 'Pour the sizzling ghee tempering over the mashed hot rice-dal mixture. Mix gently and serve hot with coconut chutney and tangy gotsu.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Serve immediately before ghee solidifies.' }
    ],
    rating: 4.9, ratingsCount: 142, reviewsCount: 37
  },
  {
    id: 'ind-chettinad-meen-kozhambu',
    name: 'Chettinad Meen Kozhambu (Fish Curry)',
    nameTe: 'చెట్టినాడు చేపల పులుసు',
    nameHi: 'चेट्टीनाड मीन कोलंबू (मछली करी)',
    description: 'Fiery, tangy Tamil fish curry prepared with shallots, garlic, freshly ground Chettinad spices, tomatoes, and tamarind extract cooked in cold-pressed sesame oil.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['chettinad-fish', 'meen-kozhambu', 'tamil-seafood', 'sesame-oil', 'tamarind'],
    ingredients: [
      { name: 'Fish Slices (Seer fish / Vanjaram or Sankara)', quantity: '500g', isAvailable: true },
      { name: 'Shallots (Small onions, halved)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Garlic Cloves (Whole peeled)', quantity: '15 cloves', isAvailable: true },
      { name: 'Tomatoes (Finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Tamarind Pulp', quantity: '3 tbsp', isAvailable: true },
      { name: 'Kozhambu Chili Powder & Coriander Powder', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Vadagam (Tamil sun-dried seasoning) or Mustard & Fenugreek', quantity: '1 tbsp', isAvailable: false },
      { name: 'Gingelly (Sesame) Oil', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Clay Pot (Manpaanai) or Heavy Kadai'],
    steps: [
      { instruction: 'Soak tamarind in 2.5 cups warm water, squeeze, and strain into a bowl. Stir in kozhambu chili powder, coriander powder, turmeric, and salt to form curry liquid.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Mixing spices into tamarind water beforehand prevents burning in oil.' },
      { instruction: 'Heat gingelly oil in clay pot. Splutter mustard seeds, fenugreek, and vadagam. Add shallots, garlic cloves, and curry leaves, frying until golden.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Whole garlic cloves cooked in sesame oil become soft like butter.' },
      { instruction: 'Add tomatoes and cook until pulpy. Pour the prepared tamarind spice liquid. Boil vigorously for 10 minutes until oil separates on the surface.', durationSeconds: 600, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Gravy must reduce slightly before adding fish.' },
      { instruction: 'Carefully slide fish steaks into bubbling gravy. Simmer gently on low flame for 7-8 minutes. Turn off heat and let curry rest for flavors to penetrate.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Divine when eaten with hot steamed ponni rice.' }
    ],
    rating: 4.9, ratingsCount: 138, reviewsCount: 39
  },
  {
    id: 'ind-tamil-tirunelveli-halwa',
    name: 'Tirunelveli Wheat Halwa',
    nameTe: 'తిరునెల్వేలి గోధుమ హల్వా',
    nameHi: 'तिरुनेलवेली व्हीट हलवा',
    description: 'Iconic glossy, gelatinous Tamil Nadu delicacy prepared from fermented whole wheat milk slow-cooked with caramelized sugar, pure ghee, and roasted cashews.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 30, cookTimeMinutes: 50, servings: 6, difficulty: 'Hard',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['tirunelveli-halwa', 'wheat-halwa', 'tamil-sweet', 'thamirabarani', 'pure-ghee'],
    ingredients: [
      { name: 'Whole Wheat Berries (Soaked 12 hrs, ground & milk strained)', quantity: '1.5 cups milk extract', isAvailable: true },
      { name: 'Sugar', quantity: '2 cups', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '1 cup', isAvailable: true },
      { name: 'Cashews (Fried in ghee)', quantity: '20 cashews', isAvailable: true },
      { name: 'Cardamom Powder', quantity: '1/2 tsp', isAvailable: false }
    ],
    equipment: ['Heavy Cast Iron or Brass Kadai (Uruli)', 'Flat Wooden Spatula'],
    steps: [
      { instruction: 'Soak whole wheat overnight. Grind with water and strain through a fine muslin cloth to extract wheat milk. Let milk rest for 30 minutes, discard clear top water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Wheat milk is the starch base that creates the signature translucent gloss.' },
      { instruction: 'In a heavy brass pan, caramelize 2 tbsp sugar with 1 tbsp water until deep amber-brown. Pour 1.5 cups water and remaining sugar, dissolving into syrup.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Caramelized sugar gives the classic dark mahogany hue without food color.' },
      { instruction: 'Lower flame and pour wheat milk into syrup, stirring continuously without pause to avoid lumps. As it thickens into jelly, start adding ghee spoonful by spoonful.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Constant stirring requires patience and arm strength.' },
      { instruction: 'Continue stirring for 25 minutes while adding remaining ghee until mixture leaves sides of pan and ghee oozes out. Fold in cashews and cardamom. Pour onto greased tray.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Enjoy warm when it melts instantly on your tongue.' }
    ],
    rating: 5.0, ratingsCount: 195, reviewsCount: 52
  },
  {
    id: 'ind-tamil-lemon-rice',
    name: 'Elumichai Sadam (Tamil Lemon Rice)',
    nameTe: 'నిమ్మకాయ పులిహోర / ఎలుమిచ్చై అన్నం',
    nameHi: 'लेमन राइस (नींबू भात)',
    description: 'Refreshing, tangy, and crunchy rice dish flavored with freshly squeezed lemon juice, turmeric, crunchy roasted peanuts, chana dal, mustard, and green chilies.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 10, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Tamil Nadu', region: 'South Indian', state: 'Tamil Nadu', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['lemon-rice', 'elumichai-sadam', 'tiffin', 'travel-food', 'tangy', 'peanuts'],
    ingredients: [
      { name: 'Cooked White Rice (Cooled & fluffed)', quantity: '3 cups', isAvailable: true },
      { name: 'Fresh Lemon Juice', quantity: '3 tbsp', isAvailable: true },
      { name: 'Raw Peanuts', quantity: '3 tbsp', isAvailable: true },
      { name: 'Chana Dal & Urad Dal', quantity: '1 tsp each', isAvailable: true },
      { name: 'Mustard Seeds & Hing', quantity: '1 tsp & 1/4 tsp', isAvailable: true },
      { name: 'Turmeric Powder & Green Chilies (Slit)', quantity: '1/2 tsp & 3 chilies', isAvailable: true },
      { name: 'Sesame (Gingelly) Oil', quantity: '2 tbsp', isAvailable: true },
      { name: 'Curry Leaves', quantity: '2 sprigs', isAvailable: false }
    ],
    equipment: ['Pan or Kadai'],
    steps: [
      { instruction: 'Spread cooked rice on a wide plate, drizzle 1 tsp sesame oil, and let cool completely so grains stay separate.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Warm rice will break when tossed with tempering.' },
      { instruction: 'Heat sesame oil in pan. Fry raw peanuts on low flame until crunchy and golden. Add mustard seeds, chana dal, urad dal, dried red chili, and curry leaves.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Frying lentils slowly gives delightful crunch.' },
      { instruction: 'Add slit green chilies, grated ginger, turmeric powder, and hing. Sauté 30 seconds, then turn off heat. Stir in fresh lemon juice and salt.', durationSeconds: 45, isTimed: true, heatLevel: 'off', actionType: 'fry', tips: 'Never heat lemon juice over fire or it will turn bitter.' },
      { instruction: 'Pour the fragrant yellow tempering over cooled rice and toss gently with a flat spatula until evenly colored. Rest 15 minutes before serving.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Classic travel tiffin, ideal with potato chips or coconut thogayal.' }
    ],
    rating: 4.8, ratingsCount: 115, reviewsCount: 28
  },

  // 4. Karnataka
  {
    id: 'ind-karnataka-bisi-bele-bath',
    name: 'Karnataka Bisi Bele Bath',
    nameTe: 'బిసి బేలే బాత్',
    nameHi: 'बिसी बेले भात',
    description: 'Wholesome one-pot Karnataka royal dish: rice, toor dal, and fresh country vegetables slow-cooked with tamarind, jaggery, pure ghee, and freshly roasted Bisi Bele Bath spice powder.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['bisi-bele-bath', 'karnataka', 'mysore', 'one-pot', 'ghee-rice', 'healthy'],
    ingredients: [
      { name: 'Sona Masoori Rice', quantity: '1 cup', isAvailable: true },
      { name: 'Toor Dal (Pigeon Peas)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Mixed Vegetables (Carrots, Beans, Peas, Shallots)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Bisi Bele Bath Masala Powder', quantity: '3 tbsp', isAvailable: false },
      { name: 'Tamarind Pulp & Jaggery', quantity: '2 tbsp & 1 tbsp', isAvailable: true },
      { name: 'Pure Desi Ghee & Cashews', quantity: '3 tbsp & 15 cashews', isAvailable: true },
      { name: 'Khara Boondi (For topping)', quantity: '1/2 cup', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Heavy Pot'],
    steps: [
      { instruction: 'Pressure cook rice, toor dal, and a pinch of turmeric with 4 cups water for 4 whistles until very soft and mashable.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Soft rice and dal blend harmoniously with the vegetables.' },
      { instruction: 'In a pot, boil mixed vegetables and shallots in 1.5 cups water with tamarind juice, turmeric, and salt until fork tender.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook vegetables; they should retain color and texture.' },
      { instruction: 'Dissolve Bisi Bele Bath powder in 1/2 cup warm water to prevent lumps, then pour into boiling vegetables along with jaggery. Simmer for 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Authentic powder uses marathi moggu (kapok buds) and desiccated coconut.' },
      { instruction: 'Fold in mashed rice-dal mixture, adding hot water to maintain semi-liquid porridge consistency. Simmer 5 minutes. Top with ghee-fried cashews, mustard seeds, and crisp boondi.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Bisi Bele Bath literally means "Hot Lentil Rice". Serve piping hot with potato chips.' }
    ],
    rating: 4.9, ratingsCount: 156, reviewsCount: 41
  },
  {
    id: 'ind-karnataka-mysore-masala-dosa',
    name: 'Mysore Masala Dosa',
    nameTe: 'మైసూర్ మసాలా దోశ',
    nameHi: 'मैसूर मसाला डोसा',
    description: 'Legendary thick and crisp golden red dosa with a soft spongy interior, smeared with spicy garlic-byadagi chili chutney, stuffed with mashed potato palya, and fried in pure butter.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 20, cookTimeMinutes: 15, servings: 4, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['mysore-masala-dosa', 'karnataka', 'butter-dosa', 'red-chutney', 'byadagi'],
    ingredients: [
      { name: 'Fermented Dosa Batter (With poha & chana dal)', quantity: '4 cups', isAvailable: true },
      { name: 'Mysore Red Chutney (Byadagi chilies, garlic, roasted gram)', quantity: '4 tbsp', isAvailable: false },
      { name: 'Potato Palya (Mashed potatoes with onions, mustard, green chilies)', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh White Butter (Makkana) or Ghee', quantity: '4 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Ladle', 'Spatula'],
    steps: [
      { instruction: 'Grind roasted chana dal, soaked Byadagi chilies, garlic cloves, cumin, tamarind, and salt into a thick, vibrant red Mysore chutney paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Byadagi chilies provide brilliant ruby-red color with mild, sweet heat.' },
      { instruction: 'Heat cast iron tawa until very hot. Pour a generous ladle of batter and spread slightly thicker than regular dosa.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Mysore dosa is crisp on the outside while staying spongy on the inside.' },
      { instruction: 'Dot surface with a dollop of fresh butter. When small holes form, smear 1 tbsp red chutney across the face. Cook until bottom turns deep crisp brown.', durationSeconds: 150, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Melting butter infuses directly through the batter pores.' },
      { instruction: 'Place potato palya in the center, fold into half, and serve hot with fresh coconut chutney and vegetable sambar.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'A benchmark of South Indian street breakfast excellence.' }
    ],
    rating: 4.9, ratingsCount: 205, reviewsCount: 54
  },
  {
    id: 'ind-karnataka-mangalorean-kori-rotti',
    name: 'Mangalorean Kori Rotti (Chicken Curry & Crisp Crepes)',
    nameTe: 'కోరి రోట్టి (మంగళూరు చికెన్ కర్రీ)',
    nameHi: 'कोरी रोट्टी (मंगलोरियन चिकन करी)',
    description: 'Iconic Tuluva coastal specialty: wafer-thin, sun-dried crisp rice wafers (rotti) drowned in a fragrant, spicy Mangalorean coconut chicken gassi.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['kori-rotti', 'mangalorean', 'tulu-cuisine', 'coconut-curry', 'rice-wafers'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '750g', isAvailable: true },
      { name: 'Crisp Rice Rotti (Store-bought or homemade wafers)', quantity: '1 pack (200g)', isAvailable: false },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'Byadagi & Guntur Dry Red Chilies', quantity: '8 chilies total', isAvailable: true },
      { name: 'Coriander, Cumin, & Fenugreek seeds', quantity: '2 tbsp, 1 tsp, 1/4 tsp', isAvailable: true },
      { name: 'Thick Coconut Milk', quantity: '1 cup', isAvailable: true },
      { name: 'Tamarind Paste & Onions', quantity: '1 tbsp & 2 medium', isAvailable: true }
    ],
    equipment: ['Heavy Kadai', 'Blender'],
    steps: [
      { instruction: 'Roast dry red chilies, coriander, cumin, black pepper, fenugreek, and grated coconut with sliced onions until coconut turns light golden. Blend into an ultra-smooth masala paste.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Smooth masala produces the thin, penetrative curry essential for softening rotti.' },
      { instruction: 'In a pot, heat 2 tbsp coconut oil, add sliced shallots and curry leaves. Add chicken pieces and sauté for 5 minutes until sealed.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Coconut oil is traditional for Mangalorean and coastal curries.' },
      { instruction: 'Add ground masala paste, turmeric, tamarind, and 3 cups water. Simmer on medium flame for 18 minutes until chicken is cooked through.', durationSeconds: 1080, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Kori gassi gravy must be watery-thin rather than thick.' },
      { instruction: 'Stir in thick coconut milk, simmer for 2 minutes without boiling, and turn off heat. Crush crisp rotti on a plate, pour ladlefuls of piping hot gravy over it, and devour.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'The rotti softens instantly while preserving tiny pockets of crunch.' }
    ],
    rating: 4.9, ratingsCount: 132, reviewsCount: 36
  },
  {
    id: 'ind-karnataka-anjal-fish-curry',
    name: 'Mangalorean Anjal (Kingfish) Curry',
    nameTe: 'మంగళూరు అంజల్ చేపల పులుసు',
    nameHi: 'मंगलोरियन अंजल (सुरमई) मछली करी',
    description: 'Fresh kingfish steaks simmered in a velvety, fiery red coconut-chili gravy flavored with teppal (Sichuan-style pepper) and tangy kokum or tamarind.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['anjal-curry', 'kingfish', 'surmai', 'mangalorean', 'teppal', 'kokum'],
    ingredients: [
      { name: 'Kingfish (Anjal / Surmai) Steaks', quantity: '500g', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1 cup', isAvailable: false },
      { name: 'Byadagi Dried Red Chilies', quantity: '8-10', isAvailable: true },
      { name: 'Coriander Seeds & Turmeric', quantity: '1.5 tbsp & 1/2 tsp', isAvailable: true },
      { name: 'Teppal (Tirphal / Sichuan pepper, crushed in warm water)', quantity: '8-10 berries', isAvailable: false },
      { name: 'Kokum Petals or Tamarind Pulp', quantity: '4 petals or 1.5 tbsp', isAvailable: false },
      { name: 'Coconut Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Clay Pot or Stainless Steel Saucepan'],
    steps: [
      { instruction: 'Grind grated coconut with roasted Byadagi chilies, coriander seeds, turmeric, and water into an ultra-smooth, fine orange paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grind thoroughly until no graininess remains.' },
      { instruction: 'In a clay pot, combine the ground coconut paste, 2 cups water, kokum petals, slit green chilies, and salt. Bring to a gentle boil.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Teppal water adds a tingling citrus aroma unique to coastal Karnataka and Konkan.' },
      { instruction: 'Crush teppal berries in 2 tbsp warm water and strain liquid into the boiling curry. Slide kingfish slices into the pot.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not stir fish with metal spoons; swirl pot gently.' },
      { instruction: 'Simmer covered on medium-low heat for 8 minutes until fish is cooked through and tender. Drizzle 1 tsp raw coconut oil on top before turning off heat.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with steamed boiled red rice (Kaje Arisi) or Neer Dosa.' }
    ],
    rating: 4.8, ratingsCount: 98, reviewsCount: 27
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
  },
  {
    id: 'ind-karnataka-mysore-pak',
    name: 'Royal Mysore Pak',
    nameTe: 'మైసూర్ పాక్',
    nameHi: 'मैसूर पाक',
    description: 'Historic sweet created in the kitchens of the Mysore Palace: gram flour (besan) roasted in copious pure ghee and sugar syrup, yielding an airy, honeycomb center that dissolves on the tongue.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 10, cookTimeMinutes: 25, servings: 6, difficulty: 'Hard',
    cuisine: 'Karnataka', region: 'South Indian', state: 'Karnataka', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['mysore-pak', 'karnataka', 'palace-sweet', 'ghee-rich', 'besan', 'festive'],
    ingredients: [
      { name: 'Besan (Gram Flour, sieved twice)', quantity: '1 cup', isAvailable: true },
      { name: 'Sugar', quantity: '2 cups', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '2 cups (Melted & kept warm)', isAvailable: true },
      { name: 'Water', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Kadai', 'Small Pot for warm ghee', 'Greased Square Tin'],
    steps: [
      { instruction: 'Sieve besan twice to remove all lumps. Mix with 1/2 cup warm ghee into a smooth, lump-free paste. Keep remaining 1.5 cups ghee hot on a very low flame nearby.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Hot ghee is critical for creating honeycomb holes inside the sweet.' },
      { instruction: 'In a heavy kadai, combine sugar and 1/2 cup water. Boil to one-string consistency (110°C).', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'One-string stage is reached when a drop forms a single thread between thumb and forefinger.' },
      { instruction: 'Lower flame, pour besan-ghee paste into boiling syrup while whisking vigorously to avoid lumps. Cook on medium-low flame for 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'Continuous stirring prevents scorching.' },
      { instruction: 'Gradually add ladles of boiling hot ghee one at a time. The mixture will froth and foam vigorously. Continue until all ghee is absorbed and mixture leaves sides with honeycomb froth. Pour into greased tin immediately, cool 15 minutes, slice into blocks.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Do not press the top; allow honeycomb pores to settle naturally.' }
    ],
    rating: 4.9, ratingsCount: 188, reviewsCount: 47
  },

  // 5. Kerala
  {
    id: 'ind-kerala-malabar-parotta-mutton',
    name: 'Malabar Parotta with Kerala Mutton Roast',
    nameTe: 'మలబార్ పరోటా మరియు మటన్ రోస్ట్',
    nameHi: 'मालाबार परोटा और मटन रोस्ट',
    description: 'Flaky, spiral-layered Kerala flatbread accompanied by tender mutton slow-roasted with caramelized shallots, coconut slices, curry leaves, and black pepper.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 30, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Bread & Roti',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['malabar-parotta', 'mutton-roast', 'kerala', 'flaky-bread', 'coastal-spiced'],
    ingredients: [
      { name: 'All-Purpose Flour (Maida) for Parotta', quantity: '3 cups', isAvailable: true },
      { name: 'Mutton (Cut small)', quantity: '600g', isAvailable: true },
      { name: 'Shallots (Kunjulli, sliced)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Coconut Slices (Thenga Kothu)', quantity: '3 tbsp', isAvailable: false },
      { name: 'Ginger & Garlic (Crushed)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Fennel & Black Pepper Powder', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '4 tbsp & 4 sprigs', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Pressure Cooker', 'Heavy Kadai'],
    steps: [
      { instruction: 'Pressure cook mutton with turmeric, chili powder, black pepper, crushed ginger garlic, curry leaves, and salt with 1 cup water for 5 whistles.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Tender mutton yields rich, flavorful broth for the roast.' },
      { instruction: 'For parotta: Knead flour with water, salt, and oil into pliable dough. Rest 1 hour, roll thin, pleat into spirals, roll flat, and fry on hot tawa with oil/ghee until golden and flaky. Beat between palms to fluff layers.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Beating hot parottas between hands separates the concentric flaky layers.' },
      { instruction: 'For roast: Heat coconut oil in kadai. Fry coconut slices until golden brown. Add shallots and curry leaves, sautéing until deep caramelized brown.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Crunchy coconut bites (thenga kothu) are essential for authentic Kerala bite.' },
      { instruction: 'Add cooked mutton with its juices, coriander powder, fennel powder, and black pepper. Roast on medium-high flame until gravy evaporates and coats mutton in a dark, glossy glaze.', durationSeconds: 600, isTimed: true, heatLevel: 'high', actionType: 'cook', tips: 'Serve steaming parotta with spicy mutton roast.' }
    ],
    rating: 5.0, ratingsCount: 230, reviewsCount: 65
  },
  {
    id: 'ind-kerala-meen-pollichathu',
    name: 'Kerala Meen Pollichathu (Fish in Banana Leaf)',
    nameTe: 'కేరళ మీన్ పొల్లిచ్చతు',
    nameHi: 'केरल मीन पोल्लिचतु (केले के पत्ते में मछली)',
    description: 'Whole pearl spot (Karimeen) or pomfret coated with spicy shallot, ginger, tomato, and kokum masala, wrapped snugly in a charred banana leaf packet and pan-grilled in coconut oil.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 2, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['meen-pollichathu', 'karimeen', 'banana-leaf', 'kerala', 'coconut-oil', 'pearl-spot'],
    ingredients: [
      { name: 'Whole Pearl Spot (Karimeen) or Pomfret', quantity: '2 fish (cleaned & scored)', isAvailable: true },
      { name: 'Fresh Banana Leaves (Wilted over flame)', quantity: '2 large squares', isAvailable: false },
      { name: 'Shallots (Finely chopped)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Tomatoes (Finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Ginger & Garlic (Crushed)', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Kashmiri Chili & Black Pepper powder', quantity: '1.5 tsp each', isAvailable: true },
      { name: 'Pure Coconut Oil & Curry Leaves', quantity: '3 tbsp & 3 sprigs', isAvailable: true },
      { name: 'Kokum Water or Lemon Juice', quantity: '1 tbsp', isAvailable: false }
    ],
    equipment: ['Cast Iron Flat Tawa', 'Kitchen Twine / Banana stem fiber'],
    steps: [
      { instruction: 'Marinate scored fish with chili powder, turmeric, black pepper, lemon juice, and salt for 15 minutes. Shallow fry in coconut oil for 2 minutes each side (half cooked).', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not fully cook fish; it finishes inside the leaf packet.' },
      { instruction: 'In same pan, sauté shallots, curry leaves, ginger, garlic, and tomatoes with chili powder and salt until thick, dark masala forms.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'The masala should be semi-dry so it clings to fish.' },
      { instruction: 'Wilt banana leaves over open flame for 5 seconds to make pliable. Place half of masala on leaf, lay fish on top, cover with remaining masala, and wrap tightly with twine.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Wilting prevents leaf from tearing when folded.' },
      { instruction: 'Place wrapped packets on hot tawa greased with coconut oil. Cover and cook on low heat for 6-7 minutes on each side until leaf turns dark and aromatic.', durationSeconds: 800, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Unwrap at table to release the sensational burst of aroma.' }
    ],
    rating: 4.9, ratingsCount: 160, reviewsCount: 42
  },
  {
    id: 'ind-kerala-meen-moilee',
    name: 'Kerala Fish Moilee (Coconut Milk Fish Stew)',
    nameTe: 'కేరళ మీన్ మొయిలీ',
    nameHi: 'केरल मीन मोइली (नारियल मछली स्टू)',
    description: 'Mild, fragrant Christian-heritage fish stew gently poached in freshly squeezed coconut milk with ginger, green chilies, curry leaves, and whole black peppercorns.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['fish-moilee', 'kerala', 'coconut-milk', 'mild-stew', 'appam-side'],
    ingredients: [
      { name: 'Firm White Fish Steaks (Kingfish / Seer or Pomfret)', quantity: '500g', isAvailable: true },
      { name: 'Thin Coconut Milk (Second extract)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Thick Coconut Milk (First extract)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Ginger (Julienned) & Garlic (Sliced)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Green Chilies (Slit)', quantity: '4', isAvailable: true },
      { name: 'Tomatoes (Sliced into rounds)', quantity: '1 large', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '2 tbsp & 2 sprigs', isAvailable: true }
    ],
    equipment: ['Clay Pot or Flat Pan'],
    steps: [
      { instruction: 'Lightly marinate fish with turmeric, black pepper, lemon juice, and salt for 10 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Gentle marinade seasons the fish without overpowering delicate coconut milk.' },
      { instruction: 'Heat coconut oil in pan. Splutter mustard seeds, curry leaves, julienned ginger, garlic, and slit green chilies. Sauté onions until soft and translucent (do not brown).', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Keeping onions pale preserves the stew’s signature golden-yellow hue.' },
      { instruction: 'Add turmeric, thin coconut milk, and salt. Bring to a gentle simmer. Slide in fish steaks and tomato rounds. Cook gently for 8 minutes on medium-low flame.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Never boil coconut milk vigorously or it may curdle.' },
      { instruction: 'Lower heat completely, stir in thick coconut milk, heat through for 1 minute, and turn off flame. Serve warm with lace Appam or Idiyappam.', durationSeconds: 60, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Appam dipped in Moilee gravy is a quintessential Kerala holiday feast.' }
    ],
    rating: 4.8, ratingsCount: 114, reviewsCount: 30
  },
  {
    id: 'ind-kerala-appam-veg-stew',
    name: 'Kerala Appam with Vegetable Ishtu',
    nameTe: 'కేరళ ఆప్పం మరియు వెజిటబుల్ స్టూ',
    nameHi: 'केरल अप्पम और वेजिटेबल स्टू',
    description: 'Crisp-edged, bowl-shaped fermented rice pancakes with a pillowy soft coconut center, served with comforting vegetables simmered in spiced coconut milk broth.',
    imageUrl: IMAGES.dosa,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['appam', 'vegetable-stew', 'ishtu', 'kerala-breakfast', 'coconut-milk', 'gluten-free'],
    ingredients: [
      { name: 'Fermented Appam Batter (Rice & Coconut/Yeast)', quantity: '4 cups', isAvailable: true },
      { name: 'Mixed Vegetables (Potatoes, Carrots, Peas, Beans)', quantity: '2 cups diced', isAvailable: true },
      { name: 'Coconut Milk (Thin 1.5 cups & Thick 1/2 cup)', quantity: '2 cups total', isAvailable: true },
      { name: 'Whole Spices (Cardamom, Cloves, Cinnamon)', quantity: '1 tsp total', isAvailable: true },
      { name: 'Ginger & Green Chilies (Slit)', quantity: '1 tbsp & 3 chilies', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Appachatti (Curved Appam Pan)', 'Saucepan'],
    steps: [
      { instruction: 'For stew: In a saucepan, boil vegetables with whole spices, ginger, green chilies, thin coconut milk, and salt until tender.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Gentle spices like green cardamom impart a soothing aroma.' },
      { instruction: 'Stir in thick coconut milk, turn off flame immediately, and drizzle with fresh coconut oil and curry leaves.', durationSeconds: 60, isTimed: true, heatLevel: 'off', actionType: 'prep', tips: 'Raw coconut oil poured at the end gives authentic Kerala flavor.' },
      { instruction: 'For appam: Heat Appachatti on medium. Pour a ladleful of batter in center, lift pan with both hands, swirl once in circular motion so batter coats sides, and set back on stove.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'The swirl creates paper-thin crisp edges while center stays thick and spongy.' },
      { instruction: 'Cover with lid and steam on medium-low flame for 2 minutes until edges are crisp and brown, and center is cooked through. Slide onto plate.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Do not flip; appam is only cooked on one side.' }
    ],
    rating: 4.9, ratingsCount: 168, reviewsCount: 45
  },
  {
    id: 'ind-kerala-kadala-curry-puttu',
    name: 'Kerala Kadala Curry with Steamed Puttu',
    nameTe: 'పుట్టు మరియు కడల కర్రీ',
    nameHi: 'पुट्टू और कडाला करी',
    description: 'Black chickpeas simmered in a dark roasted coconut, coriander, and shallot gravy, served alongside cylindrical steamed coarse rice flour layered with fresh coconut.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['kadala-curry', 'puttu', 'kerala-breakfast', 'black-chickpeas', 'roasted-coconut'],
    ingredients: [
      { name: 'Black Chickpeas (Kadala, soaked 8 hrs)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Coarse Rice Flour for Puttu', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Grated Coconut (Roasted dark & for puttu layers)', quantity: '1.5 cups', isAvailable: false },
      { name: 'Shallots (Kunjulli)', quantity: '1 cup', isAvailable: true },
      { name: 'Coriander & Kashmiri Chili powder', quantity: '1.5 tbsp & 1 tbsp', isAvailable: true },
      { name: 'Coconut Oil & Curry Leaves', quantity: '2 tbsp & 2 sprigs', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Puttu Maker (Kutti) & Steamer'],
    steps: [
      { instruction: 'Roast grated coconut with shallots, curry leaves, and fennel on medium flame until deep dark brown. Add coriander and chili powder, roast 30 seconds, then grind into an oily paste.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Roasting coconut dark gives signature mahogany color and nutty aroma.' },
      { instruction: 'Pressure cook soaked black chickpeas with 3 cups water and salt for 6 whistles until completely soft.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Ensure chickpeas are fork-tender.' },
      { instruction: 'Combine ground roasted coconut paste with cooked chickpeas and their broth in a pot. Simmer for 8 minutes until gravy thickens. Temper with mustard seeds, curry leaves, and shallots in coconut oil.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Mash a few chickpeas with back of ladle to thicken.' },
      { instruction: 'For puttu: Moisten rice flour with salted water to wet-sand texture. Layer puttu kutti with grated coconut and flour alternately. Steam over pot for 5 minutes until steam jets out top.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Push cylinder onto plate and serve with hot kadala curry and ripe banana.' }
    ],
    rating: 4.8, ratingsCount: 128, reviewsCount: 33
  },
  {
    id: 'ind-kerala-aviyal',
    name: 'Traditional Kerala Sadya Aviyal',
    nameTe: 'కేరళ అవియల్',
    nameHi: 'पारंपरिक केरल अवियल',
    description: 'Essential Onam Sadya centerpiece: garden vegetables cooked gently in minimal water, tossed with coarse fresh coconut-cumin-green chili paste, sour curd, and raw coconut oil.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['aviyal', 'onam-sadya', 'kerala', 'coconut-curd', 'healthy-veggies'],
    ingredients: [
      { name: 'Mixed Vegetables (Plantain, Elephant Yam, Drumstick, Carrots, Beans, Ash gourd)', quantity: '3 cups cut into 2-inch batons', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'Cumin Seeds & Green Chilies', quantity: '1 tsp & 4 chilies', isAvailable: true },
      { name: 'Sour Curd (Yogurt)', quantity: '1/3 cup', isAvailable: true },
      { name: 'Raw Coconut Oil & Curry Leaves', quantity: '2 tbsp & 3 sprigs', isAvailable: true },
      { name: 'Turmeric Powder', quantity: '1/2 tsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadai or Uruli with lid', 'Mixer Grinder'],
    steps: [
      { instruction: 'Cut all vegetables into uniform 2-inch baton shapes. Coarsely crush coconut, cumin seeds, green chilies, and turmeric into a grainy mixture without adding water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not blend into a paste; texture should remain coarse and crumbly.' },
      { instruction: 'In a pot, cook harder vegetables (elephant yam, plantain, drumstick) with 1/2 cup water, turmeric, and salt for 6 minutes, then add softer veggies (ash gourd, carrots, beans) and cook until just tender.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Vegetables should hold their shape without turning mushy.' },
      { instruction: 'Add crushed coconut mixture over vegetables, cover with lid, and steam on low flame for 3 minutes. Stir gently from the bottom.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Steaming removes raw chili pungency.' },
      { instruction: 'Whisk sour curd and fold into curry. Turn off heat immediately. Pour 2 tbsp raw coconut oil and fresh curry leaves over top, cover, and rest 10 minutes.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'The aroma of fresh coconut oil and curry leaves defines authentic Aviyal.' }
    ],
    rating: 4.8, ratingsCount: 140, reviewsCount: 38
  },
  {
    id: 'ind-kerala-palada-payasam',
    name: 'Kerala Palada Pradhaman / Payasam',
    nameTe: 'కేరళ పాలడ పాయసం',
    nameHi: 'केरल पालादा पायसम',
    description: 'Festive pink-hued Onam dessert prepared by slow-simmering rice pasta flakes (ada) in rich full-cream milk and sugar for hours until milk naturally caramelizes.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 10, cookTimeMinutes: 45, servings: 6, difficulty: 'Medium',
    cuisine: 'Kerala', region: 'South Indian', state: 'Kerala', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['palada-payasam', 'kerala-dessert', 'onam-sadya', 'caramelized-milk', 'rice-ada'],
    ingredients: [
      { name: 'Rice Ada (Pre-cooked rice flakes)', quantity: '1 cup', isAvailable: true },
      { name: 'Full Cream Milk', quantity: '5 cups (1.2 liters)', isAvailable: true },
      { name: 'Sugar', quantity: '1 cup', isAvailable: true },
      { name: 'Cardamom Powder', quantity: '1/2 tsp', isAvailable: false },
      { name: 'Pure Desi Ghee & Cashews/Raisins', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Pot (Uruli)'],
    steps: [
      { instruction: 'Wash rice ada in warm water, drain, and set aside. In a heavy bottom pot, bring full cream milk and sugar to a boil.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Boiling sugar with milk right from start initiates caramelization.' },
      { instruction: 'Add washed rice ada to boiling milk. Lower heat to medium-low and simmer gently, stirring frequently to prevent sticking.', durationSeconds: 1200, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'The milk will reduce and thicken gradually.' },
      { instruction: 'Continue slow cooking for another 20 minutes until milk reduces by half and takes on a natural delicate pink / pale peach blush hue.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'The pink hue comes from the Maillard reaction between milk proteins and sugar.' },
      { instruction: 'Stir in cardamom powder. In a small pan, fry cashews and golden raisins in ghee until puffed, and pour over the hot payasam. Serve warm or chilled.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'serve', tips: 'A sublime sweet that marks the grand finale of an authentic Sadya feast.' }
    ],
    rating: 5.0, ratingsCount: 198, reviewsCount: 51
  }
];

module.exports = { recipes };
