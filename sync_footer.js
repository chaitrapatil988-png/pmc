const fs = require('fs');
const files = ['about.html', 'auth.html', 'contact.html', 'dashboard.html', 'events.html', 'features.html', 'pricing.html', 'sponsor.html'];

const indexHtml = fs.readFileSync('index.html', 'utf8');
const footerMatch = indexHtml.match(/<footer[\s\S]*?<\/footer>/i);

if (!footerMatch) {
  console.log('Footer not found in index.html');
  process.exit(1);
}

const newFooter = footerMatch[0];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    if (content.match(/<footer[\s\S]*?<\/footer>/i)) {
      content = content.replace(/<footer[\s\S]*?<\/footer>/gi, newFooter);
    } else {
      content = content.replace(/<\/body>/i, newFooter + '\n</body>');
    }
    fs.writeFileSync(f, content);
    console.log(`Updated footer in ${f}`);
  }
});
console.log('Successfully updated footer in all files.');
