// ===== SHARED NAVIGATION COMPONENT =====
// This file generates the navbar and footer HTML for all pages

let currentTripType = 'one-way';

function getNavbarHTML(activePage = '') {
  return `
  <!-- NAVBAR -->
  <nav class="navbar" id="navbar">
    <div class="container">
      <div class="navbar-inner">
        <a href="index.html" class="navbar-logo">
          <img src="logo.webp" alt="Rama Travel Logo">
        </a>
        <ul class="navbar-menu">
          <li class="nav-item"><a href="index.html" class="nav-link ${activePage === 'home' ? 'active' : ''}">Home</a></li>
          <li class="nav-item">
            <span class="nav-link ${['tourist-visa','study-visa','work-visa'].includes(activePage) ? 'active' : ''}">
              Visa Assistance
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </span>
            <div class="nav-dropdown">
              <a href="tourist-visa.html"><i class="fas fa-passport fa-fw" style="margin-right:8px;"></i>Tourist Visa</a>
              <a href="study-visa.html"><i class="fas fa-graduation-cap fa-fw" style="margin-right:8px;"></i>Study Visa</a>
              <a href="work-visa.html"><i class="fas fa-briefcase fa-fw" style="margin-right:8px;"></i>Work Visa</a>
            </div>
          </li>
          <li class="nav-item"><a href="tours.html" class="nav-link ${activePage === 'tours' ? 'active' : ''}">Tours</a></li>
          <li class="nav-item"><a href="book-flight.html" class="nav-link ${activePage === 'book-flight' ? 'active' : ''}">Book a Flight</a></li>
          <li class="nav-item"><a href="services.html" class="nav-link ${activePage === 'services' ? 'active' : ''}">Services</a></li>
          <li class="nav-item"><a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
        </ul>
        <div class="navbar-actions">
          <a href="login.html" class="btn-ghost">Login</a>
          <a href="register.html" class="btn-primary">Register <i class="fas fa-arrow-right fa-sm"></i></a>
        </div>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" id="mobileMenu">
    <a href="index.html" class="mobile-nav-link">Home</a>
    <div class="mobile-nav-link" style="font-weight:600;color:rgba(255,255,255,0.5);font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;margin-top:8px">Visa Assistance</div>
    <div class="mobile-submenu">
      <a href="tourist-visa.html">Tourist Visa</a>
      <a href="study-visa.html">Study Visa</a>
      <a href="work-visa.html">Work Visa</a>
    </div>
    <a href="tours.html" class="mobile-nav-link">Tours</a>
    <a href="book-flight.html" class="mobile-nav-link">Book a Flight</a>
    <a href="services.html" class="mobile-nav-link">Services</a>
    <a href="contact.html" class="mobile-nav-link">Contact</a>
    <div class="mobile-menu-actions">
      <a href="login.html" class="btn-ghost btn-outline-sm" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:10px;font-size:0.88rem;font-weight:600">Login</a>
      <a href="register.html" class="btn-primary" style="flex:1;text-align:center;justify-content:center">Register</a>
    </div>
  </div>
  `;
}

