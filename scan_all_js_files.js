const fs = require('fs');
const path = require('path');

const directory = 'c:/Users/patil/Desktop/meeting';

fs.readdirSync(directory).forEach(file => {
  if (file.endsWith('.js') && file !== 'scan_all_js_files.js') {
    const content = fs.readFileSync(path.join(directory, file), 'utf8');
    if (content.includes('about.html') || content.includes('pricing.html') || content.includes('events.html') || content.includes('features.html')) {
      console.log(`File ${file} contains references to other HTML pages.`);
      // Print first 500 chars to see if it's a generator
      console.log('Snippet:', content.substring(0, 300));
    }
  }
});
