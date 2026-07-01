const fs = require('fs');
const path = require('path');

const newFooter = `<footer style="background: #000; color: #FFFFFF; padding: 6rem 5% 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; border-top: 1px solid rgba(255,255,255,0.05); font-family: 'Inter', sans-serif;">
  <style>
    .global-footer-link { display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s; }
    .global-footer-link:hover { color: #E30042 !important; }
    .global-footer-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }
    @media (max-width: 480px) {
      .global-footer-form { flex-direction: column !important; }
      .global-footer-btn { width: 100% !important; }
    }
  </style>

  <div class="foot-col" style="min-width: 250px;">
    <a href="index.html" style="display: inline-block; margin-bottom: 1rem;"><img src="assets/logo.webp" alt="Stackly Logo" style="height: 80px; border-radius: 6px;"></a>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.95rem; line-height: 1.6; max-width: 320px; margin: 0;">
      The ultimate event management platform. We empower organizers by providing a single, seamless, beautifully designed platform for any scale.
    </p>
  </div>
  
  <div class="foot-col">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Quick Links</h4>
    <a href="index.html" class="global-footer-link">Home</a>
    <a href="features.html" class="global-footer-link">Features</a>
    <a href="pricing.html" class="global-footer-link">Pricing</a>
    <a href="events.html" class="global-footer-link">Events</a>
    <a href="about.html" class="global-footer-link">About Us</a>
    <a href="contact.html" class="global-footer-link">Contact</a>
  </div>

  <div class="foot-col">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Support Us</h4>
    <a href="404.html" class="global-footer-link">Help Centre</a>
    <a href="404.html" class="global-footer-link">Live Chat</a>
    <a href="404.html" class="global-footer-link">API Docs</a>
    <a href="404.html" class="global-footer-link">Status Page</a>
    <a href="404.html" class="global-footer-link">Community Forum</a>
    <a href="404.html" class="global-footer-link">Contact Support</a>
  </div>
  
  <div class="foot-col" style="min-width: 300px;">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Subscribe</h4>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin: 0 0 1.5rem 0;">Get the latest updates, tips, and event trends directly to your inbox.</p>
    <form class="global-footer-form" action="" method="get" style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
      <input type="email" placeholder="Enter your email" required style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: #FFF; font-size: 0.9rem; flex: 1; min-width: 180px; outline: none; box-sizing: border-box;">
      <button type="submit" class="global-footer-btn" style="background: #E30042; color: #FFFFFF; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; transition: all .3s; display: inline-block;">Subscribe</button>
    </form>
  </div>
  
  <div class="foot-bottom" style="text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 0.9rem; grid-column: 1 / -1; width: 100%;">
    © 2026 Stackly Pvt. Ltd. All rights reserved. · Made with ♥ in India
  </div>
</footer>`;

const files = fs.readdirSync(__dirname).filter(file => file.endsWith('.html'));

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  if (content.includes('<footer') || content.includes('<FOOTER')) {
    content = content.replace(/<footer[\s\S]*?<\/footer>/gi, newFooter);
    fs.writeFileSync(f, content);
    console.log(`Updated footer in ${f}`);
  }
});