function getFooterHTML() {
  return `
  <footer>
    <div class="footer-top">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="logo"><img src="logo.webp" alt="Rama Travels Logo"></div>
            <p>Rwanda's leading travel and education consultancy. We help individuals and families achieve their international ambitions through expert guidance and personalized service.</p>
            <div class="footer-social">
              <a href="#" class="social-link" aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
              <a href="#" class="social-link" aria-label="Instagram"><i class="fab fa-instagram"></i></a>
              <a href="#" class="social-link" aria-label="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
              <a href="#" class="social-link" aria-label="Twitter"><i class="fab fa-x-twitter"></i></a>
              <a href="https://wa.me/250788000000" class="social-link" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div>
            <h4 class="footer-col-title">Services</h4>
            <ul class="footer-links">
              <li><a href="study-visa.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Study Abroad</a></li>
              <li><a href="work-visa.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Work Abroad</a></li>
              <li><a href="tourist-visa.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Tourist Visa</a></li>
              <li><a href="tours.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Tourism & Travel</a></li>
              <li><a href="book-flight.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Flight Booking</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col-title">Company</h4>
            <ul class="footer-links">
              <li><a href="index.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Home</a></li>
              <li><a href="services.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> All Services</a></li>
              <li><a href="tours.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Tour Packages</a></li>
              <li><a href="contact.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col-title">Contact Us</h4>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fas fa-map-marker-alt fa-sm"></i></div>
              <div class="footer-contact-text">KG 123 Street, Kigali, Rwanda</div>
            </div>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fas fa-phone fa-sm"></i></div>
              <div class="footer-contact-text">+250 788 000 000</div>
            </div>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fas fa-envelope fa-sm"></i></div>
              <div class="footer-contact-text">info@ramatravels.com</div>
            </div>
            <div class="footer-contact-item">
              <div class="footer-contact-icon"><i class="fas fa-clock fa-sm"></i></div>
              <div class="footer-contact-text">Mon–Fri: 8:00AM – 6:00PM<br>Sat: 9:00AM – 3:00PM</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-divider"></div>
    <div class="container">
      <div class="footer-bottom">
        <div class="footer-copyright">© 2025 Rama Travels. All rights reserved. Rwanda's Leading Travel & Education Consultancy.</div>
        <div class="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>

  <button class="back-to-top" id="backToTop" aria-label="Back to top"><i class="fas fa-arrow-up"></i></button>
  <a href="https://wa.me/250788000000" class="whatsapp-btn" aria-label="Chat on WhatsApp" target="_blank"><i class="fab fa-whatsapp"></i></a>
  `;
}

function initPage() {
  // Navbar scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
      const btn = document.getElementById('backToTop');
      if (btn) btn.classList.toggle('show', window.scrollY > 400);
    });
  }

  // Hamburger
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      }
    });
  }

  // Enhanced dropdown interactivity
  const dropdownItems = document.querySelectorAll('.nav-item');
  dropdownItems.forEach(item => {
    const dropdown = item.querySelector('.nav-dropdown');
    if (dropdown) {
      let hideTimeout;
      
      // Show dropdown on hover
      item.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        dropdown.style.pointerEvents = 'auto';
      });
      
      // Delay hiding to allow smooth transition
      item.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
          dropdown.style.pointerEvents = 'none';
        }, 100);
      });
      
      // Add ripple effect to dropdown links
      const dropdownLinks = dropdown.querySelectorAll('a');
      dropdownLinks.forEach(link => {
        link.addEventListener('click', function(e) {
          const ripple = document.createElement('span');
          ripple.classList.add('ripple');
          ripple.style.left = e.offsetX + 'px';
          ripple.style.top = e.offsetY + 'px';
          this.appendChild(ripple);
          
          setTimeout(() => ripple.remove(), 600);
        });
      });
    }
  });

  // Back to top with smooth animation
  const backBtn = document.getElementById('backToTop');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.scrollTo({ 
        top: 0, 
        behavior: 'smooth' 
      });
    });
  }

  // Reveal animations with stagger effect
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-blur, .reveal-scale');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => { 
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  revealEls.forEach(el => revealObserver.observe(el));
  
  // Parallax effect for hero orbs
  if (window.innerWidth > 768) {
    window.addEventListener('mousemove', (e) => {
      const orbs = document.querySelectorAll('.hero-orb');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      orbs.forEach((orb, index) => {
        const speed = (index + 1) * 20;
        const xMove = (x - 0.5) * speed;
        const yMove = (y - 0.5) * speed;
        orb.style.transform = `translate(${xMove}px, ${yMove}px)`;
      });
    });
  }
  
  // Enhanced hero stats counter with easing
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');
  if (statNumbers.length > 0) {
    const easeOutQuad = t => t * (2 - t);
    
    const animateCounter = (element) => {
      const target = parseInt(element.dataset.count);
      const suffix = element.dataset.suffix || '';
      const duration = 2000;
      const start = performance.now();
      
      const updateCounter = (currentTime) => {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = easeOutQuad(progress);
        const current = Math.floor(easedProgress * target);
        
        if (target >= 1000) {
          element.textContent = (current >= 1000 ? (current / 1000).toFixed(0) + 'K' : current) + suffix;
        } else {
          element.textContent = current + suffix;
        }
        
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      };
      
      requestAnimationFrame(updateCounter);
    };
    
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
          entry.target.classList.add('counted');
          animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(el => statsObserver.observe(el));
  }
  
  // Add shimmer effect to hero CTA buttons
  const ctaButtons = document.querySelectorAll('.hero-cta .btn-primary-lg, .hero-cta .btn-outline');
  ctaButtons.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  initHeroExperience();
  initInteractiveCards();
  initSmartPlanner();
  optimizeMediaLoading();
}

