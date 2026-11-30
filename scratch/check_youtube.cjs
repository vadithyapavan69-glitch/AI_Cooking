const https = require('https');

function checkOembed(videoId) {
  return new Promise((resolve) => {
    const url = `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`;
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          resolve({ videoId, status: res.statusCode, title: json.title, author: json.author_name });
        } catch(e) {
          resolve({ videoId, status: res.statusCode, error: data });
        }
      });
    }).on('error', err => resolve({ videoId, error: err.message }));
  });
}

// Let's test a few well-known cooking videos
const testCandidates = [
  // Masala Dosa
  'mDYq_vG7Y7s',
  // Butter chicken
  'a03U45jFxOI',
  // Hyderabadi Biryani
  'ZNyhn89y96U',
  // Dal Makhani
  'k_rEa4uOsq8',
  // Samosa
  'Y86w6jL7cPQ',
  // Gulab Jamun
  '8uU7w6P_F9U',
  // Dhokla
  's3pM_7jZ88s',
  // Kerala Fish Curry
  'V1iA_5m34lA'
];

(async () => {
  for (const id of testCandidates) {
    const res = await checkOembed(id);
    console.log(res);
  }
})();
