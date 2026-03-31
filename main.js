/* ============================================================
   DAVID AKPAN — PROFESSIONAL WEB DEVELOPER
   main.js — Full External JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* =========================================================
     1. AOS — SCROLL ANIMATIONS
  ========================================================= */
  AOS.init({ duration: 680, once: true, offset: 55, easing: 'ease-out-cubic' });


  /* =========================================================
     2. NAVBAR — SCROLL BEHAVIOUR & ACTIVE LINK
  ========================================================= */
  const navbar   = document.getElementById('navbar');
  const backTop  = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', function () {
    const y = window.scrollY;

    // Sticky style
    navbar.classList.toggle('scrolled', y > 60);

    // Back-to-top visibility
    backTop.classList.toggle('visible', y > 400);

    // Active nav link
    let current = '';
    sections.forEach(sec => {
      if (y >= sec.offsetTop - 130) current = sec.id;
    });
    navLinks.forEach(a => {
      a.classList.remove('active');
      if (a.getAttribute('href') === '#' + current) a.classList.add('active');
    });
  });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));


  /* =========================================================
     3. MOBILE MENU
  ========================================================= */
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileClose = document.getElementById('mobileClose');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  hamburger.addEventListener('click',  () => mobileMenu.classList.add('open'));
  mobileClose.addEventListener('click', closeMobile);
  mobileLinks.forEach(l => l.addEventListener('click', closeMobile));

  function closeMobile() { mobileMenu.classList.remove('open'); }


  /* =========================================================
     4. HERO SLIDER
  ========================================================= */
  const slides   = document.querySelectorAll('.hero-slide');
  const dots     = document.querySelectorAll('.hero-dot');
  let current    = 0;
  let autoTimer;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() { autoTimer = setInterval(() => goTo(current + 1), 6500); }
  function resetAuto()  { clearInterval(autoTimer); startAuto(); }

  document.getElementById('heroNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  document.getElementById('heroPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.slide); resetAuto(); }));

  startAuto();


  /* =========================================================
     5. FAQ ACCORDION
  ========================================================= */
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', function () {
      const isOpen = this.classList.contains('open');
      // Close all
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) this.classList.add('open');
    });
  });


  /* =========================================================
     6. ANIMATED COUNTERS
  ========================================================= */
  function animateCounters() {
    document.querySelectorAll('.count').forEach(el => {
      const target = +el.dataset.target;
      const duration = 1600;
      const step = target / (duration / 20);
      let val = 0;
      const t = setInterval(() => {
        val += step;
        if (val >= target) { el.textContent = target; clearInterval(t); }
        else el.textContent = Math.floor(val);
      }, 20);
    });
  }

  let counted = false;
  const counterSection = document.getElementById('counter');
  if (counterSection) {
    const obs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !counted) {
        counted = true;
        animateCounters();
      }
    }, { threshold: 0.3 });
    obs.observe(counterSection);
  }


  /* =========================================================
     7. LANGUAGE BARS ANIMATION
  ========================================================= */
  const langSection = document.getElementById('languages');
  if (langSection) {
    const lObs = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        document.querySelectorAll('.lang-bar-fill').forEach(bar => {
          const w = bar.dataset.width;
          bar.style.width = w + '%';
        });
        lObs.disconnect();
      }
    }, { threshold: 0.2 });
    lObs.observe(langSection);
  }


  /* =========================================================
     8. PROMO CODE COPY
  ========================================================= */
  window.copyCode = function () {
    const code = document.getElementById('promoCode').textContent;
    const btn  = document.getElementById('copyBtn');
    navigator.clipboard.writeText(code).then(() => {
      btn.textContent = 'Copied!';
      setTimeout(() => btn.textContent = 'Copy Code', 2600);
    });
  };


  /* =========================================================
     9. WHATSAPP BOOKING FORM
  ========================================================= */
  window.sendToWhatsApp = function () {
    const fname   = document.getElementById('fname').value.trim();
    const lname   = document.getElementById('lname').value.trim();
    const email   = document.getElementById('bemail').value.trim();
    const phone   = document.getElementById('bphone').value.trim();
    const service = document.getElementById('bservice').value;
    const budget  = document.getElementById('bbudget').value;
    const msg     = document.getElementById('bmessage').value.trim();

    if (!fname || !service) {
      alert('Please enter your name and select a service before sending.');
      return;
    }

    const text =
      `Hello David! I found you through your website and would like to discuss a project.\n\n` +
      `*Name:* ${fname} ${lname}\n` +
      `*Email:* ${email || 'Not provided'}\n` +
      `*Phone:* ${phone || 'Not provided'}\n` +
      `*Service Required:* ${service}\n` +
      `*Budget Range:* ${budget || 'To be discussed'}\n` +
      `*Project Details:* ${msg || 'Will discuss on the call'}\n\n` +
      `Looking forward to hearing from you!`;

    window.open(`https://wa.me/2349015389221?text=${encodeURIComponent(text)}`, '_blank');
  };

});