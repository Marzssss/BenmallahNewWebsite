/**
 * Ben Mallah Website - 2026 Professional Edition
 * JavaScript Functionality
 */

(function() {
  'use strict';

  // ==========================================
  // MOBILE NAVIGATION
  // ==========================================
  const navToggle = document.getElementById('navToggle');
  const navMobile = document.getElementById('navMobile');
  const header = document.getElementById('header');
  
  if (navToggle && navMobile) {
    navToggle.addEventListener('click', () => {
      navMobile.classList.toggle('active');
      document.body.style.overflow = navMobile.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close mobile nav when clicking a link
    navMobile.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMobile.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ==========================================
  // HEADER SCROLL BEHAVIOR
  // ==========================================
  let lastScrollY = window.scrollY;
  
  window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;
    
    // Add/remove scrolled class for styling
    if (currentScrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    lastScrollY = currentScrollY;
  }, { passive: true });

  // ==========================================
  // SMOOTH SCROLL FOR ANCHOR LINKS
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const headerHeight = header.offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });

  // ==========================================
  // FAQ ACCORDION
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
      // Close other items
      faqItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
        }
      });
      
      // Toggle current item
      item.classList.toggle('active');
    });
  });

  // ==========================================
  // SCROLL-TRIGGERED ANIMATIONS
  // ==========================================
  const animatedElements = document.querySelectorAll('[data-animate]');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -100px 0px',
    threshold: 0.1
  };
  
  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  animatedElements.forEach(element => {
    animationObserver.observe(element);
  });

  // ==========================================
  // CONTACT FORM HANDLING
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form data
      const formData = new FormData(this);
      const data = Object.fromEntries(formData.entries());
      
      // Simple validation
      if (!data.name || !data.email || !data.message) {
        alert('Please fill in all required fields.');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        alert('Please enter a valid email address.');
        return;
      }
      
      // In a real implementation, you would send this to a server
      // For now, we'll just show a success message
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }

  // ==========================================
  // PRICING CARD HOVER EFFECTS (Touch Devices)
  // ==========================================
  const pricingCards = document.querySelectorAll('.pricing-card');
  
  pricingCards.forEach(card => {
    card.addEventListener('touchstart', () => {
      card.classList.add('touch-hover');
    }, { passive: true });
    
    card.addEventListener('touchend', () => {
      setTimeout(() => {
        card.classList.remove('touch-hover');
      }, 300);
    }, { passive: true });
  });

  // ==========================================
  // LAZY LOADING FOR VIDEO IFRAME
  // ==========================================
  const videoFrame = document.querySelector('.video-frame-screen iframe');
  
  if (videoFrame) {
    // Store the src and set it only when in viewport
    const videoSrc = videoFrame.getAttribute('src');
    
    if ('IntersectionObserver' in window) {
      const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (!videoFrame.getAttribute('src')) {
              videoFrame.setAttribute('src', videoSrc);
            }
            videoObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '200px' });
      
      // Only lazy load if src is already set (skip for first load)
      // videoObserver.observe(videoFrame);
    }
  }

  // ==========================================
  // CONSOLE BRANDING
  // ==========================================
  console.log('%c Ben Mallah Official Website ', 'background: #c9a227; color: #0a0a0a; font-size: 14px; font-weight: bold; padding: 10px;');
  console.log('%c 2026 Professional Edition ', 'background: #0a0a0a; color: #c9a227; font-size: 12px; padding: 5px;');

})();
