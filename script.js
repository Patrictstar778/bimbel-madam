// ===========================
//  EDUKASI PRIMA – script.js
// ===========================

document.addEventListener('DOMContentLoaded', () => {

  // === 1. NAVBAR SCROLL EFFECT ===
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  });

  // === 2. HAMBURGER MENU ===
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.opacity = '';
      spans[2].style.transform = '';
    }
  });

  // Close menu when nav link clicked
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => {
        s.style.transform = '';
        s.style.opacity = '';
      });
    });
  });

  // === 3. ACTIVE NAV LINK ON SCROLL ===
  function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link');
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  // === 4. SMOOTH SCROLL ===
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offsetTop = target.offsetTop - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    });
  });

  // === 5. COUNTER ANIMATION ===
  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'));
    const duration = 1800;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString('id-ID');
    }, 16);
  }

  // Trigger counters when hero is visible
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-num').forEach(animateCounter);
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });

  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) counterObserver.observe(heroStats);

  // === 6. SCROLL REVEAL ANIMATION ===
  const revealElements = document.querySelectorAll(
    '.tentang-grid, .vm-grid, .paket-card, .fasilitas-card, .trend-card, .kontak-item, .sosmed-card, .about-box-main, .about-box-sm, .misi-list li, .vm-card, .highlight-item'
  );

  revealElements.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (Array.from(revealElements).indexOf(entry.target) % 6));
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => revealObserver.observe(el));

  // === 7. FORM VALIDATION & SUBMISSION ===
  const form = document.getElementById('daftarForm');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const nama = document.getElementById('nama');
      const wa = document.getElementById('wa');
      const jenjang = document.getElementById('jenjang');
      const paketForm = document.getElementById('paket-form');
      let valid = true;

      // Clear previous errors
      ['nama', 'wa', 'jenjang', 'paket-form'].forEach(id => {
        const el = document.getElementById(id);
        const err = document.getElementById('err' + id.charAt(0).toUpperCase() + id.slice(1).replace('-form', 'Paket'));
        if (el) el.classList.remove('error');
      });
      document.getElementById('errNama').textContent = '';
      document.getElementById('errWa').textContent = '';
      document.getElementById('errJenjang').textContent = '';
      document.getElementById('errPaket').textContent = '';

      // Validate nama
      if (!nama.value.trim()) {
        nama.classList.add('error');
        document.getElementById('errNama').textContent = 'Nama lengkap wajib diisi.';
        valid = false;
      }

      // Validate WA
      const waVal = wa.value.trim().replace(/\D/g, '');
      if (!waVal || waVal.length < 10) {
        wa.classList.add('error');
        document.getElementById('errWa').textContent = 'Nomor WhatsApp tidak valid.';
        valid = false;
      }

      // Validate jenjang
      if (!jenjang.value) {
        jenjang.classList.add('error');
        document.getElementById('errJenjang').textContent = 'Pilih jenjang pendidikan.';
        valid = false;
      }

      // Validate paket
      if (!paketForm.value) {
        paketForm.classList.add('error');
        document.getElementById('errPaket').textContent = 'Pilih paket bimbel.';
        valid = false;
      }

      if (!valid) return;

      // Simulate submission
      const btn = document.getElementById('btnText');
      btn.innerHTML = 'Mengirim... <i class="fa-solid fa-spinner fa-spin"></i>';
      form.querySelector('.btn-submit').disabled = true;

      setTimeout(() => {
        btn.innerHTML = 'Kirim Pendaftaran <i class="fa-solid fa-paper-plane"></i>';
        form.querySelector('.btn-submit').disabled = false;
        document.getElementById('formSuccess').style.display = 'block';
        form.reset();

        setTimeout(() => {
          document.getElementById('formSuccess').style.display = 'none';
        }, 5000);
      }, 1500);
    });
  }

  // === 8. PAKET CARD HOVER EFFECT ===
  document.querySelectorAll('.paket-card:not(.featured)').forEach(card => {
    card.addEventListener('mouseenter', () => {
      document.querySelectorAll('.paket-card.featured').forEach(f => {
        f.style.transform = 'translateY(-4px)';
      });
    });
    card.addEventListener('mouseleave', () => {
      document.querySelectorAll('.paket-card.featured').forEach(f => {
        f.style.transform = 'translateY(-8px)';
      });
    });
  });

  // === 9. ACTIVE SECTION HIGHLIGHT IN NAV ===
  // Run once on load
  updateActiveNavLink();

  // === 10. TYPING EFFECT for hero badge (optional enhancement) ===
  const heroBadge = document.querySelector('.hero-badge');
  if (heroBadge) {
    heroBadge.style.opacity = '1';
  }

  // === 11. TREND CARD READ MORE ===
  document.querySelectorAll('.trend-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      card.style.transform = 'scale(0.99)';
      setTimeout(() => { card.style.transform = ''; }, 150);
    });
  });

});
