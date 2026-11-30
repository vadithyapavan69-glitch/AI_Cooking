const https = require('https');

function resolveRedirect(redirectUrl) {
  return new Promise((resolve) => {
    https.get(redirectUrl, (res) => {
      resolve({ location: res.headers.location, statusCode: res.statusCode });
    }).on('error', err => resolve({ error: err.message }));
  });
}

function checkOembed(id) {
  return new Promise(r => {
    https.get('https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=' + id + '&format=json', res => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          r({ id, status: res.statusCode, title: JSON.parse(d).title, author: JSON.parse(d).author_name });
        } catch(e) {
          r({ id, status: res.statusCode, error: 'parse error' });
        }
      });
    }).on('error', err => r({ id, error: err.message }));
  });
}

(async () => {
  const dalMakhaniRedir = 'https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQHnoAjB_uIsfjYqdQ1QiMhKVsUY8SjTIjrBzitQcsvxhFsyUQgLzmcHdfuVqFNODTyE40oIGCBHKz6aTbb4OpunP_wZjADwO4qWYCfbajpaxlSMbzld2Zy8IPJ9Q_vy_FLw';
  const dalLoc = await resolveRedirect(dalMakhaniRedir);
  console.log('Dal Makhani location:', dalLoc);

  const testIds = ['Vm2nwo8UhJ4', 'G3-FcHybhjk', 'LAcFkm5Soq8'];
  if (dalLoc.location) {
    const m = dalLoc.location.match(/v=([^&]+)/);
    if (m) testIds.push(m[1]);
  }
  for (const id of testIds) {
    const res = await checkOembed(id);
    console.log(res);
  }
})();
