const fs = require('fs');
let html = fs.readFileSync('contact.html', 'utf8');

const targetCss = `  @media(max-width: 900px) {
    .contact-layout { flex-direction: column; }
    .hero-title { font-size: 4rem; }
  }
  @media(max-width: 600px) {
    .hero-title { font-size: 3rem; }
    .contact-form-container { padding: 2rem; }
    .offices-grid { grid-template-columns: 1fr; }
  }`;

const missingCssStr = `  .foot-bottom { text-align: center; padding-top: 3rem; margin-top: 2rem; border-top: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.5); font-size: .9rem; grid-column: 1 / -1; }

  @media(max-width: 900px) {
    .contact-layout { flex-direction: column; }
    .hero-title { font-size: 4rem; }
  }
  @media(max-width: 600px) {
    .hero-title { font-size: 3rem; }
    .contact-form-container { padding: 1.5rem; width: 100%; min-width: 100%; box-sizing: border-box; margin: 0; }
    .contact-info-container { width: 100%; min-width: 100%; box-sizing: border-box; }
    .contact-layout { padding: 0 1rem; width: 100%; box-sizing: border-box; gap: 2rem; margin-top: 2rem; }
    .offices-grid { grid-template-columns: 1fr; }
  }

  @media (max-width: 900px) {
    footer { grid-template-columns: 1fr 1fr; gap: 2rem; }
  }`;

// Since the multi_replace deleted lines 99-114, let's just insert the missing CSS before @media (max-width: 600px) { footer...
if (html.includes('.foot-col a:hover { color: var(--gold); }')) {
  // It deleted a huge chunk, let's restore it
  html = html.replace('.foot-col a:hover { color: var(--gold); }', '.foot-col a:hover { color: var(--gold); }\n' + missingCssStr);
  fs.writeFileSync('contact.html', html);
  console.log('Restored missing CSS in contact.html and fixed mobile layout');
} else {
  console.log('Could not find anchor to restore CSS in contact.html');
}
