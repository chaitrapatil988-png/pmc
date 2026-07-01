const fs = require('fs');
const files = ['about.html', 'auth.html', 'conference-home.html', 'contact.html', 'dashboard.html', 'events.html', 'features.html', 'pricing.html'];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    
    // Find the nav-links div specifically
    const match = content.match(/<div class="nav-links">([\s\S]*?)<\/div>/i);
    if (match) {
      const navInner = match[1];
      if (!navInner.includes('contact.html')) {
        content = content.replace(/(<div class="nav-links">[\s\S]*?)<\/div>/i, '$1  <a href="contact.html">Contact</a>\n  </div>');
        fs.writeFileSync(f, content);
        console.log('Added Contact link to ' + f);
      }
    }
  }
});
