const fs = require('fs');
const path = require('path');

const filesToUpdate = ['pricing.html', 'features.html', 'events.html', 'contact.html', 'about.html'];
const directory = 'c:/Users/patil/Desktop/meeting';

const replacementString = `    <p style="color: rgba(255,255,255,0.7); font-size: 0.95rem; line-height: 1.6; max-width: 320px; margin: 0 0 1.5rem 0;">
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
  </div>`;

filesToUpdate.forEach(file => {
  const filePath = path.join(directory, file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Using Regex to ignore whitespace differences including CRLF vs LF
    const regex = /<p style="color: rgba\(255,255,255,0\.7\); font-size: 0\.95rem; line-height: 1\.6; max-width: 320px; margin: 0;">\s*The ultimate event management platform\. We empower organizers by providing a single, seamless, beautifully designed platform for any scale\.\s*<\/p>\s*<\/div>/g;
    
    if (regex.test(content)) {
      content = content.replace(regex, replacementString);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Successfully updated ' + file);
    } else {
      console.log('Could not find target string in ' + file);
    }
  }
});
