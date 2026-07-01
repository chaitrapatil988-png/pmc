import re

pages = ['about.html', 'features.html', 'pricing.html', 'events.html', 'contact.html']

index = open('index.html', encoding='utf-8').read()
nav_match = re.search(r'<!-- NAV -->(.*?)<!-- HERO -->', index, re.DOTALL)
if not nav_match:
    nav_match = re.search(r'<nav.*?</style>', index, re.DOTALL)
nav_content = nav_match.group(1).strip() if nav_match.group(1) else nav_match.group(0).strip()
nav_full = '<!-- NAV -->\n' + nav_content + '\n'

for p in pages:
    content = open(p, encoding='utf-8').read()
    
    # 1. Clean up ALL existing <nav>, #mobile-menu, and <style> related to nav
    content = re.sub(r'<!-- NAV -->.*?<style>.*?</style>', '', content, flags=re.DOTALL)
    content = re.sub(r'<nav.*?</nav>', '', content, flags=re.DOTALL)
    content = re.sub(r'<div id="mobile-menu".*?</div>', '', content, flags=re.DOTALL)
    content = re.sub(r'<style>\s*\.nav-link-item.*?</style>', '', content, flags=re.DOTALL)
    
    # Now inject the clean nav right after <body>
    content = re.sub(r'(<body.*?>)', r'\1\n\n' + nav_full, content, count=1)
    
    open(p, 'w', encoding='utf-8').write(content)
    print(f"Fixed {p}")
