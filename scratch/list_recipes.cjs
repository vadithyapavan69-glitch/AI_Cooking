const { INDIAN_CATALOGUE_RECIPES } = require('../backend/dist/catalogueData.js');

const list = INDIAN_CATALOGUE_RECIPES.map((r, i) => ({
  index: i + 1,
  id: r.id,
  name: r.name,
  cuisine: r.cuisine,
  region: r.region,
  category: r.category,
  currentUrl: r.imageUrl
}));

console.log(JSON.stringify(list, null, 2));
