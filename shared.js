// ===== SHARED NAVIGATION COMPONENT =====
// This file generates the navbar and footer HTML for all pages

let currentTripType = 'one-way';

function getNavbarHTML(activePage = '') {
  const morePages = ['dashboard','appointment','document-checklist','hotel-booking','travel-insurance','faq'];
  const isMoreActive = morePages.includes(activePage);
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
          <li class="nav-item">
            <span class="nav-link ${isMoreActive ? 'active' : ''}">
              More
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>
            </span>
            <div class="nav-dropdown" style="min-width:220px">
              <a href="dashboard.html"><i class="fas fa-th-large fa-fw" style="margin-right:8px;"></i>My Dashboard</a>
              <a href="appointment.html"><i class="fas fa-calendar-check fa-fw" style="margin-right:8px;"></i>Book Appointment</a>
              <a href="document-checklist.html"><i class="fas fa-file-alt fa-fw" style="margin-right:8px;"></i>Document Checklist</a>
              <a href="hotel-booking.html"><i class="fas fa-hotel fa-fw" style="margin-right:8px;"></i>Hotel Booking</a>
              <a href="travel-insurance.html"><i class="fas fa-shield-alt fa-fw" style="margin-right:8px;"></i>Travel Insurance</a>
              <a href="faq.html"><i class="fas fa-question-circle fa-fw" style="margin-right:8px;"></i>FAQ</a>
            </div>
          </li>
          <li class="nav-item"><a href="contact.html" class="nav-link ${activePage === 'contact' ? 'active' : ''}">Contact</a></li>
        </ul>
        <div class="navbar-actions">
          <a href="login.html" class="btn-ghost" id="navLoginBtn">Login</a>
          <a href="register.html" class="btn-primary" id="navRegisterBtn">Register <i class="fas fa-arrow-right fa-sm"></i></a>
          <a href="dashboard.html" class="btn-ghost" id="navDashBtn" style="display:none"><i class="fas fa-th-large"></i> Dashboard</a>
          <button onclick="navLogout()" class="btn-primary" id="navLogoutBtn" style="display:none;border:none;cursor:pointer">Logout</button>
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
    <div class="mobile-nav-link" style="font-weight:600;color:rgba(255,255,255,0.5);font-size:0.75rem;letter-spacing:0.1em;text-transform:uppercase;margin-top:8px">More</div>
    <div class="mobile-submenu">
      <a href="dashboard.html">My Dashboard</a>
      <a href="appointment.html">Book Appointment</a>
      <a href="document-checklist.html">Document Checklist</a>
      <a href="hotel-booking.html">Hotel Booking</a>
      <a href="travel-insurance.html">Travel Insurance</a>
      <a href="faq.html">FAQ</a>
    </div>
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
            
            <!-- Newsletter Subscription -->
            <div style="margin-top:24px">
              <h4 style="font-size:0.85rem;font-weight:700;color:white;margin-bottom:12px;letter-spacing:0.05em">📩 STAY UPDATED</h4>
              <form id="newsletterForm" onsubmit="handleNewsletterSubmit(event)" style="display:flex;gap:0;flex-direction:column">
                <div style="display:flex;align-items:flex-end;gap:10px;border-bottom:1.5px solid rgba(255,255,255,0.18);padding-bottom:0;transition:border-color 0.2s" id="newsletterWrapper">
                  <input type="email" id="newsletterEmail" placeholder="Your email address" required
                    style="flex:1;padding:10px 0;background:transparent;border:none;color:white;font-size:0.85rem;outline:none;font-family:inherit"
                    onfocus="document.getElementById('newsletterWrapper').style.borderColor='rgba(239,68,68,0.7)'"
                    onblur="document.getElementById('newsletterWrapper').style.borderColor='rgba(255,255,255,0.18)'">
                  <button type="submit" style="padding:8px 18px;background:linear-gradient(135deg,#7f1d1d,#991b1b);color:white;border:none;border-radius:6px;font-weight:600;font-size:0.82rem;cursor:pointer;transition:all 0.2s;white-space:nowrap;margin-bottom:2px"
                    onmouseover="this.style.transform='translateY(-1px)';this.style.boxShadow='0 4px 16px rgba(127,29,29,0.4)'"
                    onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='none'">
                    Subscribe
                  </button>
                </div>
                <p id="newsletterMsg" style="font-size:0.72rem;color:rgba(255,255,255,0.4);margin-top:8px;display:none"></p>
              </form>
            </div>

            <div class="footer-social" style="margin-top:20px">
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
              <li><a href="hotel-booking.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Hotel Booking</a></li>
              <li><a href="travel-insurance.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Travel Insurance</a></li>
            </ul>
          </div>
          <div>
            <h4 class="footer-col-title">Quick Links</h4>
            <ul class="footer-links">
              <li><a href="index.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Home</a></li>
              <li><a href="services.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> All Services</a></li>
              <li><a href="faq.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> FAQ</a></li>
              <li><a href="document-checklist.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Doc Checklist</a></li>
              <li><a href="appointment.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> Book Appointment</a></li>
              <li><a href="dashboard.html"><i class="fas fa-chevron-right fa-xs" style="color:#7f1d1d"></i> My Dashboard</a></li>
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

/* ═══ NEWSLETTER SUBSCRIPTION ═══ */
async function handleNewsletterSubmit(e) {
  e.preventDefault();
  const emailInput = document.getElementById('newsletterEmail');
  const msg = document.getElementById('newsletterMsg');
  const email = emailInput.value.trim();

  if (!email) return;

  try {
    const res = await fetch('http://localhost:5000/api/newsletter/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (res.ok) {
      msg.textContent = '✓ Subscribed! Check your email for confirmation.';
      msg.style.color = '#4ade80';
      msg.style.display = 'block';
      emailInput.value = '';
    } else {
      msg.textContent = data.message || 'Subscription failed. Try again.';
      msg.style.color = '#f87171';
      msg.style.display = 'block';
    }
  } catch (err) {
    msg.textContent = 'Connection error. Please try again later.';
    msg.style.color = '#f87171';
    msg.style.display = 'block';
  }

  setTimeout(() => { msg.style.display = 'none'; }, 5000);
}

function initPage() {
  // ── Auth-aware navbar ──
  const token = sessionStorage.getItem('rt_access_token');
  if (token) {
    const loginBtn    = document.getElementById('navLoginBtn');
    const registerBtn = document.getElementById('navRegisterBtn');
    const dashBtn     = document.getElementById('navDashBtn');
    const logoutBtn   = document.getElementById('navLogoutBtn');
    if (loginBtn)    loginBtn.style.display    = 'none';
    if (registerBtn) registerBtn.style.display = 'none';
    if (dashBtn)     dashBtn.style.display     = 'inline-flex';
    if (logoutBtn)   logoutBtn.style.display   = 'inline-flex';

    // Also update mobile menu
    const mobileActions = document.querySelector('.mobile-menu-actions');
    if (mobileActions) {
      mobileActions.innerHTML = `
        <a href="dashboard.html" style="flex:1;text-align:center;border:1px solid rgba(255,255,255,0.2);border-radius:8px;padding:10px;font-size:0.88rem;font-weight:600;color:rgba(255,255,255,0.8)"><i class="fas fa-th-large"></i> Dashboard</a>
        <button onclick="navLogout()" style="flex:1;text-align:center;background:linear-gradient(135deg,#7f1d1d,#ef4444);border:none;border-radius:8px;padding:10px;font-size:0.88rem;font-weight:600;color:white;cursor:pointer">Logout</button>
      `;
    }
  }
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
  if (!slides.length) return;

  let activeIndex = 0;
  let timer;

  const setSlide = (index) => {
    activeIndex = ((index % slides.length) + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-active', i === activeIndex);
      slide.classList.toggle('is-muted',  i !== activeIndex);
    });
    dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIndex));
  };

  const startTimer = () => {
    clearInterval(timer);
    timer = setInterval(() => setSlide(activeIndex + 1), 6000);
  };

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { setSlide(i); startTimer(); });
  });

  // Initialise immediately then start cycling
  setSlide(0);
  startTimer();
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
    // Clear return date when switching to one-way
    if (typeof clearDate === 'function') clearDate('return');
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
  const fromInput = document.querySelector('.flight-search-box .flight-form-row .flight-input-group input');
  const toInput = document.getElementById('toCity');
  const departDate = document.getElementById('departDate');
  const returnDate = document.getElementById('returnDate');
  const allSelects = document.querySelectorAll('.flight-search-box .flight-input-group select');
  const passengerSelect = allSelects[0];
  const cabinSelect     = allSelects[1];

  if (!toInput?.value || !departDate?.value) {
    alert('Please fill in destination and departure date.');
    return;
  }

  const API = 'http://localhost:5000/api';
  const token = sessionStorage.getItem('rt_access_token');

  const body = {
    origin:        fromInput?.value || 'Kigali (KGL)',
    destination:   toInput.value,
    departureDate: departDate.value,
    returnDate:    returnDate?.value || null,
    passengers:    parseInt(passengerSelect?.value) || 1,
    cabinClass:    cabinSelect?.value || 'Economy',
  };

  if (token) {
    // Logged in – submit to API
    fetch(`${API}/bookings/flights`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      credentials: 'include',
      body: JSON.stringify(body),
    })
    .then(r => r.json())
    .then(data => {
      if (data.success) {
        alert('✅ Flight booking submitted! Check your email for confirmation. Our team will contact you shortly.');
      } else {
        window.location.href = `contact.html?from=${encodeURIComponent(body.origin)}&to=${encodeURIComponent(body.destination)}&depart=${body.departureDate}`;
      }
    })
    .catch(() => {
      window.location.href = `contact.html?from=${encodeURIComponent(body.origin)}&to=${encodeURIComponent(body.destination)}&depart=${body.departureDate}`;
    });
  } else {
    // Not logged in – go to contact page with pre-filled info
    const q = new URLSearchParams({
      trip: currentTripType,
      from: body.origin,
      to:   body.destination,
      depart: body.departureDate,
      return: body.returnDate || '',
      passengers: body.passengers,
      cabin: body.cabinClass,
    }).toString();
    window.location.href = `login.html?redirect=book-flight.html`;
  }
}

