const IMAGES = {
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  rice: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
  curry_chicken: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
  curry_mutton: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  curry_veg: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  fish: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  prawn: 'https://images.unsplash.com/photo-1559742811-822873691df8?auto=format&fit=crop&w=800&q=80',
  roti: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
  snack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  sweet: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
};

const recipes = [
  // 1. Maharashtrian
  {
    id: 'ind-maha-misal-pav',
    name: 'Kolhapuri Misal Pav (Fiery Kat Misal)',
    nameTe: 'కొల్హాపూర్ మిసల్ పావ్',
    nameHi: 'कोल्हापुरी मिसल पाव',
    description: 'Maharashtra’s legendary breakfast: sprouted moth beans (matki) cooked with Goda masala, drowned in a fiery red oil gravy (Kat/Rassa), topped with crunchy farsan and served with toasted ladi pav.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['misal-pav', 'kolhapuri', 'kat-rassa', 'matki-sprouts', 'farsan', 'street-food'],
    ingredients: [
      { name: 'Sprouted Moth Beans (Matki)', quantity: '2 cups', isAvailable: true },
      { name: 'Onions & Fresh Coconut (Grated & roasted)', quantity: '2 onions & 1/2 cup coconut', isAvailable: true },
      { name: 'Goda Masala & Kolhapuri Kanda-Lasun Masala', quantity: '1.5 tbsp each', isAvailable: false },
      { name: 'Spicy Farsan / Chiwda (For topping)', quantity: '1.5 cups', isAvailable: false },
      { name: 'Fresh Ladi Pav (Bakery buns)', quantity: '8 buns', isAvailable: true },
      { name: 'Oil (Generous for Kat)', quantity: '4 tbsp', isAvailable: true },
      { name: 'Ginger Garlic Paste & Curry Leaves', quantity: '1.5 tbsp & 2 sprigs', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Deep Kadai'],
    steps: [
      { instruction: 'Pressure cook sprouted matki with turmeric, salt, and 1.5 cups water for 1 whistle until tender but holding shape.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook sprouts into mush.' },
      { instruction: 'Roast sliced onions and dry coconut in 1 tbsp oil until deep dark brown. Grind with ginger and garlic into thick Vatan paste.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Dark brown roasted vatan creates the authentic smoky Kat aroma.' },
      { instruction: 'Heat 3 tbsp oil in kadai. Add mustard seeds, hing, curry leaves, and Vatan paste. Sauté until dark red oil separates on the sides. Add Goda masala and Kolhapuri chili masala.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'A generous oil layer (Tari/Kat) is essential for authentic Misal.' },
      { instruction: 'Add cooked sprouts and 3 cups hot water. Boil on high flame for 5 minutes, then simmer on low for 10 minutes until fiery red Kat floats on top. To assemble: Ladle sprouts into bowl, top with farsan and onions, drown with boiling hot Kat, and serve with buttered ladi pav.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Squeeze fresh lemon over the bowl before eating.' }
    ],
    rating: 4.9, ratingsCount: 220, reviewsCount: 65
  },
  {
    id: 'ind-maha-vada-pav',
    name: 'Mumbai Street Style Vada Pav',
    nameTe: 'ముంబై వడ పావ్',
    nameHi: 'मुंबई वड़ा पाव',
    description: 'The heartbeat of Mumbai: spiced mashed potato fritters dipped in golden gram flour batter, deep-fried until crisp, nestled inside soft pav slathered with garlic chutney and fried green chilies.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['vada-pav', 'mumbai-street-food', 'batata-vada', 'dry-garlic-chutney', 'snack'],
    ingredients: [
      { name: 'Potatoes (Boiled, peeled & mashed)', quantity: '4 medium', isAvailable: true },
      { name: 'Fresh Ladi Pav', quantity: '8 buns', isAvailable: true },
      { name: 'Besan (Gram Flour) & Rice Flour', quantity: '1.5 cups & 2 tbsp', isAvailable: true },
      { name: 'Green Chilies, Ginger, & Garlic (Crushed paste)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Mustard Seeds, Hing, & Turmeric', quantity: '1 tsp, 1/4 tsp, 1/2 tsp', isAvailable: true },
      { name: 'Mumbai Dry Garlic Peanut Chutney (Lasan Chutney)', quantity: '4 tbsp', isAvailable: false },
      { name: 'Oil (For deep frying)', quantity: '3 cups', isAvailable: true }
    ],
    equipment: ['Deep Frying Kadai'],
    steps: [
      { instruction: 'Heat 1 tbsp oil, crackle mustard seeds, hing, and curry leaves. Add crushed chili-ginger-garlic paste and turmeric. Sauté 1 minute, fold into mashed potatoes with salt and coriander. Shape into 8 balls.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Tempering brings the lively pungent flavor to the potato filling.' },
      { instruction: 'Whisk besan, rice flour, turmeric, pinch of baking soda, salt, and water into a thick lump-free batter that coats back of spoon.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Rice flour gives the vada its characteristic outer crunch.' },
      { instruction: 'Dip potato balls in batter, coating completely, and drop gently into hot oil. Fry on medium flame for 4-5 minutes until golden and crisp. Drain.', durationSeconds: 270, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Splash hot oil over vadas while frying to puff the coating evenly.' },
      { instruction: 'Slit pav, smear with green chutney, sweet tamarind chutney, and a generous heap of dry red garlic chutney. Place piping hot vada inside, press gently, and serve with salted fried green chilies.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Eat immediately while the vada crust is crackling.' }
    ],
    rating: 5.0, ratingsCount: 260, reviewsCount: 80
  },
  {
    id: 'ind-maha-puran-poli',
    name: 'Maharashtrian Puran Poli',
    nameTe: 'మహారాష్ట్ర పురన్ పోలి / బొబ్బట్లు',
    nameHi: 'महाराष्ट्रीयन पूरन पोली',
    description: 'Festive sweet flatbread stuffed with a fragrant cardamom and nutmeg-scented filling of slow-cooked chana dal and dark jaggery, roasted on iron tawa with copious pure ghee.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 30, cookTimeMinutes: 30, servings: 6, difficulty: 'Medium',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['puran-poli', 'gudi-padwa', 'chana-dal', 'jaggery', 'cardamom-nutmeg', 'ghee'],
    ingredients: [
      { name: 'Chana Dal (Bengal Gram, cooked soft)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Organic Jaggery (Gud, grated)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Whole Wheat Flour (Atta) & Maida', quantity: '1 cup each', isAvailable: true },
      { name: 'Cardamom & Nutmeg Powder (Jaiphal)', quantity: '1 tsp & 1/4 tsp', isAvailable: false },
      { name: 'Pure Desi Ghee', quantity: '1/2 cup', isAvailable: true },
      { name: 'Turmeric Powder (For golden dough)', quantity: '1/4 tsp', isAvailable: true }
    ],
    equipment: ['Puran Yantra or Potato Masher', 'Cast Iron Tawa'],
    steps: [
      { instruction: 'Pressure cook chana dal with 3 cups water until soft. Strain completely (save Kat water for Katachi Amti). In a pan, cook cooked dal with grated jaggery on low flame until thick mass forms.', durationSeconds: 600, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Puran is ready when a wooden spatula stands upright in the center.' },
      { instruction: 'Pass hot dal-jaggery mixture through Puran Yantra or sieve to make an ultra-smooth, lump-free paste. Stir in cardamom and grated nutmeg. Cool completely.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Sieving creates silky texture that rolls thin without tearing.' },
      { instruction: 'Knead soft, elastic dough with wheat flour, maida, turmeric, salt, and water. Rest for 30 minutes with 2 tbsp oil on top.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Elastic dough is essential to stretch thin over the sweet filling.' },
      { instruction: 'Enclose equal portions of puran filling in dough, roll out thin on floured board. Roast on hot iron tawa with generous ghee on both sides until puffed and dotted with golden spots. Serve hot with warm milk or Katachi Amti.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Traditional centerpiece of Gudi Padwa and Holi celebrations.' }
    ],
    rating: 5.0, ratingsCount: 215, reviewsCount: 60
  },
  {
    id: 'ind-maha-kolhapuri-chicken-sukka',
    name: 'Kolhapuri Chicken Sukka',
    nameTe: 'కొల్హాపూర్ చికెన్ సుక్కా',
    nameHi: 'कोल्हापुरी चिकन सुक्का',
    description: 'Fiery dry-roasted chicken cooked with stone-ground Kolhapuri Lavangi chilies, roasted dry coconut, sesame seeds, and aromatic black spices, finished with fresh coriander.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chicken-sukka', 'kolhapuri', 'dry-roast', 'lavangi-chili', 'kanda-lasun'],
    ingredients: [
      { name: 'Chicken (Curry cut, small pieces)', quantity: '700g', isAvailable: true },
      { name: 'Dry Coconut (Kopra, grated)', quantity: '3/4 cup', isAvailable: false },
      { name: 'Onions (Sliced & roasted dark)', quantity: '2 large', isAvailable: true },
      { name: 'Kolhapuri Kanda Lasun Masala & Chili Powder', quantity: '2 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds & Poppy Seeds', quantity: '1 tbsp each', isAvailable: false },
      { name: 'Ginger Garlic Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Oil & Curry Leaves', quantity: '3 tbsp & 2 sprigs', isAvailable: true }
    ],
    equipment: ['Cast Iron Kadai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Dry roast kopra (dry coconut), sesame seeds, poppy seeds, and whole black garam masala until dark golden. Blend with roasted onions into thick Kolhapuri Sukka masala paste.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Dark roasted coconut gives the deep brown color and nutty richness.' },
      { instruction: 'Heat oil in iron kadai. Add curry leaves, chopped onions, and ginger garlic paste. Sauté until fragrant.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Iron kadai imparts authentic village-style depth.' },
      { instruction: 'Add chicken, turmeric, salt, and Kolhapuri masala. Sear on high flame for 6 minutes until chicken browns and juices release.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'High heat seals in chicken succulence.' },
      { instruction: 'Stir in ground roasted coconut paste and 1/2 cup water. Cover and cook on medium flame for 15 minutes, then uncover and roast on high until masala clings completely dry to the chicken. Garnish with coriander.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve with hot Bhakri (jowar flatbread) or Tambda Rassa.' }
    ],
    rating: 4.9, ratingsCount: 165, reviewsCount: 44
  },
  {
    id: 'ind-maha-pav-bhaji',
    name: 'Mumbai Chowpatty Pav Bhaji',
    nameTe: 'ముంబై పావ్ భాజీ',
    nameHi: 'मुंबई चौपाटी पाव भाजी',
    description: 'World-famous street food: spiced mash of cauliflower, potatoes, peas, and bell peppers slow-simmered on a gigantic iron tawa with heaps of butter, tomatoes, and Pav Bhaji masala.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['pav-bhaji', 'chowpatty', 'mumbai-street-food', 'butter-rich', 'tawa-bhaji'],
    ingredients: [
      { name: 'Boiled Mixed Veggies (Potatoes, Cauliflower, Green Peas, Carrots)', quantity: '3 cups mashed', isAvailable: true },
      { name: 'Fresh Ladi Pav', quantity: '8 buns', isAvailable: true },
      { name: 'Pure Salted Butter (Amul Butter)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Finely Chopped Onions & Capsicum (Bell pepper)', quantity: '1.5 cups & 1/2 cup', isAvailable: true },
      { name: 'Ripe Tomatoes (Finely chopped)', quantity: '4 large', isAvailable: true },
      { name: 'Pav Bhaji Masala & Kashmiri Chili Powder', quantity: '2 tbsp & 1.5 tbsp', isAvailable: true },
      { name: 'Fresh Coriander & Lemon wedges', quantity: 'For garnish', isAvailable: true }
    ],
    equipment: ['Wide Flat Iron Tawa or Large Skillet', 'Potato Masher'],
    steps: [
      { instruction: 'Heat 2 tbsp butter on wide tawa. Sauté finely chopped capsicum and onions for 3 minutes until soft. Add ginger garlic paste, chopped tomatoes, and salt. Cook until tomatoes turn mushy.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Capsicum must be finely diced to melt into the bhaji.' },
      { instruction: 'Add Kashmiri chili powder and Pav Bhaji masala. Cook for 2 minutes until butter separates.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Kashmiri chili gives radiant red color without extra heat.' },
      { instruction: 'Add boiled mashed vegetables and 1 cup warm water. Use potato masher to crush and blend everything continuously against the tawa for 6-8 minutes on medium flame.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Vigorous mashing on hot iron creates the signature velvety street texture.' },
      { instruction: 'Drop a massive knob of butter in the center of bhaji, sprinkle chopped coriander, and simmer 5 minutes. Slit pav, toast in generous butter with a pinch of pav bhaji masala on tawa, and serve steaming hot with diced onions and lemon.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'More butter equals more happiness!' }
    ],
    rating: 5.0, ratingsCount: 270, reviewsCount: 82
  },
  {
    id: 'ind-maha-kanda-poha',
    name: 'Maharashtrian Kanda Poha',
    nameTe: 'కాందా పోహా',
    nameHi: 'कांदा पोहा',
    description: 'Light and fluffy flattened rice tempered with sweet caramelized onions, crunchy fried peanuts, mustard seeds, green chilies, and fresh grated coconut.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 10, cookTimeMinutes: 12, servings: 3, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['kanda-poha', 'maharashtrian-breakfast', 'flattened-rice', 'quick-healthy', 'peanuts'],
    ingredients: [
      { name: 'Thick Poha (Flattened rice, rinsed & drained)', quantity: '2.5 cups', isAvailable: true },
      { name: 'Onions (Thinly sliced)', quantity: '2 medium', isAvailable: true },
      { name: 'Raw Peanuts', quantity: '3 tbsp', isAvailable: true },
      { name: 'Mustard Seeds, Cumin, & Hing', quantity: '1 tsp, 1/2 tsp, 1/4 tsp', isAvailable: true },
      { name: 'Green Chilies & Turmeric Powder', quantity: '3 chilies & 1/2 tsp', isAvailable: true },
      { name: 'Fresh Grated Coconut & Coriander', quantity: '2 tbsp each', isAvailable: false },
      { name: 'Lemon Juice & Oil', quantity: '1.5 tbsp & 2 tbsp', isAvailable: true }
    ],
    equipment: ['Kadai with tight lid', 'Colander'],
    steps: [
      { instruction: 'Rinse thick poha gently under cold running water in a colander for 30 seconds. Drain completely, sprinkle 1/2 tsp sugar, salt, and turmeric over it, and fluff with fingers.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not soak poha in water; just rinse and drain so grains stay soft and separate.' },
      { instruction: 'Heat oil in kadai. Fry raw peanuts on medium-low flame until crisp and golden brown. Push to the side.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Slow frying keeps peanuts delightfully crunchy.' },
      { instruction: 'Add mustard seeds, cumin seeds, hing, green chilies, and curry leaves. Add sliced onions and sauté on medium flame until translucent and soft (do not brown).', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Soft sweet onions give Kanda Poha its signature mild flavor.' },
      { instruction: 'Add fluffed poha, toss gently with spatula to coat evenly. Cover with lid and steam on lowest flame for 2 minutes. Turn off heat, stir in fresh lemon juice, grated coconut, and chopped coriander.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Steaming under lid makes poha ultra-tender.' }
    ],
    rating: 4.8, ratingsCount: 160, reviewsCount: 38
  },
  {
    id: 'ind-maha-sabudana-khichdi',
    name: 'Maharashtrian Sabudana Khichdi',
    nameTe: 'సాబుదానా ఖిచ్డీ',
    nameHi: 'साबूदाना खिचड़ी',
    description: 'Beloved fasting delicacy of translucent, pearl-like tapioca pearls tossed with coarse roasted peanut powder, boiled potatoes, green chilies, and cumin seeds cooked in pure ghee.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['sabudana-khichdi', 'vrat-food', 'fasting', 'tapioca-pearls', 'roasted-peanuts', 'ghee'],
    ingredients: [
      { name: 'Sabudana (Tapioca pearls, rinsed & soaked 6 hrs)', quantity: '2 cups', isAvailable: true },
      { name: 'Roasted Peanuts (Coarsely crushed - Danyache Koot)', quantity: '3/4 cup', isAvailable: true },
      { name: 'Boiled Potatoes (Diced)', quantity: '1 large', isAvailable: true },
      { name: 'Green Chilies (Finely chopped)', quantity: '3 chilies', isAvailable: true },
      { name: 'Cumin Seeds & Desi Ghee', quantity: '1 tsp & 2.5 tbsp', isAvailable: true },
      { name: 'Rock Salt (Sendha Namak) & Lemon Juice', quantity: '1 tsp & 1 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Non-Stick or Cast Iron Kadai'],
    steps: [
      { instruction: 'Rinse sabudana twice, drain, add just enough water to touch the top level of pearls, and soak for 6 hours until pearls mash completely when pressed between fingers with no hard center.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Soaking with minimal water produces non-sticky, separate pearls.' },
      { instruction: 'In a bowl, mix soaked sabudana with coarse peanut powder, 1/2 tsp sugar, and rock salt so every pearl is coated.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Peanut powder prevents pearls from sticking to each other in the pan.' },
      { instruction: 'Heat ghee in kadai. Splutter cumin seeds and green chilies. Add boiled potato cubes and fry for 2 minutes until lightly crisped.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Ghee adds richness and non-stick slipperiness.' },
      { instruction: 'Add sabudana-peanut mixture, toss gently on medium-low flame. Cover with lid and cook for 3-4 minutes until pearls turn translucent. Drizzle lemon juice and serve hot with chilled curd.', durationSeconds: 240, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Do not overcook after turning translucent or pearls will become chewy.' }
    ],
    rating: 4.9, ratingsCount: 175, reviewsCount: 46
  },
  {
    id: 'ind-maha-solkadhi',
    name: 'Konkani Solkadhi',
    nameTe: 'సోల్‌కడీ',
    nameHi: 'सोलकढ़ी (कोकम नारियल ड्रिंक)',
    description: 'Refreshing pink digestive tonic from the Konkan coast made by blending freshly extracted thick coconut milk with tangy kokum extract, garlic, green chilies, and fresh cilantro.',
    imageUrl: IMAGES.soup,
    prepTimeMinutes: 10, cookTimeMinutes: 5, servings: 4, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['solkadhi', 'konkan', 'kokum', 'coconut-milk', 'digestive-drink', 'malvani'],
    ingredients: [
      { name: 'Fresh Grated Coconut (For thick extract)', quantity: '2 cups', isAvailable: false },
      { name: 'Dried Kokum Petals (Aamsul, soaked in 1/2 cup warm water)', quantity: '8-10 petals', isAvailable: false },
      { name: 'Garlic Cloves & Green Chili', quantity: '2 cloves & 1 chili', isAvailable: true },
      { name: 'Cumin Powder & Black Salt', quantity: '1/2 tsp each', isAvailable: true },
      { name: 'Fresh Coriander', quantity: '2 tbsp finely chopped', isAvailable: false }
    ],
    equipment: ['Mixer Grinder', 'Fine Sieve or Muslin Cloth'],
    steps: [
      { instruction: 'Soak dried kokum petals in 1/2 cup warm water for 20 minutes, squeeze thoroughly with hands to extract deep magenta tangy kokum water (Agal).', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Dark dried kokum gives the drink its signature blush pink color.' },
      { instruction: 'Grind grated coconut with garlic, green chili, and 1.5 cups warm water into a smooth paste. Squeeze through muslin cloth to extract rich thick coconut milk.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Fresh coconut milk is essential; canned milk lacks the sweet coastal freshness.' },
      { instruction: 'Combine coconut milk and kokum extract. The mixture will instantly turn into a gorgeous pastel pink.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Add kokum water gradually to achieve your preferred level of tanginess.' },
      { instruction: 'Season with rock salt, cumin powder, and finely chopped coriander. Chill in refrigerator for 30 minutes before serving after a spicy seafood meal.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Never heat Solkadhi; it is always enjoyed cool as a soothing digestive.' }
    ],
    rating: 4.9, ratingsCount: 140, reviewsCount: 36
  },

  // 2. Goan
  {
    id: 'ind-goan-fish-curry',
    name: 'Goan Fish Curry (Xitt Codi)',
    nameTe: 'గోవా చేపల పులుసు',
    nameHi: 'गोवा फिश करी (शित्त कोडी)',
    description: 'The soul of Goa: fresh pomfret or kingfish simmered in a coconut milk gravy infused with Kashmiri red chilies, coriander seeds, garlic, and sour kokum or teppal.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['goan-fish-curry', 'xitt-codi', 'pomfret', 'kokum', 'coconut-gravy', 'coastal'],
    ingredients: [
      { name: 'Fresh Pomfret or Kingfish Steaks', quantity: '500g', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'Kashmiri Dry Red Chilies', quantity: '6-8', isAvailable: true },
      { name: 'Coriander Seeds, Cumin & Turmeric', quantity: '1 tbsp, 1 tsp, 1/2 tsp', isAvailable: true },
      { name: 'Garlic Cloves & Sliced Onion', quantity: '6 cloves & 1 medium onion', isAvailable: true },
      { name: 'Dried Kokum Petals (Aamsul)', quantity: '5-6 petals', isAvailable: false },
      { name: 'Green Chilies (Slit)', quantity: '2', isAvailable: true }
    ],
    equipment: ['Clay Pot or Heavy Pan', 'Mixer Grinder'],
    steps: [
      { instruction: 'Grind grated coconut, dry red chilies, coriander seeds, cumin, garlic, turmeric, and 1 cup water into an ultra-smooth fine orange masala paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grind until paste feels completely smooth with zero grittiness.' },
      { instruction: 'In a clay pot, add sliced onions, slit green chilies, ground coconut masala, 1.5 cups water, and kokum petals. Bring to a gentle rolling boil on medium flame.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Kokum provides the authentic fruity coastal sourness.' },
      { instruction: 'Slide fish pieces gently into simmering gravy. Simmer on low heat for 7-8 minutes until fish is cooked through and tender.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Do not stir violently; swirl pot gently by handles.' },
      { instruction: 'Check seasoning and turn off heat. Rest 10 minutes so fish absorbs spices, then serve with piping hot boiled Goan red rice (Ukde Tandool).', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Daily staple of every Goan home.' }
    ],
    rating: 4.9, ratingsCount: 185, reviewsCount: 52
  },
  {
    id: 'ind-goan-prawn-balchao',
    name: 'Goan Prawn Balchão',
    nameTe: 'గోవా ప్రాన్ బల్చావో',
    nameHi: 'गोवा प्रॉन बालचाओ (झींगा अचार)',
    description: 'Fiery and tangy Indo-Portuguese pickle-curry of fresh prawns preserved in a spicy paste of dried red chilies, cumin, whole spices, caramelized onions, and toddy vinegar.',
    imageUrl: IMAGES.prawn,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['prawn-balchao', 'goan-portuguese', 'toddy-vinegar', 'pickle-curry', 'spicy-tangy'],
    ingredients: [
      { name: 'Fresh Prawns (Shelled & deveined)', quantity: '500g', isAvailable: true },
      { name: 'Toddy Vinegar or Coconut Vinegar', quantity: '1/3 cup', isAvailable: false },
      { name: 'Kashmiri Dry Red Chilies', quantity: '10-12', isAvailable: true },
      { name: 'Cumin, Mustard seeds, Cloves & Cinnamon', quantity: '1 tbsp total', isAvailable: true },
      { name: 'Finely Chopped Onions', quantity: '3 large', isAvailable: true },
      { name: 'Ginger & Garlic (Finely chopped)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Oil & Brown Sugar / Jaggery', quantity: '1/3 cup & 1 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Pan', 'Blender'],
    steps: [
      { instruction: 'Soak dry red chilies and whole spices in vinegar for 30 minutes. Blend into a smooth, fiery red Balchão masala paste without adding any water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grinding with vinegar preserves the curry like an artisanal pickle.' },
      { instruction: 'Toss prawns with turmeric and salt. Heat 2 tbsp oil in pan and shallow fry prawns on high flame for 2 minutes until pink. Set aside.', durationSeconds: 120, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Quick searing keeps prawns tender.' },
      { instruction: 'In remaining oil, sauté chopped onions, ginger, and garlic on medium-low flame for 12 minutes until deeply caramelized and brown.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Deeply caramelized onions lend rich sweetness balancing the vinegar.' },
      { instruction: 'Add ground Balchão masala paste and cook until oil separates. Stir in brown sugar and seared prawns. Simmer for 5 minutes. Cool and bottle in glass jar or serve with warm poi bread.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Tastes even more sensational after 2-3 days aging.' }
    ],
    rating: 4.8, ratingsCount: 145, reviewsCount: 39
  },
  {
    id: 'ind-goan-chicken-xacuti',
    name: 'Goan Chicken Xacuti (Chacuti)',
    nameTe: 'గోవా చికెన్ జకుటి',
    nameHi: 'गोवा चिकन शकुती',
    description: 'Complex and aromatic Goan curry featuring chicken simmered in a dark roasted gravy of freshly grated coconut, white poppy seeds, star anise, nutmeg, and Kashmiri chilies.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 25, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chicken-xacuti', 'goan', 'roasted-coconut', 'poppy-seeds', 'star-anise', 'complex-spices'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '700g', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1.5 cups', isAvailable: false },
      { name: 'White Poppy Seeds (Khus Khus)', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Xacuti Whole Spices (Coriander, Fennel, Cumin, Star Anise, Mace, Nutmeg, Cloves)', quantity: '2 tbsp total', isAvailable: true },
      { name: 'Kashmiri Dry Red Chilies', quantity: '8 chilies', isAvailable: true },
      { name: 'Onions (Sliced for roasting & chopped for gravy)', quantity: '2 large & 1 medium', isAvailable: true },
      { name: 'Tamarind Pulp & Coconut Oil', quantity: '1 tbsp & 3 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadai', 'Blender'],
    steps: [
      { instruction: 'Dry roast all whole spices in a pan until fragrant. Separately roast grated coconut with sliced onions until deep mahogany brown. Blend both together with soaked poppy seeds and water into an ultra-smooth dark paste.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Roasting coconut to deep dark brown is the secret to Xacuti’s color and flavor.' },
      { instruction: 'Heat coconut oil in kadai. Add chopped onions and ginger garlic paste, sautéing until translucent golden.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Coconut oil harmonizes with the roasted coconut gravy.' },
      { instruction: 'Add chicken pieces, turmeric, and salt. Sear on high flame for 5 minutes until chicken is sealed.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Searing locks juices inside.' },
      { instruction: 'Pour in the ground Xacuti masala paste, tamarind pulp, and 2 cups warm water. Simmer on medium-low flame for 20 minutes until chicken is tender and gravy is thick, aromatic, and glistening with oil.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with traditional Goan Poi, crusty bread, or rice.' }
    ],
    rating: 4.9, ratingsCount: 160, reviewsCount: 43
  },
  {
    id: 'ind-goan-cafreal',
    name: 'Goan Chicken Cafreal',
    nameTe: 'గోవా చికెన్ కాఫ్రియల్',
    nameHi: 'गोवा चिकन कैफ्रियाल',
    description: 'Tangy, herby, and spicy pan-roasted chicken marinated in a vibrant green paste of fresh coriander, green chilies, ginger, garlic, cloves, cinnamon, and toddy vinegar.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chicken-cafreal', 'goan-portuguese', 'coriander-marinade', 'pan-roasted', 'toddy-vinegar'],
    ingredients: [
      { name: 'Chicken Drumsticks or Thighs (Scored deeply)', quantity: '700g', isAvailable: true },
      { name: 'Fresh Coriander Leaves with Tender Stems', quantity: '2 large bunches (3 cups packed)', isAvailable: false },
      { name: 'Green Chilies', quantity: '6-8', isAvailable: true },
      { name: 'Ginger & Garlic Cloves', quantity: '2 inches & 12 cloves', isAvailable: true },
      { name: 'Cloves, Cinnamon, Cardamom & Peppercorns', quantity: '1 tbsp total', isAvailable: true },
      { name: 'Toddy Vinegar or Lemon Juice', quantity: '3 tbsp', isAvailable: false },
      { name: 'Oil & Butter for frying', quantity: '3 tbsp each', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Skillet', 'Mixer Grinder'],
    steps: [
      { instruction: 'Grind coriander, green chilies, ginger, garlic, whole spices, vinegar, and salt into a thick, bright green aromatic Cafreal marinade paste without adding water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Coriander stems hold intense citrusy flavor; do not discard them.' },
      { instruction: 'Rub marinade generously over scored chicken, pushing deep into incisions. Marinate for at least 2 hours (or overnight).', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Deep scoring allows the vinegar and spices to penetrate right to the bone.' },
      { instruction: 'Heat oil and butter in a heavy cast iron skillet on medium-high flame. Place chicken pieces in single layer along with excess marinade.', durationSeconds: 120, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Cast iron creates beautiful dark charred caramelized crust.' },
      { instruction: 'Cover pan and cook on medium-low flame for 10 minutes on each side until chicken is tender. Uncover and roast on high heat for 3 minutes until exterior is caramelized and crusty. Serve with potato wedges and onion rings.', durationSeconds: 780, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve with traditional Goan Poi bread and potato fries.' }
    ],
    rating: 4.8, ratingsCount: 138, reviewsCount: 35
  },

  // 3. Gujarati
  {
    id: 'ind-gujarati-khaman-dhokla',
    name: 'Nylon Khaman Dhokla',
    nameTe: 'ఖమన్ ధోక్లా',
    nameHi: 'नायलॉन खमन ढोकला',
    description: 'Feather-light, spongy, and juicy steamed savory cakes made with gram flour, soaked in sweet-and-tangy mustard and green chili tempering water, garnished with fresh cilantro and coconut.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['khaman-dhokla', 'nylon-dhokla', 'gujarati', 'steamed-snack', 'sweet-tangy', 'spongy'],
    ingredients: [
      { name: 'Besan (Gram Flour, sieved)', quantity: '2 cups', isAvailable: true },
      { name: 'Citric Acid (Nimbu ke phool) or Lemon Juice', quantity: '1 tsp or 2 tbsp', isAvailable: true },
      { name: 'Sugar', quantity: '3 tbsp', isAvailable: true },
      { name: 'Eno Fruit Salt or Baking Soda', quantity: '1.5 tsp', isAvailable: true },
      { name: 'Mustard Seeds, Sesame Seeds, & Hing', quantity: '1 tsp each', isAvailable: true },
      { name: 'Green Chilies (Slit) & Curry Leaves', quantity: '4 chilies & 2 sprigs', isAvailable: true },
      { name: 'Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Steamer / Dhokla Pot', 'Greased Round Baking Tin'],
    steps: [
      { instruction: 'Whisk water, sugar, citric acid, salt, and 1 tbsp oil in a bowl until sugar dissolves completely. Sieve besan into the liquid, whisking in one direction into a smooth lump-free batter.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Whisking in one direction aerates the batter.' },
      { instruction: 'Heat water in steamer until boiling vigorously. Add Eno fruit salt to batter with 1 tsp water on top. The batter will instantly foam and double in volume. Gently fold and pour into greased tin immediately.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'prep', tips: 'Do not overmix after adding Eno; steam immediately while foaming.' },
      { instruction: 'Steam on high heat for 15-18 minutes until a toothpick inserted in center comes out clean. Rest 5 minutes, then unmold and slice into squares.', durationSeconds: 960, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Do not open steamer lid during first 12 minutes.' },
      { instruction: 'For tempering syrup: Heat 2 tbsp oil in pan. Splutter mustard seeds, sesame seeds, hing, slit green chilies, and curry leaves. Add 1 cup water and 2 tbsp sugar, bring to a boil. Pour warm syrup evenly over sliced dhoklas so they drink it up. Garnish with coconut and coriander.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'The sweet syrup makes the dhokla delightfully juicy and melting.' }
    ],
    rating: 4.9, ratingsCount: 210, reviewsCount: 58
  },
  {
    id: 'ind-gujarati-undhiyu',
    name: 'Surti Undhiyu (Mixed Winter Vegetable Casserole)',
    nameTe: 'గుజరాతీ ఉంధియు',
    nameHi: 'सूरति उंधियू',
    description: 'The crowning jewel of Gujarati winter feasts: baby eggplants, purple yam (kand), surti papdi beans, and baby potatoes tossed with fenugreek dumplings (muthias) in a green coconut-coriander masala.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 30, cookTimeMinutes: 40, servings: 6, difficulty: 'Hard',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['undhiyu', 'surti', 'winter-delicacy', 'muthiya', 'surti-papdi', 'fenugreek'],
    ingredients: [
      { name: 'Surti Papdi / Flat Beans (Stringed & split)', quantity: '2 cups', isAvailable: false },
      { name: 'Purple Yam (Kand) & Sweet Potatoes (Cubed)', quantity: '1 cup each', isAvailable: true },
      { name: 'Baby Potatoes & Baby Brinjals (Slit)', quantity: '6 each', isAvailable: true },
      { name: 'Methi Muthiya (Crisp fried fenugreek besan dumplings)', quantity: '12 dumplings', isAvailable: true },
      { name: 'Green Masala (Fresh coriander, green garlic, green chilies, ginger, grated coconut)', quantity: '1.5 cups', isAvailable: false },
      { name: 'Carom seeds (Ajwain) & Hing', quantity: '1 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Groundnut (Peanut) Oil', quantity: '1/3 cup', isAvailable: true }
    ],
    equipment: ['Heavy Earthen Pot or Large Kadai', 'Deep Frying Pan for Muthiyas'],
    steps: [
      { instruction: 'Prepare green masala by blending lots of fresh green garlic, coriander, ginger, green chilies, grated coconut, sesame seeds, lemon juice, sugar, and salt. Stuff slit baby eggplants and potatoes with part of this masala.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Green garlic (hara lehsun) is the soul of authentic Surti Undhiyu.' },
      { instruction: 'Shallow fry cubed purple yam and sweet potatoes in peanut oil until edges crisp. Fry methi muthias until golden and set aside.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Frying roots prevents them from disintegrating while braising.' },
      { instruction: 'Heat generous peanut oil in heavy pot. Add ajwain and hing. Add stringed surti papdi beans and soda bicarbonate pinch (to retain emerald green color). Sauté for 3 minutes.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Ajwain aids digestion of hearty beans.' },
      { instruction: 'Layer fried roots, stuffed eggplants, potatoes, remaining green masala, and 1 cup water. Cover tightly, simmer on low heat for 25 minutes. Gently fold in methi muthias in last 5 minutes. Serve with hot puri and sweet shrikhand.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Traditional Uttarayan feast pairing.' }
    ],
    rating: 5.0, ratingsCount: 195, reviewsCount: 54
  },
  {
    id: 'ind-gujarati-dal',
    name: 'Gujarati Khatti Meethi Dal',
    nameTe: 'గుజరాతీ ఖట్టీ మీఠీ దాల్',
    nameHi: 'गुजराती खट्टी मीठी दाल',
    description: 'Sweet, tangy, and aromatic boiled toor dal simmered with kokum or tamarind, pure jaggery, peanuts, tomatoes, and seasoned with cloves, cinnamon, and curry leaves.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 10, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['gujarati-dal', 'khatti-meethi', 'toor-dal', 'jaggery-kokum', 'comfort-food'],
    ingredients: [
      { name: 'Toor Dal (Cooked & churned smooth)', quantity: '1 cup dal (3 cups cooked)', isAvailable: true },
      { name: 'Raw Peanuts', quantity: '3 tbsp', isAvailable: true },
      { name: 'Kokum Petals or Lemon Juice', quantity: '4 petals or 2 tbsp', isAvailable: false },
      { name: 'Grated Jaggery (Gud)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Tomatoes (Diced) & Ginger-Chili Paste', quantity: '1 tomato & 1 tbsp', isAvailable: true },
      { name: 'Cinnamon, Cloves, Mustard seeds, & Cumin', quantity: '1 tsp total', isAvailable: true },
      { name: 'Ghee or Peanut Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Saucepan', 'Hand Blender / Mathani'],
    steps: [
      { instruction: 'Cook toor dal with peanuts and 3 cups water in pressure cooker for 4 whistles. Churn vigorously with mathani into a smooth, thin liquid.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Peanuts cook soft inside the dal and add delightful nutty bites.' },
      { instruction: 'Transfer dal liquid to saucepan. Add tomatoes, ginger-green chili paste, turmeric, chili powder, jaggery, kokum, and salt. Bring to a rolling boil.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Gujarati dal has a thin, pouring soup-like consistency.' },
      { instruction: 'In a tadka pan, heat ghee. Add mustard seeds, cumin, hing, cloves, cinnamon, dry red chili, and curry leaves. Let spices splutter and release sweet fragrance.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cinnamon and cloves provide the sweet warm spiced note.' },
      { instruction: 'Pour sizzling tadka into boiling dal, simmer on low heat for 8 minutes to meld sweet, sour, and spicy notes. Garnish with fresh cilantro and serve with steamed rice (Dal-Bhaat).', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Perfect balance of sour (kokum) and sweet (jaggery).' }
    ],
    rating: 4.8, ratingsCount: 125, reviewsCount: 31
  },
  {
    id: 'ind-gujarati-methi-thepla',
    name: 'Gujarati Methi Thepla',
    nameTe: 'గుజరాతీ మెంతి తేప్లా',
    nameHi: 'गुजराती मेथी थेपला',
    description: 'Thin, soft, and spiced whole wheat and gram flour flatbreads kneaded with fresh fenugreek leaves, yogurt, sesame seeds, and ajwain, cooked with oil. Stays fresh for days.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['methi-thepla', 'gujarati-travel-food', 'fenugreek-flatbread', 'healthy', 'sesame-seeds'],
    ingredients: [
      { name: 'Whole Wheat Flour (Atta) & Besan', quantity: '2 cups & 3 tbsp', isAvailable: true },
      { name: 'Fresh Fenugreek Leaves (Methi, finely chopped)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Fresh Curd (Yogurt)', quantity: '1/3 cup', isAvailable: true },
      { name: 'White Sesame Seeds & Ajwain', quantity: '1 tbsp & 1 tsp', isAvailable: false },
      { name: 'Turmeric, Kashmiri Chili, & Coriander Powder', quantity: '1/2 tsp, 1 tsp, 1 tsp', isAvailable: true },
      { name: 'Oil (For dough and shallow frying)', quantity: '1/4 cup', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Rolling Pin'],
    steps: [
      { instruction: 'Wash methi leaves thoroughly, chop finely, and sprinkle a pinch of salt to draw out bitterness. Mix with wheat flour, besan, sesame seeds, ajwain, spice powders, yogurt, 2 tbsp oil, and salt.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Yogurt keeps the theplas incredibly soft for days.' },
      { instruction: 'Knead into a soft, smooth dough using minimal water. Rest 10 minutes. Divide into small lemon-sized balls.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not let dough rest too long; methi releases moisture.' },
      { instruction: 'Roll out very thin into 6-7 inch round discs using dry flour dusting. Place onto hot tawa.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Thepla must be rolled much thinner than regular parathas.' },
      { instruction: 'Cook on medium flame for 30 seconds, flip, brush with oil, flip again and press gently with spatula until faint golden spots appear. Stack on a plate immediately to maintain softness.', durationSeconds: 90, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Serve with sweet mango chunda or spicy pickle and hot masala chai.' }
    ],
    rating: 4.9, ratingsCount: 190, reviewsCount: 48
  },
  {
    id: 'ind-gujarati-kesar-shrikhand',
    name: 'Gujarati Kesar Pista Shrikhand',
    nameTe: 'కేసర్ శ్రీఖండ్',
    nameHi: 'गुजराती केसर पिस्ता श्रीखंड',
    description: 'Thick, creamy, and velvety dessert crafted from hung curd (chakka) whipped with powdered sugar, fragrant saffron milk, freshly crushed cardamom, and toasted pistachios.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 15, cookTimeMinutes: 0, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['shrikhand', 'kesar-pista', 'hung-curd', 'gujarati-dessert', 'festive-sweet'],
    ingredients: [
      { name: 'Fresh Full-Fat Curd (Hung for 8 hrs to make Chakka)', quantity: '4 cups curd (yields 1.5 cups chakka)', isAvailable: true },
      { name: 'Powdered Sugar (Sieved)', quantity: '3/4 cup', isAvailable: true },
      { name: 'Saffron Strands (Kesar, dissolved in 1 tbsp warm milk)', quantity: '20 strands', isAvailable: false },
      { name: 'Cardamom Powder & Nutmeg pinch', quantity: '1/2 tsp & 1/8 tsp', isAvailable: false },
      { name: 'Slivered Pistachios & Almonds', quantity: '2 tbsp', isAvailable: false }
    ],
    equipment: ['Muslin Cloth & Strainer', 'Whisk or Fine Sieve (Puran Chalni)'],
    steps: [
      { instruction: 'Pour curd into a clean muslin cloth, tie securely, and hang over a bowl in the refrigerator for 8 hours to drain whey completely. You will get firm, thick Chakka.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Hanging in refrigerator prevents curd from souring.' },
      { instruction: 'Pass chakka through a fine mesh sieve with a spoon into a clean bowl to ensure zero graininess.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Passing through sieve creates the silky, cloud-like texture.' },
      { instruction: 'Add powdered sugar, saffron milk, cardamom powder, and nutmeg. Whisk gently with a hand whisk until glossy, smooth, and pale gold in color.', durationSeconds: 180, isTimed: true, heatLevel: 'off', actionType: 'stir', tips: 'Do not over-whisk with electric mixer or it will turn runny.' },
      { instruction: 'Fold in half of sliced pistachios and almonds. Chill in refrigerator for 2 hours before serving cold with hot, puffed puris.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Classic pairing: Puri, Aloo Bhaji, and Shrikhand.' }
    ],
    rating: 4.9, ratingsCount: 175, reviewsCount: 46
  },
  {
    id: 'ind-gujarati-handvo',
    name: 'Gujarati Baked Handvo',
    nameTe: 'గుజరాతీ హాండ్వో',
    nameHi: 'गुजराती हांडवो',
    description: 'Crisp-crusted savory baked lentil and rice cake packed with grated bottle gourd (lauki), tempered in sesame and mustard seeds, and spiced with ginger and green chilies.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 20, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['handvo', 'gujarati-cake', 'lauki', 'sesame-crust', 'savory-lentil'],
    ingredients: [
      { name: 'Mixed Dal & Rice (Rice, Chana dal, Toor dal, Urad dal, soaked & fermented)', quantity: '2 cups batter', isAvailable: true },
      { name: 'Bottle Gourd (Lauki / Dudhi, grated)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Ginger & Green Chili Paste', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'White Sesame Seeds & Mustard Seeds', quantity: '2 tbsp & 1 tsp', isAvailable: false },
      { name: 'Turmeric, Chili Powder & Hing', quantity: '1/2 tsp, 1 tsp, 1/4 tsp', isAvailable: true },
      { name: 'Enos Fruit Salt or Soda', quantity: '1 tsp', isAvailable: true },
      { name: 'Peanut Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Skillet with Lid or Oven'],
    steps: [
      { instruction: 'Mix fermented rice-lentil batter with grated bottle gourd, ginger-chili paste, turmeric, chili powder, lemon juice, 1 tsp sugar, and salt. Stir in Eno fruit salt just before cooking.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grated bottle gourd keeps the dense lentil cake moist and tender.' },
      { instruction: 'Heat 2 tbsp oil in heavy cast iron skillet. Splutter mustard seeds, sesame seeds, and hing until crackling.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sesame seeds form a nutty, golden crunchy bottom crust.' },
      { instruction: 'Pour batter into pan, spreading evenly to 1-inch thickness. Sprinkle more sesame seeds on top. Cover with tight lid and cook on low heat for 15-18 minutes until bottom is deep golden crisp.', durationSeconds: 1080, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Low heat ensures center cooks through while crust crisps.' },
      { instruction: 'Carefully flip cake over, drizzle 1 tsp oil around edges, and cook uncovered for 8 minutes until second side is equally crisp. Slice into wedges and serve with green chutney.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Enjoy hot with a steaming cup of masala chai.' }
    ],
    rating: 4.8, ratingsCount: 110, reviewsCount: 29
  },
  {
    id: 'ind-gujarati-sev-tameta',
    name: 'Kathiyawadi Sev Tameta Nu Shaak',
    nameTe: 'సేవ్ టొమాటో కర్రీ',
    nameHi: 'काठियावाड़ी सेव तमेता नु शाक',
    description: 'Vibrant and quick sweet-spicy Kathiyawadi curry of juicy tomatoes cooked in jaggery, red chili, and cumin gravy, topped generously with crunchy besan sev.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 10, cookTimeMinutes: 12, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['sev-tameta', 'kathiyawadi', 'gujarati-quick', 'besan-sev', 'tomato-curry'],
    ingredients: [
      { name: 'Juicy Ripe Tomatoes (Roughly chopped)', quantity: '4 large', isAvailable: true },
      { name: 'Thick Besan Sev (Ratlaami or Gujarati Gathiya)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Jaggery (Gud, grated)', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Ginger & Garlic (Finely minced)', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Kashmiri Chili, Turmeric & Coriander powder', quantity: '1.5 tsp, 1/2 tsp, 1 tbsp', isAvailable: true },
      { name: 'Cumin seeds & Hing', quantity: '1 tsp & 1/4 tsp', isAvailable: true },
      { name: 'Peanut Oil', quantity: '2 tbsp', isAvailable: true }
    ],
    equipment: ['Pan / Kadai'],
    steps: [
      { instruction: 'Heat peanut oil in pan. Crackle cumin seeds and hing. Add minced ginger, garlic, and green chilies, sautéing 1 minute.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Fresh garlic gives classic Kathiyawadi kick.' },
      { instruction: 'Add chopped tomatoes, turmeric, red chili powder, coriander powder, jaggery, and salt. Cook on medium flame for 5 minutes until tomatoes soften slightly into juicy gravy.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Do not overcook tomatoes into a paste; keep chunks intact.' },
      { instruction: 'Add 1/2 cup water, simmer for 3 minutes to create rich sweet-tangy sauce. Turn off heat.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Add sev only at the moment of serving so it retains crunch.' },
      { instruction: 'Sprinkle thick besan sev generously over hot tomato gravy, garnish with cilantro, and serve immediately with hot bajra rotla or thepla.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Kathiyawadi comfort food at its finest.' }
    ],
    rating: 4.8, ratingsCount: 135, reviewsCount: 34
  },
  {
    id: 'ind-gujarati-basundi',
    name: 'Gujarati Kesar Charoli Basundi',
    nameTe: 'గుజరాతీ బాసుందీ',
    nameHi: 'गुजराती केसर चारोली बासुंदी',
    description: 'Thickened, slow-reduced whole milk dessert delicately flavored with saffron, cardamom, nutmeg, and crunchy charoli (chironji) seeds and slivered nuts.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 10, cookTimeMinutes: 40, servings: 4, difficulty: 'Easy',
    cuisine: 'Gujarati', region: 'West Indian', state: 'Gujarat', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['basundi', 'charoli', 'gujarati-dessert', 'reduced-milk', 'saffron-cardamom'],
    ingredients: [
      { name: 'Full Cream Buffalo or Cow Milk', quantity: '5 cups (1.2 liters)', isAvailable: true },
      { name: 'Sugar', quantity: '1/3 cup', isAvailable: true },
      { name: 'Saffron Strands (Kesar)', quantity: '15 strands', isAvailable: false },
      { name: 'Charoli / Chironji Seeds', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Cardamom & Nutmeg Powder', quantity: '1/2 tsp & 1/8 tsp', isAvailable: false },
      { name: 'Almonds & Pistachios (Slivered)', quantity: '2 tbsp', isAvailable: false }
    ],
    equipment: ['Wide Heavy Bottom Kadai (Kadhai)'],
    steps: [
      { instruction: 'Bring milk to a boil in wide heavy kadai. Lower heat to medium-low. As cream skin (malai) forms on surface, scrape it to the sides of pan.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Wide pan promotes faster surface evaporation.' },
      { instruction: 'Simmer for 25 minutes, stirring bottom frequently to prevent scorching, until milk reduces to half its volume.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Scrape the creamy dried milk from sides back into the pot.' },
      { instruction: 'Add sugar, saffron strands, cardamom powder, nutmeg, and charoli seeds. Cook on low heat for 5 more minutes until sugar dissolves completely.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Charoli seeds provide authentic nutty crunch unique to Western sweets.' },
      { instruction: 'Remove from heat, fold in slivered almonds and pistachios. Chill in refrigerator for 2 hours and serve cold with hot crispy puris.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Rich, luscious, and celebratory.' }
    ],
    rating: 4.9, ratingsCount: 145, reviewsCount: 38
  },
  {
    id: 'ind-maha-thalipeeth',
    name: 'Maharashtrian Bhajani Thalipeeth',
    nameTe: 'మహారాష్ట్ర తాలీపీట్',
    nameHi: 'महाराष्ट्रीयन थालीपीठ',
    description: 'Multi-grain spiced skillet flatbread made from roasted multigrain Bhajani flour (jowar, bajra, rice, chana dal), chopped onions, fresh coriander, and sesame seeds.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'breakfast',
    tags: ['thalipeeth', 'bhajani', 'multigrain', 'maharashtrian-breakfast', 'white-butter'],
    ingredients: [
      { name: 'Thalipeeth Bhajani Flour (Or mix of Jowar, Bajra, Besan, Rice flour)', quantity: '2 cups', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '1 large', isAvailable: true },
      { name: 'Green Chilies & Ginger (Minced)', quantity: '2 chilies & 1 inch', isAvailable: true },
      { name: 'White Sesame Seeds & Ajwain', quantity: '1.5 tbsp & 1 tsp', isAvailable: false },
      { name: 'Fresh Coriander (Finely chopped)', quantity: '1/2 cup', isAvailable: false },
      { name: 'Desi Ghee or Peanut Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Tawa', 'Clean Muslin Cloth / Plastic sheet for patting'],
    steps: [
      { instruction: 'In a bowl, mix Bhajani flour with chopped onions, green chilies, ginger, sesame seeds, ajwain, turmeric, chili powder, coriander, and salt. Knead into soft pliable dough with warm water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not rest dough too long as onions release moisture.' },
      { instruction: 'Place a damp muslin cloth or greased sheet on flat surface. Take a ball of dough and pat it thin with fingers into a 6-inch disc. Make 3-4 small holes in center.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Holes allow oil to circulate for crisp frying.' },
      { instruction: 'Carefully invert thalipeeth onto hot greased cast iron tawa. Peel away cloth. Drizzle drops of ghee or oil in the holes and around edges.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Iron tawa gives wonderful rustic char.' },
      { instruction: 'Cover with lid and cook on medium flame for 3 minutes until bottom is golden and crisp. Flip and cook second side for 2 minutes uncovered. Serve hot with homemade white butter (Loni) and curd.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Hearty, wholesome, and deeply satisfying.' }
    ],
    rating: 4.8, ratingsCount: 120, reviewsCount: 31
  },
  {
    id: 'ind-maha-bharli-vangi',
    name: 'Maharashtrian Bharli Vangi (Stuffed Eggplant)',
    nameTe: 'మహారాష్ట్ర బర్లీ వాంగీ',
    nameHi: 'महाराष्ट्रीयन भरली वांगी',
    description: 'Baby purple eggplants stuffed with a rich roasted peanut, desiccated coconut, sesame, and aromatic Goda masala mixture, braised in a thick savory gravy.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Maharashtrian', region: 'West Indian', state: 'Maharashtra', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['bharli-vangi', 'stuffed-brinjal', 'goda-masala', 'roasted-peanut', 'maharashtrian'],
    ingredients: [
      { name: 'Small Purple Eggplants / Brinjals (Slit in four)', quantity: '8 brinjals', isAvailable: true },
      { name: 'Roasted Peanuts (Coarsely crushed)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Dry Grated Coconut (Kopra, roasted)', quantity: '1/4 cup', isAvailable: false },
      { name: 'White Sesame Seeds (Roasted)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Goda Masala & Kanda Lasun Masala', quantity: '1.5 tbsp each', isAvailable: false },
      { name: 'Jaggery & Tamarind Paste', quantity: '1 tsp & 1 tbsp', isAvailable: true },
      { name: 'Oil & Mustard Seeds', quantity: '3 tbsp & 1 tsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadai with tight lid'],
    steps: [
      { instruction: 'Mix crushed roasted peanuts, roasted coconut, sesame seeds, goda masala, kanda lasun masala, jaggery, tamarind, and salt into stuffing. Stuff brinjals generously.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Goda masala provides the signature warm, sweet-spiced Maharashtrian aroma.' },
      { instruction: 'Heat oil in kadai. Splutter mustard seeds, hing, and curry leaves. Place stuffed brinjals and shallow fry on medium flame for 5 minutes until skin softens.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Turning brinjals gently ensures even searing.' },
      { instruction: 'Add remaining peanut stuffing mixture, 1.5 cups warm water, and mix gently. Cover with lid and cook on low heat for 15 minutes until brinjals are fork-tender and oil floats on surface.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Place water on top lid (traditional water-lid technique) to prevent burning.' },
      { instruction: 'Garnish with fresh coriander and serve with hot jowar or bajra bhakri.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'A staple of rural Maharashtrian celebrations.' }
    ],
    rating: 4.8, ratingsCount: 135, reviewsCount: 36
  },
  {
    id: 'ind-goan-chicken-vindaloo',
    name: 'Authentic Goan Chicken Vindaloo',
    nameTe: 'గోవా చికెన్ విందాలూ',
    nameHi: 'गोवा चिकन विंदालू',
    description: 'World-famous Goan-Portuguese specialty (Vinha d’Alhos): tender chicken slow-cooked with garlic, Kashmiri chilies, cinnamon, cloves, cumin, and palm vinegar for intense tangy heat.',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 20, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['chicken-vindaloo', 'goan-portuguese', 'toddy-vinegar', 'garlic-chili', 'spicy-tangy'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '700g', isAvailable: true },
      { name: 'Goan Coconut or Toddy Vinegar (Or cider vinegar)', quantity: '1/3 cup', isAvailable: false },
      { name: 'Garlic Cloves (Whole peeled)', quantity: '15 cloves', isAvailable: true },
      { name: 'Kashmiri Dry Red Chilies', quantity: '10 chilies', isAvailable: true },
      { name: 'Cumin, Mustard, Cinnamon, & Cloves', quantity: '1 tbsp total', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '2 large', isAvailable: true },
      { name: 'Oil & Brown Sugar', quantity: '3 tbsp & 1 tsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Pot'],
    steps: [
      { instruction: 'Soak dry Kashmiri red chilies and whole spices in vinegar for 30 minutes. Blend with whole garlic cloves into a smooth fiery red Vindaloo masala paste without water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Vindaloo derives from "Vinha" (vinegar) and "Alhos" (garlic).' },
      { instruction: 'Marinate chicken in half of the vindaloo paste and salt for 1 hour.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Acidic vinegar marinade tenderizes poultry meat deeply.' },
      { instruction: 'Heat oil in pot. Sauté chopped onions on medium heat until golden brown. Add remaining vindaloo paste and sauté until oil separates.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cooking the vinegar paste removes sharp raw acid.' },
      { instruction: 'Add marinated chicken, brown on high flame for 5 minutes. Pour 1.5 cups water and brown sugar. Cover and simmer on low heat for 20 minutes until chicken is fork tender. Rest 4 hours before serving.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Resting overnight allows vinegar and spices to harmonize into complex flavors.' }
    ],
    rating: 4.9, ratingsCount: 165, reviewsCount: 47
  },
  {
    id: 'ind-goan-bebinca',
    name: 'Traditional Goan Bebinca (7-Layer Cake)',
    nameTe: 'గోవా బెబింకా కేక్',
    nameHi: 'पारंपरिक गोवा बेबिंका केक',
    description: 'The queen of Goan desserts: luxurious multi-layered baked pudding made with thick coconut milk, egg yolks, sugar, pure ghee, and grated nutmeg, grilled layer by layer to golden caramel perfection.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 30, cookTimeMinutes: 70, servings: 8, difficulty: 'Hard',
    cuisine: 'Goan', region: 'West Indian', state: 'Goa', category: 'Sweets & Desserts',
    dietaryType: 'non-veg', dietPreference: 'egg', mealType: 'snack',
    tags: ['bebinca', 'goan-dessert', 'coconut-milk', 'layered-cake', 'egg-yolks', 'festive-christmas'],
    ingredients: [
      { name: 'Thick Coconut Milk (First extract)', quantity: '2 cups', isAvailable: true },
      { name: 'Egg Yolks (Whisked)', quantity: '8 egg yolks', isAvailable: true },
      { name: 'Sugar', quantity: '1.5 cups', isAvailable: true },
      { name: 'All-Purpose Flour (Maida, sieved)', quantity: '1 cup', isAvailable: true },
      { name: 'Pure Desi Ghee (Melted)', quantity: '3/4 cup', isAvailable: true },
      { name: 'Nutmeg Powder & Salt', quantity: '1/2 tsp & pinch', isAvailable: false }
    ],
    equipment: ['Round Cake Tin', 'Oven with Top Grill / Broiler'],
    steps: [
      { instruction: 'Dissolve sugar in thick coconut milk. Whisk in egg yolks, flour, nutmeg powder, and salt until completely smooth. Strain through fine sieve to remove any egg chalazae.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Straining ensures each layer cooks with glassy, custard-like smoothness.' },
      { instruction: 'Divide batter into two bowls. Keep one natural golden and add 1 tbsp caramelized sugar to the second for contrasting dark layers.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Two-tone batters create dramatic striping when sliced.' },
      { instruction: 'Grease cake tin with 1 tbsp melted ghee. Pour 1/2 cup batter to form first layer. Bake under oven grill (top broil 180°C) for 8-10 minutes until set and light golden.', durationSeconds: 540, isTimed: true, heatLevel: 'medium', actionType: 'bake', tips: 'Only top heat is used so each layer browns individually.' },
      { instruction: 'Brush surface with melted ghee, pour 1/2 cup of contrasting dark batter, and grill 8 minutes. Repeat process for 7 layers. Cool completely for 4 hours before unmolding and slicing into gorgeous striped wedges.', durationSeconds: 3000, isTimed: true, heatLevel: 'medium', actionType: 'bake', tips: 'Serve with vanilla ice cream or warm as is.' }
    ],
    rating: 5.0, ratingsCount: 190, reviewsCount: 55
  }
];

module.exports = { recipes };

