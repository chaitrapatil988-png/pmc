const fs = require('fs');
const path = require('path');

const directory = 'c:/Users/patil/Desktop/meeting';

fs.readdirSync(directory).forEach(file => {
  if (file.endsWith('.html') || file.endsWith('.js')) {
    const p = path.join(directory, file);
    let html = fs.readFileSync(p, 'utf8');
    
    // Remove auto=format from unsplash URLs to prevent them from serving AVIF dynamically
    // Unsplash URLs usually look like:  or ?auto=format
    if (html.includes('auto=format')) {
      // Replace fm=webp with just fm=webp
      html = html.replace(/fm=webp/g, 'fm=webp');
      html = html.replace(//g, '');
      html = html.replace(/\?/g, '?');
      fs.writeFileSync(p, html, 'utf8');
      console.log('Removed auto=format in ' + file);
    }
  }
});