function initHeroExperience() {
  const slides = Array.from(document.querySelectorAll('.hero-bg-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-slide-dot'));
  if (!slides.length || !dots.length) return;

  let activeIndex = 0;
  let timer;

  const setSlide = (index, userAction = false) => {
    activeIndex = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === activeIndex);
      slide.classList.toggle('is-muted', i !== activeIndex);
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));

    if (userAction) {
      clearInterval(timer);
      timer = setInterval(() => setSlide(activeIndex + 1), 7000);
    }
  };

  dots.forEach(dot => {
    dot.addEventListener('click', () => setSlide(Number(dot.dataset.slide || 0), true));
  });

  setSlide(0);
  timer = setInterval(() => setSlide(activeIndex + 1), 7000);
}

function initInteractiveCards() {
  const cards = document.querySelectorAll('[data-tilt-card], .service-card, .service-page-card, .tour-card, .why-card');
  if (!cards.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  cards.forEach(card => {
    card.addEventListener('pointermove', event => {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((event.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `perspective(900px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
      card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
      card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

function initSmartPlanner() {
  const goal = document.getElementById('journeyGoal');
  const timeline = document.getElementById('journeyTimeline');
  const link = document.getElementById('journeyLink');
  if (!goal || !timeline || !link) return;

  const routes = {
    study: 'study-visa.html',
    work: 'work-visa.html',
    tour: 'tours.html',
    flight: 'book-flight.html'
  };

  const labels = {
    study: 'Plan my study path',
    work: 'Plan my work move',
    tour: 'Find my tour',
    flight: 'Find my flight'
  };

  const update = () => {
    const selectedGoal = goal.value;
    const selectedTimeline = timeline.value;
    link.href = `${routes[selectedGoal]}?timeline=${encodeURIComponent(selectedTimeline)}`;
    link.innerHTML = `${labels[selectedGoal]} <i class="fas fa-arrow-right"></i>`;
  };

  goal.addEventListener('change', update);
  timeline.addEventListener('change', update);
  update();
}

function optimizeMediaLoading() {
  const media = document.querySelectorAll('img, iframe');
  media.forEach((item, index) => {
    const isLogo = item.matches('img[src*="logo"]');
    const isHeroNearby = Boolean(item.closest('.hero, .page-hero'));

    if (!isLogo && !isHeroNearby && !item.hasAttribute('loading')) {
      item.setAttribute('loading', 'lazy');
    }

    if (item.tagName === 'IMG') {
      if (!item.hasAttribute('decoding')) item.setAttribute('decoding', 'async');
      if (!item.hasAttribute('fetchpriority')) {
        item.setAttribute('fetchpriority', index < 2 || isLogo || isHeroNearby ? 'high' : 'low');
      }
    }

    if (item.tagName === 'IFRAME' && !item.hasAttribute('title')) {
      item.setAttribute('title', 'Embedded interactive content');
    }
  });

  const lazyBlocks = document.querySelectorAll('.tour-card-img, .visual-journey-card, .map-card, .service-card, .service-page-card');
  if (!('IntersectionObserver' in window)) return;

  const mediaObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('media-ready');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '160px 0px', threshold: 0.05 });

  lazyBlocks.forEach(block => mediaObserver.observe(block));
}

function filterTours(category, button) {
  const buttons = document.querySelectorAll('.visa-tab');
  buttons.forEach(btn => btn.classList.toggle('active', btn === button));

  const cards = document.querySelectorAll('.tours-grid .tour-card');
  cards.forEach(card => {
    const categories = (card.dataset.category || '').split(' ').map(item => item.trim()).filter(Boolean);
    const visible = category === 'all' || categories.includes(category);
    card.style.display = visible ? 'block' : 'none';
  });
}

function setTripType(type, button) {
  currentTripType = type;
  const tabs = document.querySelectorAll('.trip-tab');
  tabs.forEach(tab => tab.classList.toggle('active', tab === button));

  const returnGroup = document.getElementById('returnDateGroup');
  if (!returnGroup) return;

  if (type === 'one-way') {
    returnGroup.style.display = 'none';
  } else {
    returnGroup.style.display = 'block';
  }
}

function swapCities() {
  const fromInput = document.querySelector('.flight-search-box .flight-form-row .flight-input-group input[placeholder="Kigali (KGL)"]');
  const toInput = document.getElementById('toCity');
  if (!fromInput || !toInput) return;

  const tempValue = fromInput.value;
  fromInput.value = toInput.value || 'Kigali (KGL)';
  toInput.value = tempValue;
}

function searchFlight() {
  const fromInput = document.querySelector('.flight-search-box .flight-form-row .flight-input-group input[placeholder="Kigali (KGL)"]');
  const toInput = document.getElementById('toCity');
  const departDate = document.getElementById('departDate');
  const returnDate = document.getElementById('returnDate');
  const passengerSelect = document.querySelector('.flight-input-group select');
  const cabinSelect = document.querySelectorAll('.flight-input-group select')[1];
  const airlineSelect = document.querySelectorAll('.flight-input-group select')[2];

  if (!fromInput || !toInput || !departDate || !passengerSelect || !cabinSelect || !airlineSelect) {
    console.warn('Flight search form is incomplete.');
    return;
  }

  const query = new URLSearchParams({
    trip: currentTripType,
    from: fromInput.value,
    to: toInput.value,
    depart: departDate.value,
    return: returnDate.value || '',
    passengers: passengerSelect.value,
    cabin: cabinSelect.value,
    airline: airlineSelect.value,
  }).toString();

  window.location.href = `contact.html?${query}`;
}

// Auto-injection block
document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname;
  const page = path.split("/").pop().replace(".html", "") || "home";
  
  // Replace navigation tags dynamically
  const navContainer = document.querySelector('nav.navbar');
  if (navContainer) {
    const parent = navContainer.parentNode;
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = getNavbarHTML(page);
    
    // Replace old nav and mobile menu
    const nextMenu = navContainer.nextElementSibling;
    if (nextMenu && nextMenu.id === 'mobileMenu') {
      nextMenu.remove();
    }
    navContainer.replaceWith(tempDiv.firstElementChild);
    
    // Append mobile menu directly after new nav
    const newNav = document.getElementById('navbar');
    const tempMobile = document.createElement('div');
    tempMobile.innerHTML = getNavbarHTML(page);
    newNav.after(tempMobile.lastElementChild);
  }
  
  // Replace footer dynamically
  const footerContainer = document.querySelector('footer');
  if (footerContainer) {
    const tempFooter = document.createElement('div');
    tempFooter.innerHTML = getFooterHTML();
    footerContainer.replaceWith(tempFooter.firstElementChild);
  }

  // Bind events and animations
  initPage();
});
