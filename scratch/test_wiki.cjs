const https = require('https');

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'AIMantraApp/1.0 (test@example.com)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

(async () => {
  const titles = [
    'File:Dosa preparation.ogv',
    'File:A Crispy DOSA.webm',
    'File:2 layered Gujarati Roti 05.webm',
    'File:Lalita preparing chapati on a wooden stove.webm',
    'File:Outdoor Biryani Cooking - Chendua - North 24 Parganas 20180107162843.webm',
    'File:Making tandoori bread in Old Delhi.ogv',
    'File:Jalebi being prepared, Bangalore.webm',
    'File:Making of Indian Sweet Pootareku.webm',
    'File:A video of Paniyaram Making.ogv',
    'File:Avideo on Making of Murukku.ogv'
  ];
  const url = 'https://commons.wikimedia.org/w/api.php?action=query&titles=' + encodeURIComponent(titles.join('|')) + '&prop=imageinfo&iiprop=url|size|mime|extmetadata&format=json';
  const res = await get(url);
  for (const pageId in res.query.pages) {
    const p = res.query.pages[pageId];
    if (p.imageinfo && p.imageinfo[0]) {
      console.log(p.title, '=>', p.imageinfo[0].url, '(' + p.imageinfo[0].mime + ')');
    }
  }
})();
