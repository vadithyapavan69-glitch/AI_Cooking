const https = require('https');
const http = require('http');

const imagesToTest = {
  // Step 1: Meals
  'Breakfast': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  'Lunch': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'Dinner': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
  'Snacks': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',

  // Step 2: Diets
  'Vegetarian': 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80', // Palak paneer / Indian veg curry
  'Non-Vegetarian': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80', // Chicken biryani
  'Vegan': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80', // Plant-based Indian dal & rice

  // Step 3: Regions
  'Pan-India': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
  'South Indian': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80', // Dosa, idli
  'North Indian': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80', // Tandoori roti & curries
  'West Indian': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80', // Pav bhaji
  'East & Northeast': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600', // Bengali Fish Thali

  // Step 4: Categories
  'Cat All': 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=600&q=80',
  'Rice & Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80',
  'Curry & Dal': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=600&q=80',
  'Breakfast & Tiffin': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=600&q=80',
  'Roti & Bread': 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
  'Snacks & Street Food': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80',
  'Sweets & Desserts': 'https://images.unsplash.com/photo-1605197148564-884ec811467e?auto=format&fit=crop&w=600&q=80', // Gulab Jamun / Indian sweets
  'Fish & Seafood': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bengali%20Fish%20Thali.jpg?width=600'
};

async function testUrl(name, url) {
  return new Promise((resolve) => {
    try {
      const client = url.startsWith('https') ? https : http;
      const req = client.request(url, { method: 'HEAD', headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
        resolve({ name, status: res.statusCode, ok: res.statusCode >= 200 && res.statusCode < 400 });
      });
      req.on('error', (err) => resolve({ name, error: err.message, ok: false }));
      req.setTimeout(5000, () => { req.destroy(); resolve({ name, error: 'timeout', ok: false }); });
      req.end();
    } catch (e) {
      resolve({ name, error: e.message, ok: false });
    }
  });
}

(async () => {
  for (const [name, url] of Object.entries(imagesToTest)) {
    const res = await testUrl(name, url);
    console.log(`${name.padEnd(22)}: ${res.ok ? 'OK (' + res.status + ')' : 'FAIL: ' + (res.error || res.status)}`);
  }
})();
