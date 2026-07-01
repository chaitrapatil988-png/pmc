const fs = require('fs');
const path = require('path');

const directory = 'c:/Users/patil/Desktop/meeting';

fs.readdirSync(directory).forEach(file => {
  if (file.endsWith('.html') || file.endsWith('.js')) {
    const p = path.join(directory, file);
    let html = fs.readFileSync(p, 'utf8');
    
    // Replace .png, .jpg, .webp with .webp
    const regex = /\.(png|jpg|jpeg)(?=["'\s>])/gi;
    if (regex.test(html)) {
      html = html.replace(regex, '.webp');
      fs.writeFileSync(p, html, 'utf8');
      console.log('Updated image formats in ' + file);
    }
  }
});
