(function () {
  /* ─── Header scroll effect ─── */
  const header = document.querySelector('.header');
  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 20);
    lastScroll = y;
  }, { passive: true });

  /* ─── Mobile menu ─── */
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
    });
  });

  /* ─── Products data ─── */
  const categories = [
    { name: 'Herramientas', count: '2,340 productos', color: '#e85d04', icon: '🔧' },
    { name: 'Electricidad', count: '1,890 productos', color: '#2563eb', icon: '⚡' },
    { name: 'Plomería', count: '1,560 productos', color: '#0891b2', icon: '🔩' },
    { name: 'Pinturería', count: '1,220 productos', color: '#7c3aed', icon: '🎨' },
    { name: 'Jardinería', count: '980 productos', color: '#16a34a', icon: '🌿' },
    { name: 'Bulonera', count: '3,450 productos', color: '#dc2626', icon: '⚙️' },
    { name: 'Maderas', count: '780 productos', color: '#92400e', icon: '🪵' },
    { name: 'Ferretería', count: '2,780 productos', color: '#4b5563', icon: '🔑' },
  ];

  const grid = document.getElementById('productsGrid');
  grid.innerHTML = categories.map(cat => `
    <div class="product-card">
      <div class="product-card__icon" style="background:${cat.color}20; color:${cat.color}">
        ${cat.icon}
      </div>
      <h3 class="product-card__title">${cat.name}</h3>
      <span class="product-card__count">${cat.count}</span>
    </div>
  `).join('');

  /* ─── Counter animation ─── */
  const stats = document.querySelectorAll('.stat__number');
  let countersStarted = false;

  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;

    stats.forEach(el => {
      const target = parseInt(el.dataset.target);
      const duration = 1200;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(update);
        else el.textContent = target + (target === 98 ? '%' : '+');
      }

      requestAnimationFrame(update);
    });
  }

  /* ─── Intersection Observer for counters ─── */
  const aboutSection = document.querySelector('.about');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  if (aboutSection) observer.observe(aboutSection);

  /* ─── Contact form ─── */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      showToast('Consulta enviada con éxito. Te responderemos pronto.');
      form.reset();
    });
  }

  /* ─── Toast helper ─── */
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('visible');
    clearTimeout(toast._hide);
    toast._hide = setTimeout(() => toast.classList.remove('visible'), 3500);
  }

  /* ─── Keyboard: close menu on Escape ─── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      nav.classList.remove('open');
    }
  });
})();
