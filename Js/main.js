// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  
  // ==================== DARK MODE TOGGLE (BOOTSTRAP 5) ====================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Check for saved theme preference or system preference
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Apply initial theme
  if (savedTheme === 'dark' || (!savedTheme && systemPrefersDark)) {
    document.documentElement.setAttribute('data-bs-theme', 'dark');
    if (themeIcon) {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    }
  } else {
    document.documentElement.setAttribute('data-bs-theme', 'light');
    if (themeIcon) {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }
  
  // Toggle theme on button click
  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      const currentTheme = document.documentElement.getAttribute('data-bs-theme');
      if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-bs-theme', 'light');
        localStorage.setItem('theme', 'light');
        if (themeIcon) {
          themeIcon.classList.remove('fa-sun');
          themeIcon.classList.add('fa-moon');
        }
      } else {
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if (themeIcon) {
          themeIcon.classList.remove('fa-moon');
          themeIcon.classList.add('fa-sun');
        }
      }
    });
  }
  
  // ==================== CLOSE MOBILE MENU ON LINK CLICK ====================
  const navLinksList = document.querySelectorAll('.nav-link-custom');
  const navbarCollapse = document.getElementById('navbarContent');
  
  if (navbarCollapse) {
    navLinksList.forEach(function(link) {
      link.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
          // If Bootstrap JS is loaded, we can use the native way to hide
          if (typeof bootstrap !== 'undefined') {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) {
              bsCollapse.hide();
            }
          }
        }
      });
    });
  }
  
  // ==================== ACTIVE NAV LINK HIGHLIGHTING ====================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link-custom');
  
  function updateActiveNav() {
    let current = '';
    const scrollPosition = window.scrollY;
    
    sections.forEach(function(section) {
      const sectionTop = section.offsetTop - 120;
      const sectionBottom = sectionTop + section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
        current = section.getAttribute('id');
      }
    });
    
    navLinks.forEach(function(link) {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  
  window.addEventListener('scroll', updateActiveNav);
  window.addEventListener('load', updateActiveNav);
  
  // ==================== SKILL PROGRESS BARS ANIMATION ====================
  const progressFills = document.querySelectorAll('.progress-fill');
  
  function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    return rect.top <= windowHeight - 100 && rect.bottom >= 0;
  }
  
  function animateProgressBars() {
    progressFills.forEach(function(bar) {
      if ((isElementInViewport(bar) && bar.style.width === '0px') || bar.style.width === '0%' || !bar.style.width) {
        const width = bar.getAttribute('data-width');
        if (width) {
          bar.style.width = width + '%';
        }
      }
    });
  }
  
  // Set initial width to 0 is already handled inline in HTML
  
  window.addEventListener('scroll', animateProgressBars);
  window.addEventListener('load', function() {
    setTimeout(animateProgressBars, 300);
  });
  
  // ==================== CONTACT FORM HANDLING ====================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      
      // Basic validation
      if (!name || !email) {
        showFormStatus('❌ Please fill in your name and email.', 'error');
        return;
      }
      
      if (!email.includes('@') || !email.includes('.')) {
        showFormStatus('❌ Please enter a valid email address.', 'error');
        return;
      }
      
      // Simulate form submission (demo)
      showFormStatus('✅ Message sent successfully! I\'ll get back to you soon.', 'success');
      
      // Reset form
      contactForm.reset();
      
      // Clear status after 4 seconds
      setTimeout(function() {
        if (formStatus) {
          formStatus.classList.add('d-none');
          formStatus.classList.remove('bg-danger-subtle', 'text-danger', 'bg-success-subtle', 'text-success');
        }
      }, 4000);
    });
  }
  
  function showFormStatus(message, type) {
    if (formStatus) {
      formStatus.textContent = message;
      formStatus.classList.remove('d-none', 'bg-danger-subtle', 'text-danger', 'bg-success-subtle', 'text-success');
      
      if (type === 'error') {
        formStatus.classList.add('bg-danger-subtle', 'text-danger');
      } else {
        formStatus.classList.add('bg-success-subtle', 'text-success');
      }
      
      // Auto hide after 3 seconds for errors
      if (type === 'error') {
        setTimeout(function() {
          formStatus.classList.add('d-none');
          formStatus.classList.remove('bg-danger-subtle', 'text-danger');
        }, 3000);
      }
    }
  }
  
  // ==================== SCROLL REVEAL EFFECT ON PROJECT CARDS ====================
  const projectCards = document.querySelectorAll('.project-card');
  
  function checkCardVisibility() {
    projectCards.forEach(function(card) {
      if (isElementInViewport(card)) {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }
    });
  }
  
  // Set initial state for cards
  projectCards.forEach(function(card) {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  });
  
  window.addEventListener('scroll', checkCardVisibility);
  window.addEventListener('load', checkCardVisibility);
  
  // Small delay to trigger initial card visibility
  setTimeout(checkCardVisibility, 100);
  
  // ==================== PROJECT MODAL WITH BOOTSTRAP 5 ====================
  const projects = document.querySelectorAll('.project-card');
  let bsProjectModal = null;
  
  if (typeof bootstrap !== 'undefined') {
    bsProjectModal = new bootstrap.Modal(document.getElementById('projectModal'));
  }
  
  projects.forEach(project => {
    project.addEventListener('click', (e) => {
      // Don't open modal if clicking on links
      if (e.target.closest('.project-link')) return;
      
      // Get project data
      const title = project.querySelector('.project-title')?.textContent || 'Project';
      const description = project.querySelector('.project-description')?.textContent || 'No description available';
      const techs = Array.from(project.querySelectorAll('.project-techs .badge')).map(t => t.textContent);
      const tags = Array.from(project.querySelectorAll('.card-body > .d-flex .badge')).map(t => t.textContent);
      
      // Get GitHub and Demo links
      const githubLink = project.querySelector('.project-link:first-child')?.getAttribute('href') || '#';
      const demoLink = project.querySelector('.project-link:last-child')?.getAttribute('href') || '#';
      
      const modalContent = document.getElementById('modal-content');
      
      if (modalContent && bsProjectModal) {
        modalContent.innerHTML = `
          <div>
            <h2 class="h3 fw-bold mb-3 text-body-emphasis">${title}</h2>
            <div class="d-flex flex-wrap gap-2 mb-4">
              ${tags.map(tag => `<span class="badge bg-secondary-subtle text-secondary rounded-pill px-2 py-1">${tag}</span>`).join('')}
            </div>
            <p class="text-body-secondary mb-5 lh-lg">${description}</p>
            
            <div class="mb-5">
              <h3 class="h6 fw-bold mb-3 text-body-emphasis d-flex align-items-center gap-2">
                <i class="fas fa-code text-primary"></i> Technologies Used:
              </h3>
              <div class="d-flex flex-wrap gap-2">
                ${techs.map(tech => `<span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 rounded-pill fw-medium">${tech}</span>`).join('')}
              </div>
            </div>
            
            <div class="d-flex gap-3 pt-4 border-top">
              ${githubLink !== '#' ? `<a href="${githubLink}" target="_blank" class="btn btn-primary btn-custom flex-grow-1 fw-medium rounded-pill py-2 d-inline-flex align-items-center justify-content-center gap-2">
                <i class="fab fa-github"></i> View on GitHub
              </a>` : ''}
              ${demoLink !== '#' ? `<a href="${demoLink}" target="_blank" class="btn btn-outline-primary btn-custom-outline flex-grow-1 fw-medium rounded-pill py-2 d-inline-flex align-items-center justify-content-center gap-2">
                <i class="fas fa-external-link-alt"></i> Live Demo
              </a>` : ''}
            </div>
          </div>
        `;
        
        bsProjectModal.show();
      }
    });
  });
  
  // ==================== COPY EMAIL TO CLIPBOARD ====================
  const emailCard = document.querySelector('.contact-card:first-child');
  if (emailCard) {
    emailCard.addEventListener('click', async () => {
      const email = emailCard.querySelector('.contact-value')?.textContent;
      if (email) {
        try {
          await navigator.clipboard.writeText(email);
          showFormStatus('📧 Email copied to clipboard!', 'success');
          
          // Add visual feedback
          emailCard.style.transform = 'scale(0.95)';
          setTimeout(() => {
            emailCard.style.transform = 'scale(1)';
          }, 200);
        } catch (err) {
          showFormStatus('❌ Failed to copy email', 'error');
        }
      }
    });
  }
});