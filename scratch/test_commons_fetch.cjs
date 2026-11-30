const fs = require('fs');

async function searchCommons(query) {
  const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrnamespace=6&prop=imageinfo&iiprop=url|extmetadata&format=json&gsrlimit=3`;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'AIMantraFoodBot/1.0 (contact@aimantra.app)' } });
    const data = await res.json();
    if (!data.query || !data.query.pages) return null;
    const pages = Object.values(data.query.pages);
    for (const page of pages) {
      const info = page.imageinfo?.[0];
      if (info && info.url && (info.url.endsWith('.jpg') || info.url.endsWith('.JPG') || info.url.endsWith('.jpeg') || info.url.endsWith('.png'))) {
        const ext = info.extmetadata || {};
        const rawArtist = ext.Artist?.value || ext.Credit?.value || 'Wikimedia Commons Contributor';
        const cleanArtist = rawArtist.replace(/<[^>]*>?/gm, '').trim() || 'Wikimedia Commons Contributor';
        const license = ext.LicenseShortName?.value || ext.License?.value || 'Creative Commons';
        return {
          imageUrl: info.url,
          originalUrl: info.descriptionurl || `https://commons.wikimedia.org/wiki/${encodeURIComponent(page.title)}`,
          photographer: cleanArtist,
          license: license,
          title: page.title
        };
      }
    }
  } catch (err) {
    console.error(`Error querying ${query}:`, err.message);
  }
  return null;
}

async function testFirst10() {
  const testDishes = [
    ["ind-hyderabadi-chicken-biryani", "Chicken Hyderabadi Biryani"],
    ["ind-telangana-bagara-rice", "Bagara rice"],
    ["ind-hyderabadi-mirchi-ka-salan", "Mirchi ka salan"],
    ["ind-telangana-natu-kodi-pulusu", "Andhra chicken curry"],
    ["ind-hyderabadi-haleem", "Haleem Hyderabad"],
    ["ind-telangana-sarva-pindi", "Sarva Pindi"],
    ["ind-hyderabadi-khatti-dal", "Khatti dal"],
    ["ind-hyderabadi-double-ka-meetha", "Double ka meetha"],
    ["ind-andhra-gongura-mutton", "Gongura mutton"],
    ["ind-andhra-royyala-vepudu", "Prawn fry Indian"]
  ];

  for (const [id, query] of testDishes) {
    const res = await searchCommons(query);
    console.log(`[${id}] -> ${res ? res.title : 'NOT FOUND'} (${res ? res.license : ''}, ${res ? res.photographer : ''})`);
    if (res) console.log(`   URL: ${res.imageUrl.slice(0, 80)}`);
  }
}

testFirst10();
