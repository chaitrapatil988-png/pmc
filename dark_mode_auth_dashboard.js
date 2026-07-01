const fs = require('fs');

// 1. Process auth.html
if (fs.existsSync('auth.html')) {
  let authHtml = fs.readFileSync('auth.html', 'utf8');
  const authStyle = `<style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --navy: #000000;
      --royal: #111111;
      --gold: #10B981;
      --gold-lt: #34D399;
      --white: #FFFFFF;
      --gray: rgba(255, 255, 255, 0.6);
      --light: #000000;
      --border: rgba(255, 255, 255, 0.15);
      --text: #FFFFFF;
      --radius: 12px;
    }
    body {
      font-family: 'Inter', sans-serif;
      color: var(--text);
      background: var(--light);
      display: flex;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* Left Side - Brand/Graphic */
    .auth-banner {
      flex: 1;
      background: url('assets/auth-bg.webp') center/cover no-repeat;
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 4rem;
      color: var(--white);
      overflow: hidden;
    }
    .auth-banner::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.4) 100%);
      pointer-events: none;
    }
    .brand-logo { font-family: 'Playfair Display', serif; font-size: 2rem; z-index: 10; text-decoration: none; color: #FFF; }
    .brand-logo span { color: var(--gold); }
    .banner-text { z-index: 10; max-width: 500px; }
    .banner-text h2 { font-family: 'Playfair Display', serif; font-size: 2.8rem; line-height: 1.2; margin-bottom: 1rem; color: #FFF; }
    .banner-text p { font-size: 1.1rem; color: rgba(255,255,255,.8); line-height: 1.6; }

    /* Right Side - Form */
    .auth-container {
      flex: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      background: var(--navy);
      position: relative;
    }
    .auth-box {
      width: 100%;
      max-width: 440px;
    }

    .auth-header { margin-bottom: 2rem; }
    .auth-header h3 { font-size: 1.8rem; color: var(--white); margin-bottom: .5rem; font-weight: 800; }
    .auth-header p { color: var(--gray); font-size: .95rem; }

    /* Tabs */
    .auth-tabs { display: flex; gap: 1rem; margin-bottom: 2rem; border-bottom: 2px solid var(--border); }
    .tab-btn {
      background: none; border: none; padding: .8rem 1rem; font-size: 1rem; font-weight: 600;
      color: var(--gray); cursor: pointer; position: relative; transition: color .2s;
    }
    .tab-btn.active { color: var(--white); }
    .tab-btn.active::after {
      content: ''; position: absolute; bottom: -2px; left: 0; width: 100%; height: 2px;
      background: var(--gold); border-radius: 2px 2px 0 0;
    }

    /* Form Fields */
    .form-group { margin-bottom: 1.5rem; }
    .form-group label { display: block; font-size: .85rem; font-weight: 600; color: rgba(255,255,255,0.9); margin-bottom: .4rem; }
    .form-group input {
      width: 100%; padding: .85rem 1rem; border: 1px solid var(--border); border-radius: 8px;
      font-size: .95rem; font-family: inherit; transition: all .2s; background: rgba(255,255,255,0.05); color: #FFF;
    }
    .form-group input:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 4px rgba(16, 185, 129, 0.15); background: rgba(255,255,255,0.08); }

    .btn-submit {
      width: 100%; background: var(--gold); color: #000; padding: .9rem; border: none;
      border-radius: 8px; font-weight: 700; font-size: 1rem; cursor: pointer; transition: background .2s, transform .1s;
      margin-top: .5rem; display: flex; align-items: center; justify-content: center; gap: .5rem;
    }
    .btn-submit:hover { filter: brightness(1.1); transform: translateY(-1px); }

    .form-view { display: none; animation: fadeIn .3s ease; }
    .form-view.active { display: block; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

    .meta-links { display: flex; justify-content: space-between; margin-top: 1rem; font-size: .85rem; }
    .meta-links a { color: var(--gold); text-decoration: none; font-weight: 600; }
    .meta-links a:hover { text-decoration: underline; }

    /* Responsive */
    @media(max-width: 900px) {
      .auth-banner { display: none; }
    }
  </style>`;
  authHtml = authHtml.replace(/<style>[\s\S]*?<\/style>/i, authStyle);
  fs.writeFileSync('auth.html', authHtml);
  console.log('auth.html updated.');
}

