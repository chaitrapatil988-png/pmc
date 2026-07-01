const fs = require('fs');
let html = fs.readFileSync('conference-home.html', 'utf8');

// 1. Replace the entire <style> block
const styleStart = html.indexOf('<style>');
const styleEnd = html.indexOf('</style>') + 8;
const oldStyle = html.substring(styleStart, styleEnd);

const newStyle = `<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --navy: #000000;
    --royal:  #1A1A1A;
    --gold: #10B981;
    --gold-lt: #34D399;
    --cream:  #111111;
    --white:  #FFFFFF;
    --gray:   #888888;
    --light:  #141414;
    --text:   #F5F5F7;
    --border: rgba(255,255,255,0.1);
    --radius: 20px;
  }

  html { scroll-behavior: smooth; }
  body { font-family: 'Inter', sans-serif; color: var(--text); background: var(--navy); overflow-x: hidden; }

  /* ── NAV ── */
  nav {
    position: sticky; top: 0; z-index: 100;
    background: rgba(0,0,0,0.8); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 5%; height: 64px;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
  .nav-logo { font-family: 'Playfair Display', serif; font-size: 1.5rem; color: var(--white); letter-spacing: -0.5px; }
  .nav-logo span { color: var(--gold); }
  .nav-links { display: flex; gap: 2.5rem; }
  .nav-links a { color: rgba(255,255,255,.8); text-decoration: none; font-size: 0.85rem; font-weight: 500; transition: color .3s; }
  .nav-links a:hover { color: var(--white); }
  .nav-cta { background: var(--white); color: var(--navy); border: none; padding: .5rem 1.2rem; border-radius: 99px; font-weight: 600; font-size: 0.85rem; cursor: pointer; transition: transform 0.2s; }
  .nav-cta:hover { transform: scale(1.05); }

  /* ── HERO ── */
  .hero {
    background: radial-gradient(circle at 50% -20%, rgba(16,185,129,0.15) 0%, rgba(0,0,0,0) 60%);
    min-height: 88vh;
    display: flex; align-items: center; justify-content: space-between;
    padding: 8rem 5% 4rem;
    gap: 2rem; position: relative; overflow: hidden;
  }
  .hero-text { flex: 1; max-width: 560px; }
  .hero-badge {
    display: inline-block; background: rgba(16,185,129,.1); color: var(--gold);
    border: 1px solid rgba(16,185,129,.2); border-radius: 999px;
    padding: .4rem 1.2rem; font-size: .82rem; font-weight: 600; margin-bottom: 1.4rem; letter-spacing: .5px;
  }
  .hero h1 {
    font-family: 'Inter', sans-serif;
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    color: var(--white); line-height: 1.1; margin-bottom: 1.5rem; font-weight: 800; letter-spacing: -0.04em;
    background: linear-gradient(to right, #FFFFFF, #888888); -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .hero h1 span { background: none; -webkit-background-clip: unset; -webkit-text-fill-color: var(--gold); }
  .hero p { color: #CCC; font-size: 1.1rem; line-height: 1.7; margin-bottom: 2rem; max-width: 460px; font-weight: 400; }
  .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
  .btn-primary { background: var(--gold); color: var(--navy); padding: 1rem 2rem; border-radius: 12px; font-weight: 700; font-size: 1rem; border: none; cursor: pointer; transition: all .3s; text-decoration: none; display: inline-block; }
  .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 15px 30px rgba(16,185,129,0.2); filter: brightness(1.1); }
  .btn-outline { background: rgba(255,255,255,0.05); color: var(--white); padding: 1rem 2rem; border-radius: 12px; font-weight: 600; font-size: 1rem; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; transition: all .3s; text-decoration: none; display: inline-block; backdrop-filter: blur(10px); }
  .btn-outline:hover { background: rgba(255,255,255,0.1); transform: translateY(-2px); }

  /* ── TRACK SCROLL ── */
  .section-label { text-align: center; font-size: .8rem; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); margin-bottom: .8rem; }
  .section-title { text-align: center; font-size: clamp(2rem, 4vw, 3.5rem); font-weight: 800; letter-spacing: -0.03em; color: var(--white); margin-bottom: 1rem; }
  .section-sub { text-align: center; color: var(--gray); font-size: 1.1rem; margin-bottom: 3.5rem; }

  .track-section { padding: 6rem 0 4rem; overflow: hidden; background: var(--navy); position: relative; }
  
  /* Edge gradients for smooth scroll fade */
  .track-section::before, .track-section::after {
    content: ''; position: absolute; top: 0; bottom: 0; width: 100px; z-index: 10; pointer-events: none;
  }
  .track-section::before { left: 0; background: linear-gradient(to right, var(--navy), transparent); }
  .track-section::after { right: 0; background: linear-gradient(to left, var(--navy), transparent); }

  .track-header { padding: 0 5%; }
  .track-scroll-wrap { position: relative; overflow: hidden; }
  .track-scroll { display: flex; gap: 1.5rem; padding: 1rem 5% 2rem; animation: scrollLeft 35s linear infinite; width: max-content; }
  .track-scroll:hover { animation-play-state: paused; }
  @keyframes scrollLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

  .track-card {
    flex: 0 0 auto; width: 180px; 
    background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: var(--radius); padding: 1.5rem 1rem; text-align: center; cursor: pointer;
    transition: all .3s;
  }
  .track-card:hover { transform: translateY(-5px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); }
  .track-icon { font-size: 2.5rem; margin-bottom: .8rem; }
  .track-name { font-weight: 700; font-size: .95rem; color: var(--white); }
  .track-tag { font-size: .75rem; color: var(--gold); background: rgba(16,185,129,0.1); border-radius: 99px; padding: .3rem .8rem; margin-top: .6rem; display: inline-block; font-weight: 600; }

  /* ── PRICING TICKER ── */
  .ticker-section { background: #050505; padding: 1.2rem 0; overflow: hidden; position: relative; border-top: 1px solid rgba(255,255,255,0.05); border-bottom: 1px solid rgba(255,255,255,0.05); }
  .ticker-section::before, .ticker-section::after { content: ''; position: absolute; top: 0; bottom: 0; width: 100px; z-index: 10; pointer-events: none; }
  .ticker-section::before { left: 0; background: linear-gradient(to right, #050505, transparent); }
  .ticker-section::after { right: 0; background: linear-gradient(to left, #050505, transparent); }
  
  .ticker-inner { display: flex; gap: 0; animation: scrollLeft 25s linear infinite; width: max-content; }
  .ticker-item {
    flex: 0 0 auto; padding: .3rem 2.5rem;
    color: rgba(255,255,255,.8); font-size: .9rem; font-weight: 500;
    border-right: 1px solid rgba(255,255,255,.1); display: flex; align-items: center; gap: .8rem;
  }
  .ticker-item .pkg { font-weight: 700; color: var(--white); }
  .ticker-item .old { text-decoration: line-through; color: rgba(255,255,255,.3); font-size: .8rem; }
  .ticker-item .new { color: var(--gold); font-weight: 700; }
  .ticker-item .save { background: rgba(16,185,129,.15); color: var(--gold); border-radius: 99px; padding: .2rem .7rem; font-size: .75rem; font-weight: 700; }

  /* ── STATS ── */
  .stats-section { background: var(--navy); padding: 6rem 5%; text-align: center; }
  .stats-grid { display: flex; justify-content: center; flex-wrap: wrap; gap: 4rem; margin-top: 3rem; }
  .stat-item .big { font-size: 4rem; font-weight: 800; color: var(--white); letter-spacing: -0.04em; }
  .stat-item .big span { color: var(--gold); }
  .stat-item .desc { font-size: 1rem; color: var(--gray); margin-top: .5rem; font-weight: 500; }

  /* ── TESTIMONIALS ── */
  .test-section { padding: 6rem 5%; background: #050505; }
  .test-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; margin-top: 3rem; max-width: 1200px; margin-left: auto; margin-right: auto; }
  .test-card {
    background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
    border-radius: var(--radius); padding: 2rem; display: flex; flex-direction: column; gap: 1.5rem; transition: all .4s;
  }
  .test-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.5); border-color: rgba(255,255,255,0.2); }
  .test-quote { color: #CCC; font-size: 1rem; line-height: 1.7; }
  .test-author { display: flex; align-items: center; gap: 1rem; }
  .test-avatar { width: 50px; height: 50px; border-radius: 50%; background: #222; }
  .test-name { font-weight: 700; font-size: .95rem; color: var(--white); }
  .test-role { font-size: .8rem; color: var(--gray); }
  .stars { color: var(--gold); font-size: 1rem; letter-spacing: 2px; }

  /* ── FEATURES ── */
  .features-section { padding: 6rem 5%; background: var(--navy); }
  .feat-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2.5rem; margin-top: 3rem; max-width: 1200px; margin-left: auto; margin-right: auto; }
  .feat-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius); overflow: hidden; transition: all .4s; backdrop-filter: blur(20px); }
  .feat-card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,0.5); border-color: rgba(255,255,255,0.2); }
  .feat-img { height: 200px; background: rgba(0,0,0,0.2); display: flex; align-items: center; justify-content: center; font-size: 4rem; }
  .feat-body { padding: 2rem; }
  .feat-body h3 { font-weight: 700; font-size: 1.3rem; color: var(--white); margin-bottom: .8rem; }
  .feat-body p { font-size: .95rem; color: #AAA; line-height: 1.6; margin-bottom: 1.5rem; }
  .feat-link { color: var(--gold); font-weight: 600; font-size: .9rem; text-decoration: none; }
  .feat-link:hover { text-decoration: underline; }

  /* ── CATEGORIES ── */
  .cats-section { padding: 6rem 5%; background: #050505; }
  .cats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 1.5rem; margin-top: 3rem; max-width: 1200px; margin-left: auto; margin-right: auto; }
  .cat-card {
    border: 1px solid rgba(255,255,255,0.1); border-radius: var(--radius); padding: 1.5rem 1rem; text-align: center; text-decoration: none;
    transition: all .3s; background: rgba(255,255,255,0.03); backdrop-filter: blur(10px);
  }
  .cat-card:hover { transform: translateY(-5px); border-color: var(--gold); background: rgba(16,185,129,0.05); }
  .cat-card .icon { font-size: 2rem; margin-bottom: .8rem; }
  .cat-card .name { font-size: .85rem; font-weight: 600; color: var(--white); }

  /* ── STEPS ── */
  .steps-section { padding: 6rem 5%; background: var(--navy); }
  .steps-track { display: flex; flex-wrap: wrap; gap: 2rem; justify-content: center; margin-top: 3rem; }
  .step-card {
    background: rgba(255,255,255,0.03); border-radius: var(--radius); padding: 2.5rem 2rem; width: 250px; text-align: center;
    border: 1px solid rgba(255,255,255,0.1); transition: all .3s; backdrop-filter: blur(10px);
  }
  .step-card:hover { transform: translateY(-8px); border-color: rgba(255,255,255,0.2); background: rgba(255,255,255,0.05); }
  .step-num { width: 50px; height: 50px; background: rgba(16,185,129,0.1); color: var(--gold); border: 1px solid rgba(16,185,129,0.3); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 1.2rem; margin: 0 auto 1.5rem; }
  .step-card h3 { font-weight: 700; font-size: 1.1rem; color: var(--white); margin-bottom: .8rem; }
  .step-card p { font-size: .9rem; color: #AAA; line-height: 1.6; }

  /* ── NEWSLETTER ── */
  .news-section { padding: 6rem 5%; text-align: center; background: #050505; border-top: 1px solid rgba(255,255,255,0.05); }
  .news-form { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2rem; }
  .news-form input { padding: 1rem 1.5rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: var(--white); font-size: 1rem; width: 350px; max-width: 100%; transition: border-color .3s; }
  .news-form input:focus { border-color: var(--gold); outline: none; }
  .news-form button { background: var(--gold); color: var(--navy); padding: 1rem 2rem; border-radius: 12px; font-weight: 700; font-size: 1rem; border: none; cursor: pointer; transition: all .3s; }
  .news-form button:hover { filter: brightness(1.1); transform: translateY(-2px); }
  .news-note { color: var(--gray); font-size: .85rem; margin-top: 1rem; }

  /* ── FAQ ── */
  .faq-section { padding: 6rem 5%; max-width: 900px; margin: 0 auto; }
  .faq-item { border-bottom: 1px solid rgba(255,255,255,0.1); }
  .faq-q { width: 100%; background: none; border: none; text-align: left; padding: 1.5rem 0; font-size: 1.1rem; font-weight: 600; color: var(--white); cursor: pointer; display: flex; justify-content: space-between; align-items: center; }
  .faq-q .arrow { font-size: 1.2rem; color: var(--gold); transition: transform .3s; }
  .faq-q.open .arrow { transform: rotate(45deg); }
  .faq-a { max-height: 0; overflow: hidden; transition: max-height .3s ease; color: #AAA; font-size: 1rem; line-height: 1.7; }
  .faq-a.open { max-height: 300px; padding-bottom: 1.5rem; }

  /* ── CTA BANNER ── */
  .cta-banner { margin: 6rem 5%; border-radius: 24px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(20px); padding: 4rem 5rem; display: flex; align-items: center; justify-content: space-between; gap: 3rem; flex-wrap: wrap; text-align: left; }
  .cta-text h2 { font-size: clamp(2rem, 3vw, 2.5rem); font-weight: 800; color: var(--white); margin-bottom: .8rem; }
  .cta-text p { color: #CCC; font-size: 1.1rem; }
  .cta-note { font-size: .85rem; color: var(--gray); margin-top: 1rem; }

  /* ── FOOTER ── */
  footer { background: #000; color: var(--white); padding: 6rem 5% 2rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 3rem; border-top: 1px solid rgba(255,255,255,0.05); }
  .foot-col h4 { font-weight: 700; margin-bottom: 1.5rem; font-size: 1.1rem; color: var(--white); }
  .foot-col a { display: block; color: rgba(255,255,255,0.7); text-decoration: none; margin-bottom: 0.8rem; font-size: 0.95rem; transition: color .3s; }
  .foot-col a:hover { color: var(--gold); }
  .foot-bottom { text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: 0.9rem; grid-column: 1 / -1; }

  /* ── ANIMATIONS ── */
  @keyframes fadeUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes parallaxShift { 0% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-10px) translateX(5px); } 100% { transform: translateY(0) translateX(0); } }
  @keyframes pulse { 0% { box-shadow: 0 0 0 0 rgba(16,185,129,.4); } 70% { box-shadow: 0 0 0 20px rgba(16,185,129,0); } 100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); } }
  .animate { animation: fadeUp .6s ease both; }
  .delay-2 { animation-delay: .22s; }
  .pulse-element { animation: pulse 2s infinite; }
  .hero-badge.animated { animation: pulse 2s infinite; }

  @media (max-width: 900px) {
    .nav-links { display: none; }
    .hero { flex-direction: column; padding: 6rem 5% 3rem; text-align: center; }
    .hero-btns { justify-content: center; }
    .cta-banner { padding: 3rem 2rem; flex-direction: column; text-align: center; }
    .stats-grid { gap: 2rem; }
  }
</style>`;

