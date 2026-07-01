const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const targetStr = `          </div>
    <div style="display: flex; gap: 1rem;">
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#1877F2'"`;

const replaceStr = `          </div>
        </div>
        
      </div>
    </div>
    
    <script>
      function toggleFaqBottom(element) {
        const answer = element.querySelector('.faq-ans');
        const icon = element.querySelector('span');
        if (answer.style.display === 'block') {
          answer.style.display = 'none';
          icon.textContent = '+';
        } else {
          answer.style.display = 'block';
          icon.textContent = '-';
        }
      }
    </script>
  </section>

<footer style="background: #000; color: #FFFFFF; padding: 1rem 5% 1rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; border-top: 1px solid rgba(255,255,255,0.05); font-family: 'Inter', sans-serif; align-items: end;">
  <style>
    .global-footer-link { display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s; }
    .global-footer-link:hover { color: #E30042 !important; }
    .global-footer-btn:hover { filter: brightness(1.1); transform: translateY(-2px); }
    @media (max-width: 768px) {
      footer { text-align: center; align-items: center !important; }
      .foot-col { display: flex; flex-direction: column; align-items: center; text-align: center; }
      .foot-col div[style*="display: flex"] { justify-content: center; }
      .foot-col form { justify-content: center; }
      .foot-col p { margin-left: auto; margin-right: auto; text-align: center; }
    }
  </style>

  <div class="foot-col" style="min-width: 250px;">
    <a href="index.html" style="font-family: 'Playfair Display', serif; font-size: 1.8rem; color: #FFFFFF; text-decoration: none; font-weight: 700; display:inline-block; margin-top: -1rem; margin-bottom: -0.5rem; letter-spacing: -0.5px; line-height: 1;"><img src="assets/logo.webp" alt="Stackly Logo" style="height: 100px; border-radius: 6px; margin-right: 8px; vertical-align: middle;"></a>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.95rem; line-height: 1.6; max-width: 320px; margin: 0.5rem 0 1rem 0;">
      The ultimate event management platform. We empower organizers by providing a single, seamless, beautifully designed platform for any scale.
    </p>
    <div style="display: flex; gap: 1rem;">
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#1877F2'"`;

html = html.replace(targetStr, replaceStr);
fs.writeFileSync('index.html', html);
console.log('Fixed index.html structure');
