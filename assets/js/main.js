document.addEventListener('DOMContentLoaded', () => {
  const headerEl = document.querySelector('header');
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const submitBtn = document.querySelector('.submit-btn');

  // Header scrolled state
  const updateHeaderScrolled = () => {
    if (!headerEl) return;
    if (window.scrollY > 10) {
      headerEl.classList.add('scrolled');
    } else {
      headerEl.classList.remove('scrolled');
    }
  };
  updateHeaderScrolled();
  window.addEventListener('scroll', updateHeaderScrolled, { passive: true });

  // Mobile menu toggle
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', () => {
      const isActive = mobileNav.classList.toggle('active');
      mobileToggle.classList.toggle('active', isActive);
      mobileToggle.setAttribute('aria-expanded', String(isActive));
    });
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]');
  anchorLinks.forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href') || '';
      if (href.length <= 1) return; // ignore '#' only
      const targetEl = document.querySelector(href);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth' });
      }
      // Close mobile nav on link click
      if (mobileNav && mobileNav.classList.contains('active')) {
        mobileNav.classList.remove('active');
        if (mobileToggle) {
          mobileToggle.classList.remove('active');
          mobileToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // Active link highlighting
  const sections = Array.from(document.querySelectorAll('section[id]'));
  const desktopLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav a'));
  const allLinks = [...desktopLinks, ...mobileLinks];

  const updateActiveLinks = () => {
    const scrollPos = window.scrollY + 120; // offset for header
    let activeId = '';
    for (const section of sections) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        activeId = section.getAttribute('id') || '';
        break;
      }
    }
    allLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      if (href === `#${activeId}`) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };
  updateActiveLinks();
  window.addEventListener('scroll', updateActiveLinks, { passive: true });

  // Submit button animation
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      submitBtn.disabled = true;
      const original = submitBtn.textContent || 'Submit';
      submitBtn.textContent = 'Submitting...';
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = original;
      }, 2000);
    });
  }

  // IntersectionObserver for animations
  const ioTargets = document.querySelectorAll('.timeline-content, .hexagon');
  if ('IntersectionObserver' in window && ioTargets.length) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    ioTargets.forEach((el) => observer.observe(el));
  }
});