html = html.substring(0, styleStart) + newStyle + html.substring(styleEnd);

// 2. Replace hardcoded inline backgrounds that clash with dark mode
html = html.replace(/background: var\(--white\);/g, 'background: var(--navy);');
html = html.replace(/background: var\(--cream\);/g, 'background: #050505;');
html = html.replace(/background: var\(--light\);/g, 'background: #000000;');
html = html.replace(/background: linear-gradient\(135deg, rgba\(13,27,62,0\.85\).*?\);/g, "background: radial-gradient(circle at 50% 0%, rgba(16,185,129,0.1) 0%, rgba(0,0,0,0.9) 60%), url('assets/hero_real.webp') center/cover;");

// Fix specific component colors
html = html.replace(/color: var\(--naval\);/g, 'color: var(--white);');
html = html.replace(/color: var\(--navy\);/g, 'color: var(--white);');
html = html.replace(/border-left: 4px solid var\(--royal\)/g, 'border-left: 4px solid #444');
html = html.replace(/background: linear-gradient\(135deg, var\(--navy\), var\(--royal\)\);/g, 'background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(10px);');
html = html.replace(/background: linear-gradient\(135deg, var\(--gold\), var\(--gold-lt\)\);/g, 'background: rgba(16,185,129,0.1); border: 1px solid rgba(16,185,129,0.3); backdrop-filter: blur(10px); color: var(--gold);');
html = html.replace(/background: linear-gradient\(135deg, #000000, #000000\);/g, 'background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.1); backdrop-filter: blur(10px);');

html = html.replace(/color: var\(--text\);/g, 'color: var(--text);');
html = html.replace(/color: transparent; border: 2px solid var\(--gold\);/g, 'border: 2px solid var(--gold);');

// Fix tabs for agenda
html = html.replace(/border: 2px solid var\(--navy\); background: var\(--navy\);/g, 'border: 2px solid rgba(255,255,255,0.2); background: rgba(255,255,255,0.1);');
html = html.replace(/border: 2px solid var\(--navy\); background: transparent; color: var\(--navy\);/g, 'border: 2px solid rgba(255,255,255,0.1); background: transparent; color: var(--white);');

// Ensure stats numbers have proper color
html = html.replace(/color: var\(--navy\);/g, 'color: var(--white);');

fs.writeFileSync('conference-home.html', html);
console.log('Homepage successfully refactored to premium dark mode.');
