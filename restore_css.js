const fs = require('fs');

const files = ['about.html', 'features.html', 'pricing.html', 'events.html'];

files.forEach(file => {
  const recoveredPath = 'recovered/' + file;
  if (!fs.existsSync(recoveredPath)) return;
  
  let recoveredHTML = fs.readFileSync(recoveredPath, 'utf8');
  let currentHTML = fs.readFileSync(file, 'utf8');
  
  const styleStart = recoveredHTML.indexOf('<style>');
  if (styleStart === -1) {
     console.log('Could not find <style> in ' + file);
     return;
  }
  
  // Find the </style> that matches this <style>. Wait, there might be multiple <style> blocks.
  // We want the one containing :root
  const rootIndex = recoveredHTML.indexOf(':root');
  if (rootIndex === -1) {
     console.log('Could not find :root in ' + file);
     return;
  }
  
  // Find <style> just before :root
  const actualStyleStart = recoveredHTML.lastIndexOf('<style>', rootIndex);
  const actualStyleEnd = recoveredHTML.indexOf('</style>', rootIndex);
  
  if (actualStyleStart === -1 || actualStyleEnd === -1) return;
  
  const styleBlock = recoveredHTML.substring(actualStyleStart, actualStyleEnd + 8);
  
  const headEnd = currentHTML.indexOf('</head>');
  if (headEnd !== -1) {
     if (!currentHTML.includes(':root')) {
         currentHTML = currentHTML.substring(0, headEnd) + '\n' + styleBlock + '\n' + currentHTML.substring(headEnd);
         fs.writeFileSync(file, currentHTML);
         console.log('Restored CSS for ' + file);
     } else {
         console.log(file + ' already has CSS');
     }
  }
});
