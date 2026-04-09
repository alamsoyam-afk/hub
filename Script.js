// Community Wellbeing Hub — main.js
// Hamburger menu toggle
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('main-nav');
 
if (hamburger && nav) {
  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = nav.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close nav on link click (mobile)
  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) {
      nav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    }
  });
}
 
// Booking form submission
const bookingForm = document.getElementById('booking-form');
if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    // Basic validation
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const event = document.getElementById('event-select');
    let valid = true;
    [name, email, event].forEach(field => {
      if (field && !field.value.trim()) {
        field.style.borderColor = '#e57373';
        valid = false;
      } else if (field) {
        field.style.borderColor = '';
      }
    });
    if (!valid) return;
    // Show success
    bookingForm.style.display = 'none';
    const success = document.getElementById('booking-success');
    if (success) { success.classList.add('show'); }
  });
}
 
// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    contactForm.style.display = 'none';
    const success = document.getElementById('contact-success');
    if (success) { success.classList.add('show'); }
  });
}
 
// Active nav link highlight
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.main-nav a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  } else {
    a.classList.remove('active');
  }
});

// ====== GLOBAL THEME SWITCHER (All Pages) ======
// Load saved theme from localStorage
const savedTheme = localStorage.getItem('communityHubTheme') || 'light';
if (savedTheme === 'warm') {
  document.documentElement.setAttribute('data-theme', 'warm');
}

// Theme switcher button - Click to open/close dropdown
const themeToggleBtn = document.querySelector('.theme-toggle-btn');
const themeDropdown = document.querySelector('.theme-dropdown');

if (themeToggleBtn && themeDropdown) {
  themeToggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    themeDropdown.classList.toggle('active');
  });

  // Close dropdown when clicking outside
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.theme-switcher-wrapper')) {
      themeDropdown.classList.remove('active');
    }
  });

  // Handle theme selection
  const themeOptions = document.querySelectorAll('.theme-option-btn');
  themeOptions.forEach(option => {
    const theme = option.getAttribute('data-theme');
    
    // Set active state on load
    if ((theme === 'light' && savedTheme === 'light') || 
        (theme === 'warm' && savedTheme === 'warm')) {
      option.classList.add('active');
    }

    // Handle click
    option.addEventListener('click', () => {
      // Remove attribute for light (default)
      if (theme === 'light') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', theme);
      }
      
      // Save to localStorage
      localStorage.setItem('communityHubTheme', theme);
      
      // Update active states
      themeOptions.forEach(opt => opt.classList.remove('active'));
      option.classList.add('active');
      
      // Close dropdown
      themeDropdown.classList.remove('active');
    });
  });
}

// ====== LAYOUT SWITCHER (Services Page Only) ======
const layoutButtons = document.querySelectorAll('.layout-btn');
const themeButtonsInline = document.querySelectorAll('.theme-btn-inline');
const accordionHeaders = document.querySelectorAll('.accordion-header');
const sidebarNavButtons = document.querySelectorAll('.sidebar-nav-btn');

// Load saved layout preference
const savedLayout = localStorage.getItem('communityHubLayout') || 'cards';
document.documentElement.setAttribute('data-layout', savedLayout);

// Update active layout button on page load
layoutButtons.forEach(btn => {
  if (btn.getAttribute('data-layout') === savedLayout) {
    btn.classList.add('active');
  }
  
  // Handle layout button clicks
  btn.addEventListener('click', (e) => {
    const layout = e.target.getAttribute('data-layout');
    document.documentElement.setAttribute('data-layout', layout);
    localStorage.setItem('communityHubLayout', layout);
    
    // Update button states
    layoutButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
  });
});

// Theme switcher in layout bar (inline)
themeButtonsInline.forEach(btn => {
  const btnTheme = btn.getAttribute('data-theme');
  
  // Set active on load
  if ((btnTheme === 'light' && savedTheme === 'light') ||
      (btnTheme === 'warm' && savedTheme === 'warm')) {
    btn.classList.add('active');
  }

  btn.addEventListener('click', (e) => {
    const theme = e.target.getAttribute('data-theme');
    
    if (theme === 'light') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', theme);
    }
    
    localStorage.setItem('communityHubTheme', theme);
    
    // Update button states
    themeButtonsInline.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
  });
});

// Accordion functionality
accordionHeaders.forEach(header => {
  header.addEventListener('click', (e) => {
    const content = header.nextElementSibling;
    const wasOpen = content.classList.contains('open');
    
    // Close all other accordions
    document.querySelectorAll('.accordion-content').forEach(el => {
      el.classList.remove('open');
    });
    document.querySelectorAll('.accordion-header').forEach(el => {
      el.classList.remove('active');
    });
    
    // Open this one if it wasn't open
    if (!wasOpen) {
      content.classList.add('open');
      header.classList.add('active');
    }
  });
});

// Sidebar navigation
sidebarNavButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const service = e.target.getAttribute('data-service');
    
    // Update active button
    sidebarNavButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    
    // Show active service
    document.querySelectorAll('.sidebar-service').forEach(el => {
      el.classList.remove('active');
    });
    const activeService = document.querySelector(`.sidebar-service[data-service="${service}"]`);
    if (activeService) {
      activeService.classList.add('active');
    }
  });
});
 