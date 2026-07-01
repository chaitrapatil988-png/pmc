const fs = require('fs');
const path = require('path');

const redHex = '#E30042';
const redHexLt = '#FF3366';
const redRgb = '227,0,66';
const redRgbSpaced = '227, 0, 66';

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  
  // Replace green gold
  content = content.replace(/--gold:\s*#[0-9a-fA-F]{6};/g, `--gold: ${redHex};`);
  content = content.replace(/--gold-lt:\s*#[0-9a-fA-F]{6};/g, `--gold-lt: ${redHexLt};`);
  
  // In case there are inline hex colors for the old green/gold
  content = content.replace(/#10B981/ig, redHex);
  content = content.replace(/#34D399/ig, redHexLt);
  content = content.replace(/#E8A020/ig, redHex);
  
  // Replace rgb versions
  content = content.replace(/16,\s*185,\s*129/g, redRgb);
  content = content.replace(/232,\s*160,\s*32/g, redRgb);

  // Make headings red by injecting a global style right before </style> or </head>
  // but doing it carefully so we don't duplicate it.
  const headingStyle = `\n  h1, h2, h3, h4, h5, h6, .hero-title, .section-title, .cta-title { color: var(--gold) !important; }\n`;
  if (!content.includes('h1, h2, h3, h4, h5, h6')) {
     const headEnd = content.indexOf('</head>');
     if (headEnd !== -1) {
         const lastStyleEnd = content.lastIndexOf('</style>', headEnd);
         if (lastStyleEnd !== -1) {
             content = content.substring(0, lastStyleEnd) + headingStyle + content.substring(lastStyleEnd);
         } else {
             content = content.substring(0, headEnd) + `\n<style>${headingStyle}</style>\n` + content.substring(headEnd);
         }
     }
  }
  
  fs.writeFileSync(file, content);
  console.log('Updated ' + file);
});
