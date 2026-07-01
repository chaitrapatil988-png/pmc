const fs = require('fs');
const files = ['about.html', 'auth.html', 'conference-home.html', 'contact.html', 'dashboard.html', 'events.html', 'features.html', 'pricing.html'];

const newNav = `<nav style="position: sticky; top: 0; z-index: 100; background: rgba(0,0,0,0.8); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: space-between; padding: 0 5%; height: 64px; border-bottom: 1px solid rgba(255,255,255,0.1); font-family: 'Inter', sans-serif;">
  <a href="conference-home.html" style="font-family: 'Playfair Display', serif; font-size: 1.5rem; color: #FFF; text-decoration: none; font-weight: 700; letter-spacing: -0.5px;">Stack<span style="color: #10B981;">ly</span></a>
  
  <div class="desktop-nav" style="display: flex; gap: 2.5rem; align-items: center;">
    <a href="conference-home.html" class="nav-link-item">Home</a>
    <a href="features.html" class="nav-link-item">Features</a>
    <a href="pricing.html" class="nav-link-item">Pricing</a>
    <a href="events.html" class="nav-link-item">Events</a>
    <a href="about.html" class="nav-link-item">About</a>
    <a href="contact.html" class="nav-link-item">Contact</a>
  </div>

  <div class="desktop-actions" style="display: flex; align-items: center; gap: 1.5rem;">
    <a href="auth.html" style="color: #FFF; text-decoration: none; font-weight: 600; font-size: 0.95rem;">Log In</a>
    <button style="background: #FFF; color: #000000; border: none; padding: .5rem 1.2rem; border-radius: 99px; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: transform 0.2s;" onclick="window.location.href='auth.html'">Get Started</button>
  </div>

  <button class="mobile-menu-btn" onclick="document.getElementById('mobile-menu').style.display = 'flex'" style="display: none; background: transparent; border: none; color: #FFF; font-size: 1.5rem; cursor: pointer;">☰</button>
</nav>

<div id="mobile-menu" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100vh; background: #000000; z-index: 999; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; font-family: 'Inter', sans-serif;">
  <button onclick="document.getElementById('mobile-menu').style.display = 'none'" style="position: absolute; top: 20px; right: 20px; background: transparent; border: none; color: #FFF; font-size: 2rem; cursor: pointer;">✕</button>
  <a href="conference-home.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">Home</a>
  <a href="features.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">Features</a>
  <a href="pricing.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">Pricing</a>
  <a href="events.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">Events</a>
  <a href="about.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">About</a>
  <a href="contact.html" style="color: #FFF; text-decoration: none; font-size: 1.5rem; font-weight: 600;">Contact</a>
  <a href="auth.html" style="color: #10B981; text-decoration: none; font-size: 1.5rem; font-weight: 700; margin-top: 1rem;">Log In / Register</a>
</div>

<style>
  .nav-link-item { color: rgba(255,255,255,.8); text-decoration: none; font-size: 0.85rem; font-weight: 500; transition: color .3s; }
  .nav-link-item:hover { color: #FFF; }
  @media (max-width: 900px) {
    .desktop-nav, .desktop-actions { display: none !important; }
    .mobile-menu-btn { display: block !important; }
  }
</style>`;

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    // Replace the old nav block.
    content = content.replace(/<nav[\s\S]*?<\/nav>/i, newNav);
    fs.writeFileSync(f, content);
  }
});
console.log('Successfully added mobile hamburger nav to all files.');
