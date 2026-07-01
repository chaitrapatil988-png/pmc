const fs = require('fs');
const path = require('path');

const files = ['index.html', 'features.html', 'pricing.html', 'events.html', 'about.html', 'contact.html'];
const directory = 'c:/Users/patil/Desktop/meeting';

const mobileCSS = `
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
</style>`;

files.forEach(file => {
  const p = path.join(directory, file);
  if (fs.existsSync(p)) {
    let html = fs.readFileSync(p, 'utf8');
    
    // Check if the fix was already applied
    if (!html.includes('/* ── GLOBAL MOBILE TYPOGRAPHY AND PADDING ── */')) {
      // Find the last </style> tag in the head and inject the mobile CSS right before it.
      // We know there are multiple </style> tags (like in the footer). So we should find the one just before </head> or just do a global replace of the LAST </style> in the head.
      const headEnd = html.indexOf('</head>');
      if (headEnd !== -1) {
         const lastStyleInHead = html.lastIndexOf('</style>', headEnd);
         if (lastStyleInHead !== -1) {
            html = html.substring(0, lastStyleInHead) + mobileCSS + html.substring(lastStyleInHead + 8);
            fs.writeFileSync(p, html, 'utf8');
            console.log('Fixed typography in ' + file);
         }
      }
    } else {
      console.log('Typography already fixed in ' + file);
    }
  }
});
