const fs = require('fs');

let contact = fs.readFileSync('contact.html', 'utf8');

// Revert the redundant inline styles on contact-layout
contact = contact.replace('<div class="contact-layout" style="display: flex; gap: 4rem;">', '<div class="contact-layout">');

// Revert the inline styles on contact-form-container that I added
const badFormContainerStart = `<div class="contact-form-container anim-form" style="flex: 1; min-width: 280px; max-width: 100%; background: rgba(255,255,255,0.02); padding: 2.5rem; border-radius: 16px; border: 1px solid rgba(255,255,255,0.1); display: flex; flex-direction: column;">`;
const correctFormContainerStart = `<div class="contact-form-container anim-form" style="flex: 1; min-width: 280px; max-width: 100%;">`;
contact = contact.replace(badFormContainerStart, correctFormContainerStart);

fs.writeFileSync('contact.html', contact);
console.log("Cleaned up inline styles in contact.html");
