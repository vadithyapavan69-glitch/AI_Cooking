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
  momo: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  thukpa: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
};

const recipes = [
  // 1. Bengali
  {
    id: 'ind-bengali-kosha-mangsho',
    name: 'Bengali Kosha Mangsho (Slow Cooked Mutton)',
    nameTe: 'బెంగాలీ కోషా మాంక్షో',
    nameHi: 'बंगाली कोशा मांगशो (मटन)',
    description: 'Slow-roasted spicy Bengali mutton cooked in smoking mustard oil with caramelized onions, ginger-garlic paste, yogurt, and whole spices until a thick, glistening dark-brown glaze coats every tender piece.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 25, cookTimeMinutes: 55, servings: 4, difficulty: 'Medium',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'lunch',
    tags: ['kosha-mangsho', 'bengali-mutton', 'mustard-oil', 'slow-roasted', 'sunday-special', 'luchi-side'],
    ingredients: [
      { name: 'Mutton (Cut with bone & fat)', quantity: '750g', isAvailable: true },
      { name: 'Mustard Oil (Kachi Ghani)', quantity: '1/3 cup', isAvailable: true },
      { name: 'Potatoes (Large, halved & fried golden)', quantity: '3 potatoes', isAvailable: true },
      { name: 'Onions (Finely sliced)', quantity: '3 large', isAvailable: true },
      { name: 'Ginger & Garlic Paste (Freshly stone ground)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Thick Whisked Curd (Doi)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Kashmiri Chili & Bengali Garam Masala', quantity: '2 tsp & 1 tsp', isAvailable: true },
      { name: 'Sugar (For caramelizing)', quantity: '1 tsp', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Kadhai', 'Pressure Cooker or Degchi'],
    steps: [
      { instruction: 'Marinate mutton with yogurt, mustard oil, ginger-garlic paste, turmeric, Kashmiri chili powder, and salt for 2 hours.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Raw mustard oil and curd in marinade break down connective tissue.' },
      { instruction: 'Heat mustard oil in cast iron kadhai until smoking. Fry potato halves with a pinch of turmeric and salt until golden-crusted. Set aside.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Crispy fried potatoes are non-negotiable in an authentic Bengali mangsho.' },
      { instruction: 'Add 1 tsp sugar to hot oil, let it caramelize to deep amber (gives deep mahogany color). Add whole garam masala and sliced onions. Sauté patiently for 12 minutes until dark golden brown.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sugar caramelization gives the characteristic deep brown hue.' },
      { instruction: 'Add marinated mutton and fry (koshano) on medium-high flame for 25 minutes while scraping pan bottom continuously until oil separates and spices form a thick dark coating. Add fried potatoes and 1.5 cups hot water. Cover and slow cook until fork tender.', durationSeconds: 2100, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with piping hot puffy Luchis or fragrant Basanti Pulao.' }
    ],
    rating: 5.0, ratingsCount: 240, reviewsCount: 72
  },
  {
    id: 'ind-bengali-macher-jhol',
    name: 'Bengali Rui Macher Patla Jhol',
    nameTe: 'బెంగాలీ రూయ్ చేపల పులుసు',
    nameHi: 'बंगाली रुई माछेर पातला झोल',
    description: 'Light, soothing, and easily digestible everyday Bengali fish stew made with fresh Rohu or Katla steaks, potatoes, pointed gourd (potol) or cauliflower, seasoned with kalonji (nigella seeds) and green chilies.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['macher-jhol', 'rohu-fish', 'patla-jhol', 'bengali-comfort', 'kalonji', 'mustard-oil'],
    ingredients: [
      { name: 'Rohu or Katla Fish Steaks', quantity: '500g (4-5 pieces)', isAvailable: true },
      { name: 'Potatoes (Peeled & cut lengthwise into wedges)', quantity: '2 medium', isAvailable: true },
      { name: 'Pointed Gourd (Potol) or Cauliflower florets', quantity: '1 cup', isAvailable: true },
      { name: 'Mustard Oil', quantity: '3 tbsp', isAvailable: true },
      { name: 'Kalonji (Nigella seeds)', quantity: '1 tsp', isAvailable: true },
      { name: 'Green Chilies (Slit)', quantity: '4', isAvailable: true },
      { name: 'Cumin Paste (Jeera bata) & Turmeric', quantity: '1 tbsp & 1 tsp', isAvailable: true },
      { name: 'Fresh Coriander Leaves', quantity: 'For garnish', isAvailable: false }
    ],
    equipment: ['Kadhai (Wok)'],
    steps: [
      { instruction: 'Rub fish steaks with turmeric and salt. Heat mustard oil until smoking, gently fry fish for 2 minutes on each side until light golden. Drain.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Do not over-fry freshwater fish to keep inside tender and juicy.' },
      { instruction: 'In same oil, sauté potato wedges and pointed gourd with a pinch of turmeric and salt for 3 minutes until light golden.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sautéing vegetables locks in their natural sweetness.' },
      { instruction: 'Add kalonji seeds and slit green chilies to oil. Pour freshly ground cumin paste dissolved in 2 cups warm water with turmeric and salt.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Kalonji gives the quintessential Bengali aroma.' },
      { instruction: 'Bring broth to a rolling boil. Slide in fried fish and vegetables. Simmer covered on medium flame for 8-10 minutes until potatoes are soft. Garnish with fresh cilantro and serve with hot steamed rice.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Pure comfort on a warm afternoon.' }
    ],
    rating: 4.8, ratingsCount: 160, reviewsCount: 38
  },
  {
    id: 'ind-bengali-shorshe-ilish',
    name: 'Royal Bengali Shorshe Ilish',
    nameTe: 'బెంగాలీ సోర్షే ఇలిష్ (హిలసా)',
    nameHi: 'बंगाली शोरशे इलिश (हिल्सा)',
    description: 'The supreme festival delicacy of Bengal: tender Queen of Fish (Hilsa) steaks gently simmered in a sharp, pungent paste of yellow and black mustard seeds, green chilies, and cold-pressed mustard oil.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['shorshe-ilish', 'hilsa-fish', 'mustard-paste', 'monsoon-delicacy', 'bengali-heritage'],
    ingredients: [
      { name: 'Fresh Hilsa (Ilish) Steaks', quantity: '4 thick pieces (500g)', isAvailable: true },
      { name: 'Yellow & Black Mustard Seeds (Shorshe, soaked 20 mins)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Slit Green Chilies', quantity: '6-8 chilies', isAvailable: true },
      { name: 'Pure Kachi Ghani Mustard Oil', quantity: '4 tbsp', isAvailable: true },
      { name: 'Kalonji (Nigella seeds) & Turmeric', quantity: '1/2 tsp & 1 tsp', isAvailable: true }
    ],
    equipment: ['Heavy Kadhai with tight lid', 'Blender / Sil-Nora'],
    steps: [
      { instruction: 'Grind soaked yellow and black mustard seeds with 2 green chilies, a pinch of salt, and little water into an ultra-smooth paste. Strain through a fine sieve to discard mustard husks.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Adding salt and green chili while grinding prevents mustard from turning bitter.' },
      { instruction: 'Rub Hilsa steaks gently with turmeric and salt.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Hilsa is prized for its delicate natural sweetness and oily texture.' },
      { instruction: 'Heat 3 tbsp mustard oil in kadhai. Crackle kalonji seeds and slit green chilies. Add strained mustard paste, turmeric, 1 cup water, and salt. Bring to a gentle boil.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook mustard on high heat or the pungent hit will dissipate.' },
      { instruction: 'Slide raw Hilsa steaks into bubbling gravy. Cover with tight lid and cook on low-medium flame for 6 minutes. Turn fish gently, cook for 4 more minutes. Drizzle 1 tbsp raw mustard oil over top, turn off heat, and rest 5 minutes.', durationSeconds: 600, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Raw mustard oil added at the end provides the signature pungent kick (Jhaanjh).' }
    ],
    rating: 5.0, ratingsCount: 220, reviewsCount: 68
  },
  {
    id: 'ind-bengali-chingri-malai-curry',
    name: 'Bengali Golda Chingri Malai Curry',
    nameTe: 'గోల్డా చింగ్రీ మలై కర్రీ',
    nameHi: 'बंगाली झींगा मलाई करी',
    description: 'Decadent celebratory Bengali curry featuring giant freshwater tiger prawns (Golda Chingri) simmered in a silky, mildly spiced reduction of fresh coconut milk, ghee, and whole garam masala.',
    imageUrl: IMAGES.prawn,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Medium',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'dinner',
    tags: ['chingri-malai-curry', 'tiger-prawns', 'coconut-milk', 'bengali-festive', 'creamy-seafood'],
    ingredients: [
      { name: 'Jumbo Prawns or Tiger Prawns (Cleaned with heads intact)', quantity: '500g (6-8 large)', isAvailable: true },
      { name: 'Thick Coconut Milk (Freshly extracted)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Mustard Oil & Pure Desi Ghee', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Finely Grated Onion Paste & Ginger Paste', quantity: '1/2 cup & 1 tbsp', isAvailable: true },
      { name: 'Whole Garam Masala (Green cardamom, cinnamon, cloves)', quantity: '1 tsp total', isAvailable: true },
      { name: 'Kashmiri Chili & Turmeric Powder', quantity: '1 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Sugar & Slit Green Chilies', quantity: '1 tsp & 4 chilies', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Kadhai'],
    steps: [
      { instruction: 'Clean prawns, keep tails and heads intact for rich prawn flavor. Toss with turmeric and salt. Flash fry in mustard oil on high flame for 60 seconds until pink. Remove immediately.', durationSeconds: 60, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Never over-fry prawns; flash cooking retains juiciness.' },
      { instruction: 'In same pan, add ghee, crackle whole cardamom, cinnamon, and bay leaf. Add grated onion paste and sauté on medium flame until light golden.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Onion paste must be smooth so sauce stays velvety.' },
      { instruction: 'Add ginger paste, turmeric, Kashmiri chili powder, sugar, and salt. Sauté for 2 minutes. Pour in thick coconut milk and slit green chilies. Bring to a gentle simmer.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'The slight sweetness from sugar and coconut milk defines Malai Curry.' },
      { instruction: 'Slide in seared prawns with their resting juices. Simmer on low heat for 5-6 minutes until gravy turns glossy and oil separates. Serve hot with fragrant Basmati or Gobindobhog rice.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'A royal banquet dish in Bengali culture.' }
    ],
    rating: 4.9, ratingsCount: 195, reviewsCount: 54
  },
  {
    id: 'ind-bengali-chholar-dal-luchi',
    name: 'Bengali Chholar Dal with Puffed Luchi',
    nameTe: 'బెంగాలీ ఛోలార్ దాల్ మరియు లూచీ',
    nameHi: 'बंगाली छोलार दाल और लुची',
    description: 'Festive breakfast of golden, flaky deep-fried flatbreads (luchi) made with maida, paired with slow-cooked sweet-and-savory chana dal garnished with fried coconut chips and raisins.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Breakfast & Tiffin',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['chholar-dal', 'luchi', 'durga-puja', 'coconut-chips', 'chana-dal', 'bengali-breakfast'],
    ingredients: [
      { name: 'Chana Dal (Bengal Gram, soaked 2 hrs)', quantity: '1.5 cups', isAvailable: true },
      { name: 'All-Purpose Flour (Maida) for Luchi', quantity: '2 cups', isAvailable: true },
      { name: 'Fresh Coconut Slices (Narkel kuchi, thinly sliced)', quantity: '1/4 cup', isAvailable: false },
      { name: 'Pure Desi Ghee', quantity: '3 tbsp for dal + 2 tbsp for dough', isAvailable: true },
      { name: 'Ginger Paste & Cumin Powder', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Whole Garam Masala & Bay Leaf', quantity: '1 tsp total', isAvailable: true },
      { name: 'Sugar & Raisins (Kishmish)', quantity: '1.5 tbsp & 2 tbsp', isAvailable: true },
      { name: 'White Oil (For deep frying luchis)', quantity: '2.5 cups', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Deep Frying Kadhai', 'Rolling Pin'],
    steps: [
      { instruction: 'Pressure cook soaked chana dal with 3.5 cups water, turmeric, bay leaf, and salt for 4 whistles until grains are tender but retain their whole shape.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Chana dal should never be mashed like toor dal; each grain must remain distinct.' },
      { instruction: 'Heat 2 tbsp ghee in pan. Fry coconut slices and raisins on low flame until golden brown and aromatic. Set aside.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Crunchy coconut bites are the signature surprise in every spoonful.' },
      { instruction: 'In same ghee, splutter cumin seeds, dry red chili, and whole garam masala. Add ginger paste, cumin powder, and chili powder dissolved in little water. Cook 1 minute, add boiled dal, sugar, and fried coconut chips. Simmer 6 minutes until thick.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Sweetness is characteristic of traditional Chholar Dal.' },
      { instruction: 'For luchi: Knead maida with salt, 2 tbsp warm ghee (moyen), and water into soft dough. Roll small discs without dry flour. Deep fry in hot white oil until puffed white like balloons. Drain and serve with steaming dal.', durationSeconds: 180, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Luchis are fried pale white, not browned like puris.' }
    ],
    rating: 5.0, ratingsCount: 210, reviewsCount: 62
  },
  {
    id: 'ind-bengali-aloo-posto',
    name: 'Bengali Aloo Posto',
    nameTe: 'బెంగాలీ ఆలూ పోస్తో',
    nameHi: 'बंगाली आलू पोस्तो',
    description: 'Iconic Bengali comfort classic: tender diced potatoes braised in a stone-ground white poppy seed paste (posto bata), green chilies, and cold-pressed mustard oil with kalonji.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['aloo-posto', 'poppy-seeds', 'bengali-comfort', 'mustard-oil', 'biulir-dal-side'],
    ingredients: [
      { name: 'Potatoes (Peeled & cut into uniform 1/2 inch cubes)', quantity: '4 medium', isAvailable: true },
      { name: 'White Poppy Seeds (Posto / Khus Khus, soaked in warm water)', quantity: '4 tbsp', isAvailable: false },
      { name: 'Kalonji (Nigella seeds)', quantity: '1/2 tsp', isAvailable: true },
      { name: 'Green Chilies (Slit & ground with posto)', quantity: '5 chilies', isAvailable: true },
      { name: 'Mustard Oil (Kachi Ghani)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Turmeric Powder & Salt', quantity: '1/4 tsp & to taste', isAvailable: true }
    ],
    equipment: ['Kadhai', 'Mixer Grinder or Sil-Nora'],
    steps: [
      { instruction: 'Grind soaked poppy seeds with 2 green chilies and 3 tbsp water on sil-nora or mixer grinder into a thick, creamy white paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Adding green chili while grinding helps break the hard poppy seeds into velvet paste.' },
      { instruction: 'Heat 2 tbsp mustard oil in kadhai until smoking. Add kalonji seeds and slit green chilies until aromatic. Add potato cubes and sauté on medium flame for 5 minutes without browning.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Potatoes should absorb the oil without turning crisp.' },
      { instruction: 'Add 1/4 tsp turmeric, salt, and 1 cup warm water. Cover and cook on medium flame for 8 minutes until potatoes are 80% tender.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Add posto paste only after potatoes are nearly cooked.' },
      { instruction: 'Add ground poppy seed paste and 2 slit green chilies. Mix gently and simmer uncovered for 3-4 minutes until gravy reduces and wraps potatoes in a creamy coat. Drizzle 1 tbsp raw mustard oil over top and turn off heat.', durationSeconds: 240, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Classic pairing with Biulir Dal (fennel-spiced urad dal) and steamed rice.' }
    ],
    rating: 4.9, ratingsCount: 170, reviewsCount: 45
  },
  {
    id: 'ind-bengali-mishti-doi',
    name: 'Kolkata Shahi Mishti Doi',
    nameTe: 'కోల్‌కతా మిష్టీ దోయి',
    nameHi: 'कोलकाता शाही मिष्टी दोई',
    description: 'Traditional sweetened, pink-hued fermented yogurt prepared by caramelizing sugar with reduced thickened milk, set and matured in unglazed terracotta clay pots (bhar).',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 20, cookTimeMinutes: 30, servings: 6, difficulty: 'Medium',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['mishti-doi', 'bengali-sweet', 'caramelized-yogurt', 'terracotta-claypot', 'durga-puja'],
    ingredients: [
      { name: 'Full Cream Milk', quantity: '4 cups (1 liter)', isAvailable: true },
      { name: 'Sugar (For sweetening & caramel)', quantity: '3/4 cup total', isAvailable: true },
      { name: 'Fresh Curd / Yogurt (Hung to remove whey, starter culture)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Cardamom Powder', quantity: '1/4 tsp', isAvailable: false },
      { name: 'Unglazed Clay Pot (Handi / Bhar, soaked & dried)', quantity: '1 large or 4 small pots', isAvailable: false }
    ],
    equipment: ['Saucepan for caramel', 'Heavy Milk Pot', 'Terracotta Pot'],
    steps: [
      { instruction: 'Reduce full cream milk in a heavy saucepan by half with 1/2 cup sugar and cardamom powder. Cool to lukewarm (40°C).', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Thickened milk creates dense, custard-like Mishti Doi.' },
      { instruction: 'In a small pan, melt 4 tbsp sugar with 1 tbsp water on low flame. Swirl pan gently as sugar melts, boils, and turns into a deep dark amber-brown caramel.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Dark caramel provides the iconic reddish-brown color and smoky butterscotch aroma.' },
      { instruction: 'Slowly pour warm caramel into the warm reduced milk while whisking vigorously until fully blended and creamy brown.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'Both milk and caramel must be warm to avoid caramel hardening.' },
      { instruction: 'Whisk the hung curd starter into the caramel milk. Pour into unglazed earthenware clay pots. Cover with foil, wrap in a thick towel, and let set in a warm place for 8-10 hours until set. Chill 3 hours before serving.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Porous clay absorbs residual whey, resulting in a thick, set spoonable dessert.' }
    ],
    rating: 5.0, ratingsCount: 230, reviewsCount: 66
  },
  {
    id: 'ind-bengali-kolkata-biryani',
    name: 'Kolkata Shahi Dum Biryani with Aloo & Egg',
    nameTe: 'కోల్‌కతా దమ్ బిర్యానీ',
    nameHi: 'कोलकाता शाही दम बिरयानी (आलू और अंडे के साथ)',
    description: 'Elegantly spiced, aromatic Awadhi-lineage royal rice dish featuring aged basmati grains cooked in yakhni with tender mutton/chicken, melt-in-mouth slow-cooked spiced potatoes, boiled eggs, and meetha ittar.',
    imageUrl: IMAGES.biryani,
    prepTimeMinutes: 30, cookTimeMinutes: 50, servings: 4, difficulty: 'Hard',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['kolkata-biryani', 'aloo-biryani', 'awadhi-lineage', 'meetha-ittar', 'fragrant-rice'],
    ingredients: [
      { name: 'Aged Long Grain Basmati Rice', quantity: '500g', isAvailable: true },
      { name: 'Chicken or Mutton (Cut into large pieces)', quantity: '700g', isAvailable: true },
      { name: 'Large Potatoes (Peeled & halved)', quantity: '4 potatoes', isAvailable: true },
      { name: 'Boiled Eggs (Hard boiled & lightly fried)', quantity: '4 eggs', isAvailable: true },
      { name: 'Meetha Ittar & Kewra Water', quantity: '2 drops & 1 tbsp', isAvailable: false },
      { name: 'Saffron Milk & Pure Desi Ghee', quantity: '3 tbsp each', isAvailable: true },
      { name: 'Fried Golden Onions (Birista) & Mawa (Khoya)', quantity: '1 cup & 2 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Handi', 'Flat Tawa', 'Colander'],
    steps: [
      { instruction: 'Boil large potato halves in mutton/chicken yakhni broth with turmeric, saffron, and salt until tender. Sear in ghee until golden.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'The spiced, succulent potato is the undisputed star of Kolkata Biryani.' },
      { instruction: 'Parboil soaked basmati rice with whole spices (cardamom, mace, cloves) until 70% done. Drain immediately.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Rice grains must remain long and firm.' },
      { instruction: 'Cook marinated meat in ghee with yogurt, ginger garlic, and shahi garam masala until tender with rich pan gravy.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Leave 1/2 cup gravy at bottom of handi for dum steam.' },
      { instruction: 'Layer tender meat, fried potatoes, and boiled eggs at the bottom of handi. Cover with fragrant rice. Sprinkle birista, crumbled mawa, saffron milk, kewra water, 2 drops of meetha ittar, and ghee. Seal lid and cook on dum for 25 minutes over low heat.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Meetha ittar creates the nostalgic, regal fragrance of Kolkata cabin biryanis.' }
    ],
    rating: 5.0, ratingsCount: 250, reviewsCount: 78
  },

  // 2. Odia
  {
    id: 'ind-odia-dalma',
    name: 'Authentic Temple Odia Dalma',
    nameTe: 'ఒడియా దాల్మా',
    nameHi: 'ओडिया दालमा (दाल और सब्जियां)',
    description: 'Sacred Mahaprasad-style nutritious stew of toor or moong dal cooked with raw banana, pumpkin, elephant apple/yam, tempered with Panch Phoron and roasted cumin-chili powder.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Odia', region: 'East & Northeast', state: 'Odisha', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['odia-dalma', 'mahaprasad', 'puri-temple', 'healthy-lentil', 'panch-phoron', 'roasted-cumin'],
    ingredients: [
      { name: 'Toor Dal or Yellow Moong Dal', quantity: '1 cup', isAvailable: true },
      { name: 'Mixed Country Vegetables (Raw banana, pumpkin, yam, pointed gourd, drumstick)', quantity: '2.5 cups diced', isAvailable: true },
      { name: 'Fresh Grated Coconut', quantity: '1/3 cup', isAvailable: false },
      { name: 'Panch Phoron (Five spice mix)', quantity: '1.5 tsp', isAvailable: true },
      { name: 'Bhaja Jeera-Lanka Gunda (Dry roasted cumin & red chili powder)', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Pure Desi Ghee & Fresh Ginger', quantity: '2 tbsp & 1 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Pot (Handi) or Pressure Cooker', 'Tadka Pan'],
    steps: [
      { instruction: 'In a pot or cooker, boil dal and country vegetables with 4 cups water, crushed ginger, turmeric, and salt until dal is cooked and vegetables are tender.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook; vegetables should hold their distinct cubes.' },
      { instruction: 'In a small pan, dry roast whole cumin seeds and dry red chilies until fragrant and dark. Grind into fine Bhaja Jeera Lanka powder.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'prep', tips: 'Bhaja Jeera Gunda gives Dalma its signature smoky temple aroma.' },
      { instruction: 'Heat ghee in tadka pan. Splutter Panch Phoron, dry red chilies, and hing until seeds crackle and release sweet aroma.', durationSeconds: 45, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Panch phoron (cumin, mustard, fennel, nigella, fenugreek) is quintessential.' },
      { instruction: 'Pour hot ghee tempering over boiling dalma. Stir in fresh grated coconut and 1.5 tbsp Bhaja Jeera powder. Cover immediately with lid and rest 5 minutes before serving with hot rice.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Puri Jagannath temple Mahaprasad staple.' }
    ],
    rating: 4.8, ratingsCount: 130, reviewsCount: 33
  },
  {
    id: 'ind-odia-chhena-poda',
    name: 'Odia Chhena Poda (Caramelized Baked Cheese)',
    nameTe: 'ఒడియా ఛేనా పోడా',
    nameHi: 'ओडिया छेना पोड़ा',
    description: 'Odisha’s famous burnt cheesecake: fresh soft cottage cheese (chhena) kneaded with semolina, sugar, cardamom, and ghee, wrapped in sal or banana leaves and baked until a caramelized crust forms.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 20, cookTimeMinutes: 45, servings: 6, difficulty: 'Medium',
    cuisine: 'Odia', region: 'East & Northeast', state: 'Odisha', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['chhena-poda', 'odisha-sweet', 'burnt-cheesecake', 'cottage-cheese', 'caramel-crust'],
    ingredients: [
      { name: 'Fresh Soft Chhena (Cottage cheese from 2L whole milk)', quantity: '400g', isAvailable: true },
      { name: 'Semolina (Sooji / Rava)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Sugar (Divided for mix & caramel)', quantity: '1 cup', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '3 tbsp', isAvailable: true },
      { name: 'Cardamom Powder & Cashew-Raisins', quantity: '1 tsp & 2 tbsp', isAvailable: false },
      { name: 'Sal Leaves or Banana Leaf (For lining tin)', quantity: '2 leaves', isAvailable: false }
    ],
    equipment: ['Round Cake Tin', 'Oven or Heavy Kadhai for stovetop baking'],
    steps: [
      { instruction: 'Knead fresh, moist chhena with heels of palms for 5 minutes until soft and creamy. Add semolina, 3/4 cup sugar, cardamom powder, and ghee. Mix well into a moist, crumbly batter.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Chhena should be moist; do not squeeze out all whey.' },
      { instruction: 'In cake tin, melt 3 tbsp sugar with 1 tsp ghee over low flame until it turns deep dark caramel brown. Swirl to coat bottom of tin.', durationSeconds: 240, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Caramel creates the prized "burnt" bittersweet outer crust.' },
      { instruction: 'Line tin with banana or sal leaf if available. Press chhena mixture evenly over the caramel layer. Dot with ghee-fried cashews and raisins on top.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Sal leaves infuse an earthy forest aroma.' },
      { instruction: 'Bake in preheated oven at 180°C (or covered kadhai on low flame) for 40-45 minutes until a skewer comes out clean and top is deep mahogany brown. Cool completely before slicing.', durationSeconds: 2700, isTimed: true, heatLevel: 'medium', actionType: 'bake', tips: 'Must be completely cool to slice neatly into firm squares.' }
    ],
    rating: 5.0, ratingsCount: 215, reviewsCount: 60
  },
  {
    id: 'ind-odia-machha-besara',
    name: 'Odia Machha Besara (Fish in Mustard Garlic)',
    nameTe: 'ఒడియా చేపల బెసర',
    nameHi: 'ओडिया माछा बेसरा (सरसों मछली करी)',
    description: 'Fresh carp or rohu steaks simmered in a sharp, pungent mustard-garlic paste gravy enriched with sun-dried raw mangoes (ambula) and seasoned with Panch Phoron.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Odia', region: 'East & Northeast', state: 'Odisha', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['machha-besara', 'odia-seafood', 'mustard-paste', 'ambula', 'panch-phoron', 'carp'],
    ingredients: [
      { name: 'Rohu or Katla Fish Steaks', quantity: '500g', isAvailable: true },
      { name: 'Mustard Seeds & Cumin (Besara paste)', quantity: '2 tbsp & 1 tsp', isAvailable: true },
      { name: 'Garlic Cloves', quantity: '8-10 cloves', isAvailable: true },
      { name: 'Ambula (Dried salted raw mango) or Tomato', quantity: '2 pieces or 2 tomatoes', isAvailable: false },
      { name: 'Panch Phoron & Turmeric', quantity: '1 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Mustard Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Kadhai', 'Mixer Grinder'],
    steps: [
      { instruction: 'Grind mustard seeds, cumin seeds, garlic cloves, and 1 green chili with water into smooth Besara paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Garlic mellows the sharp bite of mustard.' },
      { instruction: 'Marinate fish in turmeric and salt. Shallow fry in smoking mustard oil until light golden on both sides.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Quick shallow fry seals the fish steaks.' },
      { instruction: 'In same oil, crackle Panch Phoron and dry red chilies. Add chopped tomatoes, turmeric, salt, and ambula. Cook until tomatoes soften.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Ambula adds distinct Odia sun-dried fruity sourness.' },
      { instruction: 'Dissolve Besara paste in 1.5 cups water, pour into pan, and bring to boil. Add fried fish steaks and simmer on low flame for 6 minutes. Serve with hot steamed rice.', durationSeconds: 360, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Classic pairing with Badi Chura and Pakhala.' }
    ],
    rating: 4.8, ratingsCount: 110, reviewsCount: 28
  },

  // 3. Assamese & Northeast Regional
  {
    id: 'ind-assamese-masor-tenga',
    name: 'Assamese Masor Tenga (Tangy Fish Curry)',
    nameTe: 'అస్సామీ మాసోర్ టెంగా',
    nameHi: 'असमिया मासोर तेंगा (खट्टी मछली करी)',
    description: 'Refreshing, light, and tangy Assamese summer fish curry cooked with freshwater fish, juicy ripe tomatoes, fresh Kaji Nemu (Assamese lemon), and fenugreek seeds in mustard oil.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Assamese', region: 'East & Northeast', state: 'Assam', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'lunch',
    tags: ['masor-tenga', 'assamese', 'tangy-fish', 'kaji-nemu', 'light-curry', 'mustard-oil'],
    ingredients: [
      { name: 'Freshwater Rohu or Carp Fish Steaks', quantity: '500g', isAvailable: true },
      { name: 'Ripe Juicy Tomatoes (Chopped)', quantity: '3 large', isAvailable: true },
      { name: 'Kaji Nemu (Assamese lemon juice) or fresh lime', quantity: '2 tbsp', isAvailable: false },
      { name: 'Mustard Oil (Kachi Ghani)', quantity: '2.5 tbsp', isAvailable: true },
      { name: 'Fenugreek Seeds (Methi dana)', quantity: '1/2 tsp', isAvailable: true },
      { name: 'Green Chilies (Slit) & Turmeric', quantity: '3 chilies & 1/2 tsp', isAvailable: true },
      { name: 'Fresh Coriander (Man Dhania if available)', quantity: '2 tbsp', isAvailable: false }
    ],
    equipment: ['Kadhai or Pan'],
    steps: [
      { instruction: 'Marinate fish with turmeric and salt. Shallow fry in hot mustard oil for 2 minutes on each side until golden. Remove to plate.', durationSeconds: 240, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Light frying preserves the fish sweetness.' },
      { instruction: 'In same oil, add fenugreek seeds and slit green chilies until fragrant (do not burn fenugreek).', durationSeconds: 30, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Methi seeds provide the light herbal background.' },
      { instruction: 'Add chopped tomatoes, turmeric, and salt. Sauté on medium flame until tomatoes turn soft and pulpy. Mash lightly with spatula.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Tomatoes provide the natural fruity base sourness.' },
      { instruction: 'Add 2 cups warm water and bring to rolling boil. Slide in fried fish and simmer for 6 minutes. Turn off heat, stir in fresh Kaji Nemu lemon juice and chopped coriander. Serve immediately with Joha rice.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'serve', tips: 'Never boil lemon juice; add only after turning off heat.' }
    ],
    rating: 4.9, ratingsCount: 145, reviewsCount: 37
  },
  {
    id: 'ind-sikkim-steamed-momos',
    name: 'Sikkimese Steamed Dumplings (Momos) with Dalle Chutney',
    nameTe: 'సిక్కిం స్టీమ్డ్ మోమోలు',
    nameHi: 'सिक्किमी स्टीम्ड मोमोज़ और डल्ले चटनी',
    description: 'Thin-skinned steamed Himalayan dumplings filled with juicy seasoned vegetables or minced chicken, ginger, and garlic, served with blistering Dalle Khursani chili-sesame dip.',
    imageUrl: IMAGES.momo,
    prepTimeMinutes: 30, cookTimeMinutes: 15, servings: 4, difficulty: 'Medium',
    cuisine: 'Sikkim / Northeast', region: 'East & Northeast', state: 'Sikkim', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['sikkim-momos', 'steamed-dumplings', 'dalle-khursani', 'himalayan', 'street-food'],
    ingredients: [
      { name: 'All-Purpose Flour (Maida) for wrapper dough', quantity: '2 cups', isAvailable: true },
      { name: 'Finely Minced Cabbage, Carrots, & Onions', quantity: '3 cups packed', isAvailable: true },
      { name: 'Fresh Ginger & Garlic (Finely minced)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Sesame Oil & Soy Sauce', quantity: '1 tbsp each', isAvailable: true },
      { name: 'Dalle Khursani Chilies or Red Chilies (For dip)', quantity: '4 chilies', isAvailable: false },
      { name: 'Roasted Sesame Seeds & Roasted Tomatoes', quantity: '2 tbsp & 2 tomatoes', isAvailable: false }
    ],
    equipment: ['Moktu (Momo Steamer) or Bamboo Steamer', 'Rolling Pin'],
    steps: [
      { instruction: 'Knead firm, smooth dough with maida, salt, and water. Rest covered for 30 minutes. Squeeze excess water from salted minced vegetables, toss with ginger, garlic, spring onions, sesame oil, and black pepper for filling.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Squeezing moisture from cabbage prevents soggy momo bottoms.' },
      { instruction: 'Roll dough into thin discs (translucent edges, slightly thicker center). Place 1 tbsp filling in center.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Thinner edges allow tight, neat pleats.' },
      { instruction: 'Pleat edges around the filling in circular folds and pinch top securely to seal.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Ensure no openings so savory juices stay locked inside.' },
      { instruction: 'Grease steamer tier with oil. Arrange momos with space between them. Steam over vigorously boiling water for 10-12 minutes until wrappers turn glossy and translucent. Serve piping hot with spicy charred tomato Dalle dip.', durationSeconds: 720, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Glossy non-sticky wrapper confirms momos are fully steamed.' }
    ],
    rating: 4.9, ratingsCount: 215, reviewsCount: 62
  },
  {
    id: 'ind-sikkim-thukpa',
    name: 'Himalayan Vegetable & Noodle Thukpa',
    nameTe: 'హిమాలయన్ తుక్పా',
    nameHi: 'हिमालयन वेज थुकपा (नूडल सूप)',
    description: 'Hearty and warming Tibetan-Sikkimese noodle soup with handmade egg or wheat noodles, crunchy mountain vegetables, and aromatic ginger-garlic-peppercorn broth.',
    imageUrl: IMAGES.thukpa,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Sikkim / Northeast', region: 'East & Northeast', state: 'Sikkim', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'dinner',
    tags: ['thukpa', 'himalayan-soup', 'noodle-broth', 'sikkim', 'warming', 'comfort-bowl'],
    ingredients: [
      { name: 'Wheat Noodles (Boiled al dente & tossed in oil)', quantity: '250g', isAvailable: true },
      { name: 'Shredded Cabbage, Carrots, Beans, & Mushrooms', quantity: '2 cups', isAvailable: true },
      { name: 'Garlic & Ginger (Finely chopped)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Sichuan Pepper (Timmur) & Black Pepper', quantity: '1/2 tsp & 1 tsp', isAvailable: false },
      { name: 'Soy Sauce & Red Chili Paste', quantity: '1.5 tbsp & 1 tsp', isAvailable: true },
      { name: 'Vegetable or Chicken Broth', quantity: '4 cups', isAvailable: true },
      { name: 'Spring Onions & Fresh Cilantro', quantity: 'For garnish', isAvailable: false }
    ],
    equipment: ['Deep Soup Pot / Wok'],
    steps: [
      { instruction: 'Heat 1.5 tbsp sesame oil in wok. Sauté minced garlic, ginger, and sliced green chilies for 1 minute until fragrant.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Ginger and garlic infuse warm heat against cold mountain weather.' },
      { instruction: 'Add shredded cabbage, carrots, bell peppers, and mushrooms. Stir fry on high flame for 2-3 minutes until crisp-tender.', durationSeconds: 180, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Keep vegetables crunchy, not limp.' },
      { instruction: 'Pour in rich broth, soy sauce, crushed Sichuan peppercorns, black pepper, and salt. Bring to a rolling boil and simmer for 5 minutes.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Sichuan pepper (timmur) adds a subtle citrusy tingle.' },
      { instruction: 'Divide cooked noodles among deep soup bowls. Ladle piping hot spiced broth and vegetables generously over noodles. Top with spring onions and a squeeze of lime.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Eat immediately while steaming hot.' }
    ],
    rating: 4.8, ratingsCount: 150, reviewsCount: 39
  },
  {
    id: 'ind-meghalaya-jadoh',
    name: 'Meghalaya Khasi Jadoh (Spiced Rice with Meat)',
    nameTe: 'మేఘాలయ జాడోహ్ అన్నం',
    nameHi: 'मेघालय खासी जादोह राइस',
    description: 'Beloved tribal specialty of the Khasi hills: short-grain aromatic red rice cooked in a seasoned broth of chicken or pork, caramelized onions, ginger, and wild black sesame seeds.',
    imageUrl: IMAGES.rice,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Meghalaya / Northeast', region: 'East & Northeast', state: 'Meghalaya', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'lunch',
    tags: ['jadoh', 'khasi-cuisine', 'meghalaya', 'red-rice', 'black-sesame', 'tribal-dish'],
    ingredients: [
      { name: 'Short-Grain Red Rice or Jasmine Rice', quantity: '2 cups', isAvailable: true },
      { name: 'Chicken or Pork (Cut into bite-size pieces)', quantity: '400g', isAvailable: true },
      { name: 'Black Sesame Seeds (Nei-lieh, roasted & ground)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Onions (Chopped) & Ginger Paste', quantity: '2 medium & 2 tbsp', isAvailable: true },
      { name: 'Bay Leaf & Green Chilies', quantity: '2 leaves & 3 chilies', isAvailable: true },
      { name: 'Mustard Oil', quantity: '2.5 tbsp', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Pot with tight lid'],
    steps: [
      { instruction: 'Rinse rice and soak for 20 minutes. Dry roast black sesame seeds and grind to a coarse powder.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Black sesame lends a distinct smoky, earthy nutty aroma.' },
      { instruction: 'Heat mustard oil in heavy pot. Add bay leaves, chopped onions, ginger paste, and green chilies. Sauté until onions are soft.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Mustard oil gives authentic northeast depth.' },
      { instruction: 'Add chicken/pork pieces, turmeric, and salt. Sauté on medium-high heat for 6 minutes until lightly browned. Stir in ground black sesame powder.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Meat juices blend with black sesame paste.' },
      { instruction: 'Add soaked rice, stir to coat in spices, and pour 3.5 cups boiling water. Cover with tight lid, turn flame to lowest, and cook for 15 minutes until water is absorbed and rice is tender. Fluff gently and serve with fermented bamboo shoot chutney.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Serve with Dohneiiong or Tungrymbai.' }
    ],
    rating: 4.8, ratingsCount: 95, reviewsCount: 24
  },
  {
    id: 'ind-naga-smoked-pork-curry',
    name: 'Naga Smoked Curry with Raja Mircha',
    nameTe: 'నాగాలాండ్ రాజా మిర్చి కర్రీ',
    nameHi: 'नागा स्मोक्ड करी (राजा मिर्चा के साथ)',
    description: 'Rustic fiery Naga curry cooked without any oil: smoked meat or wild mushrooms braised with fermented bamboo shoot (bastenga), boiled potatoes, garlic, and fierce Naga Raja Mircha (Ghost Pepper).',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 15, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Nagaland / Northeast', region: 'East & Northeast', state: 'Nagaland', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['naga-curry', 'raja-mircha', 'bhut-jolokia', 'bamboo-shoot', 'oil-free', 'smoked'],
    ingredients: [
      { name: 'Smoked Chicken or Smoked Pork (Or Smoked Oyster Mushrooms)', quantity: '500g', isAvailable: true },
      { name: 'Fermented Bamboo Shoot (Bastenga)', quantity: '3 tbsp', isAvailable: false },
      { name: 'Naga King Chili (Raja Mircha / Ghost Pepper, pierced)', quantity: '1 chili (handle with care!)', isAvailable: false },
      { name: 'Potatoes (Boiled & crumbled to thicken)', quantity: '2 medium', isAvailable: true },
      { name: 'Garlic & Ginger (Crushed coarsely)', quantity: '2 tbsp each', isAvailable: true }
    ],
    steps: [
      { instruction: 'In a pot, bring 3 cups water to a boil with smoked meat/mushrooms, crushed garlic, ginger, and salt.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Traditional Naga cooking uses zero cooking oil, relying on natural smoked fat and broth.' },
      { instruction: 'Add fermented bamboo shoot (bastenga) and pierced Raja Mircha. Simmer on medium flame for 15 minutes as the pungent, earthy fermented aroma develops.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Raja Mircha is one of the world’s hottest peppers; pierce with toothpick rather than cutting.' },
      { instruction: 'Add crumbled boiled potatoes to naturally thicken the light broth. Simmer for another 8 minutes until broth becomes velvety and coats the smoked meat.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Crumbled potato gives body without flour.' },
      { instruction: 'Turn off heat. Discard or crush the Raja Mircha according to heat tolerance. Serve with steaming plain white rice.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Sensational mountain tribal comfort food.' }
    ],
    rating: 4.8, ratingsCount: 110, reviewsCount: 30
  },
  {
    id: 'ind-odia-santula',
    name: 'Odia Santula (Herb Steamed Mixed Vegetables)',
    nameTe: 'ఒడియా సంతులా',
    nameHi: 'ओडिया संतुला (उबली हरी सब्जियां)',
    description: 'Light, wholesome, and oil-minimal Odia vegetable curry: raw papaya, pumpkin, potatoes, and eggplant gently boiled with milk or water and tempered with crushed garlic and Panch Phoron.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Odia', region: 'East & Northeast', state: 'Odisha', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['odia-santula', 'steamed-vegetables', 'panch-phoron', 'healthy-curry', 'light-comfort'],
    ingredients: [
      { name: 'Raw Papaya, Pumpkin, Potato, & Brinjal', quantity: '3 cups diced', isAvailable: true },
      { name: 'Garlic Cloves (Crushed with skin)', quantity: '8 cloves', isAvailable: true },
      { name: 'Panch Phoron (Five spice mix)', quantity: '1 tsp', isAvailable: true },
      { name: 'Green Chilies (Slit) & Fresh Ginger', quantity: '3 chilies & 1 inch', isAvailable: true },
      { name: 'Pure Desi Ghee or Mustard Oil', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Milk or Water', quantity: '1/2 cup milk or 1 cup water', isAvailable: true }
    ],
    equipment: ['Heavy Pan with Lid'],
    steps: [
      { instruction: 'In a pot, boil diced vegetables with 1 cup water, crushed ginger, green chilies, and salt on medium flame until tender-crisp.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook; vegetables should keep their natural vibrant colors.' },
      { instruction: 'Add milk (Pani Santula vs Khira Santula) and simmer for 2 minutes to create gentle richness.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Milk gives subtle creamy sweetness.' },
      { instruction: 'Heat ghee/mustard oil in small pan, splutter Panch Phoron, crushed garlic, and dry red chili until garlic turns golden brown.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Crispy fried garlic provides the predominant aromatic note.' },
      { instruction: 'Pour hot tempering immediately into vegetables, cover lid tightly for 3 minutes, and serve with hot rotis or rice.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Gentle on the stomach and deeply nourishing.' }
    ],
    rating: 4.8, ratingsCount: 95, reviewsCount: 22
  },
  {
    id: 'ind-manipur-eromba',
    name: 'Manipuri Eromba (Chili Veg Mash)',
    nameTe: 'మణిపురి ఎరోంబా',
    nameHi: 'मणिपुरी एरोम्बा',
    description: 'Rustic Manipuri mashed dish prepared from boiled potatoes, tree beans, fermented bamboo shoots, and roasted fermented fish or roasted mushrooms, pounded with fiery Naga King Chilies.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 3, difficulty: 'Easy',
    cuisine: 'Manipur / Northeast', region: 'East & Northeast', state: 'Manipur', category: 'Chutney & Pickles',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['manipur-eromba', 'king-chili', 'bamboo-shoot', 'mashed-salad', 'tribal-cuisine'],
    ingredients: [
      { name: 'Potatoes (Boiled & peeled)', quantity: '3 medium', isAvailable: true },
      { name: 'Fermented Bamboo Shoots (Soibum)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Green French Beans or Broad Beans (Boiled)', quantity: '1 cup', isAvailable: true },
      { name: 'Raja Mircha / Ghost Pepper or Roasted Red Chilies', quantity: '1-2 chilies', isAvailable: false },
      { name: 'Shallots / Spring Onions (Thinly sliced)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Fresh Coriander (Culantro / Awa Phadigom if available)', quantity: '3 tbsp', isAvailable: false }
    ],
    equipment: ['Mortar and Pestle or Mixing Bowl'],
    steps: [
      { instruction: 'Roast dry red chilies or Raja Mircha over open flame until fragrant and blistered.', durationSeconds: 60, isTimed: true, heatLevel: 'high', actionType: 'prep', tips: 'Charring chilies brings out smoky warmth.' },
      { instruction: 'In a wooden mortar, crush roasted chilies, garlic, and salt into a coarse paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Crush with pestle to release chili oils.' },
      { instruction: 'Add boiled potatoes, cooked beans, and fermented bamboo shoot. Mash roughly with pestle, leaving pleasant chunky texture.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Do not puree; Eromba must have rustic body.' },
      { instruction: 'Mix in sliced shallots and fresh chopped culantro/coriander. Add warm water to adjust to semi-thick mash. Serve as a spicy side with rice.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Incredible burst of earthy, spicy, and tangy flavors.' }
    ],
    rating: 4.8, ratingsCount: 88, reviewsCount: 21
  },
  {
    id: 'ind-assam-kaji-nemu-chicken',
    name: 'Assamese Kaji Nemu Kukura (Lemon Chicken)',
    nameTe: 'అస్సామీ నిమ్మకాయ చికెన్',
    nameHi: 'असमिया काज़ी नेमू चिकन',
    description: 'Aromatic home-style Assamese chicken curry cooked in cold-pressed mustard oil with potatoes, ginger-garlic paste, and infused with the citrusy zest and juice of indigenous Kaji Nemu (Assam Lemon).',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 15, cookTimeMinutes: 30, servings: 4, difficulty: 'Easy',
    cuisine: 'Assamese', region: 'East & Northeast', state: 'Assam', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'lunch',
    tags: ['kaji-nemu-chicken', 'assamese-chicken', 'assam-lemon', 'mustard-oil', 'citrus-curry'],
    ingredients: [
      { name: 'Chicken (Curry cut)', quantity: '650g', isAvailable: true },
      { name: 'Potatoes (Halved)', quantity: '2 large', isAvailable: true },
      { name: 'Kaji Nemu (Assam Lemon juice & thin rind strips)', quantity: '2 tbsp juice & 1 tsp zest', isAvailable: false },
      { name: 'Mustard Oil', quantity: '3 tbsp', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '2 medium', isAvailable: true },
      { name: 'Ginger Garlic Paste & Green Chilies', quantity: '1.5 tbsp & 3 chilies', isAvailable: true },
      { name: 'Cumin & Coriander Powder', quantity: '1 tsp each', isAvailable: true }
    ],
    equipment: ['Heavy Kadhai'],
    steps: [
      { instruction: 'Marinate chicken with turmeric, 1 tbsp mustard oil, and salt for 15 minutes. Fry potato halves in hot mustard oil until golden, set aside.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Mustard oil seals the chicken flavor.' },
      { instruction: 'In same oil, sauté chopped onions until light golden. Add ginger garlic paste, green chilies, cumin powder, and coriander powder. Sauté 2 minutes.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Keep spices light to allow lemon fragrance to dominate.' },
      { instruction: 'Add chicken and potatoes. Sear on high flame for 5 minutes, then add 2 cups warm water. Cover and simmer on low-medium flame for 18 minutes until chicken is tender.', durationSeconds: 1080, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Potatoes absorb the poultry broth.' },
      { instruction: 'Turn off the heat. Stir in fresh Kaji Nemu juice and thin strips of fragrant lemon rind. Cover for 3 minutes before serving with steamed Joha rice.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Kaji Nemu has an extraordinary floral citrus aroma found nowhere else.' }
    ],
    rating: 4.9, ratingsCount: 135, reviewsCount: 35
  },
  {
    id: 'ind-bihari-litti-chokha',
    name: 'Bihari Litti Chokha with Baingan Bharta',
    nameTe: 'బీహారీ లిట్టీ చోఖా',
    nameHi: 'पारंपरिक बिहारी लिट्टी चोखा',
    description: 'Smoky whole wheat dough balls stuffed with spiced roasted gram flour (sattu), ajwain, kalonji, and mustard oil, roasted over coals and submerged in desi ghee, served with smoky roasted eggplant-tomato chokha.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 25, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Bihari / North-East', region: 'East & Northeast', state: 'Bihar', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['litti-chokha', 'bihari-heritage', 'sattu-filling', 'baingan-chokha', 'charcoal-roasted', 'desi-ghee'],
    ingredients: [
      { name: 'Whole Wheat Flour (Atta) for dough', quantity: '2 cups', isAvailable: true },
      { name: 'Roasted Gram Flour (Sattu)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Mustard Oil (Raw Kachi Ghani)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Ajwain (Carom seeds) & Kalonji (Nigella)', quantity: '1 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Stuffed Red Chili Pickle Masala (Achar masala)', quantity: '1.5 tbsp', isAvailable: false },
      { name: 'Large Eggplant (Bharta baingan) & Tomatoes (For Chokha)', quantity: '1 eggplant & 3 tomatoes', isAvailable: true },
      { name: 'Pure Desi Ghee (Melted, for dipping)', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Tandoor / Oven / Heavy Kadai', 'Open Flame for roasting Baingan'],
    steps: [
      { instruction: 'For sattu stuffing: Mix sattu with chopped garlic, ginger, green chilies, ajwain, kalonji, red chili pickle masala, raw mustard oil, lemon juice, and salt with 2 tbsp water to moist-crumbly texture.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Raw mustard oil and pickle masala give the iconic tangy punch.' },
      { instruction: 'Knead firm dough with wheat flour, salt, and water. Shape balls, make a cup shape, stuff with 2 tbsp sattu filling, seal tightly at top, and smooth into round littis.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Ensure no cracks remain so stuffing stays inside.' },
      { instruction: 'Roast littis on preheated tandoor / oven (200°C) or heavy iron pan, turning regularly for 20-25 minutes until crust is browned with dark charred spots and cracks open.', durationSeconds: 1200, isTimed: true, heatLevel: 'medium', actionType: 'bake', tips: 'Cracking open signals that the center is thoroughly cooked.' },
      { instruction: 'For chokha: Roast eggplant and tomatoes over open flame until skin is completely blackened. Peel charred skin, mash with chopped garlic, green chilies, raw mustard oil, and salt. Break hot littis open with hands, dunk completely in melted pure ghee, and serve with chokha.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Drowning in desi ghee is the authentic rustic ritual.' }
    ],
    rating: 5.0, ratingsCount: 240, reviewsCount: 75
  },
  {
    id: 'ind-bengali-sponge-rasgulla',
    name: 'Kolkata Sponge Rosogolla',
    nameTe: 'కోల్‌కతా రోసోగొల్లా',
    nameHi: 'कोलकाता स्पंज रसगुल्ला',
    description: 'Airy, porous, snow-white balls of freshly curdled cow milk chenna boiled in thin cardamom-scented sugar syrup until they swell into juicy, pillowy spheres.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 25, cookTimeMinutes: 20, servings: 6, difficulty: 'Medium',
    cuisine: 'Bengali', region: 'East & Northeast', state: 'West Bengal', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['rasgulla', 'rosogolla', 'chenna-sweet', 'bengali-heritage', 'spongy-sweet'],
    ingredients: [
      { name: 'Fresh Cow Milk (To make soft Chenna)', quantity: '5 cups (1.2 liters)', isAvailable: true },
      { name: 'Lemon Juice or Vinegar (Diluted with water)', quantity: '2.5 tbsp', isAvailable: true },
      { name: 'Sugar', quantity: '1.5 cups', isAvailable: true },
      { name: 'Water for thin syrup', quantity: '5 cups', isAvailable: true },
      { name: 'Cardamom Pods (Crushed)', quantity: '3 pods', isAvailable: false },
      { name: 'Cornstarch (Very light binding)', quantity: '1/2 tsp', isAvailable: true }
    ],
    equipment: ['Wide Pressure Cooker or Deep Saucepan with lid', 'Muslin Cloth'],
    steps: [
      { instruction: 'Boil cow milk, turn off heat, add diluted lemon juice gradually while stirring until greenish whey separates. Strain immediately through muslin cloth and rinse with cold water.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Rinsing removes all traces of lemon acid.' },
      { instruction: 'Squeeze cloth gently and hang for 30 minutes until moisture drips off (chenna should be moist, not bone dry). Knead with heels of palms for 6-8 minutes with 1/2 tsp cornstarch until smooth and no graininess remains. Roll into 12 small crack-free balls.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'prep', tips: 'Proper kneading gives the signature elastic spongy bounce.' },
      { instruction: 'In wide pressure cooker/pot, bring sugar, 5 cups water, and crushed cardamom to a rapid rolling boil on high flame.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Syrup must be thin (not thick) so chenna can expand freely.' },
      { instruction: 'Drop chenna balls into rapidly boiling syrup. Cover with lid (put weight on cooker without whistle, or cover pot tightly) and cook on high flame for 10 minutes. The balls will expand to twice their size. Cool completely in syrup for 3 hours before serving.', durationSeconds: 600, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'When pressed and released, a real sponge rosogolla springs right back to its original shape.' }
    ],
    rating: 5.0, ratingsCount: 230, reviewsCount: 68
  }
];

module.exports = { recipes };

