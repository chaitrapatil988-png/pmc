const fs = require('fs');
const files = ['index.html', 'features.html', 'pricing.html', 'events.html', 'about.html', 'contact.html'];

const footerMobileCSS = `
    /* ── FOOTER CENTER MOBILE ── */
    footer {
      text-align: center !important;
      justify-items: center !important;
    }
    .foot-col {
      text-align: center !important;
      align-items: center !important;
      display: flex !important;
      flex-direction: column !important;
    }
    .foot-col p { text-align: center !important; margin-left: auto !important; margin-right: auto !important; }
    .foot-col div[style*="display: flex; gap: 1rem"] { justify-content: center !important; }
    .global-footer-form { justify-content: center !important; }
    .foot-bottom { text-align: center !important; }
`;

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Insert before the closing of the 768px comprehensive mobile block
  // Find "/* ── FOOTER ── */" in the comprehensive block and add after the existing footer rules
  const marker = '    .foot-bottom { \n      grid-column: 1 !important; \n    }';
  const marker2 = '    .foot-bottom {\n      grid-column: 1 !important; \n    }';
  
  if (content.includes(marker)) {
    content = content.replace(marker, marker + footerMobileCSS);
    fs.writeFileSync(file, content);
    console.log('Updated ' + file + ' (marker1)');
  } else if (content.includes(marker2)) {
    content = content.replace(marker2, marker2 + footerMobileCSS);
    fs.writeFileSync(file, content);
    console.log('Updated ' + file + ' (marker2)');
  } else {
    // Try a simpler approach - find the foot-bottom rule in the comprehensive block
    const footBottomRule = 'grid-column: 1 !important;';
    const idx = content.indexOf('COMPREHENSIVE MOBILE FIX');
    if (idx !== -1) {
      const footIdx = content.indexOf(footBottomRule, idx);
      if (footIdx !== -1) {
        const lineEnd = content.indexOf('}', footIdx);
        if (lineEnd !== -1) {
          content = content.substring(0, lineEnd + 1) + footerMobileCSS + content.substring(lineEnd + 1);
          fs.writeFileSync(file, content);
          console.log('Updated ' + file + ' (fallback)');
        }
      } else {
        console.log('SKIP ' + file + ': foot-bottom rule not found');
      }
    } else {
      console.log('SKIP ' + file + ': no comprehensive block');
    }
  }
});
