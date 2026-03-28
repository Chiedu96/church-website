/* ============================================================
   BELIEVERS RESTORATION CHAPEL INTERNATIONAL
   Main JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. STICKY NAVIGATION ── */
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });


  /* ── 2. HAMBURGER MENU ── */
  const ham      = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      ham.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ── 3. SCROLL REVEAL ── */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target); // fire once
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ── 4. ACTIVE NAV LINK ON SCROLL ── */
  const sections = document.querySelectorAll('section[id]');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => sectionObserver.observe(s));


  /* ── 5. SMOOTH SCROLL (fallback for older browsers) ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });


  /* ── 6. COPY ACCOUNT NUMBER ── */
  const accNum = document.getElementById('account-number');
  if (accNum) {
    accNum.addEventListener('click', () => {
      navigator.clipboard.writeText('4980135249').then(() => {
        const original = accNum.dataset.original || accNum.textContent;
        accNum.dataset.original = original;
        accNum.textContent = 'Copied!';
        accNum.style.color = '#f0c040';
        setTimeout(() => {
          accNum.textContent = original;
          accNum.style.color = '';
        }, 1800);
      });
    });
    accNum.title  = 'Click to copy account number';
    accNum.style.cursor = 'pointer';
  }

});
