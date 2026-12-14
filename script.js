// Firebase Initialization
const firebaseConfig = {
  apiKey: "AIzaSyCGaMZ4VVfjT6HvjW5SI7MMs0qYF7Of9Kc",
  authDomain: "abc-app-1a48d.firebaseapp.com",
  projectId: "abc-app-1a48d",
  storageBucket: "abc-app-1a48d.firebasestorage.app",
  messagingSenderId: "534572715675",
  appId: "1:534572715675:web:d8923b5e1702befc12c03e",
  measurementId: "G-KL8ZJ4MLXK"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const analytics = firebase.analytics();

// Mobile Navigation Menu Toggle
function showMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.style.right = "0";
}

function hideMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.style.right = "-200px";
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    
    for (const link of navLinks) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip external links
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    // Scroll to the element
                    window.scrollTo({
                        top: targetElement.offsetTop - 70, // Offset for fixed header
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu if open
                    hideMenu();
                }
            }
        });
    }
});

// Sticky Header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 0);
});

// Animation on scroll
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.feature-card, .workflow-step, .innovation-card, .screenshot-card');
    
    for (const element of elements) {
        const position = element.getBoundingClientRect();
        
        // Check if element is in viewport
        if (position.top < window.innerHeight && position.bottom >= 0) {
            element.classList.add('animate');
        }
    }
});

// Form validation for contact form
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        let isValid = true;
        
        // Simple validation
        if (nameInput.value.trim() === '') {
            showError(nameInput, 'Name is required');
            isValid = false;
        } else {
            removeError(nameInput);
        }
        
        if (emailInput.value.trim() === '') {
            showError(emailInput, 'Email is required');
            isValid = false;
        } else if (!isValidEmail(emailInput.value)) {
            showError(emailInput, 'Please enter a valid email');
            isValid = false;
        } else {
            removeError(emailInput);
        }
        
        if (messageInput.value.trim() === '') {
            showError(messageInput, 'Message is required');
            isValid = false;
        } else {
            removeError(messageInput);
        }
        
        if (isValid) {
            // Show success message
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.textContent = 'Thank you! Your message has been sent.';
            
            contactForm.innerHTML = '';
            contactForm.appendChild(successMessage);
        }
    });
}

// Helper functions for form validation
function showError(input, message) {
    const formControl = input.parentElement;
    const errorMessage = formControl.querySelector('.error-message') || document.createElement('div');
    
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    
    if (!formControl.querySelector('.error-message')) {
        formControl.appendChild(errorMessage);
    }
    
    formControl.className = 'form-control error';
}

function removeError(input) {
    const formControl = input.parentElement;
    const errorMessage = formControl.querySelector('.error-message');
    
    if (errorMessage) {
        formControl.removeChild(errorMessage);
    }
    
    formControl.className = 'form-control';
}

function isValidEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}

// Counter animation for statistics
const counters = document.querySelectorAll('.counter');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function animateCounter(counter) {
    const target = Number(counter.getAttribute('data-target')) || 0;

    if (prefersReducedMotion) {
        counter.textContent = target.toLocaleString();
        return;
    }

    const duration = 1600;
    const start = performance.now();

    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased).toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(tick);
        } else {
            counter.textContent = target.toLocaleString();
        }
    }

    requestAnimationFrame(tick);
}

function startCounters() {
    counters.forEach(animateCounter);
}

// Start counters when they come into view
const statisticsSection = document.querySelector('.statistics');

if (counters.length && ('IntersectionObserver' in window) && statisticsSection) {
    const counterObserver = new IntersectionObserver(function(entries, obs) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                startCounters();
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counterObserver.observe(statisticsSection);
} else if (counters.length) {
    startCounters();
}

// Testimonial Slider
let slideIndex = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');

function showSlides() {
    if (!testimonialCards.length) return;
    
    for (let i = 0; i < testimonialCards.length; i++) {
        testimonialCards[i].style.display = "none";
    }
    
    slideIndex++;
    if (slideIndex > testimonialCards.length) {
        slideIndex = 1;
    }
    
    testimonialCards[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 6000); // Change slide every 6 seconds
}

// Initialize testimonial slider if present
if (testimonialCards.length) {
    showSlides();
}

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('navLinks');

if (mobileMenuToggle && navLinks) {
    const toggleMenu = function() {
        navLinks.classList.toggle('active');
        const isActive = navLinks.classList.contains('active');
        mobileMenuToggle.classList.toggle('active', isActive);
        mobileMenuToggle.setAttribute('aria-expanded', String(isActive));

        // Animate the spans
        const spans = mobileMenuToggle.querySelectorAll('span');
        if (isActive) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    };

    mobileMenuToggle.addEventListener('click', toggleMenu);
    mobileMenuToggle.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleMenu();
        }
    });
}

// Cookie Consent Banner
const cookieConsent = document.getElementById('cookie-consent');
const acceptCookies = document.getElementById('accept-cookies');

if (cookieConsent && acceptCookies) {
  // Check if user has already accepted
  if (localStorage.getItem('cookieAccepted') !== 'true') {
    cookieConsent.style.display = 'block';
  }

  acceptCookies.addEventListener('click', function() {
    localStorage.setItem('cookieAccepted', 'true');
    cookieConsent.style.display = 'none';
  });
}