// ── Global logout function (called from navbar) ──
function navLogout() {
  fetch('http://localhost:5000/api/auth/logout', { method: 'POST', credentials: 'include' })
    .finally(() => {
      sessionStorage.clear();
      window.location.href = 'index.html';
    });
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

  // Inject global booking modal
  injectBookingModal();

  // Bind events and animations
  initPage();
});

/* ═══════════════════════════════════════════════
   GLOBAL BOOKING MODAL — works on every page
   Call: openBookingModal('tourist_visa') / openBookingModal('tour') / openBookingModal('study_visa') etc.
═══════════════════════════════════════════════ */

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Argentina','Armenia','Australia',
  'Austria','Azerbaijan','Bahrain','Bangladesh','Belarus','Belgium','Belize','Benin',
  'Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria','Burkina Faso',
  'Burundi','Cambodia','Cameroon','Canada','Cape Verde','Central African Republic','Chad',
  'Chile','China','Colombia','Comoros','Congo (DRC)','Congo (Republic)','Costa Rica',
  'Croatia','Cuba','Cyprus','Czech Republic','Denmark','Djibouti','Dominican Republic',
  'Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia','Eswatini',
  'Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia','Germany','Ghana',
  'Greece','Guatemala','Guinea','Guinea-Bissau','Haiti','Honduras','Hungary','Iceland',
  'India','Indonesia','Iran','Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan',
  'Kazakhstan','Kenya','Kosovo','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho',
  'Liberia','Libya','Lithuania','Luxembourg','Madagascar','Malawi','Malaysia','Maldives',
  'Mali','Malta','Mauritania','Mauritius','Mexico','Moldova','Mongolia','Montenegro',
  'Morocco','Mozambique','Myanmar','Namibia','Nepal','Netherlands','New Zealand','Nicaragua',
  'Niger','Nigeria','North Korea','North Macedonia','Norway','Oman','Pakistan','Palestine',
  'Panama','Papua New Guinea','Paraguay','Peru','Philippines','Poland','Portugal','Qatar',
  'Romania','Russia','Rwanda','Saudi Arabia','Senegal','Serbia','Sierra Leone','Singapore',
  'Slovakia','Slovenia','Somalia','South Africa','South Korea','South Sudan','Spain',
  'Sri Lanka','Sudan','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania',
  'Thailand','Togo','Tunisia','Turkey','Turkmenistan','Uganda','Ukraine','United Arab Emirates',
  'United Kingdom','United States','Uruguay','Uzbekistan','Venezuela','Vietnam','Yemen',
  'Zambia','Zimbabwe'
];

