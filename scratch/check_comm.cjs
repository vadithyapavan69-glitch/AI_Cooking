const fs = require('fs');
if (fs.existsSync('backend/data/community_recipes.json')) {
  const comm = JSON.parse(fs.readFileSync('backend/data/community_recipes.json', 'utf8'));
  console.log('Total community recipes:', comm.length);
  comm.forEach(r => {
    const l = (r.name || '').toLowerCase();
    if (l.includes('biryani') || l.includes('dosa') || l.includes('idli') || l.includes('chicken') || l.includes('paneer') || l.includes('egg') || l.includes('rice')) {
      console.log('Community:', r.id, '->', r.name, '| vid:', r.videoUrl);
    }
  });
}
