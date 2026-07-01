const fs = require('fs');

const content = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Contact Us - ConferEase Premium</title>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap" rel="stylesheet">
<!-- GSAP -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

<style>
  :root { 
    --navy: #000000; /* Pure Dark Apple style */
    --gold: #E30042; 
    --white: #FFFFFF; 
    --gray: #888888; 
    --light: #F5F5F7; 
    --text: #1D1D1F; 
  }
  
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { font-family: 'Inter', sans-serif; color: var(--white); background: var(--navy); overflow-x: hidden; max-width: 100%; }

  /* NAV */
  nav { background: rgba(0,0,0,0.8); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); display: flex; align-items: center; justify-content: space-between; padding: 0 5%; height: 80px; position: fixed; width: 100%; top: 0; z-index: 1000; border-bottom: 1px solid rgba(255,255,255,0.1); }
  .nav-logo { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: var(--white); text-decoration: none; }
  .nav-logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 2.5rem; }
  .nav-links a { color: rgba(255,255,255,0.8); text-decoration: none; font-size: 1.1rem; font-weight: 500; transition: color 0.3s; }
  .nav-links a:hover { color: var(--white); }
  .nav-cta { background: var(--white); color: var(--navy); border: none; padding: 0.5rem 1.2rem; border-radius: 99px; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: transform 0.2s; }
  .nav-cta:hover { transform: scale(1.05); }

  /* HERO SECTION */
  .hero-section { position: relative; padding: 12rem 5% 5rem; text-align: center; overflow: hidden; margin-top: 80px; }
  .hero-bg { position: absolute; inset: 0; background: linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.75) 100%), url('assets/hero_real.webp') center/cover; z-index: 0; }
  .hero-title { font-family: 'Playfair Display', serif; font-size: 4rem; font-weight: 800; letter-spacing: -0.04em; margin-bottom: 1.5rem; line-height: 1.1; color: var(--white); position: relative; z-index: 2; }
  .hero-sub { font-size: 1.2rem; color: var(--gray); max-width: 600px; margin: 0 auto 3rem; line-height: 1.6; position: relative; z-index: 2; }

  /* CONTACT LAYOUT */
  .contact-layout { display: flex; flex-wrap: wrap; gap: 4rem; max-width: 1300px; margin: 2rem auto 4rem; padding: 0 5%; position: relative; z-index: 10; align-items: stretch; }
  
  /* LEFT: FORM */
  .contact-form-container { flex: 1; min-width: 350px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); padding: 3rem; border-radius: 24px; box-shadow: 0 30px 60px rgba(0,0,0,0.4); transition: transform 0.4s, box-shadow 0.4s, border-color 0.4s; display: flex; flex-direction: column; }
  .contact-form-container:hover { box-shadow: 0 30px 60px rgba(16,185,129,0.15); border-color: rgba(16,185,129,0.3); background: rgba(255,255,255,0.04); }
  .contact-form-container h2 { font-size: 2.2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--white); letter-spacing: -0.02em; }
  .contact-form-container form { display: flex; flex-direction: column; flex: 1; }
  
  .form-group { margin-bottom: 1rem; }
  .form-group label { display: block; font-size: 0.9rem; font-weight: 600; margin-bottom: 0.8rem; color: #AAA; letter-spacing: 0.05em; text-transform: uppercase; }
  .form-group input, .form-group textarea { width: 100%; padding: 1.2rem; background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.15); border-radius: 12px; font-family: inherit; font-size: 1rem; color: var(--white); transition: all 0.3s; }
  .form-group input:focus, .form-group textarea:focus { outline: none; border-color: var(--gold); background: rgba(0,0,0,0.4); box-shadow: 0 0 15px rgba(16,185,129,0.2); }
  .form-group input::placeholder, .form-group textarea::placeholder { color: #555; }
  
  .btn-submit { width: 100%; background: var(--gold); color: var(--navy); padding: 1.3rem; border: none; border-radius: 12px; font-weight: 700; font-size: 1.1rem; cursor: pointer; transition: all 0.3s; margin-top: auto; }
  .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(16,185,129,0.2); filter: brightness(1.1); }

  /* RIGHT: INFO & OFFICES */
  .contact-info-container {
    flex: 1;
    min-width: 280px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.1);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    padding: 3rem;
    border-radius: 24px;
    box-shadow: 0 30px 60px rgba(0,0,0,0.4);
    transition: transform 0.4s, box-shadow 0.4s, border-color 0.4s;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .contact-info-container:hover {
    box-shadow: 0 30px 60px rgba(16,185,129,0.15);
    border-color: rgba(16,185,129,0.3);
    background: rgba(255,255,255,0.04);
  }
  
  .info-block { margin-bottom: 2rem; }
  .info-block h3 { font-size: 1.8rem; font-weight: 700; color: var(--white); margin-bottom: 1rem; }
  .info-block p { color: #CCC; line-height: 1.7; font-size: 1.1rem; margin-bottom: 0.5rem; }
  .info-block a { color: var(--gold); text-decoration: none; font-weight: 600; }
  .info-block a:hover { text-decoration: underline; }

  .offices-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; margin-top: 1rem; }
  .office-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; overflow: hidden; transition: transform 0.4s, box-shadow 0.4s, border-color 0.4s; backdrop-filter: blur(10px); }
  .office-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(16,185,129,0.15); border-color: rgba(16,185,129,0.3); }
  
  .office-img { height: 140px; background-size: cover; background-position: center; transition: transform 0.5s; }
  .office-card:hover .office-img { transform: scale(1.05); }
  .office-img-wrapper { overflow: hidden; }
  
  .office-card .card-body { padding: 1.5rem; }
  .office-card h4 { font-size: 1.1rem; font-weight: 700; color: var(--white); margin-bottom: 0.5rem; }
  .office-card p { font-size: 0.9rem; color: #AAA; line-height: 1.5; margin: 0; }

  /* FAQ SECTION */
  .faq-section { padding: 8rem 5%; background: var(--navy); color: var(--white); border-top: 1px solid rgba(255,255,255,0.05); position: relative; z-index: 10; }
  .faq-header { text-align: center; margin-bottom: 4rem; }
  .faq-header h2 { font-family: 'Playfair Display', serif; font-size: 3.5rem; font-weight: 800; letter-spacing: -0.03em; margin-bottom: 1rem; }
  
  .contact-faq { max-width: 900px; margin: 0 auto; }
  .faq-item { background: rgba(255,255,255,0.03); margin-bottom: 1.5rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.05); overflow: hidden; transition: box-shadow 0.3s, border-color 0.3s; backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px); }
  .faq-item:hover { box-shadow: 0 15px 40px rgba(16,185,129,0.1); border-color: rgba(16,185,129,0.2); }
  
  .faq-q { width: 100%; padding: 1.8rem 2rem; background: none; border: none; text-align: left; font-size: 1.2rem; font-weight: 700; color: var(--white); cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
  .faq-icon { display: inline-block; width: 30px; height: 30px; line-height: 28px; text-align: center; border-radius: 50%; background: rgba(255,255,255,0.1); color: var(--white); font-size: 1.2rem; transition: transform 0.3s, background 0.3s; }
  .faq-q.active .faq-icon { transform: rotate(45deg); background: var(--gold); color: var(--white); }
  
  .faq-a { height: 0; overflow: hidden; padding: 0 2rem; color: rgba(255,255,255,0.7); line-height: 1.7; font-size: 1.05rem; }

  /* FOOTER */
  footer { background: #050505; padding: 6rem 5% 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; border-top: 1px solid rgba(255,255,255,0.05); }
  .foot-col h4 { font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: var(--white); }
  .foot-col a { display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: .95rem; transition: color .3s; }
  .foot-col a:hover { color: var(--gold); }
  
  .foot-bottom { text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: .9rem; grid-column: 1 / -1; }

  @media(max-width: 900px) {
    .contact-layout { flex-direction: column; }
    .hero-title { font-size: 4rem; }
    footer { grid-template-columns: 1fr 1fr; gap: 2rem; }
  }
  @media(max-width: 600px) {
    .hero-title { font-size: 3rem; }
    .contact-form-container { padding: 1.5rem; width: 100%; min-width: 100%; box-sizing: border-box; margin: 0; }
    .contact-info-container { width: 100%; min-width: 100%; box-sizing: border-box; }
    .contact-layout { padding: 0 1rem; width: 100%; box-sizing: border-box; gap: 2rem; margin-top: 2rem; }
    .offices-grid { grid-template-columns: 1fr; }
    footer { grid-template-columns: 1fr; }
  }

  /* ── GLOBAL MOBILE TYPOGRAPHY AND PADDING ── */
  @media (max-width: 768px) {
    h1, .hero-title, .cta-title { font-size: 2.5rem !important; line-height: 1.2 !important; }
    h2, .section-title, .bento-header h2, .section-header h2 { font-size: 2rem !important; line-height: 1.2 !important; }
    h3, .feat-body h3, .step-card h3 { font-size: 1.5rem !important; }
    section { padding: 4rem 5% !important; }
    .hero, .hero-section { padding-top: 8rem !important; padding-bottom: 4rem !important; }
    .cta-banner, .cta-section { padding: 4rem 5% !important; margin: 2rem 5% !important; }
    p { font-size: 1rem !important; }
    .hero-sub { font-size: 1rem !important; margin-bottom: 2rem !important; }
    .filter-bar { flex-direction: column; width: 100%; align-items: stretch; }
    .filter-btn { text-align: center; }
  }
</style>
</head>
<body>

<!-- NAV -->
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

<div class="hero-section">
  <div class="hero-bg"></div>
  <h1 class="hero-title anim-hero">Get in Touch</h1>
  <p class="hero-sub anim-hero">Whether you're hosting a 50-person meetup or a 50,000-person global summit, our dedicated support team is available 24/7 to help you succeed.</p>
</div>

<div class="contact-layout">
   <!-- LEFT: CONTACT INFO -->
   <div class="contact-info-container">
     <div class="info-block anim-info">
       <h3 style="font-size: 2.2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--white); letter-spacing: -0.02em;">Contact Information</h3>
       
       <div style="margin-bottom: 1rem; font-size: 1.05rem; line-height: 1.6; display: flex; flex-direction: column; gap: 0.3rem;">
         <strong style="text-transform: uppercase; letter-spacing: 0.05em; color: #AAA; font-size: 0.9rem; margin-bottom: 0.2rem;">Phone Numbers</strong>
         <span>Stackly Main: <a href="tel:+919876512345" style="color: var(--gold); text-decoration: none; font-weight: 600;">+91 98765 12345</a></span>
         <span>India Office: <a href="tel:+919876543210" style="color: var(--gold); text-decoration: none; font-weight: 600;">+91 98765 43210</a></span>
         <span style="color: var(--gray); font-size: 0.9rem; margin-top: 0.2rem;">Mon–Sat, 9:00 AM – 6:00 PM IST</span>
       </div>
        
       <div style="margin-bottom: 1rem; font-size: 1.05rem; line-height: 1.6; display: flex; flex-direction: column; gap: 0.3rem;">
         <strong style="text-transform: uppercase; letter-spacing: 0.05em; color: #AAA; font-size: 0.9rem; margin-bottom: 0.2rem;">Email Address</strong>
         <a href="mailto:support@stackly.com" style="color: var(--gold); text-decoration: none; font-weight: 600;">support@stackly.com</a>
         <span style="color: var(--gray); font-size: 0.9rem; margin-top: 0.2rem;">Replies within 2 hours</span>
       </div>

       <div style="margin-bottom: 1rem; font-size: 1.05rem; line-height: 1.6; display: flex; flex-direction: column; gap: 0.3rem;">
         <strong style="text-transform: uppercase; letter-spacing: 0.05em; color: #AAA; font-size: 0.9rem; margin-bottom: 0.2rem;">Headquarters Address</strong>
         <span style="color: #DDD;">MMR Complex, Chinna Thirupathi,<br>near Chinna Muniyappan Kovil,<br>Salem, Tamil Nadu 636008</span>
       </div>

       <div style="margin-bottom: 1rem; font-size: 1.05rem; line-height: 1.6; display: flex; flex-direction: column; gap: 0.3rem;">
         <strong style="text-transform: uppercase; letter-spacing: 0.05em; color: #AAA; font-size: 0.9rem; margin-bottom: 0.2rem;">Our Branches</strong>
         <span style="color: var(--gray);">Chennai • Salem • Pune • Hyderabad • Bangalore</span>
       </div>
     </div>

     <div class="info-block anim-info">
       <h3 style="font-size: 1.8rem; font-weight: 700; margin-bottom: 1rem; color: var(--white);">Our Location</h3>
       <div style="border-radius: 16px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.5);">
         <iframe src="https://maps.google.com/maps?q=MMR+Complex,+Chinna+Thirupathi,+near+Chinna+Muniyappan+Kovil,+Salem,+Tamil+Nadu+636008&t=&z=16&ie=UTF8&iwloc=&output=embed" width="100%" height="280" style="border:0; filter: invert(90%) hue-rotate(180deg);" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
       </div>
     </div>
   </div>

   <!-- RIGHT: FORM -->
   <div class="contact-form-container anim-form" style="flex: 1; min-width: 280px; max-width: 100%;">
     <h2 style="font-size: 2.2rem; font-weight: 700; margin-bottom: 1.5rem; color: var(--white);">Send us a message</h2>
     <form onsubmit="event.preventDefault(); alert('Message Sent Successfully!'); this.reset();">
       <div class="form-group">
         <label>Name</label>
         <input type="text" placeholder="John Doe" required oninput="this.value = this.value.replace(/[^A-Za-z\\s]/g, '')">
       </div>
       <div class="form-group">
         <label>Email Address</label>
         <input type="email" placeholder="john@example.com" required>
       </div>
       <div class="form-group">
         <label>Phone Number</label>
         <input type="tel" placeholder="+1 (555) 000-0000" required>
       </div>
       <div class="form-group">
         <label>Company Name</label>
         <input type="text" placeholder="Acme Corp" required>
       </div>
       <div class="form-group">
         <label>Subject</label>
         <input type="text" placeholder="How can we help?" required>
       </div>
       <div class="form-group">
         <label>Message</label>
         <textarea rows="4" placeholder="Tell us about your upcoming event..." required></textarea>
       </div>
       <button type="submit" class="btn-submit">Submit</button>
     </form>
   </div>
</div>

<div class="faq-section">
  <div class="faq-header">
    <h2>Frequently Asked Questions</h2>
  </div>
  <div class="contact-faq">
    
    <div class="faq-item anim-faq">
      <button class="faq-q">How do I get started with ConferEase? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div style="padding-bottom: 2rem; padding-top: 1rem;">Sign up for a free account, choose an event template, and customize it to match your branding. Our seamless onboarding wizard will guide you through every step of the setup process.</div></div>
    </div>
    
    <div class="faq-item anim-faq">
      <button class="faq-q">What support is available on the free plan? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div style="padding-bottom: 2rem; padding-top: 1rem;">All users, including free starter accounts, have access to our comprehensive documentation library and community forum. Pro and Enterprise users unlock 24/7 priority live chat and dedicated support managers.</div></div>
    </div>
    
    <div class="faq-item anim-faq">
      <button class="faq-q">Can I upgrade or downgrade anytime? <span class="faq-icon">+</span></button>
      <div class="faq-a"><div style="padding-bottom: 2rem; padding-top: 1rem;">Absolutely. You can upgrade, downgrade, or cancel your subscription at any time right from your dashboard. Billing changes take effect immediately on a prorated basis.</div></div>
    </div>
    
  </div>
</div>

<footer style="background: #000; color: #FFFFFF; padding: 6rem 5% 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; border-top: 1px solid rgba(255,255,255,0.05); font-family: 'Inter', sans-serif; align-items: start;">
  <div class="foot-col" style="min-width: 250px;">
    <a href="index.html" style="display: inline-block; margin-bottom: 1rem;"><img src="assets/logo.webp" alt="Stackly Logo" style="height: 80px; border-radius: 6px;"></a>
    <p style="color: rgba(255,255,255,0.7); font-size: 0.95rem; line-height: 1.6; max-width: 320px; margin: 0 0 1.5rem 0;">
      The ultimate event management platform. We empower organizers by providing a single, seamless, beautifully designed platform for any scale.
    </p>
    <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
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
    <p style="color: rgba(255,255,255,0.7); font-size: 0.9rem; margin: 0 0 1.5rem 0;">Get the latest updates, tips, and event trends directly to your inbox.</p>
    <form class="global-footer-form" onsubmit="return handleContactSubscribe(event)" style="display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: stretch;">
      <input type="email" id="contact-email" placeholder="Enter your email" required style="padding: 0.8rem 1rem; border-radius: 8px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: #FFF; font-size: 0.9rem; flex: 1; min-width: 180px; outline: none; box-sizing: border-box;">
      <button type="submit" class="global-footer-btn" style="background: #E30042; color: #FFFFFF; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 700; font-size: 0.9rem; border: none; cursor: pointer; transition: all .3s; display: inline-flex; align-items: center; justify-content: center; box-sizing: border-box;">Subscribe</button>
    </form>
    <div id="subMsgContact" style="display:none; margin-top: 10px; padding: 0.5rem 1rem; border-radius: 8px; font-weight: 600; width: 100%; box-sizing: border-box; border: 1px solid transparent;"></div>
  </div>
  
  <div class="foot-bottom" style="text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 0.9rem; grid-column: 1 / -1; width: 100%;">
    © 2026 Stackly Pvt. Ltd. All rights reserved. · Made with ♥ in India
  </div>
</footer>

<script>
  // FAQ Accordion
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => {
      const ans = btn.nextElementSibling;
      const isActive = btn.classList.contains('active');

      // Close all open items
      document.querySelectorAll('.faq-q').forEach(q => {
        q.classList.remove('active');
        const a = q.nextElementSibling;
        a.style.height = '0';
        a.style.overflow = 'hidden';
      });

      // Open clicked if it wasn't already active
      if (!isActive) {
        btn.classList.add('active');
        // Measure the real height
        ans.style.height = 'auto';
        ans.style.overflow = 'visible';
        const fullHeight = ans.scrollHeight;
        ans.style.height = '0';
        ans.style.overflow = 'hidden';
        // Animate open
        if (typeof gsap !== 'undefined') {
          gsap.to(ans, { height: fullHeight, duration: 0.4, ease: 'power2.inOut', onComplete: () => { ans.style.overflow = 'visible'; } });
        } else {
          ans.style.height = fullHeight + 'px';
        }
      }
    });
  });

  // Ensure GSAP is loaded for entrance animations
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Hero Entrance
    gsap.from('.anim-hero', { opacity: 0, y: 30, duration: 1, ease: 'power3.out', stagger: 0.2, delay: 0.1 });
    
    // 2. Form Entrance
    gsap.from('.anim-form', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', delay: 0.4 });
    
    // 3. Info Entrance
    gsap.from('.anim-info', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out', stagger: 0.2, delay: 0.6 });

    // 4. FAQ Stagger
    gsap.from('.anim-faq', {
      scrollTrigger: { trigger: '.faq-section', start: 'top 75%' },
      opacity: 0, y: 30, duration: 0.8, ease: 'power3.out', stagger: 0.15
    });
     
  } else {
    console.warn("GSAP/ScrollTrigger not loaded. Animations disabled.");
  }

  // Contact page subscribe validation & refresh
  function handleContactSubscribe(e) {
    e.preventDefault();
    const email = document.getElementById('contact-email').value;
    const errorMsg = document.getElementById('subMsgContact');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      errorMsg.textContent = "Please enter a valid email address.";
      errorMsg.style.display = "block";
      errorMsg.style.background = "rgba(227,0,66,0.1)";
      errorMsg.style.borderColor = "rgba(227,0,66,0.3)";
      errorMsg.style.color = "#E30042";
    } else {
      errorMsg.textContent = "✓ Subscribed successfully!";
      errorMsg.style.display = "block";
      errorMsg.style.background = "rgba(16,185,129,0.1)";
      errorMsg.style.borderColor = "rgba(16,185,129,0.3)";
      errorMsg.style.color = "#10B981";
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
    return false;
  }
</script>

</body>
</html>
`;

fs.writeFileSync('contact.html', content);
console.log('Fixed contact.html');
