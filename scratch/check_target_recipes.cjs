const fs = require('fs');
const content = fs.readFileSync('./frontend/src/data/indianCatalogue.ts', 'utf8');

const targetIds = [
  'sample-tomato-pappu',
  'ind-hyderabadi-chicken-biryani',
  'ind-tamil-classic-masala-dosa',
  'ind-tamil-kanchipuram-idli',
  'ind-tamil-medu-vada-sambar',
  'ind-punjabi-butter-chicken',
  'ind-punjabi-dal-makhani',
  'ind-punjabi-amritsari-chole',
  'ind-delhi-chole-bhature',
  'ind-punjabi-paneer-tikka-masala',
  'ind-punjabi-rajma-masala',
  'ind-punjabi-aloo-paratha',
  'ind-punjabi-gulab-jamun',
  'ind-maha-misal-pav',
  'ind-maha-vada-pav',
  'ind-maha-pav-bhaji',
  'ind-maha-kanda-poha',
  'ind-goan-fish-curry',
  'ind-gujarati-khaman-dhokla',
  'ind-bengali-sponge-rasgulla'
];

targetIds.forEach(id => {
  const found = content.includes(`"id": "${id}"`) || content.includes(`"id": "${id}",`);
  console.log(`- ${id}: ${found ? 'EXISTS' : 'MISSING'}`);
});
