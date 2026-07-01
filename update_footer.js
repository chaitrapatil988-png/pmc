const fs = require('fs');
const files = ['about.html', 'auth.html', 'conference-home.html', 'contact.html', 'dashboard.html', 'events.html', 'features.html', 'pricing.html'];

const newFooter = `<footer>
  <div class="foot-col" style="min-width: 250px;">
    <a href="conference-home.html" style="font-family: 'Playfair Display', serif; font-size: 1.8rem; color: #FFFFFF; text-decoration: none; font-weight: 700; display:inline-block; margin-bottom: 1rem; letter-spacing: -0.5px;">Stack<span style="color: #10B981;">ly</span></a>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.95rem; line-height: 1.6; max-width: 320px;">
      The ultimate event management platform. We empower organizers by providing a single, seamless, beautifully designed platform for any scale.
    </p>
  </div>
  
  <div class="foot-col">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Quick Links</h4>
    <a href="conference-home.html" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Home</a>
    <a href="features.html" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Features</a>
    <a href="pricing.html" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Pricing</a>
    <a href="about.html" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">About Us</a>
    <a href="contact.html" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Contact</a>
  </div>

  <div class="foot-col">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Support</h4>
    <a href="#" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Help Centre</a>
    <a href="#" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Live Chat</a>
    <a href="#" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">API Docs</a>
    <a href="#" style="display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s;">Status Page</a>
  </div>
  
  <div class="foot-col" style="min-width: 300px;">
    <h4 style="font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: #FFFFFF;">Subscribe to Newsletter</h4>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin-bottom: 1rem;">Get the latest updates, tips, and event trends directly to your inbox.</p>
    <form style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
      <input type="email" placeholder="Enter your email" required style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: #FFF; font-size: 0.9rem; flex: 1; min-width: 180px; outline: none;">
      <button type="submit" style="background: #10B981; color: #000000; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; transition: all .3s;">Subscribe</button>
    </form>
  </div>
  
  <div class="foot-bottom" style="text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 0.9rem; grid-column: 1 / -1; width: 100%;">
    © 2026 Stackly Pvt. Ltd. All rights reserved. · Made with ♥ in India
  </div>
</footer>`;

files.forEach(f => {
  if (fs.existsSync(f)) {
    let content = fs.readFileSync(f, 'utf8');
    content = content.replace(/<footer[\s\S]*?<\/footer>/gi, newFooter);
    fs.writeFileSync(f, content);
  }
});
console.log('Successfully updated footer with Quick Links in all files.');
