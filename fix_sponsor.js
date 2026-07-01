const fs = require('fs');
let html = fs.readFileSync('sponsor.html', 'utf8');

const targetCorrupted = 
`          <div class="form-group">
            <div class="tier-card" onclick="selectTier(this)">
              <h4>Gold</h4>
              <p>$25,000</p>
            </div>
            <div class="tier-card" onclick="selectTier(this)">
              <h4>Platinum</h4>
              <p>$50,000+</p>
            </div>
          </div>
        </div>
        
        <div class="form-group" style="margin-bottom: 2rem;">
          <label>Target Audience / Objectives</label>`;

const correctContent = 
`          <div class="form-group">
            <label>Industry</label>
            <select required>
              <option value="" disabled selected>Select Industry</option>
              <option value="tech">Technology</option>
              <option value="health">Healthcare</option>
              <option value="finance">Finance</option>
              <option value="education">Education</option>
              <option value="retail">Retail</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>
        
        <div class="form-row">
          <div class="form-group">
            <label>Contact Person</label>
            <input type="text" placeholder="Jane Doe" required pattern="[A-Za-z\\\\s]+" title="Only letters and spaces are allowed" oninput="this.value = this.value.replace(/[^A-Za-z\\\\s]/g, '')">
          </div>
          <div class="form-group">
            <label>Work Email</label>
            <input type="email" placeholder="jane@acme.com" required>
          </div>
        </div>

        <div class="form-group" style="margin-bottom: 2rem;">
          <label>Select Sponsorship Tier</label>
          <div class="tier-options">
            <div class="tier-card" onclick="selectTier(this)">
              <h4>Silver</h4>
              <p>$10,000</p>
            </div>
            <div class="tier-card" onclick="selectTier(this)">
              <h4>Gold</h4>
              <p>$25,000</p>
            </div>
            <div class="tier-card" onclick="selectTier(this)">
              <h4>Platinum</h4>
              <p>$50,000+</p>
            </div>
          </div>
        </div>
        
        <div class="form-group" style="margin-bottom: 2rem;">
          <label>Target Audience / Objectives</label>`;

if (html.includes(targetCorrupted.substring(0, 100))) {
  console.log("Found start of string.");
} else {
  // Let's use regex
  html = html.replace(/<div class="form-group">\s*<div class="tier-card" onclick="selectTier\(this\)">\s*<h4>Gold<\/h4>[\s\S]*?<label>Target Audience \/ Objectives<\/label>/, correctContent.substring(correctContent.indexOf('<div class="form-group">')));
  fs.writeFileSync('sponsor.html', html);
  console.log('Fixed sponsor.html via Regex');
}
