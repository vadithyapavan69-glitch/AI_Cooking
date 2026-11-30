const IMAGES = {
  biryani: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
  rice: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?auto=format&fit=crop&w=800&q=80',
  curry_chicken: 'https://images.unsplash.com/photo-1545247181-516773cae754?auto=format&fit=crop&w=800&q=80',
  curry_mutton: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
  curry_veg: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
  paneer: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
  fish: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
  roti: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=800&q=80',
  snack: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80',
  sweet: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
  soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
  dal: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80'
};

const recipes = [
  // 1. Punjabi
  {
    id: 'ind-punjabi-butter-chicken',
    name: 'Punjabi Butter Chicken (Murgh Makhani)',
    nameTe: 'పంజాబీ బటర్ చికెన్',
    nameHi: 'पंजाबी बटर चिकन (मुर्ग मखनी)',
    description: 'Iconic Delhi-Punjabi classic of smoky tandoori chicken tikka pieces simmered in a rich, velvety tomato, butter, and cashew gravy infused with dried fenugreek (kasoori methi).',
    imageUrl: IMAGES.curry_chicken,
    prepTimeMinutes: 25, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'chicken', mealType: 'dinner',
    tags: ['butter-chicken', 'murgh-makhani', 'punjabi', 'tandoori', 'creamy', 'kasoori-methi'],
    ingredients: [
      { name: 'Boneless Chicken Thighs (Cut into bite-size pieces)', quantity: '600g', isAvailable: true },
      { name: 'Pure Butter (Makkhan)', quantity: '4 tbsp', isAvailable: true },
      { name: 'Ripe Red Tomatoes (Pureed)', quantity: '5 large', isAvailable: true },
      { name: 'Cashew Nuts (Soaked in warm water)', quantity: '20 cashews', isAvailable: true },
      { name: 'Fresh Heavy Cream (Malai)', quantity: '1/3 cup', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '2 tbsp', isAvailable: true },
      { name: 'Kashmiri Chili Powder & Garam Masala', quantity: '2 tsp & 1 tsp', isAvailable: true },
      { name: 'Kasoori Methi (Crushed)', quantity: '1.5 tbsp', isAvailable: false }
    ],
    equipment: ['Cast Iron Grill Pan or Oven', 'Heavy Bottom Saucepan', 'Blender'],
    steps: [
      { instruction: 'Marinate chicken with thick curd, ginger garlic paste, lemon juice, Kashmiri chili powder, garam masala, and salt for 30 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Kashmiri chili gives deep red color without excessive burn.' },
      { instruction: 'Grill chicken pieces in hot pan with 1 tbsp butter on high heat for 6-8 minutes until slightly charred around edges. Set aside.', durationSeconds: 420, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Charred edges recreate authentic tandoor charcoal flavor.' },
      { instruction: 'For makhani gravy: Boil tomato puree with whole spices and soaked cashews for 10 minutes. Blend into an ultra-smooth velvety makhani sauce and strain through sieve.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Straining the gravy produces the silky restaurant sheen.' },
      { instruction: 'In pan, melt 3 tbsp butter, add gravy, grilled chicken, 1/2 tsp sugar, and salt. Simmer for 8 minutes. Fold in fresh cream and crushed kasoori methi.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Rubbing kasoori methi between palms releases fragrant aromatic oils.' }
    ],
    rating: 4.9, ratingsCount: 240, reviewsCount: 68
  },
  {
    id: 'ind-punjabi-dal-makhani',
    name: 'Dhabe Wali Dal Makhani',
    nameTe: 'పంజాబీ దాల్ మఖానీ',
    nameHi: 'ढाबे वाली दाल मखनी',
    description: 'Whole black urad lentils and kidney beans slow-simmered overnight over charcoal embers, blended with fresh tomato reduction, white butter, and sweet dairy cream.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 20, cookTimeMinutes: 60, servings: 4, difficulty: 'Medium',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['dal-makhani', 'punjabi', 'black-lentils', 'butter', 'slow-cooked', 'dhaba-style'],
    ingredients: [
      { name: 'Whole Black Urad Lentils (Sabut Urad, soaked 8 hrs)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Red Kidney Beans (Rajma, soaked)', quantity: '1/4 cup', isAvailable: true },
      { name: 'Fresh Tomato Puree', quantity: '2 cups', isAvailable: true },
      { name: 'White Butter (Makhan) or Salted Butter', quantity: '1/3 cup', isAvailable: true },
      { name: 'Fresh Cream', quantity: '1/4 cup', isAvailable: true },
      { name: 'Ginger Garlic Paste & Degi Mirch', quantity: '1.5 tbsp & 1.5 tsp', isAvailable: true },
      { name: 'Kasoori Methi & Garam Masala', quantity: '1 tbsp & 1/2 tsp', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Heavy Bottom Handi'],
    steps: [
      { instruction: 'Pressure cook soaked black lentils and rajma with 5 cups water, 1 tsp salt, and black cardamom for 8 whistles until grains mash easily between fingers.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Lentils must be thoroughly softened before adding acidic tomatoes.' },
      { instruction: 'In a heavy pot, melt 2 tbsp butter, sauté ginger garlic paste and Degi Mirch for 1 minute. Add fresh tomato puree and cook until butter leaves the sides.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cook tomatoes completely to remove raw tartness.' },
      { instruction: 'Add cooked lentils along with their broth. Mash with back of ladle against pot walls. Simmer on low flame for 40 minutes, adding warm water as needed.', durationSeconds: 2400, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'The longer it simmers, the creamier the natural lentil starches become.' },
      { instruction: 'Stir in remaining butter, fresh cream, crushed kasoori methi, and garam masala. Simmer 5 more minutes and serve with garlic naan.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Top each bowl with a swirl of cream and a pat of cold butter.' }
    ],
    rating: 4.9, ratingsCount: 215, reviewsCount: 59
  },
  {
    id: 'ind-punjabi-sarson-saag-makki-roti',
    name: 'Sarson Ka Saag with Makki Di Roti',
    nameTe: 'సర్సన్ కా సాగ్ మరియు మక్కీ రోటీ',
    nameHi: 'सरसों का साग और मक्की दी रोटी',
    description: 'Traditional Punjabi winter delicacy: fresh mustard greens and spinach slow-cooked with ginger, garlic, and green chilies, thickened with makki atta, served with golden cornmeal flatbread and jaggery.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 25, cookTimeMinutes: 40, servings: 4, difficulty: 'Medium',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['sarson-saag', 'makki-roti', 'punjabi-winter', 'mustard-greens', 'white-butter', 'desi-ghee'],
    ingredients: [
      { name: 'Fresh Mustard Greens (Sarson leaves, chopped)', quantity: '500g', isAvailable: true },
      { name: 'Fresh Spinach (Palak) & Bathua', quantity: '250g & 100g', isAvailable: true },
      { name: 'Maize Flour (Makki Ka Atta)', quantity: '2 cups for roti & 2 tbsp for saag', isAvailable: true },
      { name: 'Fresh Ginger & Garlic (Crushed)', quantity: '2 tbsp each', isAvailable: true },
      { name: 'Green Chilies', quantity: '4', isAvailable: true },
      { name: 'Desi Ghee & White Butter', quantity: '1/3 cup', isAvailable: true },
      { name: 'Jaggery (Gud)', quantity: 'For serving', isAvailable: true }
    ],
    equipment: ['Heavy Pot', 'Wooden Masher (Mathani)', 'Iron Tawa'],
    steps: [
      { instruction: 'Pressure cook washed sarson, palak, and bathua with ginger, garlic, green chilies, and 1 cup water for 3 whistles until tender.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Combining palak balances the natural pungency of mustard leaves.' },
      { instruction: 'Mash greens vigorously with a wooden mathani or pulse coarsely. Dissolve 2 tbsp makki atta in little water and stir in. Simmer on low for 15 minutes.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'stir', tips: 'Makki atta binds the liquid and gives a luxurious velvety texture.' },
      { instruction: 'In a pan, heat 2 tbsp ghee, sauté chopped onions, garlic, and dry red chili until golden. Pour this tadka over simmering saag.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Crispy browned garlic complements the earthiness of greens.' },
      { instruction: 'For makki roti: Knead maize flour with warm water. Pat between greased plastic sheet or palms into round flatbread. Cook on tawa with ghee until blistered and crisp. Serve with saag, white butter, and jaggery.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Warm water makes gluten-free maize flour pliable.' }
    ],
    rating: 5.0, ratingsCount: 185, reviewsCount: 49
  },
  {
    id: 'ind-punjabi-amritsari-chole',
    name: 'Pindi Amritsari Chole',
    nameTe: 'అమృతసర్ ఛోలే',
    nameHi: 'अमृतसरी पिंडी छोले',
    description: 'Dark, tangy, and robust chickpea curry brewed with black tea leaves, dried pomegranate seeds (anardana), whole garam masala, and ginger juliennes without onion or tomato gravy.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 35, servings: 4, difficulty: 'Easy',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['amritsari-chole', 'pindi-chana', 'punjabi', 'anardana', 'black-tea', 'bhature-side'],
    ingredients: [
      { name: 'Kabuli Chana (Chickpeas, soaked 8 hrs)', quantity: '2 cups', isAvailable: true },
      { name: 'Black Tea Bag or loose tea in muslin cloth', quantity: '2 bags', isAvailable: true },
      { name: 'Anardana (Dried pomegranate seeds, ground)', quantity: '2 tbsp', isAvailable: false },
      { name: 'Amritsari Chole Masala (Amchur, Cumin, Coriander)', quantity: '2.5 tbsp', isAvailable: true },
      { name: 'Ginger (Julienned) & Green Chilies (Slit)', quantity: '2 tbsp & 4 chilies', isAvailable: true },
      { name: 'Pure Desi Ghee or Mustard Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Cast Iron Kadai'],
    steps: [
      { instruction: 'Boil soaked chickpeas in pressure cooker with tea bag, cinnamon stick, black cardamom, and salt for 6 whistles until melt-in-mouth soft. Discard tea bag.', durationSeconds: 720, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Tea leaves impart the authentic dark color and subtle tannin depth.' },
      { instruction: 'Drain chickpeas, reserving the dark broth. Transfer chickpeas to a cast iron pan, sprinkle ground anardana, chole masala, red chili powder, and dry mango powder on top.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Cast iron cookware naturally darkens and deepens the curry.' },
      { instruction: 'Heat ghee in a tadka pan until smoking hot. Pour the hot sizzling ghee directly over the dry spices on chickpeas. Stir vigorously.', durationSeconds: 60, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'The hot ghee instantly blooms the ground raw spices.' },
      { instruction: 'Pour in reserved broth, add ginger juliennes and slit green chilies. Simmer for 10 minutes, mashing 2 spoons of chickpeas to thicken gravy.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Serve with puffed Bhature or Amritsari Kulcha with pickled onions.' }
    ],
    rating: 4.9, ratingsCount: 165, reviewsCount: 43
  },
  {
    id: 'ind-punjabi-paneer-tikka-masala',
    name: 'Dhaba Paneer Tikka Masala',
    nameTe: 'పనీర్ టిక్కా మసాలా',
    nameHi: 'पनीर टिक्का मसाला',
    description: 'Golden tandoor-charred malai paneer cubes, bell peppers, and red onions simmered in a spiced onion-tomato-cashew gravy scented with crushed coriander and cream.',
    imageUrl: IMAGES.paneer,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['paneer-tikka-masala', 'punjabi', 'tandoori-paneer', 'capsicum', 'creamy-gravy'],
    ingredients: [
      { name: 'Fresh Malai Paneer (Cut into large cubes)', quantity: '400g', isAvailable: true },
      { name: 'Bell Peppers (Capsicum) & Onions (Diced)', quantity: '1 cup each', isAvailable: true },
      { name: 'Hung Curd (Yogurt)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Tomatoes (Pureed) & Onions (Finely chopped)', quantity: '3 tomatoes & 2 onions', isAvailable: true },
      { name: 'Ginger Garlic Paste', quantity: '2 tbsp', isAvailable: true },
      { name: 'Kashmiri Chili, Garam Masala, & Kasoori Methi', quantity: '1.5 tbsp total', isAvailable: true },
      { name: 'Fresh Cream & Butter', quantity: '2 tbsp each', isAvailable: true }
    ],
    equipment: ['Tawa / Grill Pan', 'Heavy Kadai'],
    steps: [
      { instruction: 'Marinate paneer cubes, diced capsicum, and onions in hung curd, ginger garlic paste, roasted gram flour, chili powder, and garam masala for 20 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Roasted besan locks marinade onto paneer surfaces.' },
      { instruction: 'Sear marinated paneer and veggies in 1 tbsp butter on high flame for 4-5 minutes until blistered and lightly charred.', durationSeconds: 300, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Do not overcook paneer or it will lose its soft creaminess.' },
      { instruction: 'In kadai, heat 2 tbsp oil/butter, sauté chopped onions until golden. Add ginger garlic paste, tomato puree, turmeric, chili powder, and salt. Cook until oil separates.', durationSeconds: 420, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Cook masala until it forms a cohesive glistening paste.' },
      { instruction: 'Add 1/2 cup warm water, charred paneer, and peppers. Simmer for 5 minutes. Finish with fresh cream, butter, and crushed kasoori methi.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Pairs beautifully with tandoori roti or butter naan.' }
    ],
    rating: 4.8, ratingsCount: 155, reviewsCount: 39
  },
  {
    id: 'ind-punjabi-kadai-paneer',
    name: 'Amritsari Kadai Paneer',
    nameTe: 'కడాయి పనీర్',
    nameHi: 'कड़ाही पनीर',
    description: 'Rustic Punjabi cottage cheese cubes and crunchy bell peppers tossed in a fiery, chunky tomato gravy with freshly roasted and pounded Kadai Masala spices.',
    imageUrl: IMAGES.paneer,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['kadai-paneer', 'punjabi', 'bell-pepper', 'crushed-coriander', 'kadai-masala'],
    ingredients: [
      { name: 'Fresh Paneer (Cubes)', quantity: '350g', isAvailable: true },
      { name: 'Green Bell Peppers (Capsicum, cubed)', quantity: '1 large', isAvailable: true },
      { name: 'Onions (Petals separated)', quantity: '1 large', isAvailable: true },
      { name: 'Fresh Kadai Masala (Coriander seeds, Cumin, Black pepper, Dried red chilies)', quantity: '2 tbsp coarsely crushed', isAvailable: true },
      { name: 'Tomatoes (Finely chopped)', quantity: '3 medium', isAvailable: true },
      { name: 'Ginger (Julienned) & Green Chilies', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Desi Ghee or Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Cast Iron Kadai (Wok)'],
    steps: [
      { instruction: 'Dry roast coriander seeds, cumin, whole black peppercorns, and dried red chilies in a pan. Coarsely crush in mortar pestle.', durationSeconds: 120, isTimed: true, heatLevel: 'low', actionType: 'prep', tips: 'Coarse texture gives the signature kadai crunch and aroma.' },
      { instruction: 'Heat ghee in kadai. Flash fry onion petals and capsicum cubes on high heat for 2 minutes until crisp-tender, then remove.', durationSeconds: 120, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Keep peppers crunchy, not soggy.' },
      { instruction: 'In same kadai, sauté ginger, green chilies, and tomatoes with salt until tomatoes break down into a thick sauce. Add freshly pounded kadai masala.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Freshly ground coriander releases exceptional citrusy spice.' },
      { instruction: 'Add paneer cubes, sautéed peppers, and 1/4 cup water. Toss on high flame for 3 minutes until masala glazes every piece. Finish with ginger juliennes and kasoori methi.', durationSeconds: 180, isTimed: true, heatLevel: 'high', actionType: 'cook', tips: 'Serve sizzling hot with flaky Lachha Paratha.' }
    ],
    rating: 4.8, ratingsCount: 142, reviewsCount: 36
  },
  {
    id: 'ind-punjabi-rajma-masala',
    name: 'Punjabi Tariwale Rajma Masala',
    nameTe: 'పంజాబీ రాజ్మా మసాలా',
    nameHi: 'पंजाबी तरीवाले राजमा मसाला',
    description: 'The ultimate Punjabi Sunday comfort meal: tender red kidney beans simmered in an aromatic, spiced onion-tomato-ginger gravy served over steaming basmati rice with pickled onions.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 15, cookTimeMinutes: 40, servings: 4, difficulty: 'Easy',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'lunch',
    tags: ['rajma-chawal', 'punjabi', 'kidney-beans', 'comfort-food', 'tariwale'],
    ingredients: [
      { name: 'Red Kidney Beans (Chitra Rajma, soaked overnight)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Onions (Finely pureed or grated)', quantity: '2 large', isAvailable: true },
      { name: 'Tomatoes (Pureed)', quantity: '3 large', isAvailable: true },
      { name: 'Ginger Garlic Paste (Fresh)', quantity: '1.5 tbsp', isAvailable: true },
      { name: 'Cumin Seeds & Whole Black Cardamom', quantity: '1 tsp & 1 pod', isAvailable: true },
      { name: 'Kashmiri Chili & Coriander Powder', quantity: '1.5 tsp & 1.5 tbsp', isAvailable: true },
      { name: 'Desi Ghee or Mustard Oil', quantity: '3 tbsp', isAvailable: true }
    ],
    equipment: ['Pressure Cooker', 'Deep Kadai'],
    steps: [
      { instruction: 'Pressure cook soaked rajma with black cardamom, 1 tsp salt, and 4 cups water for 7-8 whistles until beans melt when pressed between fingers.', durationSeconds: 900, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Chitra rajma from Jammu/Kashmir cooks butter-soft.' },
      { instruction: 'Heat ghee/oil in kadai. Add cumin seeds, then sauté grated onions slowly on medium-low flame until rich reddish-brown.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Slowly caramelized onions form the sweet backbone of the gravy.' },
      { instruction: 'Add ginger garlic paste and tomato puree. Stir in turmeric, chili powder, coriander powder, and salt. Cook until oil separates completely.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Masala must be cooked until thick and aromatic.' },
      { instruction: 'Pour in boiled rajma and its cooking liquor. Mash 2 tablespoons of beans with ladle to naturally thicken the gravy. Simmer on low flame for 15 minutes. Garnish with fresh coriander.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with piping hot basmati chawal (Rajma Chawal).' }
    ],
    rating: 4.9, ratingsCount: 195, reviewsCount: 52
  },
  {
    id: 'ind-punjabi-aloo-paratha',
    name: 'Punjabi Aloo Paratha with Makhan',
    nameTe: 'పంజాబీ ఆలూ పరాఠా',
    nameHi: 'पंजाबी आलू पराठा और सफेद मक्खन',
    description: 'Golden whole wheat flatbread stuffed generously with mashed spiced potatoes, roasted cumin, green chilies, amchur, and cilantro, served with fresh homemade white butter and curd.',
    imageUrl: IMAGES.roti,
    prepTimeMinutes: 20, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'breakfast',
    tags: ['aloo-paratha', 'punjabi-breakfast', 'stuffed-flatbread', 'white-butter', 'desi-ghee'],
    ingredients: [
      { name: 'Whole Wheat Flour (Atta)', quantity: '2 cups', isAvailable: true },
      { name: 'Potatoes (Boiled, peeled & mashed)', quantity: '4 medium', isAvailable: true },
      { name: 'Green Chilies & Fresh Ginger (Minced)', quantity: '2 chilies & 1 inch', isAvailable: true },
      { name: 'Roasted Cumin Powder & Amchur (Dry Mango)', quantity: '1 tsp each', isAvailable: true },
      { name: 'Ajwain (Carom seeds) & Fresh Coriander', quantity: '1/2 tsp & 1/4 cup', isAvailable: true },
      { name: 'Pure Desi Ghee & White Butter', quantity: 'For roasting & serving', isAvailable: true }
    ],
    equipment: ['Heavy Cast Iron Tawa', 'Rolling Pin (Belan)'],
    steps: [
      { instruction: 'Knead soft pliable dough with wheat flour, a pinch of salt, and water. Rest for 15 minutes. Mix mashed potatoes with spices, chilies, ginger, and salt for filling.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Dough and potato filling should have same softness so paratha does not tear.' },
      { instruction: 'Take a ball of dough, flatten, place a generous ball of potato filling inside, pleat edges to seal at top, and press flat.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Dust with dry flour gently while rolling from center to edges.' },
      { instruction: 'Roll out gently into a 7-inch round paratha. Place onto hot cast iron tawa. Cook for 1 minute until small bubbles appear, then flip.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'High heat gives crisp golden spots.' },
      { instruction: 'Smear ghee on both sides, press edges gently with spatula until paratha puffs up and turns golden brown and crisp. Top with a dollop of fresh white butter.', durationSeconds: 120, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Serve with spicy mango pickle and creamy chilled curd.' }
    ],
    rating: 4.9, ratingsCount: 210, reviewsCount: 56
  },
  {
    id: 'ind-punjabi-amritsari-fish-fry',
    name: 'Amritsari Crispy Fish Fry',
    nameTe: 'అమృతసర్ ఫిష్ ఫ్రై',
    nameHi: 'अमृतसरी क्रिस्पी फिश फ्राई',
    description: 'Crisp and flaky freshwater fish fillets coated in a spiced gram flour and carom seed (ajwain) batter, double-fried to golden perfection and sprinkled with chaat masala.',
    imageUrl: IMAGES.fish,
    prepTimeMinutes: 15, cookTimeMinutes: 15, servings: 4, difficulty: 'Easy',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Seafood',
    dietaryType: 'non-veg', dietPreference: 'fish', mealType: 'snack',
    tags: ['amritsari-fish', 'crispy-fry', 'punjabi-street-food', 'ajwain', 'chaat-masala'],
    ingredients: [
      { name: 'Boneless Fish Fillets (Singhara / Sole or Tilapia)', quantity: '500g', isAvailable: true },
      { name: 'Besan (Gram Flour) & Rice Flour', quantity: '1/2 cup & 2 tbsp', isAvailable: true },
      { name: 'Ajwain (Carom seeds, crushed in palms)', quantity: '1 tsp', isAvailable: true },
      { name: 'Ginger Garlic Paste & Lemon Juice', quantity: '1.5 tbsp each', isAvailable: true },
      { name: 'Kashmiri Chili & Turmeric Powder', quantity: '1.5 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Mustard Oil (For authentic frying)', quantity: '2 cups', isAvailable: true },
      { name: 'Chaat Masala', quantity: '1 tsp', isAvailable: true }
    ],
    equipment: ['Deep Frying Kadai'],
    steps: [
      { instruction: 'Marinate fish pieces with ginger garlic paste, lemon juice, chili powder, and salt for 15 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Lemon juice cures the fish and eliminates fishy odors.' },
      { instruction: 'In a bowl, mix besan, rice flour, crushed ajwain, turmeric, and cold water into a coating batter (like pancake batter). Fold fish into batter.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Rice flour guarantees a shatteringly crisp exterior.' },
      { instruction: 'Heat mustard oil until smoking, then lower to medium. Drop battered fish pieces and fry for 3 minutes until light golden. Drain.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'First fry cooks the fish through.' },
      { instruction: 'Increase heat to high, drop fish back for a 60-second flash fry until deep golden and super crisp. Drain, toss with chaat masala, and serve with mint chutney.', durationSeconds: 60, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Double frying prevents sogginess and keeps coating crunchy.' }
    ],
    rating: 4.8, ratingsCount: 130, reviewsCount: 34
  },
  {
    id: 'ind-punjabi-gulab-jamun',
    name: 'Shahi Khoya Gulab Jamun',
    nameTe: 'గులాబ్ జామూన్',
    nameHi: 'शाही खोया गुलाब जामुन',
    description: 'Soft, melt-in-the-mouth golden fried dumplings crafted from fresh mawa (khoya) and chenna, soaked in rose water and cardamom scented saffron sugar syrup.',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 6, difficulty: 'Medium',
    cuisine: 'Punjabi', region: 'North Indian', state: 'Punjab', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['gulab-jamun', 'khoya-sweet', 'north-indian-dessert', 'rose-syrup', 'festive'],
    ingredients: [
      { name: 'Hariyali Khoya (Mawa, fresh)', quantity: '250g', isAvailable: true },
      { name: 'Fresh Paneer / Chenna (Grated fine)', quantity: '100g', isAvailable: true },
      { name: 'All-Purpose Flour (Maida)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Baking Powder', quantity: '1/4 tsp', isAvailable: true },
      { name: 'Sugar & Water for syrup', quantity: '2 cups & 2 cups', isAvailable: true },
      { name: 'Cardamom Pods, Rose Water, & Saffron', quantity: '1/2 tsp & 1 tbsp', isAvailable: false },
      { name: 'Pure Desi Ghee for deep frying', quantity: '2 cups', isAvailable: true }
    ],
    equipment: ['Heavy Flat Kadai for frying', 'Wide Saucepan for syrup'],
    steps: [
      { instruction: 'Make sugar syrup: Boil sugar and water with crushed cardamoms and saffron for 8 minutes until sticky (half-string). Stir in rose water and keep warm.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Syrup must be warm when jamuns are added; boiling hot syrup causes jamuns to collapse.' },
      { instruction: 'Grate mawa and paneer. Knead with heels of palms on a flat board for 7-8 minutes until completely smooth and oil releases. Add flour and baking powder, gently forming soft dough.', durationSeconds: 480, isTimed: true, heatLevel: 'low', actionType: 'prep', tips: 'Kneading until crack-free prevents jamuns from breaking while frying.' },
      { instruction: 'Roll into small smooth balls without any cracks. Heat ghee on very low flame (around 140°C). Gently slide balls into ghee.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Swirl the ghee around the balls with a slotted spoon without touching them directly.' },
      { instruction: 'Fry patiently on lowest flame for 10-12 minutes until balls swell and turn deep reddish-brown. Drain and drop immediately into warm syrup. Rest 2 hours.', durationSeconds: 720, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Jamuns will soak syrup and swell to twice their size.' }
    ],
    rating: 5.0, ratingsCount: 220, reviewsCount: 62
  },

  // 2. Kashmiri
  {
    id: 'ind-kashmiri-rogan-josh',
    name: 'Kashmiri Mutton Rogan Josh',
    nameTe: 'కాశ్మీరీ రోగన్ జోష్',
    nameHi: 'कश्मीरी मटन रोगन जोश',
    description: 'Peerless crown jewel of Wazwan cuisine: tender bone-in mutton slow-cooked in a fragrant ruby-red gravy colored naturally with Ratanjot (alkanet root) and Kashmiri chilies, infused with saunth and fennel.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 20, cookTimeMinutes: 50, servings: 4, difficulty: 'Medium',
    cuisine: 'Kashmiri', region: 'North Indian', state: 'Kashmir', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['rogan-josh', 'kashmiri-wazwan', 'mutton', 'ratanjot', 'fennel', 'saunth'],
    ingredients: [
      { name: 'Mutton (Shoulder cut with bones)', quantity: '700g', isAvailable: true },
      { name: 'Mustard Oil (Kashmiri cold-pressed)', quantity: '4 tbsp', isAvailable: true },
      { name: 'Kashmiri Red Chili Powder', quantity: '2 tbsp (dissolved in 3 tbsp warm water)', isAvailable: true },
      { name: 'Fennel Powder (Saunf) & Dry Ginger (Saunth)', quantity: '1.5 tbsp & 1 tsp', isAvailable: true },
      { name: 'Asafoetida (Hing) & Black Cardamom', quantity: '1/4 tsp & 3 pods', isAvailable: true },
      { name: 'Ratanjot (Alkanet root infused in hot oil)', quantity: '1 piece', isAvailable: false },
      { name: 'Thick Whisked Curd (Yogurt)', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Handi or Degchi'],
    steps: [
      { instruction: 'Heat mustard oil in pot until it smokes, then cool slightly. Add hing, cloves, cinnamon, and black cardamom pods.', durationSeconds: 60, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Mustard oil must be smoked to remove raw pungency.' },
      { instruction: 'Add mutton pieces and sear on medium-high flame with 1/2 tsp salt for 10 minutes until lightly browned.', durationSeconds: 600, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Browning mutton seals juices within.' },
      { instruction: 'Add dissolved Kashmiri chili water, fennel powder, and dry ginger powder. Stir continuously. Add whisked curd in batches, cooking until oil separates.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Traditional Pandit/Wazwan recipes use fennel and saunth instead of onions and garlic.' },
      { instruction: 'Pour in 2 cups warm water. Add ratanjot-infused red oil for vibrant color. Cover tightly and simmer on lowest flame for 35 minutes until mutton falls off the bone.', durationSeconds: 2100, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with steaming white Kashmiri basmati rice.' }
    ],
    rating: 5.0, ratingsCount: 205, reviewsCount: 58
  },
  {
    id: 'ind-kashmiri-dum-aloo',
    name: 'Authentic Kashmiri Dum Aloo',
    nameTe: 'కాశ్మీరీ దమ్ ఆలూ',
    nameHi: 'कश्मीरी दम आलू',
    description: 'Baby potatoes deep-fried until crisp and wrinkled, then pierced and slow-steamed under dum in a luscious, spice-laden gravy of whisked yogurt, fennel, dry ginger, and Kashmiri chilies.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 35, servings: 4, difficulty: 'Medium',
    cuisine: 'Kashmiri', region: 'North Indian', state: 'Kashmir', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['kashmiri-dum-aloo', 'baby-potatoes', 'yogurt-gravy', 'saunf', 'kashmiri-pandit'],
    ingredients: [
      { name: 'Baby Potatoes (Boiled, peeled & pricked)', quantity: '500g', isAvailable: true },
      { name: 'Mustard Oil (For frying & gravy)', quantity: '1/2 cup', isAvailable: true },
      { name: 'Thick Whisked Curd (Yogurt)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Kashmiri Red Chili Powder', quantity: '2 tbsp', isAvailable: true },
      { name: 'Fennel Powder (Badi Saunf) & Dry Ginger (Saunth)', quantity: '1.5 tbsp & 1 tsp', isAvailable: true },
      { name: 'Hing (Asafoetida) & Cumin seeds', quantity: '1/4 tsp & 1 tsp', isAvailable: true }
    ],
    equipment: ['Deep Kadai', 'Fork or Toothpick for pricking'],
    steps: [
      { instruction: 'Boil baby potatoes until 80% done, peel, and prick all over with a toothpick. Deep fry in hot mustard oil on medium flame until golden brown and blistered.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Pricking thoroughly allows spicy yogurt gravy to penetrate to the potato center.' },
      { instruction: 'Whisk curd with Kashmiri chili powder, fennel powder, dry ginger powder, and 1/2 cup water until smooth.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Whisking spices into curd prevents curdling when heated.' },
      { instruction: 'In pot, heat 2 tbsp mustard oil. Splutter hing, cumin, cloves, and cardamom. Turn flame low and pour spiced yogurt mixture while stirring continuously until it boils.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Stir non-stop until the first boil to keep sauce smooth.' },
      { instruction: 'Add fried potatoes, cover pot tightly with lid (seal with foil/dough for dum), and cook on lowest flame for 20 minutes until potatoes absorb the rich red gravy.', durationSeconds: 1200, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Serve with steamed rice or sheermal.' }
    ],
    rating: 4.8, ratingsCount: 145, reviewsCount: 39
  },
  {
    id: 'ind-kashmiri-nadru-yakhni',
    name: 'Kashmiri Nadru Yakhni (Lotus Stem in Yogurt)',
    nameTe: 'కాశ్మీరీ నాద్రు యఖ్నీ',
    nameHi: 'कश्मीरी नादरू यखनी (कमल ककड़ी)',
    description: 'Delicate lotus stem rounds simmered in an aromatic white yogurt broth spiced with whole cardamoms, cinnamon, dry mint, and tempered in pure ghee with hing.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 4, difficulty: 'Easy',
    cuisine: 'Kashmiri', region: 'North Indian', state: 'Kashmir', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['nadru-yakhni', 'lotus-stem', 'kashmiri', 'yogurt-curry', 'pudina'],
    ingredients: [
      { name: 'Lotus Stem (Nadru, peeled & sliced diagonally)', quantity: '300g', isAvailable: true },
      { name: 'Thick Whisked Curd (Yogurt)', quantity: '2 cups', isAvailable: true },
      { name: 'Fennel Powder (Saunf) & Dry Ginger (Saunth)', quantity: '1 tbsp & 1/2 tsp', isAvailable: true },
      { name: 'Desi Ghee', quantity: '2 tbsp', isAvailable: true },
      { name: 'Whole Spices (Black & Green Cardamom, Cinnamon, Cloves)', quantity: '1 tsp total', isAvailable: true },
      { name: 'Dried Mint Leaves (Pudina, crushed)', quantity: '1 tbsp', isAvailable: false }
    ],
    equipment: ['Pressure Cooker', 'Saucepan'],
    steps: [
      { instruction: 'Clean lotus stem thoroughly inside hollow chambers. Slice diagonally into 1/2-inch ovals. Pressure cook with 1 cup water and salt for 2 whistles until tender-crisp.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Do not overcook; lotus stem should have a pleasant crunchy bite.' },
      { instruction: 'Whisk yogurt with 1 cup water until smooth. Pour into a saucepan and stir continuously on medium heat until it comes to a gentle boil.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'stir', tips: 'Continuous stirring ensures the velvety white yogurt sauce stays intact.' },
      { instruction: 'Add fennel powder, saunth, whole spices, salt, and cooked lotus stem with its broth. Simmer on medium-low flame for 10 minutes.', durationSeconds: 600, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'The flavors infuse deep into the porous lotus chambers.' },
      { instruction: 'Heat ghee in tadka pan, add hing and cumin, pour over yakhni, and sprinkle crushed dried mint over top. Cover and rest 5 minutes.', durationSeconds: 45, isTimed: true, heatLevel: 'medium', actionType: 'serve', tips: 'Crushed dry mint adds the quintessential Kashmiri signature aroma.' }
    ],
    rating: 4.8, ratingsCount: 96, reviewsCount: 25
  },
  {
    id: 'ind-kashmiri-kahwa',
    name: 'Kashmiri Shahi Kahwa Tea',
    nameTe: 'కాశ్మీరీ షాహీ కహ్వా',
    nameHi: 'कश्मीरी शाही कहवा चाय',
    description: 'Golden celebratory green tea brewed with whole green cardamom, cinnamon bark, saffron strands, and crushed slivered almonds in a brass samovar style.',
    imageUrl: IMAGES.soup,
    prepTimeMinutes: 5, cookTimeMinutes: 10, servings: 4, difficulty: 'Easy',
    cuisine: 'Kashmiri', region: 'North Indian', state: 'Kashmir', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['kashmiri-kahwa', 'green-tea', 'saffron', 'almonds', 'cardamom', 'digestive'],
    ingredients: [
      { name: 'Kashmiri Green Tea Leaves', quantity: '2 tsp', isAvailable: true },
      { name: 'Saffron Strands (Kesar)', quantity: '15-20 strands', isAvailable: false },
      { name: 'Green Cardamom (Crushed) & Cinnamon stick', quantity: '4 pods & 1 inch', isAvailable: true },
      { name: 'Slivered Almonds (Finely crushed)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Honey or Sugar', quantity: '2 tbsp', isAvailable: true },
      { name: 'Water', quantity: '4 cups', isAvailable: true }
    ],
    equipment: ['Saucepan or Samovar'],
    steps: [
      { instruction: 'In a saucepan, bring 4 cups water to a boil with crushed cardamom, cinnamon, and saffron strands. Boil for 5 minutes until water turns light golden.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Boiling whole spices releases beneficial essential oils.' },
      { instruction: 'Turn off the heat, add Kashmiri green tea leaves, cover with lid, and steep for 2-3 minutes.', durationSeconds: 150, isTimed: true, heatLevel: 'off', actionType: 'prep', tips: 'Never boil green tea leaves or they will turn bitter.' },
      { instruction: 'Strain hot aromatic tea into cups. Stir in honey or rock sugar to taste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Kashmiri honey complements the floral aroma of saffron.' },
      { instruction: 'Top each cup with crushed slivered almonds and a few whole saffron strands. Sip warm while breathing in the mountain fragrance.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Traditional winter elixir that warms from the inside out.' }
    ],
    rating: 4.9, ratingsCount: 160, reviewsCount: 42
  },

  // 3. Rajasthani
  {
    id: 'ind-rajasthani-dal-baati-churma',
    name: 'Rajasthani Dal Baati Churma',
    nameTe: 'దాల్ బాటీ చుర్మా',
    nameHi: 'राजस्थानी दाल बाटी चूरमा',
    description: 'The monumental pride of Rajasthan: crisp ghee-soaked wheat dumplings (baatis) served with fiery five-lentil Panchmel Dal and sweet cardamom-laced wheat crumb churma.',
    imageUrl: IMAGES.dal,
    prepTimeMinutes: 30, cookTimeMinutes: 45, servings: 4, difficulty: 'Medium',
    cuisine: 'Rajasthani', region: 'North Indian', state: 'Rajasthan', category: 'Rice & Biryani',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['dal-baati-churma', 'rajasthani', 'panchmel-dal', 'ghee-rich', 'baati', 'marwari'],
    ingredients: [
      { name: 'Coarse Whole Wheat Flour (Atta)', quantity: '2 cups', isAvailable: true },
      { name: 'Semolina (Sooji) & Besan', quantity: '1/4 cup each', isAvailable: true },
      { name: 'Panchmel Mixed Lentils (Toor, Moong, Chana, Urad, Masoor)', quantity: '1.5 cups total', isAvailable: true },
      { name: 'Pure Desi Ghee', quantity: '1 cup (For dough, dipping & dal)', isAvailable: true },
      { name: 'Ajwain (Carom seeds) & Baking Soda', quantity: '1 tsp & 1/4 tsp', isAvailable: true },
      { name: 'Jaggery or Powdered Sugar for Churma', quantity: '1/2 cup', isAvailable: true }
    ],
    equipment: ['Baati Oven / Gas Tandoor or Air Fryer', 'Pressure Cooker'],
    steps: [
      { instruction: 'Knead stiff dough with wheat flour, sooji, besan, ajwain, 1/4 cup melted ghee, and warm water. Shape into 8 round baatis with a cross mark on top.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Stiff dough creates crunchy exterior and crumbly center.' },
      { instruction: 'Bake baatis in preheated gas tandoor/oven at 190°C for 25-30 minutes, turning every 7 minutes until crust is golden brown and cracked open.', durationSeconds: 1500, isTimed: true, heatLevel: 'medium', actionType: 'bake', tips: 'Cracks indicate baati is baked through to the core.' },
      { instruction: 'For Panchmel Dal: Pressure cook mixed lentils with turmeric and salt for 4 whistles. Temper in ghee with cumin, cloves, hing, ginger, garlic, tomatoes, and red chili powder.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'cook', tips: 'Panchmel dal balances the rich heaviness of baatis.' },
      { instruction: 'For Churma: Crush 2 baked hot baatis into fine crumbs. Toss with powdered sugar, cardamom powder, and ghee. Crush hot baatis lightly and dip generously in warm ghee before serving with dal and churma.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Dunking in pure ghee is the quintessential Rajasthani experience.' }
    ],
    rating: 5.0, ratingsCount: 250, reviewsCount: 75
  },
  {
    id: 'ind-rajasthani-laal-maas',
    name: 'Royal Rajasthani Laal Maas',
    nameTe: 'రాజస్థానీ లాల్ మాస్',
    nameHi: 'शाही राजस्थानी लाल मांस',
    description: 'Historic Mewari hunting feast: tender mutton cooked in smoking mustard oil with whole crushed spices and an abundance of fiery Mathania red chilies, slow-smoked with live charcoal.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 20, cookTimeMinutes: 55, servings: 4, difficulty: 'Hard',
    cuisine: 'Rajasthani', region: 'North Indian', state: 'Rajasthan', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['laal-maas', 'mathania-chili', 'rajasthani', 'royal-mewar', 'smoked', 'charcoal-dhungar'],
    ingredients: [
      { name: 'Mutton (Bone-in, cut medium)', quantity: '750g', isAvailable: true },
      { name: 'Mathania Red Chilies (Soaked & ground to paste)', quantity: '12-15 chilies', isAvailable: false },
      { name: 'Mustard Oil', quantity: '1/3 cup', isAvailable: true },
      { name: 'Onions (Thinly sliced)', quantity: '3 large', isAvailable: true },
      { name: 'Garlic Paste (Crushed whole pods)', quantity: '2.5 tbsp', isAvailable: true },
      { name: 'Thick Whisked Yogurt', quantity: '1/2 cup', isAvailable: true },
      { name: 'Whole Spices (Black cardamom, cloves, cinnamon)', quantity: '1 tbsp', isAvailable: true },
      { name: 'Lump of Charcoal & Ghee (For Dhungar smoke)', quantity: '1 piece & 1 tsp', isAvailable: false }
    ],
    equipment: ['Heavy Cast Iron Handi or Degchi', 'Tongs for charcoal'],
    steps: [
      { instruction: 'Soak stemless Mathania chilies in warm water for 20 minutes, then grind with garlic cloves into a smooth, brilliant red paste.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Mathania chilies provide glorious crimson color and smoky heat.' },
      { instruction: 'Heat mustard oil in heavy handi until smoking. Add whole spices, then sauté sliced onions on medium-low flame until dark golden brown.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Dark onions deepen the gravy to its regal mahogany red.' },
      { instruction: 'Add mutton pieces and sear on high flame for 8 minutes. Lower heat, add ground red chili garlic paste, whisked curd, coriander powder, and salt. Sauté until oil oozes out.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Sautéing meat in chili paste caramelizes the peppers.' },
      { instruction: 'Add 1.5 cups hot water, cover tightly, and simmer on lowest flame for 40 minutes until meat is fork tender. Place a small steel bowl on curry with hot coal, pour 1 tsp ghee, and cover for 5 minutes (Dhungar smoke).', durationSeconds: 2400, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Dhungar infuses ancient royal campfire smoke.' }
    ],
    rating: 5.0, ratingsCount: 215, reviewsCount: 64
  },
  {
    id: 'ind-rajasthani-gatte-ki-sabzi',
    name: 'Rajasthani Gatte Ki Sabzi',
    nameTe: 'గట్టే కి సబ్జీ',
    nameHi: 'राजस्थानी गट्टे की सब्जी',
    description: 'Traditional arid-region Marwari dish: spiced gram flour dumplings (gatte) poached until tender, then simmered in a luscious tangy yogurt gravy with fenugreek and cumin.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 20, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Rajasthani', region: 'North Indian', state: 'Rajasthan', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['gatte-ki-sabzi', 'rajasthani', 'marwari', 'besan-dumplings', 'yogurt-gravy'],
    ingredients: [
      { name: 'Besan (Gram Flour)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Thick Whisked Curd (Yogurt)', quantity: '1.5 cups', isAvailable: true },
      { name: 'Ajwain, Cumin Seeds, & Fennel (Crushed)', quantity: '1 tsp each', isAvailable: true },
      { name: 'Kashmiri Chili & Turmeric Powder', quantity: '1.5 tsp & 1/2 tsp', isAvailable: true },
      { name: 'Desi Ghee or Mustard Oil', quantity: '3 tbsp', isAvailable: true },
      { name: 'Kasuri Methi & Hing', quantity: '1 tbsp & 1/4 tsp', isAvailable: false }
    ],
    equipment: ['Pot for boiling gatte', 'Kadai for gravy'],
    steps: [
      { instruction: 'Mix besan with ajwain, crushed fennel, chili powder, turmeric, 2 tbsp curd, 1 tbsp ghee, and salt. Knead into smooth medium-firm dough with water. Roll into 1/2-inch thick cylindrical logs.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Adding ghee and curd inside dough ensures melt-in-mouth soft gatte.' },
      { instruction: 'Bring 4 cups water to rolling boil in a pot. Drop gatte logs and boil on medium-high flame for 10-12 minutes until they float and surface shows tiny white boils. Slice into bite-size disks.', durationSeconds: 720, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Surface blisters confirm the dumplings are thoroughly cooked.' },
      { instruction: 'Whisk remaining curd with turmeric, chili powder, coriander powder, and 1 cup of reserved gatta boiling water.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Never discard gatta water; it contains released starch that thickens gravy.' },
      { instruction: 'Heat ghee in kadai. Splutter cumin seeds, hing, dry red chili, and ginger. Pour spiced curd mixture, stirring continuously until boiling. Add sliced gatte and simmer for 8 minutes. Finish with kasoori methi.', durationSeconds: 480, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Serve with bajra roti or hot phulkas.' }
    ],
    rating: 4.8, ratingsCount: 135, reviewsCount: 38
  },
  {
    id: 'ind-rajasthani-pyaaz-kachori',
    name: 'Jodhpuri Pyaaz Ki Kachori',
    nameTe: 'జోధ్‌పూర్ ఉల్లిపాయ కచోరి',
    nameHi: 'जोधपुरी प्याज की कचौरी',
    description: 'Legendary Jodhpur street food: flaky, blistering golden pastry pockets packed with a spicy, caramelized onion filling seasoned with nigella seeds, crushed coriander, and fennel.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 25, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Rajasthani', region: 'North Indian', state: 'Rajasthan', category: 'Snacks & Street Food',
    dietaryType: 'veg', dietPreference: 'vegan', mealType: 'snack',
    tags: ['pyaaz-kachori', 'jodhpur', 'rajasthani-snack', 'flaky-pastry', 'kachori', 'street-food'],
    ingredients: [
      { name: 'Maida (All-purpose flour)', quantity: '2 cups', isAvailable: true },
      { name: 'Onions (Finely chopped)', quantity: '3 large', isAvailable: true },
      { name: 'Boiled Potatoes (Mashed)', quantity: '1 medium', isAvailable: true },
      { name: 'Kalonji (Nigella), Fennel & Coriander seeds (Crushed)', quantity: '1 tsp each', isAvailable: true },
      { name: 'Besan (Gram Flour)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Amchur, Chili Powder, & Garam Masala', quantity: '1 tsp each', isAvailable: true },
      { name: 'Ghee / Oil (For dough & deep frying)', quantity: '1/4 cup for dough + oil for frying', isAvailable: true }
    ],
    equipment: ['Deep Frying Kadai', 'Rolling Pin'],
    steps: [
      { instruction: 'Knead soft dough with maida, salt, ajwain, and 1/4 cup warm ghee (moyen). Rest 20 minutes.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Moyen (rubbing fat into dry flour) is key to flaky, khasta layers.' },
      { instruction: 'For filling: Heat 2 tbsp oil, crackle kalonji, crushed fennel, and coriander. Sauté onions until translucent pink. Add besan, chili powder, amchur, mashed potato, and salt. Sauté until dry and cool.', durationSeconds: 360, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Besan absorbs excess onion moisture so kachori stays crisp.' },
      { instruction: 'Divide dough into balls. Flatten edges with thumbs leaving center thicker. Place generous spoonful of onion filling, seal edges, and flatten gently with palms.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Flattening with hands rather than rolling pin prevents punctures.' },
      { instruction: 'Slide into warm oil on low heat. Fry patiently for 15 minutes, turning occasionally until kachoris puff up and turn golden and crispy. Drain and serve with sweet tamarind chutney.', durationSeconds: 900, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Low temperature frying ensures the crust blisters and cooks through.' }
    ],
    rating: 4.9, ratingsCount: 168, reviewsCount: 46
  },

  // 4. Awadhi & Delhi
  {
    id: 'ind-awadhi-dum-biryani',
    name: 'Lucknowi Awadhi Mutton Dum Biryani',
    nameTe: 'లక్నో అవధి మటన్ దమ్ బిర్యానీ',
    nameHi: 'लखनवी अवधी मटन दम बिरयानी',
    description: 'Subtle and royal pakki biryani from the Nawabs of Awadh: basmati rice flavored with saffron, kewra, and meetha ittar layered over slow-cooked yakhni mutton and sealed with dough on dum.',
    imageUrl: IMAGES.biryani,
    prepTimeMinutes: 30, cookTimeMinutes: 50, servings: 4, difficulty: 'Hard',
    cuisine: 'Awadhi / UP', region: 'North Indian', state: 'Awadh / UP', category: 'Rice & Biryani',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['awadhi-biryani', 'lucknowi', 'mutton-biryani', 'yakhni', 'kewra', 'nawabi'],
    ingredients: [
      { name: 'Mutton (Cut large)', quantity: '750g', isAvailable: true },
      { name: 'Long Grain Aged Basmati Rice', quantity: '500g', isAvailable: true },
      { name: 'Yakhni Spices (Fennel, Coriander, Mace, Star Anise, Cardamom)', quantity: 'Potli bundle', isAvailable: false },
      { name: 'Desi Ghee & Fried Onions (Birista)', quantity: '1/3 cup & 1 cup', isAvailable: true },
      { name: 'Saffron soaked in warm milk & Kewra water', quantity: '2 tbsp & 1 tsp', isAvailable: false },
      { name: 'Ginger Garlic Paste & Thick Yogurt', quantity: '2 tbsp & 1/2 cup', isAvailable: true },
      { name: 'Wheat Flour Dough (To seal lid)', quantity: 'For seal', isAvailable: true }
    ],
    equipment: ['Heavy Copper or Cast Iron Handi', 'Flat Tawa'],
    steps: [
      { instruction: 'Simmer mutton with ginger garlic, whole spice potli, and 4 cups water for 35 minutes until tender. Strain and reserve rich aromatic yakhni broth.', durationSeconds: 2100, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Awadhi biryani builds upon delicate infused yakhni rather than heavy masala.' },
      { instruction: 'Parboil soaked basmati rice in salted water with cardamom and cloves until 70% done. Drain immediately.', durationSeconds: 360, isTimed: true, heatLevel: 'high', actionType: 'boil', tips: 'Rice should have a firm core.' },
      { instruction: 'In handi, sear cooked mutton in ghee with yogurt, cardamom powder, and 1/2 cup yakhni broth. Layer rice over mutton. Drizzle saffron milk, kewra water, birista, and ghee.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Kewra and saffron create the heavenly royal Nawabi bouquet.' },
      { instruction: 'Seal lid with atta dough. Cook on high for 5 minutes, then place on tawa over low flame for 25 minutes. Rest 10 minutes before lifting lid.', durationSeconds: 1500, isTimed: true, heatLevel: 'low', actionType: 'cook', tips: 'Unseal at the table so guests experience the billow of royal fragrance.' }
    ],
    rating: 5.0, ratingsCount: 235, reviewsCount: 71
  },
  {
    id: 'ind-delhi-nihari',
    name: 'Old Delhi Nalli Nihari',
    nameTe: 'ఓల్డ్ ఢిల్లీ నల్లి నిహారీ',
    nameHi: 'पुरानी दिल्ली नल्ली निहारी',
    description: 'Slow-cooked Mughal breakfast stew of shank meat and marrow bones (nalli) cooked overnight with special Nihari spices and wheat roux, topped with ginger juliennes and lemon.',
    imageUrl: IMAGES.curry_mutton,
    prepTimeMinutes: 20, cookTimeMinutes: 70, servings: 4, difficulty: 'Hard',
    cuisine: 'Delhi', region: 'North Indian', state: 'Delhi', category: 'Curry & Dal',
    dietaryType: 'non-veg', dietPreference: 'mutton', mealType: 'dinner',
    tags: ['delhi-nihari', 'nalli-nihari', 'old-delhi', 'marrow-bones', 'slow-cooked', 'mughlai'],
    ingredients: [
      { name: 'Mutton Shank (Machli cut) with Marrow Bones (Nalli)', quantity: '800g', isAvailable: true },
      { name: 'Mustard Oil or Desi Ghee', quantity: '1/3 cup', isAvailable: true },
      { name: 'Sliced Onions (Fried golden)', quantity: '2 large', isAvailable: true },
      { name: 'Nihari Masala (Peepli, Saunth, Fennel, Mace, Nutmeg, Cardamom)', quantity: '2.5 tbsp', isAvailable: false },
      { name: 'Whole Wheat Flour (Atta, roasted lightly in water)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Fresh Ginger Juliennes, Green Chilies, & Lemon wedges', quantity: 'For garnish', isAvailable: true }
    ],
    equipment: ['Heavy Bottom Handi or Pressure Cooker'],
    steps: [
      { instruction: 'Heat ghee/oil in handi. Add mutton shanks and bone marrow. Sear on high heat for 6-7 minutes until sealed on all sides.', durationSeconds: 420, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Searing locks marrow and juices inside shank bones.' },
      { instruction: 'Add ginger garlic paste, fried onions, and Nihari masala powder. Sauté for 3 minutes. Skim 3 tbsp of the red aromatic floating oil (Tari) and save for serving.', durationSeconds: 180, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Skimming the Tari preserves the glossy red oil to drizzle on the bowl.' },
      { instruction: 'Add 4 cups water and pressure cook for 45 minutes on low flame (or slow cook 3 hours in handi) until meat is falling apart tender.', durationSeconds: 2700, isTimed: true, heatLevel: 'low', actionType: 'boil', tips: 'Shank meat requires long cooking to dissolve collagen into the gravy.' },
      { instruction: 'Dissolve roasted wheat flour in 1/2 cup water. Pour into simmering stew while stirring continuously. Simmer 10 minutes until glossy and silky. Pour reserved Tari on top, garnish with ginger juliennes, and serve with Khameeri Roti.', durationSeconds: 600, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'A royal breakfast originally consumed by nobles after dawn prayers.' }
    ],
    rating: 5.0, ratingsCount: 220, reviewsCount: 65
  },
  {
    id: 'ind-delhi-chole-bhature',
    name: 'Delhi Style Chole Bhature',
    nameTe: 'ఢిల్లీ ఛోలే భటూరే',
    nameHi: 'दिल्ली वाले छोले भटूरे',
    description: 'Crisp, balloon-puffed fermented bhature paired with spicy, dark tangy Punjabi chole, accompanied by pickled green chilies and sliced red onions.',
    imageUrl: IMAGES.snack,
    prepTimeMinutes: 25, cookTimeMinutes: 25, servings: 4, difficulty: 'Medium',
    cuisine: 'Delhi', region: 'North Indian', state: 'Delhi', category: 'Bread & Roti',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'lunch',
    tags: ['chole-bhature', 'delhi-street-food', 'puffed-bhatura', 'spicy-chana', 'brunch'],
    ingredients: [
      { name: 'Maida (All-Purpose Flour)', quantity: '2.5 cups', isAvailable: true },
      { name: 'Semolina (Sooji) & Fresh Curd', quantity: '3 tbsp & 1/3 cup', isAvailable: true },
      { name: 'Baking Powder & Baking Soda', quantity: '1/2 tsp & 1/4 tsp', isAvailable: true },
      { name: 'Cooked Dark Amritsari Chole', quantity: '3 cups', isAvailable: true },
      { name: 'Oil (For deep frying bhature)', quantity: '3 cups', isAvailable: true }
    ],
    equipment: ['Deep Frying Kadai', 'Rolling Board & Pin'],
    steps: [
      { instruction: 'Knead soft dough with maida, sooji, curd, baking powder, baking soda, salt, 1 tsp sugar, and warm water. Smear with oil and rest covered for 2 hours to ferment.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Fermenting allows the dough to stretch easily and puff like a football.' },
      { instruction: 'Divide dough into oval balls. Roll out on oiled surface into 7-inch oval sheets without using dry flour.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Rolling with oil keeps the frying oil clean and free of burnt flour.' },
      { instruction: 'Slide bhatura into smoking hot oil. Press down gently with slotted spoon. The bhatura will balloon up in seconds.', durationSeconds: 30, isTimed: true, heatLevel: 'high', actionType: 'fry', tips: 'Extremely hot oil is essential for instant steam puffing.' },
      { instruction: 'Flip immediately, fry 20 seconds until golden crisp spots form, and drain. Serve immediately with hot spicy chole, pickled amla, and sliced onions.', durationSeconds: 30, isTimed: true, heatLevel: 'high', actionType: 'serve', tips: 'Eat immediately while crisp and airy.' }
    ],
    rating: 4.9, ratingsCount: 245, reviewsCount: 72
  },
  {
    id: 'ind-north-shahi-paneer',
    name: 'Mughlai Shahi Paneer',
    nameTe: 'షాహీ పనీర్',
    nameHi: 'शाही पनीर',
    description: 'Royal vegetarian treat: soft malai paneer cubes simmered in a silky, mildly sweet white gravy of cashews, almonds, melon seeds (magaz), mawa, and green cardamom.',
    imageUrl: IMAGES.paneer,
    prepTimeMinutes: 15, cookTimeMinutes: 20, servings: 4, difficulty: 'Easy',
    cuisine: 'Awadhi / UP', region: 'North Indian', state: 'Awadh / UP', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['shahi-paneer', 'mughlai', 'cashew-gravy', 'royal', 'cardamom', 'mild-sweet'],
    ingredients: [
      { name: 'Malai Paneer (Triangular slices)', quantity: '350g', isAvailable: true },
      { name: 'Cashews & Melon Seeds (Magaz, boiled)', quantity: '1/3 cup & 2 tbsp', isAvailable: true },
      { name: 'Boiled Onion Paste (White)', quantity: '1 cup', isAvailable: true },
      { name: 'Fresh Heavy Cream & Khoya (Crumbled)', quantity: '3 tbsp & 2 tbsp', isAvailable: true },
      { name: 'Green Cardamom & Mace Powder', quantity: '1/2 tsp each', isAvailable: false },
      { name: 'Pure Desi Ghee & Saffron milk', quantity: '2 tbsp each', isAvailable: true }
    ],
    equipment: ['Saucepan', 'Blender'],
    steps: [
      { instruction: 'Boil onions, cashews, and melon seeds in water for 10 minutes. Drain and blend into a silk-smooth white paste.', durationSeconds: 600, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Boiling onions removes pungency and creates pure white gravy.' },
      { instruction: 'Heat ghee in a pan, add green cardamom and cinnamon stick. Pour the white cashew-onion paste and sauté on low flame for 5 minutes without browning.', durationSeconds: 300, isTimed: true, heatLevel: 'low', actionType: 'fry', tips: 'Keep heat low to preserve the pristine royal cream color.' },
      { instruction: 'Add whisked curd, crushed mawa, cardamom powder, mace powder, 1 tsp sugar, and salt. Cook until glossy.', durationSeconds: 240, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Mace and green cardamom are royal aromatics.' },
      { instruction: 'Gently slide in fresh paneer slices, saffron milk, and fresh cream. Simmer for 3 minutes and garnish with silver vark and almond flakes.', durationSeconds: 180, isTimed: true, heatLevel: 'low', actionType: 'serve', tips: 'Serve with Sheermal or Roomali Roti.' }
    ],
    rating: 4.8, ratingsCount: 162, reviewsCount: 41
  },
  {
    id: 'ind-north-malai-kofta',
    name: 'Shahi Malai Kofta',
    nameTe: 'మలై కోఫ్తా',
    nameHi: 'शाही मलाई कोफ्ता',
    description: 'Crisp-coated melt-in-mouth dumplings of paneer, mawa, and mashed potato stuffed with cashews and raisins, floating in a velvety tomato-cashew makhani gravy.',
    imageUrl: IMAGES.curry_veg,
    prepTimeMinutes: 25, cookTimeMinutes: 30, servings: 4, difficulty: 'Medium',
    cuisine: 'North Indian', region: 'North Indian', state: 'Delhi', category: 'Curry & Dal',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'dinner',
    tags: ['malai-kofta', 'paneer-dumplings', 'creamy-makhani', 'shahi', 'festive'],
    ingredients: [
      { name: 'Grated Paneer & Boiled Potato', quantity: '1 cup each', isAvailable: true },
      { name: 'Mawa / Khoya', quantity: '1/4 cup', isAvailable: true },
      { name: 'Cornstarch (For binding)', quantity: '3 tbsp', isAvailable: true },
      { name: 'Cashews & Raisins (Finely chopped for stuffing)', quantity: '2 tbsp', isAvailable: true },
      { name: 'Makhani Tomato-Cashew Gravy', quantity: '3 cups', isAvailable: true },
      { name: 'Oil or Ghee for frying koftas', quantity: '2 cups', isAvailable: true }
    ],
    equipment: ['Deep Frying Kadai', 'Saucepan'],
    steps: [
      { instruction: 'Knead grated paneer, potato, mawa, cornstarch, and salt into smooth dough. Divide into balls, stuff center with cashew-raisin mix, roll into crack-free spheres, and coat lightly in cornstarch.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Cornstarch coating ensures koftas never burst in hot oil.' },
      { instruction: 'Deep fry koftas in medium-hot oil for 4 minutes until golden brown and crisp on outside. Drain on paper towels.', durationSeconds: 240, isTimed: true, heatLevel: 'medium', actionType: 'fry', tips: 'Fry 2-3 koftas at a time so temperature doesn’t drop.' },
      { instruction: 'In a saucepan, bring the spiced tomato-cashew makhani gravy to a gentle simmer with butter, kasoori methi, and cream.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'simmer', tips: 'Never boil koftas inside the gravy or they will dissolve.' },
      { instruction: 'To serve: Place hot crisp koftas in a serving dish, pour warm velvety gravy over them, swirl with cream, and serve immediately with garlic naan.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Pouring gravy just before eating preserves crisp delicate kofta texture.' }
    ],
    rating: 4.9, ratingsCount: 178, reviewsCount: 48
  },
  {
    id: 'ind-north-zafrani-phirni',
    name: 'Kashmiri Zafrani Phirni in Clay Sakora',
    nameTe: 'జాఫ్రానీ ఫిర్నీ',
    nameHi: 'कश्मीरी ज़ाफ़रानी फिरनी',
    description: 'Velvety ground rice pudding cooked with full-cream milk, saffron, cardamom, and rose water, chilled traditionally in unglazed earthen clay bowls (sakoras).',
    imageUrl: IMAGES.sweet,
    prepTimeMinutes: 15, cookTimeMinutes: 25, servings: 6, difficulty: 'Easy',
    cuisine: 'Awadhi / UP', region: 'North Indian', state: 'Awadh / UP', category: 'Sweets & Desserts',
    dietaryType: 'veg', dietPreference: 'veg', mealType: 'snack',
    tags: ['phirni', 'rice-pudding', 'saffron', 'sakora', 'claypot', 'ramadan-sweet'],
    ingredients: [
      { name: 'Basmati Rice (Soaked 1 hr, drained & coarsely ground)', quantity: '1/3 cup', isAvailable: true },
      { name: 'Full Cream Milk', quantity: '4 cups (1 liter)', isAvailable: true },
      { name: 'Sugar', quantity: '1/2 cup', isAvailable: true },
      { name: 'Saffron (Kesar, soaked in warm milk)', quantity: '20 strands', isAvailable: false },
      { name: 'Cardamom Powder & Rose Water', quantity: '1/2 tsp & 1 tsp', isAvailable: false },
      { name: 'Pistachios & Silver Vark', quantity: 'For garnish', isAvailable: false },
      { name: 'Earthen Clay Bowls (Sakoras, soaked in water & dried)', quantity: '6 bowls', isAvailable: false }
    ],
    equipment: ['Heavy Bottom Saucepan', 'Unglazed Clay Cups (Sakoras)'],
    steps: [
      { instruction: 'Grind soaked basmati rice coarsely into semolina-like grains (rava texture). Do not make fine powder.', durationSeconds: 0, isTimed: false, actionType: 'prep', tips: 'Grainy rice creates the classic velvety phirni texture.' },
      { instruction: 'Bring milk to a boil in heavy saucepan. Lower flame, add ground rice paste while whisking continuously to avoid lumps.', durationSeconds: 300, isTimed: true, heatLevel: 'medium', actionType: 'boil', tips: 'Whisking prevents ground rice from clumping at the bottom.' },
      { instruction: 'Simmer on low flame for 15 minutes while stirring until rice is cooked and pudding thickens like custard. Stir in sugar, saffron milk, and cardamom powder. Cook 3 more minutes.', durationSeconds: 1080, isTimed: true, heatLevel: 'low', actionType: 'simmer', tips: 'Sugar thins the pudding slightly, so allow it to regain thickness.' },
      { instruction: 'Pour hot phirni into earthen clay sakoras. Garnish with chopped pistachios and edible silver leaf. Chill in refrigerator for 3 hours before serving.', durationSeconds: 0, isTimed: false, actionType: 'serve', tips: 'Unglazed clay absorbs excess moisture, making phirni thick, firm, and infused with earthy fragrance.' }
    ],
    rating: 4.9, ratingsCount: 165, reviewsCount: 45
  }
];

module.exports = { recipes };
