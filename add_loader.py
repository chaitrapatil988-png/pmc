import re

content = open('index.html', encoding='utf-8').read()

preloader_html = '''
<!-- PRELOADER -->
<div id="site-preloader" style="position: fixed; inset: 0; background: #000000; z-index: 99999; display: flex; flex-direction: column; align-items: center; justify-content: center; transition: opacity 0.6s ease, visibility 0.6s ease;">
  <style>
    @keyframes loaderScale { 0% { transform: scale(0.8); opacity: 0.5; } 50% { transform: scale(1.1); opacity: 1; } 100% { transform: scale(0.8); opacity: 0.5; } }
    .loader-logo { height: 100px; animation: loaderScale 2s infinite ease-in-out; margin-bottom: 2rem; border-radius: 8px; }
    .loader-bar-bg { width: 200px; height: 4px; background: rgba(255,255,255,0.1); border-radius: 4px; overflow: hidden; }
    @keyframes loaderFill { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
    .loader-bar-fill { width: 100%; height: 100%; background: #E30042; border-radius: 4px; animation: loaderFill 1.5s infinite linear; }
  </style>
  <img src="assets/logo.webp" alt="Stackly" class="loader-logo">
  <div class="loader-bar-bg">
    <div class="loader-bar-fill"></div>
  </div>
</div>
<script>
  if (!sessionStorage.getItem('loaderSeen')) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        const preloader = document.getElementById('site-preloader');
        preloader.style.opacity = '0';
        preloader.style.visibility = 'hidden';
        sessionStorage.setItem('loaderSeen', 'true');
      }, 1500);
    });
  } else {
    document.getElementById('site-preloader').style.display = 'none';
  }
</script>
'''

if 'id="site-preloader"' not in content:
    content = content.replace('<body', '<body\n' + preloader_html, 1)
    open('index.html', 'w', encoding='utf-8').write(content)
    print("Added preloader to index.html")
else:
    print("Preloader already exists in index.html")