// 2. Process dashboard.html
if (fs.existsSync('dashboard.html')) {
  let dashHtml = fs.readFileSync('dashboard.html', 'utf8');
  const dashStyle = `<style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --navy: #000000;
      --royal: #111111;
      --gold: #10B981;
      --gold-lt: #34D399;
      --white: #FFFFFF;
      --gray: rgba(255,255,255,0.6);
      --light: #000000;
      --border: rgba(255,255,255,0.15);
      --text: #FFFFFF;
      --radius: 12px;
      --sidebar-w: 260px;
    }
    body {
      font-family: 'Inter', sans-serif;
      color: var(--text);
      background: var(--light);
      display: flex;
      min-height: 100vh;
      overflow-x: hidden;
    }

    /* ── SIDEBAR ── */
    .sidebar {
      width: var(--sidebar-w);
      background: var(--navy);
      border-right: 1px solid var(--border);
      color: var(--white);
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; bottom: 0;
      z-index: 50;
      transition: transform 0.3s;
    }
    .brand-logo { 
      padding: 1.5rem; font-family: 'Playfair Display', serif; font-size: 1.5rem; 
      border-bottom: 1px solid var(--border); margin-bottom: 1rem; text-decoration: none; color: #FFF;
    }
    .brand-logo span { color: var(--gold); }
    
    .nav-menu { display: flex; flex-direction: column; gap: 0.5rem; padding: 0 1rem; flex: 1; }
    .nav-item {
      padding: 0.8rem 1rem; color: var(--gray); text-decoration: none;
      font-weight: 500; font-size: 0.95rem; border-radius: 8px; transition: all 0.2s;
      display: flex; align-items: center; gap: 0.8rem;
    }
    .nav-item:hover { background: rgba(255,255,255,0.08); color: var(--white); }
    .nav-item.active { background: rgba(255,255,255,0.1); color: var(--white); font-weight: 600; border-left: 3px solid var(--gold); }
    
    .sidebar-footer { padding: 1.5rem; border-top: 1px solid var(--border); }
    .nav-item.logout:hover { background: rgba(239, 68, 68, 0.2); color: #FCA5A5; }

    /* ── MAIN CONTENT ── */
    .main-wrap {
      margin-left: var(--sidebar-w);
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    /* TOP BAR */
    .topbar {
      height: 70px; background: rgba(0,0,0,0.8); backdrop-filter: blur(20px); border-bottom: 1px solid var(--border);
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 2rem; position: sticky; top: 0; z-index: 40;
    }
    .search-box {
      display: flex; align-items: center; background: rgba(255,255,255,0.05); border: 1px solid var(--border);
      padding: 0.6rem 1rem; border-radius: 8px; width: 300px;
    }
    .search-box input { border: none; background: transparent; outline: none; width: 100%; font-family: inherit; font-size: 0.9rem; color: #FFF; }
    .search-box input::placeholder { color: var(--gray); }
    
    .topbar-right { display: flex; align-items: center; gap: 1.5rem; }
    .notif-btn { background: none; border: none; color: #FFF; font-size: 1.2rem; cursor: pointer; position: relative; }
    .notif-badge {
      position: absolute; top: -2px; right: -2px; background: #EF4444; width: 10px; height: 10px; border-radius: 50%;
    }
    .user-profile { display: flex; align-items: center; gap: 0.8rem; cursor: pointer; }
    .avatar { width: 36px; height: 36px; border-radius: 50%; background: url('assets/avatar.webp') center/cover; border: 1px solid var(--border); }

    /* CONTENT AREA */
    .content { padding: 2rem; }
    .page-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 2rem; }
    .page-title h1 { font-size: 1.8rem; color: var(--white); font-weight: 800; margin-bottom: 0.3rem; }
    .page-title p { color: var(--gray); font-size: 0.95rem; }
    .btn-action { background: var(--gold); color: #000; border: none; padding: 0.7rem 1.5rem; border-radius: 8px; font-weight: 700; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 0.5rem; }
    .btn-action:hover { filter: brightness(1.1); transform: translateY(-1px); }

    /* STATS GRID */
    .stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem; margin-bottom: 2rem; }
    .stat-card {
      background: var(--navy); border: 1px solid var(--border); border-radius: var(--radius);
      padding: 1.5rem; display: flex; flex-direction: column; box-shadow: 0 4px 20px rgba(0,0,0,0.5);
    }
    .stat-card .lbl { color: var(--gray); font-size: 0.85rem; font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.5rem; }
    .stat-card .val { font-size: 2.2rem; font-weight: 800; color: var(--white); font-family: 'Playfair Display', serif; }
    .stat-card .trend { font-size: 0.85rem; margin-top: 0.5rem; font-weight: 500; }
    .trend.up { color: #10B981; }
    .trend.down { color: #EF4444; }

    /* DATA TABLE */
    .card-panel { background: var(--navy); border: 1px solid var(--border); border-radius: var(--radius); overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.5); }
    .card-header { padding: 1.5rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
    .card-header h3 { font-size: 1.1rem; color: var(--white); font-weight: 700; }
    
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th { padding: 1rem 1.5rem; background: rgba(255,255,255,0.02); color: var(--gray); font-size: 0.8rem; font-weight: 600; text-transform: uppercase; border-bottom: 1px solid var(--border); }
    td { padding: 1rem 1.5rem; border-bottom: 1px solid var(--border); font-size: 0.95rem; color: rgba(255,255,255,0.9); }
    tbody tr:hover { background: rgba(255,255,255,0.03); }
    
    .status-badge {
      display: inline-block; padding: 0.25rem 0.75rem; border-radius: 99px; font-size: 0.75rem; font-weight: 700;
    }
    .status-live { background: rgba(16, 185, 129, 0.15); color: #10B981; border: 1px solid rgba(16,185,129,0.3); }
    .status-draft { background: rgba(255, 255, 255, 0.1); color: #D1D5DB; border: 1px solid rgba(255,255,255,0.2); }
    .status-upcoming { background: rgba(16, 185, 129, 0.15); color: var(--gold); border: 1px solid rgba(16,185,129,0.3); }

    @media (max-width: 768px) {
      .sidebar { transform: translateX(-100%); }
      .main-wrap { margin-left: 0; }
      .page-header { flex-direction: column; align-items: flex-start; gap: 1rem; }
    }
  </style>`;
  dashHtml = dashHtml.replace(/<style>[\s\S]*?<\/style>/i, dashStyle);
  fs.writeFileSync('dashboard.html', dashHtml);
  console.log('dashboard.html updated.');
}
