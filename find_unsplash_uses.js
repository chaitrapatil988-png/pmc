const fs = require('fs');
const path = require('path');

const directory = 'c:/Users/patil/Desktop/meeting';

fs.readdirSync(directory).forEach(file => {
  if (file.endsWith('.html')) {
    const content = fs.readFileSync(path.join(directory, file), 'utf8');
    const matches = content.match(/assets\/unsplash_[a-f0-9]+\.webp/gi);
    if (matches) {
      console.log(`${file} uses:`, [...new Set(matches)]);
    }
  }
});