function buildCountryOptions(selectedLabel) {
  return COUNTRIES.map(c =>
    `<option value="${c}"${c === selectedLabel ? ' selected' : ''}>${c}</option>`
  ).join('');
}

function injectBookingModal() {
  if (document.getElementById('rt-booking-modal')) return;

  const style = document.createElement('style');
  style.textContent = `
    #rt-booking-overlay {
      position:fixed;inset:0;background:rgba(0,0,0,0.75);backdrop-filter:blur(6px);
      z-index:9999;display:flex;align-items:flex-end;justify-content:center;
      opacity:0;pointer-events:none;transition:opacity 0.3s;
    }
    #rt-booking-overlay.open { opacity:1;pointer-events:all; }
    #rt-booking-modal {
      background:#0d1117;border:1px solid rgba(255,255,255,0.08);
      border-radius:24px 24px 0 0;width:100%;max-width:720px;max-height:92vh;
      overflow-y:auto;padding:36px 40px 48px;
      transform:translateY(100%);transition:transform 0.4s cubic-bezier(0.16,1,0.3,1);
      scrollbar-width:thin;scrollbar-color:rgba(255,255,255,0.1) transparent;
    }
    #rt-booking-overlay.open #rt-booking-modal { transform:translateY(0); }
    .rt-modal-handle { width:40px;height:4px;background:rgba(255,255,255,0.15);border-radius:2px;margin:0 auto 28px; }
    .rt-modal-title { font-size:1.4rem;font-weight:900;color:white;letter-spacing:-0.02em;margin-bottom:6px; }
    .rt-modal-sub { font-size:0.88rem;color:rgba(255,255,255,0.45);margin-bottom:28px; }
    .rt-grid-2 { display:grid;grid-template-columns:1fr 1fr;gap:20px; }
    .rt-field { margin-bottom:22px; }
    .rt-label { display:block;font-size:0.78rem;font-weight:600;color:rgba(255,255,255,0.55);margin-bottom:10px;letter-spacing:0.04em;text-transform:uppercase; }
    .rt-input, .rt-select, .rt-textarea {
      width:100%;padding:12px 0;
      background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.15);
      border-radius:0;color:white;font-size:0.9rem;font-family:inherit;outline:none;
      transition:border-color 0.2s;box-shadow:none;
    }
    .rt-input:focus,.rt-select:focus,.rt-textarea:focus { border-bottom-color:rgba(239,68,68,0.7); }
    .rt-input::placeholder,.rt-textarea::placeholder { color:rgba(255,255,255,0.2); }
    .rt-select { cursor:pointer;appearance:none;-webkit-appearance:none;
      background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23ef4444' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
      background-repeat:no-repeat;background-position:right 0 center;background-size:14px;
      padding-right:20px;color-scheme:dark;
    }
    .rt-select option { background:#111827;color:white; }
    .rt-textarea { resize:none;min-height:90px; }
    .rt-submit-btn {
      width:100%;padding:15px;
      background:linear-gradient(135deg,#7f1d1d,#991b1b);color:white;
      border:none;border-radius:12px;font-size:0.95rem;font-weight:700;
      cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;
      gap:10px;box-shadow:0 8px 32px rgba(127,29,29,0.4);font-family:inherit;margin-top:8px;
    }
    .rt-submit-btn:hover:not(:disabled) { transform:translateY(-2px);box-shadow:0 14px 40px rgba(127,29,29,0.55); }
    .rt-submit-btn:disabled { opacity:0.6;cursor:not-allowed; }
    .rt-spinner { width:18px;height:18px;border:2px solid rgba(255,255,255,0.3);border-top-color:white;border-radius:50%;animation:rt-spin 0.7s linear infinite;display:none; }
    .rt-submit-btn.loading .rt-spinner { display:block; }
    .rt-submit-btn.loading .rt-btn-text { display:none; }
    @keyframes rt-spin { to { transform:rotate(360deg); } }
    .rt-alert { padding:12px 16px;border-radius:10px;font-size:0.84rem;font-weight:600;margin-bottom:20px;display:none;align-items:center;gap:10px; }
    .rt-alert.show { display:flex; }
    .rt-alert.success { background:rgba(74,222,128,0.1);border:1px solid rgba(74,222,128,0.25);color:#4ade80; }
    .rt-alert.error   { background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);color:#f87171; }
    .rt-success-state { display:none;text-align:center;padding:32px 0; }
    .rt-success-icon { width:72px;height:72px;margin:0 auto 20px;border-radius:50%;background:rgba(74,222,128,0.1);border:2px solid rgba(74,222,128,0.3);display:flex;align-items:center;justify-content:center;font-size:1.8rem;color:#4ade80; }
    .rt-login-notice { padding:14px 18px;background:rgba(96,165,250,0.08);border:1px solid rgba(96,165,250,0.2);border-radius:10px;font-size:0.84rem;color:rgba(255,255,255,0.65);margin-bottom:20px;display:flex;align-items:center;gap:10px; }
    .rt-login-notice a { color:#60a5fa;font-weight:600;text-decoration:none; }
    .rt-login-notice a:hover { text-decoration:underline; }
    @media(max-width:600px) { #rt-booking-modal { padding:28px 20px 40px; } .rt-grid-2 { grid-template-columns:1fr; } }
  `;
  document.head.appendChild(style);

  const overlay = document.createElement('div');
  overlay.id = 'rt-booking-overlay';
  overlay.innerHTML = `
    <div id="rt-booking-modal" role="dialog" aria-modal="true" aria-labelledby="rt-modal-title">
      <div class="rt-modal-handle"></div>

      <div class="rt-alert success" id="rt-alert-success">
        <i class="fas fa-check-circle"></i><span id="rt-alert-success-msg">Submitted successfully!</span>
      </div>
      <div class="rt-alert error" id="rt-alert-error">
        <i class="fas fa-exclamation-circle"></i><span id="rt-alert-error-msg">Something went wrong.</span>
      </div>

      <div id="rt-form-area">
        <div id="rt-login-notice" class="rt-login-notice" style="display:none">
          <i class="fas fa-info-circle" style="color:#60a5fa;flex-shrink:0"></i>
          <span>You're not logged in. Your request will be sent as a contact inquiry. <a href="login.html">Sign in</a> to track applications in your dashboard.</span>
        </div>

        <h2 class="rt-modal-title" id="rt-modal-title">Apply Now</h2>
        <p class="rt-modal-sub" id="rt-modal-sub">Fill in your details and we'll get back to you within 24 hours.</p>

        <form id="rt-booking-form" novalidate>
          <input type="hidden" id="rt-service-type">

          <div class="rt-grid-2">
            <div class="rt-field">
              <label class="rt-label">First Name *</label>
              <input type="text" class="rt-input" id="rt-first-name" placeholder="Jean" required>
            </div>
            <div class="rt-field">
              <label class="rt-label">Last Name *</label>
              <input type="text" class="rt-input" id="rt-last-name" placeholder="Uwimana" required>
            </div>
          </div>

          <div class="rt-grid-2">
            <div class="rt-field">
              <label class="rt-label">Email Address *</label>
              <input type="email" class="rt-input" id="rt-email" placeholder="you@example.com" required>
            </div>
            <div class="rt-field">
              <label class="rt-label">Phone Number *</label>
              <input type="tel" class="rt-input" id="rt-phone" placeholder="+250 788 000 000" required>
            </div>
          </div>

          <!-- Visa-specific fields -->
          <div id="rt-visa-fields">
            <div class="rt-grid-2">
              <div class="rt-field">
                <label class="rt-label">Country of Departure *</label>
                <select class="rt-select" id="rt-departure-country">
                  <option value="" disabled selected>Select country</option>
                  ${buildCountryOptions('Rwanda')}
                </select>
              </div>
              <div class="rt-field">
                <label class="rt-label">Destination Country *</label>
                <select class="rt-select" id="rt-destination-country">
                  <option value="" disabled selected>Select destination</option>
                  ${buildCountryOptions('')}
                </select>
              </div>
            </div>
            <div class="rt-field">
              <label class="rt-label">Planned Travel Date</label>
              <input type="date" class="rt-input" id="rt-travel-date">
            </div>
          </div>

          <!-- Tour-specific fields -->
          <div id="rt-tour-fields" style="display:none">
            <div class="rt-grid-2">
              <div class="rt-field">
                <label class="rt-label">Tour / Destination *</label>
                <input type="text" class="rt-input" id="rt-tour-name" placeholder="e.g. Gorilla Trekking Rwanda">
              </div>
              <div class="rt-field">
                <label class="rt-label">Travel Date *</label>
                <input type="date" class="rt-input" id="rt-tour-date">
              </div>
            </div>
            <div class="rt-field">
              <label class="rt-label">Number of Travelers</label>
              <select class="rt-select" id="rt-num-travelers">
                <option value="1">1 Person</option>
                <option value="2">2 People</option>
                <option value="3">3 People</option>
                <option value="4">4 People</option>
                <option value="5">5 People</option>
                <option value="6+">6+ People (Group)</option>
              </select>
            </div>
          </div>

          <div class="rt-field">
            <label class="rt-label">Additional Notes</label>
            <textarea class="rt-textarea" id="rt-notes" placeholder="Any special requirements, questions, or details…"></textarea>
          </div>

          <button type="submit" class="rt-submit-btn" id="rt-submit-btn">
            <span class="rt-btn-text"><i class="fas fa-paper-plane"></i> <span id="rt-btn-label">Submit Application</span></span>
            <span class="rt-spinner"></span>
          </button>

          <p style="font-size:0.74rem;color:rgba(255,255,255,0.25);text-align:center;margin-top:14px">
            <i class="fas fa-shield-halved" style="color:rgba(74,222,128,0.5);margin-right:4px"></i>
            Your data is secure and never shared with third parties.
          </p>
        </form>
      </div>

      <div class="rt-success-state" id="rt-success-state">
        <div class="rt-success-icon"><i class="fas fa-check"></i></div>
        <h3 style="font-size:1.3rem;font-weight:800;color:white;margin-bottom:10px">Request Submitted!</h3>
        <p style="color:rgba(255,255,255,0.5);font-size:0.9rem;line-height:1.7;margin-bottom:24px">
          Thank you! Our team will review your request and contact you within <strong style="color:white">24 hours</strong>. 
          Check your email for a confirmation.
        </p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
          <button onclick="closeBookingModal()" style="padding:11px 24px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);border-radius:10px;color:white;font-size:0.88rem;font-weight:600;cursor:pointer;font-family:inherit">Close</button>
          <a href="register.html" style="display:inline-flex;align-items:center;gap:8px;padding:11px 24px;background:linear-gradient(135deg,#7f1d1d,#991b1b);color:white;font-weight:700;font-size:0.88rem;border-radius:10px;text-decoration:none">
            <i class="fas fa-user-plus"></i> Create Account to Track
          </a>
        </div>
      </div>
    </div>
  `;

  overlay.addEventListener('click', e => { if (e.target === overlay) closeBookingModal(); });
  document.body.appendChild(overlay);

  // Form submit
  document.getElementById('rt-booking-form').addEventListener('submit', handleBookingSubmit);
}

