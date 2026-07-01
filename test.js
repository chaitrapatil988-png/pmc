
      function toggleFaq(element) {
        const answer = element.querySelector('.faq-ans');
        const icon = element.querySelector('span');
        if (answer.style.display === 'block') {
          answer.style.display = 'none';
          icon.textContent = '+';
        } else {
          answer.style.display = 'block';
          icon.textContent = '-';
        }
      }
    

  // FAQ toggle
  function toggleFaq(btn) {
    const ans = btn.nextElementSibling;
    const isOpen = ans.classList.contains('open');
    document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'));
    document.querySelectorAll('.faq-q').forEach(q => q.classList.remove('open'));
    if (!isOpen) { ans.classList.add('open'); btn.classList.add('open'); }
  }

  // Counter animation for stats
  function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const suffix = el.querySelector('span').textContent;
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      const display = target >= 1000000
        ? (current / 1000000).toFixed(1) + 'M'
        : target >= 1000
        ? Math.round(current / 100) * 100 > 9999
          ? (Math.round(current / 100) / 10).toFixed(0) + 'K'
          : Math.round(current).toLocaleString('en-IN')
        : Math.round(current);
      el.innerHTML = display + '<span>' + suffix + '</span>';
    }, 16);
  }

  // Scroll-triggered animations with GSAP
  gsap.registerPlugin(ScrollTrigger);

  // Fade up elements globally
  gsap.utils.toArray('[data-animate]').forEach(el => {
    // Avoid double-animating elements that have specific stagger animations below
    if (!el.classList.contains('feat-card') && !el.classList.contains('agenda-item') && !el.classList.contains('speaker-card')) {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
        }
      });
    }
  });

  // Staggered features
  gsap.from('.feat-card', {
    scrollTrigger: { trigger: '.features-section', start: 'top 75%' },
    opacity: 0, y: 30, duration: 0.6, stagger: 0.15, ease: 'power2.out'
  });

  // Staggered speaker cards
  gsap.from('.speaker-card', {
    scrollTrigger: { trigger: '.speaker-section', start: 'top 75%' },
    opacity: 0, y: 30, duration: 0.6, stagger: 0.15, ease: 'power2.out'
  });

  // Staggered agenda items
  gsap.from('.agenda-item', {
    scrollTrigger: { trigger: '.agenda-section', start: 'top 75%' },
    opacity: 0, x: -30, duration: 0.6, stagger: 0.15, ease: 'power2.out'
  });

  // Interactive Agenda Tabs
  window.switchAgenda = function(day) {
    document.querySelectorAll('.agenda-tab').forEach((tab, index) => {
      if (index + 1 === day) {
        tab.style.background = 'var(--navy)';
        tab.style.color = 'var(--white)';
      } else {
        tab.style.background = 'transparent';
        tab.style.color = 'var(--navy)';
      }
    });

    const dayText = day === 1 ? 'Day 1 • Thursday, Nov 14' : day === 2 ? 'Day 2 • Friday, Nov 15' : 'Day 3 • Saturday, Nov 16';
    const agendaDay = document.querySelector('.agenda-day');
    
    gsap.to('.agenda-item', {
      opacity: 0, x: 20, duration: 0.3, stagger: 0.05,
      onComplete: () => {
        agendaDay.textContent = dayText;
        document.querySelectorAll('.agenda-item').forEach((item, i) => {
          const times = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'];
          item.querySelector('div:first-child').textContent = times[(i + day) % 4];
        });
        gsap.fromTo('.agenda-item', {opacity: 0, x: -20}, {opacity: 1, x: 0, duration: 0.4, stagger: 0.1, ease: 'power2.out'});
      }
    });
  };

  // Observe stats counters for animation
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.counter);
        let current = 0;
        const increment = target / 40;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.round(current);
        }, 40);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[data-counter]').forEach(el => counterObserver.observe(el));

  // Parallax effect on mouse move for hero
  document.addEventListener('mousemove', e => {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
  });

  // Interactive card hover effects
  document.querySelectorAll('.speaker-card, .metric-card, .agenda-item, .feat-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-5px) scale(1.02)';
      card.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
    });
    card.addEventListener('mouseleave', () => {
      const transform = card.classList.contains('feat-card') ? 'translateY(-4px)' : 'translateY(0)';
      card.style.transform = transform + ' scale(1)';
      card.style.boxShadow = '';
    });
  });

  // Floating animation for hero elements
  const heroImage = document.querySelector('.hero-image img');
  if (heroImage) {
    heroImage.parentElement.classList.add('parallax-element');
  }

  // Countdown timer
  function updateCountdown() {
    const countdownDate = new Date('August 31, 2026 23:59:59').getTime();
    const now = new Date().getTime();
    const distance = countdownDate - now;
    
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    const values = document.querySelectorAll('.count-value');
    if (values.length >= 4) {
      values[0].textContent = String(days).padStart(2, '0');
      values[1].textContent = String(hours).padStart(2, '0');
      values[2].textContent = String(minutes).padStart(2, '0');
      values[3].textContent = String(seconds).padStart(2, '0');
    }
  }
  
  setInterval(updateCountdown, 1000);
  updateCountdown();
  // Animate floating shapes in hero
  gsap.to('.shape-1', { y: -30, x: 20, rotation: 10, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to('.shape-2', { y: 20, x: -15, rotation: -15, duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to('.shape-3', { y: -15, x: -25, scale: 1.1, duration: 3.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });


