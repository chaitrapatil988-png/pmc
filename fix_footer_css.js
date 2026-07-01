const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

const targetStr = `    @media (max-width: 768px) {
      footer { text-align: center; align-items: center !important; }`;
const replacementStr = `    @media (max-width: 768px) {
      footer { text-align: center; align-items: center !important; grid-template-columns: 1fr !important; gap: 2rem !important; }`;

if (indexHtml.includes(targetStr)) {
  indexHtml = indexHtml.replace(targetStr, replacementStr);
  fs.writeFileSync('index.html', indexHtml);
  console.log('Fixed footer CSS for mobile in index.html');
} else {
  console.log('Target string not found in index.html');
}
