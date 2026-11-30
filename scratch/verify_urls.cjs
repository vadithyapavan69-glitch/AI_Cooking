const https = require('https');

const urls = [
  // Wikimedia Commons cooking videos
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/f/fe/Dosa_preparation.ogv/Dosa_preparation.ogv.480p.vp9.webm',
  'https://upload.wikimedia.org/wikipedia/commons/c/cc/Jalebi_being_prepared%2C_Bangalore.webm',
  'https://upload.wikimedia.org/wikipedia/commons/c/c5/Lalita_preparing_chapati_on_a_wooden_stove.webm',
  'https://upload.wikimedia.org/wikipedia/commons/8/81/2_layered_Gujarati_Roti_05.webm',
  'https://upload.wikimedia.org/wikipedia/commons/d/d5/Outdoor_Biryani_Cooking_-_Chendua_-_North_24_Parganas_20180107162843.webm',
  'https://upload.wikimedia.org/wikipedia/commons/7/70/Making_of_Indian_Sweet_Pootareku.webm',
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/5/5a/A_video_of_Paniyaram_Making.ogv/A_video_of_Paniyaram_Making.ogv.480p.vp9.webm',
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/e/ee/Avideo_on_Making_of_Murukku.ogv/Avideo_on_Making_of_Murukku.ogv.480p.vp9.webm',
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/2/2b/Making_tandoori_bread_in_Old_Delhi.ogv/Making_tandoori_bread_in_Old_Delhi.ogv.480p.vp9.webm',
  'https://upload.wikimedia.org/wikipedia/commons/f/f0/Rice_Cooking_on_a_gas_stove.webm',
  'https://upload.wikimedia.org/wikipedia/commons/d/de/Maldivian_Healthy_Eggplant_Curry_-_Maldives_Recipes.webm',
  'https://upload.wikimedia.org/wikipedia/commons/transcoded/0/0d/A_maize_dish_making_by_roadside_vendor.ogv/A_maize_dish_making_by_roadside_vendor.ogv.480p.vp9.webm'
];

function checkUrl(url) {
  return new Promise((resolve) => {
    const req = https.request(url, { method: 'HEAD', headers: { 'User-Agent': 'AIMantraApp/1.0' } }, (res) => {
      resolve({ url, status: res.statusCode, contentType: res.headers['content-type'], size: res.headers['content-length'] });
    });
    req.on('error', (e) => resolve({ url, error: e.message }));
    req.end();
  });
}

(async () => {
  for (const u of urls) {
    const res = await checkUrl(u);
    console.log(res.status, res.contentType, 'size:', res.size, res.url.split('/').pop());
  }
})();
