// Mobile menu toggle
const mobileToggle = document.querySelector('.mobile-menu-toggle');
const mobileNav = document.querySelector('.mobile-nav');
const header = document.getElementById('header');

if (mobileToggle && mobileNav) {
  mobileToggle.addEventListener('click', () => {
    mobileNav.classList.toggle('active');
    mobileToggle.classList.toggle('active');
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId === '#') return;
    
    const targetEl = document.querySelector(targetId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    
    // Close mobile nav on link click
    if (mobileNav && mobileNav.classList.contains('active')) {
      mobileNav.classList.remove('active');
      if (mobileToggle) {
        mobileToggle.classList.remove('active');
      }
    }
  });
});

// Active link highlighting based on scroll position
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function updateActiveLink() {
  let scrollPos = window.scrollY + 150; // offset for better trigger
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + sectionId) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Scroll event for active links and header style
window.addEventListener('scroll', () => {
  updateActiveLink();
  
  // Add scrolled class to header
  if (header) {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }
});

// Initial check for active link
updateActiveLink();

// Contact form submission
const contactForm = document.querySelector('#contact .contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('.submit-btn');
    
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Sending...';
      
      // Simulate form submission
      setTimeout(() => {
        submitBtn.innerText = 'Message Sent! ✓';
        submitBtn.style.background = 'linear-gradient(45deg, #00ff88, #00ffff)';
        
        // Reset form
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerText = 'Send Message';
          submitBtn.style.background = '';
        }, 3000);
      }, 2000);
    }
  });
}

// Login form submission
const loginForm = document.querySelector('#login form');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = loginForm.querySelector('.submit-btn');
    
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Logging in...';
      
      // Simulate login
      setTimeout(() => {
        submitBtn.innerText = 'Success! ✓';
        submitBtn.style.background = 'linear-gradient(45deg, #00ff88, #00ffff)';
        
        setTimeout(() => {
          alert('Login successful! (Demo mode)');
          loginForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerText = 'Log In';
          submitBtn.style.background = '';
        }, 1500);
      }, 2000);
    }
  });
}

// Signup form submission
const signupForm = document.querySelector('#signup form');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = signupForm.querySelector('.submit-btn');
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    if (password !== confirm) {
      alert('Passwords do not match!');
      return;
    }
    
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Creating Account...';
      
      // Simulate signup
      setTimeout(() => {
        submitBtn.innerText = 'Account Created! ✓';
        submitBtn.style.background = 'linear-gradient(45deg, #00ff88, #00ffff)';
        
        setTimeout(() => {
          alert('Account created successfully! (Demo mode)');
          signupForm.reset();
          submitBtn.disabled = false;
          submitBtn.innerText = 'Create Account';
          submitBtn.style.background = '';
        }, 1500);
      }, 2000);
    }
  });
}

// IntersectionObserver for animations
const observerOptions = { 
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      
      // Add stagger effect for multiple elements
      const delay = entry.target.dataset.delay || 0;
      entry.target.style.animationDelay = `${delay}ms`;
      
      // Unobserve after animation
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.timeline-content, .hexagon, .feature-row, .hero-stat').forEach((el, index) => {
  el.dataset.delay = index * 100;
  observer.observe(el);
});

// Parallax effect for hero section
const hero = document.querySelector('.hero');
if (hero) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent && scrolled < window.innerHeight) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
    }
  });
}

// Add cursor glow effect
const createCursorGlow = () => {
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  glow.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(224, 163, 255, 0.4), transparent);
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease-out;
    display: none;
  `;
  document.body.appendChild(glow);
  
  let mouseX = 0;
  let mouseY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    glow.style.display = 'block';
    glow.style.left = mouseX - 10 + 'px';
    glow.style.top = mouseY - 10 + 'px';
  });
  
  document.addEventListener('mouseleave', () => {
    glow.style.display = 'none';
  });
};

// Initialize cursor glow on desktop
if (window.innerWidth > 768) {
  createCursorGlow();
}

// Add loading animation
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
  
  // Trigger hero animations
  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    heroContent.style.opacity = '1';
  }
});

// Counter animation for stats
const animateCounter = (element, target, duration = 2000) => {
  const start = 0;
  const increment = target / (duration / 16);
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    
    // Format number
    let displayValue = Math.floor(current);
    if (element.textContent.includes('%')) {
      element.textContent = displayValue + '%';
    } else if (element.textContent.includes('x')) {
      element.textContent = displayValue + 'x';
    } else if (element.textContent.includes('+')) {
      element.textContent = displayValue + '+';
    } else {
      element.textContent = displayValue;
    }
  }, 16);
};

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNumber = entry.target.querySelector('.hero-stat-number');
      if (statNumber && !statNumber.dataset.animated) {
        statNumber.dataset.animated = 'true';
        const originalText = statNumber.textContent;
        const number = parseFloat(originalText);
        
        if (!isNaN(number)) {
          statNumber.textContent = '0';
          animateCounter(statNumber, number, 1500);
        }
      }
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.hero-stat').forEach(stat => {
  statsObserver.observe(stat);
});

// Add particle effect to CTA buttons
document.querySelectorAll('.cta-button').forEach(button => {
  button.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-4px) scale(1.02)';
  });
  
  button.addEventListener('mouseleave', function() {
    this.style.transform = '';
  });
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
  // ESC key closes mobile menu
  if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
    mobileNav.classList.remove('active');
    if (mobileToggle) {
      mobileToggle.classList.remove('active');
    }
  }
});

// Log console message
console.log('%c🚀 Bugsense.AI', 'font-size: 24px; font-weight: bold; background: linear-gradient(45deg, #e0a3ff, #ff69b4); -webkit-background-clip: text; color: transparent;');
console.log('%cWebsite loaded successfully!', 'color: #e0a3ff; font-size: 14px;');
