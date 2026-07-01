const fs = require('fs');
const path = require('path');

const files = ['features.html', 'pricing.html', 'events.html', 'about.html', 'contact.html'];
const directory = 'c:/Users/patil/Desktop/meeting';

const newNav = `<!-- NAV -->
<nav style="position: sticky; top: 0; z-index: 100; background: rgba(0,0,0,0.8); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: space-between; padding: 0 5%; height: 80px; border-bottom: 1px solid rgba(255,255,255,0.1); font-family: 'Inter', sans-serif;">
  <a href="index.html" style="font-family: 'Playfair Display', serif; font-size: 1.8rem; color: #FFF; text-decoration: none; font-weight: 700; letter-spacing: -0.5px;"><img src="assets/logo.webp" alt="Stackly Logo" style="height: 100px; border-radius: 6px; margin-right: 8px; vertical-align: middle;"></a>
  
  <div class="desktop-nav" style="display: flex; gap: 2.5rem; align-items: center;">
    <a href="index.html" class="nav-link-item">Home</a>
    <a href="features.html" class="nav-link-item">Features</a>
    <a href="pricing.html" class="nav-link-item">Pricing</a>
    <a href="events.html" class="nav-link-item">Events</a>
    <a href="about.html" class="nav-link-item">About</a>
    <a href="contact.html" class="nav-link-item">Contact</a>
  </div>

  <div class="desktop-actions" style="display: flex; align-items: center; gap: 1.5rem;">
    <a href="auth.html" style="color: #FFF; text-decoration: none; font-weight: 600; font-size: 1rem; padding: 0.4rem 1.2rem; border: 2px solid rgba(255,255,255,0.3); border-radius: 99px; transition: background 0.3s, border-color 0.3s;" onmouseover="this.style.background='rgba(255,255,255,0.1)'; this.style.borderColor='#FFF';" onmouseout="this.style.background='transparent'; this.style.borderColor='rgba(255,255,255,0.3)';">Log In</a>
    <button style="background: #FFF; color: #000000; border: none; padding: .5rem 1.2rem; border-radius: 99px; font-weight: 600; font-size: 1rem; cursor: pointer; transition: transform 0.2s;" onclick="window.location.href='sponsor.html'">Get Started</button>
  </div>

  <button class="mobile-menu-btn" onclick="document.getElementById('mobile-menu').style.display = 'flex'" style="display: none; background: transparent; border: none; color: #FFF; font-size: 1.5rem; cursor: pointer;">☰</button>
</nav>

<div id="mobile-menu" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: #000000; z-index: 999; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; font-family: 'Inter', sans-serif;">
  <button onclick="document.getElementById('mobile-menu').style.display = 'none'" style="position: absolute; top: 20px; right: 20px; background: transparent; border: none; color: #FFF; font-size: 2rem; cursor: pointer;">✕</button>
  <a href="index.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">Home</a>
  <a href="features.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">Features</a>
  <a href="pricing.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">Pricing</a>
  <a href="events.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">Events</a>
  <a href="about.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">About</a>
  <a href="contact.html" style="color: #FFF; text-decoration: none; font-size: 1.8rem; font-weight: 600;">Contact</a>
  <a href="auth.html" style="color: #E30042; text-decoration: none; font-size: 1.8rem; font-weight: 700; margin-top: 1rem;">Log In / Register</a>
</div>

<style>
  .nav-link-item, .nav-link-item:visited, .nav-link-item:active { outline: none; color: rgba(255,255,255,.8); text-decoration: none; font-size: 1.3rem; font-weight: 500; transition: color .3s; }
  .nav-link-item:hover { color: #FFF; }
  .nav-link-item:focus, .nav-link-item:active, nav a:focus, nav a:active { outline: none !important; box-shadow: none !important; }
  nav button:focus, nav button:active { outline: none !important; box-shadow: none !important; background-color: #FFF !important; color: #000000 !important; }
  @media (max-width: 900px) {
    .desktop-nav, .desktop-actions { display: none !important; }
    .mobile-menu-btn { display: block !important; }
    nav img { height: 60px !important; }
  }
</style>
`;

files.forEach(file => {
  const p = path.join(directory, file);
  if (fs.existsSync(p)) {
    let html = fs.readFileSync(p, 'utf8');
    
    // Some files have a <nav> block already. Let's find it.
    // We will match from <nav up to either </nav> or </style> if it contains a mobile menu style.
    // Instead of regex, let's just replace `<nav` up to the end of the `nav` block.
    // Since we know the previous formats vary, we can do a smart replacement.
    
    let startIndex = html.indexOf('<nav');
    if (startIndex !== -1) {
      let endIndex = -1;
      
      // Check if it already has the mobile-menu div
      const mobileMenuIndex = html.indexOf('<div id="mobile-menu"');
      if (mobileMenuIndex !== -1 && mobileMenuIndex > startIndex && mobileMenuIndex < startIndex + 5000) {
        // Find the end of the related style block
        const styleEndIndex = html.indexOf('</style>', mobileMenuIndex);
        if (styleEndIndex !== -1) {
          endIndex = styleEndIndex + 8;
        }
      } else {
        // No mobile menu, just find the end of </nav>
        endIndex = html.indexOf('</nav>', startIndex) + 6;
      }
      
      if (endIndex !== -1) {
         // Replace the block
         html = html.substring(0, startIndex) + newNav + html.substring(endIndex);
         fs.writeFileSync(p, html, 'utf8');
         console.log('Updated nav for ' + file);
      }
    }
  }
});
