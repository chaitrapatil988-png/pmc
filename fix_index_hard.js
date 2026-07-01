const fs = require('fs');

let indexHtml = fs.readFileSync('index.html', 'utf8');

const replacement = `  <!-- ── FAQ ── -->
  <section style="padding: 5rem 5%; background: #050505;">
    <div style="max-width: 800px; margin: 0 auto;">
      <h2 class="section-title">Frequently Asked Questions</h2>
      <p class="section-sub">Everything you need to know about setting up your next event.</p>
      
      <div style="display: flex; flex-direction: column; gap: 1rem; margin-top: 3rem;">
        
        <div style="background: var(--navy); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; cursor: pointer;" onclick="toggleFaqBottom(this)">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <h4 style="color: var(--white); font-weight: 600; font-size: 1.05rem;">Can I integrate with my existing CRM?</h4>
            <span style="color: var(--gold); font-weight: 800; font-size: 1.2rem;">+</span>
          </div>
          <div style="display: none; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid var(--border); color: var(--gray); line-height: 1.6;" class="faq-ans">
             Yes! ConferEase offers native, one-click integrations with Salesforce, HubSpot, Marketo, and over 50 other CRM and marketing platforms via Zapier.
          </div>
        </div>

        <div style="background: var(--navy); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; cursor: pointer;" onclick="toggleFaqBottom(this)">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <h4 style="color: var(--white); font-weight: 600; font-size: 1.05rem;">Do you support hybrid events?</h4>
            <span style="color: var(--gold); font-weight: 800; font-size: 1.2rem;">+</span>
          </div>
          <div style="display: none; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid var(--border); color: var(--gray); line-height: 1.6;" class="faq-ans">
            Absolutely. Our platform bridges the gap between physical and virtual attendees. You can sell in-person tickets alongside virtual access passes, and use our mobile app to sync networking across both groups.
          </div>
        </div>

        <div style="background: var(--navy); border: 1px solid var(--border); border-radius: var(--radius); padding: 1.5rem; cursor: pointer;" onclick="toggleFaqBottom(this)">
          <div style="display: flex; justify-content: space-between; align-items: center;">
            <h4 style="color: var(--white); font-weight: 600; font-size: 1.05rem;">What is the maximum attendee limit?</h4>
            <span style="color: var(--gold); font-weight: 800; font-size: 1.2rem;">+</span>
          </div>
          <div style="display: none; padding-top: 1rem; margin-top: 1rem; border-top: 1px solid var(--border); color: var(--gray); line-height: 1.6;" class="faq-ans">
            Our enterprise tier supports up to 150,000 concurrent attendees on a single live stream. For networking rooms, we scale dynamically based on your requirements.
          </div>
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
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#1877F2'" onmouseout="this.style.color='rgba(255,255,255,0.7)'" aria-label="Facebook">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
      </a>
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#E4405F'" onmouseout="this.style.color='rgba(255,255,255,0.7)'" aria-label="Instagram">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
      </a>
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#FFF'" onmouseout="this.style.color='rgba(255,255,255,0.7)'" aria-label="Twitter (X)">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16z"></path><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"></path></svg>
      </a>
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#0A66C2'" onmouseout="this.style.color='rgba(255,255,255,0.7)'" aria-label="LinkedIn">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
      </a>
      <a href="404.html" style="color: rgba(255,255,255,0.7); transition: color 0.3s;" onmouseover="this.style.color='#FF0000'" onmouseout="this.style.color='rgba(255,255,255,0.7)'" aria-label="YouTube">
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
      </a>
    </div>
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
    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin: 0 0 1rem 0;">Get the latest updates, tips, and event trends directly to your inbox.</p>
    <form id="subscribeForm" onsubmit="event.preventDefault(); document.getElementById('subMsg').style.display='block'; document.getElementById('subMsg').textContent='✓ Subscribed successfully!';" style="display: flex; gap: 0.5rem; flex-wrap: wrap; position: relative;">
      <div id="subMsg" style="display:none; position: absolute; top: -40px; left: 0; background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); color: #10B981; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; width: 100%; box-sizing: border-box;"></div>
      <input type="email" placeholder="Enter your email" required style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: #FFF; font-size: 0.9rem; flex: 1; min-width: 180px; outline: none; box-sizing: border-box;">
      <button type="submit" class="global-footer-btn" style="background: #E30042; color: #000000; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; transition: all .3s; display: inline-block;">Subscribe</button>
    </form>
  </div>
  
  <div class="foot-bottom" style="text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 0.9rem; grid-column: 1 / -1; width: 100%;">
    © 2026 Stackly Pvt. Ltd. All rights reserved. · Made with ♥ in India
  </div>
</footer>

<script>
  // FAQ toggle
  function toggleFaq(btn) {
    const ans = btn.nextElementSibling;
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
    if (!isOpen) { ans.classList.add('open'); btn.classList.add('open'); }
  }

  // Counter animation for stats
  function animateCounter(el) {
    const target = parseInt(el.dataset.target || el.dataset.counter);
    const spanSuffix = el.querySelector('span');
    const suffix = spanSuffix ? spanSuffix.textContent : '';
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      const display = target >= 1000000
        ? (current / 1000000).toFixed(1) + 'M'
        : target >= 1000
        ? Math.round(current / 100) * 100 > 9999
          ? (Math.round(current / 100) / 10).toFixed(0) + 'K'
          : Math.round(current).toLocaleString('en-IN')
        : Math.round(current);
      el.innerHTML = suffix ? display + '<span>' + suffix + '</span>' : display;
    }, 16);
  }

  // Scroll-triggered animations with GSAP
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Fade up elements globally
    gsap.utils.toArray('[data-animate]').forEach(el => {
      // Avoid double-animating elements that have specific stagger animations below
      if (!el.classList.contains('feat-card') && !el.classList.contains('agenda-item') && !el.classList.contains('speaker-card')) {
        gsap.fromTo(el, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
          }
        });
      }
    });

    // Staggered features
    gsap.fromTo('.feat-card', { opacity: 0, y: 30 }, {
      scrollTrigger: { trigger: '.features-section', start: 'top 75%' },
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out'
    });

    // Staggered speaker cards
    gsap.fromTo('.speaker-card', { opacity: 0, y: 30 }, {
      scrollTrigger: { trigger: '.speaker-section', start: 'top 75%' },
      opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: 'power2.out'
    });

    // Staggered agenda items
    gsap.fromTo('.agenda-item', { opacity: 0, x: -30 }, {
      scrollTrigger: { trigger: '.agenda-preview', start: 'top 85%' },
      opacity: 1, x: 0, duration: 0.5, stagger: 0.15, ease: 'power2.out'
    });

    // Animate stats counters when in view
    gsap.utils.toArray('.metric-card div[data-counter]').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 90%',
        once: true,
        onEnter: () => animateCounter(el)
      });
    });
  } else {
    // Fallback if GSAP fails
    document.querySelectorAll('[data-animate], .feat-card, .speaker-card, .agenda-item').forEach(el => {
      el.style.opacity = 1; el.style.transform = 'none';
    });
    document.querySelectorAll('.metric-card div[data-counter]').forEach(el => animateCounter(el));
  }
</script>
</body>
</html>`;

const startIndex = indexHtml.indexOf('  <!-- ── FAQ ── -->');
if (startIndex !== -1) {
  indexHtml = indexHtml.substring(0, startIndex) + replacement;
  fs.writeFileSync('index.html', indexHtml);
  console.log('Fixed index.html properly');
} else {
  console.log('FAQ section not found in index.html');
}
