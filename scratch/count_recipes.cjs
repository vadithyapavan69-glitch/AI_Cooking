const { execSync } = require('child_process');
const fs = require('fs');
const content = fs.readFileSync('./scratch/test_recipes_part1.cjs', 'utf-8');
const match = content.match(/Processed (\d+)|id:\s*'ind-/g);
console.log('Matches:', match ? match.length : 0);
