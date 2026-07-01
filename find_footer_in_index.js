const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');
console.log('Contains footer:', content.includes('<footer') || content.includes('<Footer'));
if (content.includes('<footer')) {
  console.log('Index of footer:', content.indexOf('<footer'));
}