// Dark mode toggle
const darkModeToggle = document.createElement('div');
darkModeToggle.className = 'dark-mode-toggle';
darkModeToggle.setAttribute('role', 'button');
darkModeToggle.setAttribute('tabindex', '0');
darkModeToggle.setAttribute('aria-label', 'Toggle dark mode');
darkModeToggle.innerHTML = '<i class="fas fa-moon" aria-hidden="true"></i>';
document.body.appendChild(darkModeToggle);

function renderDarkMode(enabled) {
  document.body.classList.toggle('dark-mode', enabled);
  darkModeToggle.innerHTML = enabled
    ? '<i class="fas fa-sun" aria-hidden="true"></i>'
    : '<i class="fas fa-moon" aria-hidden="true"></i>';
  darkModeToggle.setAttribute('aria-pressed', String(enabled));
}

function applyDarkMode(enabled, persist = true) {
  renderDarkMode(enabled);
  if (persist) {
    localStorage.setItem('darkMode', enabled ? 'enabled' : 'disabled');
  }
}

function toggleDarkMode() {
  applyDarkMode(!document.body.classList.contains('dark-mode'));
}

darkModeToggle.addEventListener('click', toggleDarkMode);
darkModeToggle.addEventListener('keydown', function(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    toggleDarkMode();
  }
});

// Follow a saved preference, otherwise honor the operating system theme
const savedTheme = localStorage.getItem('darkMode');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)');

applyDarkMode(
  savedTheme ? savedTheme === 'enabled' : systemPrefersDark.matches,
  savedTheme !== null
);

if (typeof systemPrefersDark.addEventListener === 'function') {
  systemPrefersDark.addEventListener('change', function(e) {
    if (localStorage.getItem('darkMode') === null) {
      renderDarkMode(e.matches);
    }
  });
}

// FAQ Toggle Functionality
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    const faqItem = question.parentElement;
    const faqAnswer = question.nextElementSibling;

    function toggleFaq() {
        const isOpen = faqItem.classList.contains('open');

        // Close all open FAQ items
        document.querySelectorAll('.faq-item.open').forEach(openItem => {
            openItem.classList.remove('open');
            const answer = openItem.querySelector('.faq-answer');
            if (answer) answer.style.maxHeight = null;
            const questionEl = openItem.querySelector('.faq-question');
            if (questionEl) questionEl.setAttribute('aria-expanded', 'false');
        });

        // Toggle current FAQ item
        if (!isOpen) {
            faqItem.classList.add('open');
            if (faqAnswer) faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            question.setAttribute('aria-expanded', 'true');
        }
    }

    question.addEventListener('click', toggleFaq);
    question.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFaq();
        }
    });
});

// Scroll progress indicator
const scrollProgressBar = document.getElementById('scrollProgress');

if (scrollProgressBar) {
    window.addEventListener('scroll', function() {
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
        scrollProgressBar.style.width = scrolled + '%';
    }, { passive: true });
}

// Animation for architecture section
document.addEventListener('DOMContentLoaded', function() {
    // Animate architecture cards on scroll
    const archCards = document.querySelectorAll('.arch-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    archCards.forEach(card => {
        observer.observe(card);
    });
    
    // Add hover effect to workflow steps
    const workflowSteps = document.querySelectorAll('.workflow-step');
    workflowSteps.forEach(step => {
        step.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.15)';
        });
        
        step.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        });
    });

    // Screenshot Gallery Modal Functionality
    const screenshotItems = document.querySelectorAll('.screenshot-item');
    const modal = document.getElementById('screenshotModal');
    const modalImg = document.getElementById('modalImg');
    const modalCaption = document.getElementById('modalCaption');
    const closeModal = document.getElementsByClassName('close-modal')[0];
    const prevBtn = document.getElementById('prevImg');
    const nextBtn = document.getElementById('nextImg');
    let currentImageIndex = 0;

    const screenshotImages = Array.from(screenshotItems).map(item => ({
        src: item.querySelector('.screenshot-img').src,
        caption: item.querySelector('h4').textContent
    }));

    function openModal(index) {
        currentImageIndex = index;
        modal.style.display = "block";
        modalImg.src = screenshotImages[currentImageIndex].src;
        modalCaption.innerHTML = screenshotImages[currentImageIndex].caption;
        document.body.style.overflow = "hidden";
    }

    function closeModalFunc() {
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }

    function showPrevImage() {
        currentImageIndex = (currentImageIndex - 1 + screenshotImages.length) % screenshotImages.length;
        modalImg.src = screenshotImages[currentImageIndex].src;
        modalCaption.innerHTML = screenshotImages[currentImageIndex].caption;
    }

    function showNextImage() {
        currentImageIndex = (currentImageIndex + 1) % screenshotImages.length;
        modalImg.src = screenshotImages[currentImageIndex].src;
        modalCaption.innerHTML = screenshotImages[currentImageIndex].caption;
    }

    screenshotItems.forEach((item, index) => {
        item.addEventListener('click', () => openModal(index));
    });

    closeModal.addEventListener('click', closeModalFunc);
    prevBtn.addEventListener('click', showPrevImage);
    nextBtn.addEventListener('click', showNextImage);

    // Close modal on outside click
    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            closeModalFunc();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (modal.style.display === "block") {
            if (event.key === 'Escape') closeModalFunc();
            if (event.key === 'ArrowLeft') showPrevImage();
            if (event.key === 'ArrowRight') showNextImage();
        }
    });
});

// Register the offline service worker (secure contexts only)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('sw.js').catch(function() {});
  });
}
