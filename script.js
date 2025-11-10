document.addEventListener('DOMContentLoaded', () => {
  // Overlay di benvenuto
  const welcomeOverlay = document.getElementById('welcome-overlay');
  const welcomeBtn = document.getElementById('welcome-btn');
  if (welcomeOverlay && welcomeBtn) {
    welcomeBtn.addEventListener('click', () => {
      welcomeOverlay.classList.add('fadeout');
      setTimeout(() => {
        welcomeOverlay.style.display = 'none';
        document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
      }, 700);
    });
  }

  // Navbar Apple-style: hide/show on scroll
  const navbar = document.getElementById('navbar');
  let ticking = false;
  function handleNavbarHide() {
    if (window.scrollY > 80) {
      navbar.classList.add('hide');
    } else {
      navbar.classList.remove('hide');
    }
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(handleNavbarHide);
      ticking = true;
    }
  });

  // Section reveal animation (repeat every time it enters viewport)
  const sections = document.querySelectorAll('.animated-section');
  const navLinks = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        navLinks.forEach(link => {
          link.classList.toggle(
            'active',
            link.getAttribute('href') === `#${entry.target.id}`
          );
        });
      } else {
        entry.target.classList.remove('is-visible');
      }
    });
  }, { threshold: 0.33 });
  sections.forEach(section => observer.observe(section));

  // Smooth scroll for navbar links
  navLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 72,
          behavior: 'smooth'
        });
      }
    });
  });

  // Tilt/parallax/glow effect for cards
  const tiltCards = document.querySelectorAll('.tilt');
  if (tiltCards.length > 0) {
    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width/2;
        const y = e.clientY - rect.top - rect.height/2;
        card.style.transform = `perspective(800px) rotateY(${x/14}deg) rotateX(${y/-11}deg) scale(1.18)`;
        card.style.boxShadow = `0 0 50px 7px #22aaff80, 0 14px 58px 9px #22aaff1c`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.boxShadow = '';
      });
    });
  }

  // Modal progetti demo
  const progettoCards = document.querySelectorAll('.progetto-card');
  if (progettoCards.length > 0) {
    progettoCards.forEach(card => {
      card.addEventListener('click', () => {
        alert('Dettagli progetto in arrivo!');
      });
    });
  }

  // Accessibilità (tabindex per le sezioni)
  sections.forEach(section => {
    section.setAttribute('tabindex', '-1');
  });
});
