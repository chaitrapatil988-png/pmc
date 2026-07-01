const fs = require('fs');

let content = fs.readFileSync('auth.html', 'utf8');
let lines = content.split('\n');

// The corrupted file has lines 1-90 intact.
let goodTop = lines.slice(0, 90).join('\n');

// The corrupted file has the footer starting from line 91 which is `          btn.textContent = originalText;`
// We need to keep everything from line 93 onwards `        }, 800);`
let goodBottom = lines.slice(92).join('\n');

let restoredMiddle = `
    .form-group select { appearance: none; cursor: pointer; }
    .form-group select option { background: #111; color: #FFF; }
    .form-group input:hover, .form-group select:hover { background: rgba(0,0,0,0.6); border-color: rgba(255,255,255,0.25); }
    .form-group input:focus, .form-group select:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 4px rgba(227, 0, 66, 0.2); background: rgba(0,0,0,0.8); }
    
    .password-wrapper { position: relative; display: flex; align-items: center; }
    .eye-icon { position: absolute; right: 1rem; cursor: pointer; color: var(--gray); display: flex; align-items: center; justify-content: center; z-index: 10; pointer-events: auto; }
    .eye-icon:hover { color: var(--white); }

    .btn-submit {
      width: 100%; background: linear-gradient(135deg, var(--gold), var(--gold-lt)); color: #FFF; padding: 1.1rem; border: none;
      border-radius: 12px; font-weight: 700; font-size: 1.05rem; cursor: pointer; transition: all .3s;
      margin-top: 1rem; display: flex; align-items: center; justify-content: center; gap: .5rem;
      box-shadow: 0 10px 20px rgba(227,0,66,0.3);
    }
    .btn-submit:hover { transform: translateY(-3px); box-shadow: 0 15px 25px rgba(227,0,66,0.4); }

    .form-view { display: none; animation: fadeIn .4s ease; }
    .form-view.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(15px); } to { opacity: 1; transform: translateY(0); } }

    .meta-links { display: flex; justify-content: center; margin-top: 1.5rem; font-size: .95rem; }
    .meta-links a { color: var(--gold-lt); text-decoration: none; font-weight: 600; transition: color 0.3s; }
    .meta-links a:hover { color: #FFF; text-decoration: underline; }

    .error-msg { color: #FF4444; font-size: 0.85rem; margin-top: 0.5rem; min-height: 16px; font-weight: 500; }

    .back-btn {
      display: inline-flex; align-items: center; justify-content: center; color: rgba(255,255,255,0.7);
      text-decoration: none; margin-bottom: 1.5rem;
      width: 40px; height: 40px; border-radius: 50%; transition: all 0.3s;
      border: 1px solid rgba(255,255,255,0.1); background: rgba(255,255,255,0.03);
    }
    .back-btn:hover { color: #FFF; background: rgba(255,255,255,0.08); border-color: rgba(255,255,255,0.25); }

    @media (max-width: 768px) {
      .auth-container { padding: 1rem; }
      .auth-box { padding: 2rem; width: 100%; max-width: 100%; border-radius: 16px; }
      .auth-header h3 { font-size: 1.5rem; }
    }
  </style>
</head>
<body>

<div class="auth-banner">
  </div>

  <div class="auth-container">
    <div class="auth-box">
      
      <a href="index.html" class="back-btn">
        <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="2" fill="none"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
      </a>

      <div class="auth-header">
        <a href="index.html" style="display: inline-block; margin-bottom: 1.5rem;"><img src="assets/logo.webp" alt="Stackly Logo" style="height: 90px; border-radius: 6px;"></a>
        <h3 id="headerTitle">Welcome Back</h3>
        <p id="headerSub">Please enter your details to sign in.</p>
      </div>

      <!-- Log In Form -->
      <form id="loginForm" class="form-view active" onsubmit="handleAuth(event, 'dashboard.html', 'login')">
        <div class="form-group">
          <label>Account Role</label>
          <select id="loginRole" required>
            <option value="" disabled selected>Select your role...</option>
            <option value="organizer">Event Organizer</option>
            <option value="attendee">Attendee</option>
            <option value="sponsor">Sponsor / Exhibitor</option>
          </select>
          <div class="error-msg" id="err-loginRole"></div>
        </div>
        <div class="form-group">
          <label>Email Address</label>
          <input type="email" id="loginEmail" placeholder="you@company.com" required>
          <div class="error-msg" id="err-loginEmail"></div>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="password-wrapper">
            <input type="password" id="loginPass" placeholder="••••••••" minlength="8" required>
            <span class="eye-icon" onclick="togglePassword('loginPass')">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </span>
          </div>
          <div class="error-msg" id="err-loginPass"></div>
        </div>
        <button type="submit" class="btn-submit">Sign In to ConferEase</button>
        <div class="meta-links">
          <a href="404.html">Forgot password?</a>
        </div>
        <div style="text-align: center; margin-top: 1.5rem;">
          <p style="color: var(--gray); font-size: 0.9rem; margin-bottom: 1rem;">Or continue with</p>
          <div style="display: flex; gap: 1rem; justify-content: center;">
            <a href="404.html" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%; width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; transition: background 0.3s;" title="Continue with Google">
              <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            </a>
            <a href="404.html" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%; width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; transition: background 0.3s;" title="Continue with Microsoft">
              <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><path d="M11.4 24H0V12.6h11.4V24z" fill="#00a4ef"/><path d="M24 24H12.6V12.6H24V24z" fill="#ffb900"/><path d="M11.4 11.4H0V0h11.4v11.4z" fill="#f25022"/><path d="M24 11.4H12.6V0H24v11.4z" fill="#7fba00"/></svg>
            </a>
          </div>
        </div>
        <div style="text-align: center; margin-top: 2rem; font-size: 0.9rem; color: var(--gray);">
          Don't have an account? <a href="#" onclick="switchTab('signup'); return false;" style="color: var(--gold); font-weight: 600; text-decoration: none;">Create Account</a>
        </div>
      </form>

      <!-- Sign Up Form -->
      <form id="signupForm" class="form-view" onsubmit="handleAuth(event, 'dashboard.html', 'signup')">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="signupName" placeholder="John Doe" required oninput="this.value = this.value.replace(/[^A-Za-z\\s]/g, '')">
          <div class="error-msg" id="err-signupName"></div>
        </div>
        <div class="form-group">
          <label>Phone Number</label>
          <input type="text" id="signupPhone" placeholder="1234567890" required oninput="this.value = this.value.replace(/[^0-9]/g, '').slice(0, 10)" maxlength="10">
          <div class="error-msg" id="err-signupPhone"></div>
        </div>

        <div class="form-group">
          <label>Organization Name</label>
          <input type="text" id="signupOrg" placeholder="Acme Corp" required>
          <div class="error-msg" id="err-signupOrg"></div>
        </div>
        <div class="form-group">
          <label>Work Email</label>
          <input type="email" id="signupEmail" placeholder="john@acme.com" required>
          <div class="error-msg" id="err-signupEmail"></div>
        </div>
        <div class="form-group">
          <label>Create Password</label>
          <div class="password-wrapper">
            <input type="password" id="signupPass" placeholder="••••••••" minlength="8" required>
            <span class="eye-icon" onclick="togglePassword('signupPass')">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </span>
          </div>
          <div class="error-msg" id="err-signupPass"></div>
        </div>
        <div class="form-group">
          <label>Confirm Password</label>
          <div class="password-wrapper">
            <input type="password" id="signupConfirmPass" placeholder="••••••••" minlength="8" required>
            <span class="eye-icon" onclick="togglePassword('signupConfirmPass')">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </span>
          </div>
          <div class="error-msg" id="err-signupConfirmPass"></div>
        </div>
        <button type="submit" class="btn-submit">Create Free Account</button>
        <div style="text-align: center; margin-top: 1.5rem;">
          <p style="color: var(--gray); font-size: 0.9rem; margin-bottom: 1rem;">Or sign up with</p>
          <div style="display: flex; gap: 1rem; justify-content: center;">
            <a href="404.html" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%; width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; transition: background 0.3s;" title="Sign up with Google">
              <svg viewBox="0 0 24 24" width="20" height="20" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            </a>
            <a href="404.html" style="background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1); border-radius: 50%; width: 45px; height: 45px; display: flex; align-items: center; justify-content: center; transition: background 0.3s;" title="Sign up with Microsoft">
              <svg viewBox="0 0 24 24" width="18" height="18" xmlns="http://www.w3.org/2000/svg"><path d="M11.4 24H0V12.6h11.4V24z" fill="#00a4ef"/><path d="M24 24H12.6V12.6H24V24z" fill="#ffb900"/><path d="M11.4 11.4H0V0h11.4v11.4z" fill="#f25022"/><path d="M24 11.4H12.6V0H24v11.4z" fill="#7fba00"/></svg>
            </a>
          </div>
        </div>
        <div style="font-size: .8rem; color: var(--gray); margin-top: 2rem; text-align: center;">
          By creating an account, you agree to our <a href="404.html" style="color: var(--gold);">Terms &amp; Conditions</a>.<br><br>
          Already have an account? <a href="#" onclick="switchTab('login'); return false;" style="color: var(--gold); font-weight: 600; text-decoration: none;">Log In</a>
        </div>
      </form>

    </div>
  </div>

  <script>
    function switchTab(view) {
      document.querySelectorAll('.form-view').forEach(form => form.classList.remove('active'));
      
      if(view === 'login') {
        document.getElementById('loginForm').classList.add('active');
        document.getElementById('headerTitle').textContent = "Welcome Back";
        document.getElementById('headerSub').textContent = "Please enter your details to sign in.";
      } else {
        document.getElementById('signupForm').classList.add('active');
        document.getElementById('headerTitle').textContent = "Create an Account";
        document.getElementById('headerSub').textContent = "Start managing your events for free today.";
      }
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      }, 50);
    }

    function togglePassword(inputId) {
      const input = document.getElementById(inputId);
      const icon = input.nextElementSibling;
      if (input.type === "password") {
        input.type = "text";
        icon.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';
      } else {
        input.type = "password";
        icon.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
      }
    }

    function showError(id, msg) {
      const errEl = document.getElementById('err-' + id);
      if(errEl) { errEl.textContent = msg; }
    }

    function clearErrors() {
      document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    }

    function validateEmail(email) {
      // Reject john@.com by requiring domain name
      const re = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
      return re.test(email);
    }

    function validatePassword(pwd) {
      // Min 8 chars, 1 uppercase, 1 lowercase, 1 number, 1 special char
      const re = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[\\W_]).{8,}$/;
      return re.test(pwd);
    }

    function handleAuth(e, targetUrl, type) {
      e.preventDefault();
      clearErrors();
      let isValid = true;
      let userEmail = "";

      if (type === 'login') {
        const role = document.getElementById('loginRole').value;
        const email = document.getElementById('loginEmail').value;
        userEmail = email;
        const pass = document.getElementById('loginPass').value;
        
        if(!role) { showError('loginRole', 'Please select your account role.'); isValid = false; }
        if(!email.trim()) { showError('loginEmail', 'Please enter your email address.'); isValid = false; }
        else if(!validateEmail(email)) { showError('loginEmail', 'Please enter a valid email address.'); isValid = false; }
        if(!pass) { showError('loginPass', 'Please enter your password.'); isValid = false; }
        else if(!validatePassword(pass)) { showError('loginPass', 'Password must be at least 8 chars, with uppercase, lowercase, number and special char.'); isValid = false; }
      } else if (type === 'signup') {
        const name = document.getElementById('signupName').value;
        const phone = document.getElementById('signupPhone').value;
        const org = document.getElementById('signupOrg').value;
        const email = document.getElementById('signupEmail').value;
        userEmail = email;
        const pass = document.getElementById('signupPass').value;
        const confirmPass = document.getElementById('signupConfirmPass').value;

        if(!name.trim()) { showError('signupName', 'Please enter your name.'); isValid = false; }
        else if(!/^[A-Za-z\\s]+$/.test(name)) { showError('signupName', 'Name must contain only alphabetic characters.'); isValid = false; }

        if(!phone) { showError('signupPhone', 'Please enter your phone number.'); isValid = false; }
        else if(!/^\\d{1,10}$/.test(phone)) { showError('signupPhone', 'Number field should accept only numeric values and max 10 digits.'); isValid = false; }

        if(!org.trim()) { showError('signupOrg', 'Please enter your organization name.'); isValid = false; }

        if(!validateEmail(email)) { showError('signupEmail', 'Please enter a valid email address.'); isValid = false; }

        if(!validatePassword(pass)) { showError('signupPass', 'Password must be at least 8 chars, with uppercase, lowercase, number and special char.'); isValid = false; }
        else if (pass !== confirmPass) { showError('signupConfirmPass', 'Passwords do not match.'); isValid = false; }
      }

      if(!isValid) return;
      
      const btn = e.target.querySelector('.btn-submit');
      const originalText = btn.textContent;
      btn.style.opacity = "0.8";

      if (type === 'signup') {
        btn.textContent = "Creating Account...";
        setTimeout(() => {
          // Refresh the page
          window.location.reload();
        }, 1500);
      } else {
        btn.textContent = "Authenticating...";
        let selectedRole = document.getElementById('loginRole').value;
        localStorage.setItem('userRole', selectedRole);
        localStorage.setItem('userEmail', userEmail);
        setTimeout(() => {
          window.location.href = targetUrl;
`;

let fullContent = goodTop + '\\n' + restoredMiddle + goodBottom;
fs.writeFileSync('auth.html', fullContent);
console.log('Fixed auth.html');