function openBookingModal(serviceType = 'tourist_visa', prefill = {}) {
  const overlay = document.getElementById('rt-booking-overlay');
  if (!overlay) return;

  // Reset state
  document.getElementById('rt-alert-success').classList.remove('show');
  document.getElementById('rt-alert-error').classList.remove('show');
  document.getElementById('rt-form-area').style.display = 'block';
  document.getElementById('rt-success-state').style.display = 'none';
  document.getElementById('rt-booking-form').reset();
  document.getElementById('rt-submit-btn').classList.remove('loading');
  document.getElementById('rt-submit-btn').disabled = false;

  // Set service type
  document.getElementById('rt-service-type').value = serviceType;

  // Configure visible fields and titles
  const isTour = serviceType === 'tour';
  document.getElementById('rt-visa-fields').style.display = isTour ? 'none' : 'block';
  document.getElementById('rt-tour-fields').style.display = isTour ? 'block' : 'none';

  const titles = {
    tourist_visa: { title: 'Apply for Tourist Visa', sub: 'Fill in your details and our visa experts will contact you within 24 hours.', btn: 'Submit Visa Application' },
    study_visa:   { title: 'Apply for Study Visa',   sub: 'Our education consultants will guide you through university admissions and visa processing.', btn: 'Start My Application' },
    work_visa:    { title: 'Apply for Work Visa',     sub: 'Our career experts will help you with work permit processing and job placement.', btn: 'Start My Application' },
    tour:         { title: 'Book This Tour',          sub: 'Reserve your spot — our travel team will confirm availability and pricing within 24 hours.', btn: 'Book Tour' },
  };

  const cfg = titles[serviceType] || titles.tourist_visa;
  document.getElementById('rt-modal-title').textContent = cfg.title;
  document.getElementById('rt-modal-sub').textContent   = cfg.sub;
  document.getElementById('rt-btn-label').textContent   = cfg.btn;

  // Pre-fill tour name if passed
  if (prefill.tourName) {
    document.getElementById('rt-tour-name').value = prefill.tourName;
  }
  if (prefill.destination) {
    const sel = document.getElementById('rt-destination-country');
    if (sel) sel.value = prefill.destination;
  }

  // Show login notice if not logged in
  const loggedIn = !!sessionStorage.getItem('rt_access_token');
  document.getElementById('rt-login-notice').style.display = loggedIn ? 'none' : 'flex';

  // Pre-fill user info if logged in
  if (loggedIn) {
    const user = JSON.parse(sessionStorage.getItem('rt_user') || '{}');
    if (user.firstName) document.getElementById('rt-first-name').value = user.firstName;
    if (user.lastName)  document.getElementById('rt-last-name').value  = user.lastName;
    if (user.email)     document.getElementById('rt-email').value      = user.email;
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
  const overlay = document.getElementById('rt-booking-overlay');
  if (overlay) overlay.classList.remove('open');
  document.body.style.overflow = '';
}

async function handleBookingSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('rt-submit-btn');
  const serviceType = document.getElementById('rt-service-type').value;
  const isTour = serviceType === 'tour';

  // Validate required
  const firstName = document.getElementById('rt-first-name').value.trim();
  const lastName  = document.getElementById('rt-last-name').value.trim();
  const email     = document.getElementById('rt-email').value.trim();
  const phone     = document.getElementById('rt-phone').value.trim();
  const notes     = document.getElementById('rt-notes').value.trim();

  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!firstName || !lastName || !email || !emailRe.test(email) || !phone) {
    showBookingError('Please fill in all required fields with valid information.');
    return;
  }

  btn.classList.add('loading');
  btn.disabled = true;

  const API = 'http://localhost:5000/api';
  const token = sessionStorage.getItem('rt_access_token');

  try {
    if (isTour && token) {
      // Authenticated tour booking
      const tourName   = document.getElementById('rt-tour-name').value.trim();
      const tourDate   = document.getElementById('rt-tour-date').value;
      const travelers  = document.getElementById('rt-num-travelers').value;
      if (!tourName || !tourDate) { showBookingError('Please enter tour name and travel date.'); return; }

      const res = await fetch(`${API}/bookings/tours`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        credentials: 'include',
        body: JSON.stringify({ tourName, tourCategory: 'general', travelDate: tourDate, numTravelers: parseInt(travelers) || 1, specialRequests: notes }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Booking failed');

    } else if (!isTour && token) {
      // Authenticated visa application
      const destination = document.getElementById('rt-destination-country').value;
      const travelDate  = document.getElementById('rt-travel-date').value;
      if (!destination) { showBookingError('Please select a destination country.'); return; }

      const res = await fetch(`${API}/visa`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        credentials: 'include',
        body: JSON.stringify({ serviceType, destination, travelDate: travelDate || null, notes }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Application failed');

    } else {
      // Not logged in — send as contact message
      const destination = isTour
        ? document.getElementById('rt-tour-name').value.trim()
        : document.getElementById('rt-destination-country').value;
      const typeLabel = { tourist_visa: 'Tourist Visa', study_visa: 'Study Visa', work_visa: 'Work Visa', tour: 'Tour Booking' }[serviceType] || serviceType;

      const res = await fetch(`${API}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${firstName} ${lastName}`,
          email, phone,
          subject: `${typeLabel} Request`,
          message: `${typeLabel} request from ${firstName} ${lastName}.\nDestination: ${destination || 'Not specified'}\nPhone: ${phone}\nNotes: ${notes || 'None'}`,
          serviceType: serviceType === 'tour' ? 'other' : serviceType,
          destination,
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Submission failed');
    }

    // Success
    btn.classList.remove('loading');
    btn.disabled = false;
    document.getElementById('rt-form-area').style.display = 'none';
    document.getElementById('rt-success-state').style.display = 'block';

  } catch (err) {
    btn.classList.remove('loading');
    btn.disabled = false;
    showBookingError(err.message || 'Failed to submit. Please try again or contact us directly.');
  }
}

function showBookingError(msg) {
  const btn = document.getElementById('rt-submit-btn');
  btn.classList.remove('loading');
  btn.disabled = false;
  document.getElementById('rt-alert-error-msg').textContent = msg;
  document.getElementById('rt-alert-error').classList.add('show');
  document.getElementById('rt-alert-success').classList.remove('show');
}

function injectBookingModal() {
  if (document.getElementById('globalBookingModal')) return; // already injected

  const modal = document.createElement('div');
  modal.id = 'globalBookingModal';
  modal.innerHTML = `
  <!-- ═══ GLOBAL BOOKING / APPLICATION MODAL ═══ -->
  <div id="gbmOverlay" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.65);backdrop-filter:blur(6px);z-index:1000;align-items:center;justify-content:center;padding:20px">
    <div style="background:#0d1117;border:1px solid rgba(255,255,255,0.09);border-radius:20px;width:100%;max-width:520px;max-height:90vh;overflow-y:auto;box-shadow:0 40px 100px rgba(0,0,0,0.6)">
      <!-- Header -->
      <div style="display:flex;align-items:center;justify-content:space-between;padding:24px 28px;border-bottom:1px solid rgba(255,255,255,0.07)">
        <div>
          <div id="gbmTitle" style="font-size:1rem;font-weight:800;color:white"></div>
          <div id="gbmSub" style="font-size:0.78rem;color:rgba(255,255,255,0.4);margin-top:3px"></div>
        </div>
        <button onclick="closeBookingModal()" style="width:32px;height:32px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);border-radius:8px;color:rgba(255,255,255,0.5);font-size:0.9rem;cursor:pointer;transition:all 0.2s" onmouseover="this.style.background='rgba(239,68,68,0.15)';this.style.color='#f87171'" onmouseout="this.style.background='rgba(255,255,255,0.06)';this.style.color='rgba(255,255,255,0.5)'">
          <i class="fas fa-times"></i>
        </button>
      </div>

      <!-- Success state -->
      <div id="gbmSuccess" style="display:none;text-align:center;padding:48px 28px">
        <div style="width:72px;height:72px;border-radius:50%;background:rgba(74,222,128,0.12);border:2px solid rgba(74,222,128,0.3);display:flex;align-items:center;justify-content:center;font-size:2rem;color:#4ade80;margin:0 auto 20px"><i class="fas fa-check"></i></div>
        <h3 style="font-size:1.3rem;font-weight:800;color:white;margin-bottom:10px" id="gbmSuccessTitle">Application Submitted!</h3>
        <p style="color:rgba(255,255,255,0.5);font-size:0.9rem;margin-bottom:24px" id="gbmSuccessMsg">Our team will contact you within 24 hours to guide you through the next steps.</p>
        <button onclick="closeBookingModal()" style="padding:11px 28px;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:white;border:none;border-radius:10px;font-weight:700;cursor:pointer;font-size:0.88rem">Done</button>
      </div>

      <!-- Form -->
      <form id="gbmForm" style="padding:24px 28px" onsubmit="submitBookingModal(event)">
        <input type="hidden" id="gbmServiceType">

        <!-- Name row -->
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">First Name *</label>
            <input id="gbmFirst" required placeholder="Jean" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
          </div>
          <div>
            <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Last Name *</label>
            <input id="gbmLast" required placeholder="Uwimana" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
          </div>
        </div>

        <!-- Email & Phone -->
        <div style="margin-bottom:20px">
          <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Email Address *</label>
          <input id="gbmEmail" type="email" required placeholder="your@email.com" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px">
          <div>
            <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Phone</label>
            <input id="gbmPhone" placeholder="+250 7XX XXX XXX" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
          </div>
          <div id="gbmDestGroup">
            <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px" id="gbmDestLabel">Destination</label>
            <input id="gbmDest" placeholder="e.g. Canada, UK, UAE" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
          </div>
        </div>

        <!-- Travel/Arrival Date -->
        <div style="margin-bottom:20px" id="gbmDateGroup">
          <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px" id="gbmDateLabel">Planned Travel Date</label>
          <input id="gbmDate" type="date" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'">
        </div>

        <!-- Notes -->
        <div style="margin-bottom:24px">
          <label style="display:block;font-size:0.74rem;font-weight:700;color:rgba(255,255,255,0.45);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:8px">Additional Notes</label>
          <textarea id="gbmNotes" rows="3" placeholder="Tell us more about your specific needs, questions, or requirements…" style="width:100%;padding:11px 0;background:transparent;border:none;border-bottom:1.5px solid rgba(255,255,255,0.18);color:white;font-size:0.9rem;font-family:inherit;outline:none;resize:none;transition:border-color 0.2s" onfocus="this.style.borderBottomColor='rgba(239,68,68,0.7)'" onblur="this.style.borderBottomColor='rgba(255,255,255,0.18)'"></textarea>
        </div>

        <!-- Error -->
        <div id="gbmError" style="display:none;padding:11px 16px;background:rgba(248,113,113,0.1);border:1px solid rgba(248,113,113,0.2);border-radius:8px;color:#f87171;font-size:0.84rem;margin-bottom:16px"></div>

        <!-- Submit -->
        <button type="submit" id="gbmSubmitBtn" style="width:100%;padding:14px;background:linear-gradient(135deg,#7f1d1d,#ef4444);color:white;border:none;border-radius:12px;font-size:0.95rem;font-weight:700;cursor:pointer;transition:all 0.3s;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 20px rgba(127,29,29,0.35)" onmouseover="this.style.transform='translateY(-1px)'" onmouseout="this.style.transform='none'">
          <i class="fas fa-paper-plane"></i> <span id="gbmBtnText">Submit Application</span>
        </button>

        <p style="margin-top:14px;font-size:0.75rem;color:rgba(255,255,255,0.25);text-align:center">
          <i class="fas fa-lock" style="margin-right:5px"></i>Your data is secure and never shared without consent.
        </p>
      </form>
    </div>
  </div>`;

  document.body.appendChild(modal);

  // Close on overlay click
  document.getElementById('gbmOverlay').addEventListener('click', function(e) {
    if (e.target === this) closeBookingModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeBookingModal();
  });
}

/* Config per service type */
const GBM_CONFIG = {
  tourist_visa: {
    title: '✈ Apply for Tourist Visa',
    sub: 'Our expert will contact you within 24 hours',
    btnText: 'Submit Application',
    destLabel: 'Destination Country',
    dateLabel: 'Planned Travel Date',
    successTitle: 'Application Submitted!',
    successMsg: "We've received your tourist visa request. Our team will contact you within 24 hours.",
    subject: 'Tourist Visa Application',
    serviceType: 'tourist_visa',
  },
  study_visa: {
    title: '🎓 Start Study Visa Application',
    sub: 'Tell us your goals — we\'ll build your plan',
    btnText: 'Submit Application',
    destLabel: 'Destination Country',
    dateLabel: 'Intended Start Date',
    successTitle: 'Application Received!',
    successMsg: 'Our study abroad advisor will reach out within 24 hours to guide you.',
    subject: 'Study Visa Application',
    serviceType: 'study_visa',
  },
  work_visa: {
    title: '💼 Apply for Work Visa',
    sub: 'Start your international career journey',
    btnText: 'Submit Application',
    destLabel: 'Target Country',
    dateLabel: 'Intended Start Date',
    successTitle: 'Application Received!',
    successMsg: 'Our work visa advisor will contact you within 24 hours.',
    subject: 'Work Visa Application',
    serviceType: 'work_visa',
  },
  tour: {
    title: '🌍 Book a Tour',
    sub: 'Tell us your ideal tour and dates',
    btnText: 'Request Tour Booking',
    destLabel: 'Tour / Destination',
    dateLabel: 'Preferred Travel Date',
    successTitle: 'Tour Request Sent!',
    successMsg: 'Our travel team will confirm your booking within 24 hours.',
    subject: 'Tour Booking Request',
    serviceType: 'tours',
  },
};

function openBookingModal(type, prefillDest) {
  const cfg = GBM_CONFIG[type] || GBM_CONFIG['tourist_visa'];
  document.getElementById('gbmTitle').textContent     = cfg.title;
  document.getElementById('gbmSub').textContent       = cfg.sub;
  document.getElementById('gbmBtnText').textContent   = cfg.btnText;
  document.getElementById('gbmDestLabel').textContent = cfg.destLabel;
  document.getElementById('gbmDateLabel').textContent = cfg.dateLabel;
  document.getElementById('gbmServiceType').value     = type;
  if (prefillDest) document.getElementById('gbmDest').value = prefillDest;

  // Reset form
  document.getElementById('gbmForm').reset();
  document.getElementById('gbmServiceType').value = type;
  if (prefillDest) document.getElementById('gbmDest').value = prefillDest;
  document.getElementById('gbmSuccess').style.display = 'none';
  document.getElementById('gbmForm').style.display    = 'block';
  document.getElementById('gbmError').style.display   = 'none';
  const btn = document.getElementById('gbmSubmitBtn');
  btn.disabled = false;
  btn.innerHTML = `<i class="fas fa-paper-plane"></i> <span>${cfg.btnText}</span>`;

  // Show overlay
  const overlay = document.getElementById('gbmOverlay');
  overlay.style.display = 'flex';
  document.body.style.overflow = 'hidden';
  // Animate in
  requestAnimationFrame(() => overlay.style.opacity = '1');
}

function closeBookingModal() {
  const overlay = document.getElementById('gbmOverlay');
  if (overlay) {
    overlay.style.display = 'none';
    document.body.style.overflow = '';
  }
}

async function submitBookingModal(e) {
  e.preventDefault();
  const type     = document.getElementById('gbmServiceType').value;
  const cfg      = GBM_CONFIG[type] || GBM_CONFIG['tourist_visa'];
  const errEl    = document.getElementById('gbmError');
  const btn      = document.getElementById('gbmSubmitBtn');
  errEl.style.display = 'none';

  const first = document.getElementById('gbmFirst').value.trim();
  const last  = document.getElementById('gbmLast').value.trim();
  const email = document.getElementById('gbmEmail').value.trim();
  const phone = document.getElementById('gbmPhone').value.trim();
  const dest  = document.getElementById('gbmDest').value.trim();
  const date  = document.getElementById('gbmDate').value;
  const notes = document.getElementById('gbmNotes').value.trim();

  if (!first || !last || !email) {
    errEl.textContent = 'Please fill in your name and email address.';
    errEl.style.display = 'block';
    return;
  }

  btn.disabled = true;
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting…';

  const message = [
    `Service: ${cfg.subject}`,
    dest  ? `Destination: ${dest}`  : '',
    date  ? `Travel Date: ${date}`  : '',
    notes ? `Notes: ${notes}`       : '',
  ].filter(Boolean).join('\n');

  const body = {
    name:        `${first} ${last}`,
    email,
    phone:       phone || null,
    subject:     cfg.subject,
    message,
    serviceType: cfg.serviceType,
    destination: dest || null,
  };

  try {
    const res  = await fetch('http://localhost:5000/api/contact', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(body),
    });
    const data = await res.json();

    if (res.ok && data.success) {
      document.getElementById('gbmForm').style.display    = 'none';
      document.getElementById('gbmSuccess').style.display = 'block';
      document.getElementById('gbmSuccessTitle').textContent = cfg.successTitle;
      document.getElementById('gbmSuccessMsg').textContent   = cfg.successMsg;
    } else {
      errEl.textContent = data.message || 'Submission failed. Please try again.';
      errEl.style.display = 'block';
      btn.disabled = false;
      btn.innerHTML = `<i class="fas fa-paper-plane"></i> <span>${cfg.btnText}</span>`;
    }
  } catch {
    errEl.textContent = 'Connection error. Please try again or use WhatsApp.';
    errEl.style.display = 'block';
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-paper-plane"></i> <span>${cfg.btnText}</span>`;
  }
}
