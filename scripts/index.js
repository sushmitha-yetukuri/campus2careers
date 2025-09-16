// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing...');
    // Initialize all functionality
    initNavbar();
    initParticles();
    initScrollEffects();
    initAccessibility();
    initSmoothScrolling();
    initCompanyLogos();
    
});

// Navbar Functionality
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only prevent default for anchor links on the same page
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 70; // Account for fixed navbar
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
            // For external links (like /templates/companies.html), let the default behavior occur
        });
    });
}

// Particle Background System
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    const particleCount = 50;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random properties
    const size = Math.random() * 4 + 2; // 2-6px
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const duration = Math.random() * 4 + 4; // 4-8s
    const delay = Math.random() * 2; // 0-2s delay
    
    // Apply styles
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';
    
    // Add pulsing animation
    particle.style.animation += ', pulse ' + (duration * 0.5) + 's ease-in-out infinite';
    
    container.appendChild(particle);
    
    // Remove and recreate particle after animation
    setTimeout(() => {
        if (particle.parentNode) {
            particle.remove();
            createParticle(container);
        }
    }, (duration + delay) * 1000);
}

// Scroll Effects and Animations
function initScrollEffects() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.stat-card, .company-strip-container, .additional-stats, .features-section, .achievements-section, .cta-section');
    animateElements.forEach(el => observer.observe(el));

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const particles = document.querySelector('.particles');
        
        if (hero && particles) {
            particles.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
}



// Company Logo Hover Effects + Click-through to company pages
function initCompanyLogos() {
    const companyLogos = document.querySelectorAll('.company-logo');

    // Determine correct base prefix depending on where the page is served from
    // If we're on /templates/index.html (or any /templates/* page), paths can be used as-is.
    // If we're on the root /index.html, we need to prefix with 'templates/'.
    const currentPath = window.location.pathname.replace(/\\/g, '/');
    const isTemplates = currentPath.includes('/templates/');
    const basePrefix = isTemplates ? '' : 'templates/';

    // Map company identifiers to their respective company page URLs (relative to /templates/)
    const companyPageMap = {
        // Use lowercase keys for robust matching
        'deloitte': 'company_pages/delloite.html', // note: file is spelled "delloite.html" in project
        'accenture': 'company_pages/accenture.html',
        'tcs': 'company_pages/tcs.html',
        'hcl tech': 'company_pages/hcl.html',
        'hcl': 'company_pages/hcl.html',
        'capgemini': 'company_pages/capgemini.html',
        'tech mahindra': 'company_pages/tech_mahindra.html',
        'cognizant': 'company_pages/cognizant.html'
    };

    const navigateToCompany = (logoEl) => {
        // Prefer span text, fallback to img alt
        const nameText = (logoEl.querySelector('span')?.textContent || logoEl.querySelector('img')?.alt || '').trim().toLowerCase();
        // Normalize whitespace
        const normalized = nameText.replace(/\s+/g, ' ');
        const relativeTarget = companyPageMap[normalized];
        if (relativeTarget) {
            window.location.href = basePrefix + relativeTarget;
        } else {
            // Try fuzzy match by looking for a key contained within text
            const key = Object.keys(companyPageMap).find(k => normalized.includes(k));
            if (key) {
                window.location.href = basePrefix + companyPageMap[key];
            } else {
                console.warn('No company page mapping found for:', nameText);
            }
        }
    };

    companyLogos.forEach(logo => {
        // Hover glow
        logo.addEventListener('mouseenter', function() {
            this.style.filter = 'drop-shadow(0 10px 20px rgba(33, 150, 243, 0.4))';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.filter = '';
        });

        // Click to navigate
        logo.addEventListener('click', function() {
            navigateToCompany(this);
        });

        // Make focusable and keyboard accessible
        logo.setAttribute('tabindex', '0');
        logo.setAttribute('role', 'link');
        logo.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                navigateToCompany(this);
            }
        });
    });
}

// Stat Cards Interactive Effects
function initStatCards() {
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add subtle animation to other cards
            statCards.forEach(otherCard => {
                if (otherCard !== this) {
                    otherCard.style.transform = 'scale(0.95)';
                    otherCard.style.opacity = '0.7';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset all cards
            statCards.forEach(otherCard => {
                otherCard.style.transform = '';
                otherCard.style.opacity = '';
            });
        });
    });
}

// Accessibility Features
function initAccessibility() {
    // Keyboard navigation for stat cards
    const statCards = document.querySelectorAll('.stat-card');
    
    statCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', 'View placement statistics details');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.querySelector('.card-inner').style.transform = 'rotateY(180deg)';
                
                setTimeout(() => {
                    this.querySelector('.card-inner').style.transform = '';
                }, 3000);
            }
        });
    });

    // Reduce motion for users who prefer it
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.documentElement.style.setProperty('--animation-duration', '0.01s');
    }

    // High contrast mode detection
    if (window.matchMedia('(prefers-contrast: high)').matches) {
        document.body.classList.add('high-contrast');
    }
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Resize handler for responsive particles
window.addEventListener('resize', debounce(() => {
    // Recreate particles on resize for better distribution
    const particlesContainer = document.getElementById('particles');
    if (particlesContainer) {
        particlesContainer.innerHTML = '';
        initParticles();
    }
}, 250));

// Performance optimization: Pause animations when tab is not visible
document.addEventListener('visibilitychange', function() {
    const companyLogos = document.querySelector('.company-logos');
    const companyStrip = document.querySelector('.company-strip');
    const particles = document.querySelectorAll('.particle');
    
    if (document.hidden) {
        // Pause animations
        if (companyLogos) {
            companyLogos.style.animationPlayState = 'paused';
        }
        particles.forEach(particle => {
            particle.style.animationPlayState = 'paused';
        });
    } else {
        // Resume animations only if not being controlled by user
        if (companyLogos) {
            companyLogos.style.animationPlayState = 'running';
        }
        particles.forEach(particle => {
            particle.style.animationPlayState = 'running';
        });
    }
});

// Initialize company logos and stat cards after DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        initCompanyLogos();
        initStatCards();
        initFeatureCards();
        initCTAButtons();
        initCounterAnimations();
    }, 1000); // Wait for initial animations to complete
});

// Error handling for missing elements
function safeQuerySelector(selector) {
    const element = document.querySelector(selector);
    if (!element) {
        console.warn(`Element with selector "${selector}" not found`);
    }
    return element;
}

// Feature Cards Interactive Effects
function initFeatureCards() {
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add stagger effect to other cards
            featureCards.forEach((otherCard, index) => {
                if (otherCard !== this) {
                    setTimeout(() => {
                        otherCard.style.transform = 'scale(0.98)';
                        otherCard.style.opacity = '0.8';
                    }, index * 50);
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset all cards
            featureCards.forEach((otherCard, index) => {
                setTimeout(() => {
                    otherCard.style.transform = '';
                    otherCard.style.opacity = '';
                }, index * 30);
            });
        });
    });
}

// CTA Buttons Functionality
function initCTAButtons() {
    const ctaButtons = document.querySelectorAll('.cta-btn');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
        
        // Add keyboard support
        button.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Counter Animations for Statistics
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-value');
    
    const animateCounter = (counter) => {
        const target = counter.textContent;
        const isPercentage = target.includes('%');
        const isCurrency = target.includes('₹');
        const isRating = target.includes('/');
        
        let numericValue = parseFloat(target.replace(/[^\d.]/g, ''));
        let current = 0;
        const increment = numericValue / 50; // 50 steps
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
                current = numericValue;
                clearInterval(timer);
            }
            
            let displayValue = Math.floor(current);
            if (isRating) {
                displayValue = (current).toFixed(1) + '/5';
            } else if (isCurrency) {
                if (numericValue >= 100000) {
                    displayValue = '₹' + (current / 100000).toFixed(1) + 'L';
                } else {
                    displayValue = '₹' + displayValue;
                }
            } else if (isPercentage) {
                displayValue = displayValue + '%';
            } else if (numericValue >= 1000) {
                displayValue = displayValue + '+';
            }
            
            counter.textContent = displayValue;
        }, 50);
    };
    
    // Use Intersection Observer to trigger animations
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Achievement Items Animation
function initAchievements() {
    const achievementItems = document.querySelectorAll('.achievement-item');
    
    achievementItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-50px)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.6s ease';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, index * 200);
    });
}

// Smooth reveal animations for sections
function initSectionAnimations() {
    const sections = document.querySelectorAll('.additional-stats, .features-section, .achievements-section, .cta-section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Special handling for achievements
                if (entry.target.classList.contains('achievements-section')) {
                    setTimeout(() => {
                        initAchievements();
                    }, 500);
                }
            }
        });
    }, { threshold: 0.2 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Enhanced scroll effects
function initEnhancedScrollEffects() {
    let ticking = false;
    
    function updateScrollEffects() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        // Parallax for particles
        const particles = document.querySelector('.particles');
        if (particles) {
            particles.style.transform = `translateY(${rate}px)`;
        }
        
        // Update navbar opacity based on scroll
        const navbar = document.getElementById('navbar');
        if (navbar) {
            const opacity = Math.min(scrolled / 100, 1);
            navbar.style.background = `rgba(255, 255, 255, ${0.95 + opacity * 0.05})`;
        }
        
        ticking = false;
    }
    
    function requestTick() {
        if (!ticking) {
            requestAnimationFrame(updateScrollEffects);
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', requestTick);
}

// Enhanced Smooth Scrolling for entire page
function initSmoothScrolling() {
    // Enhanced smooth scrolling for trackpad and mouse wheel
    let isScrolling = false;
    let scrollTimeout;
    
    // Scroll progress indicator
    const scrollProgress = document.getElementById('scroll-progress');
    
    // Update scroll progress
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }
    }
    
    // Smooth scrolling with momentum
    function smoothScroll(e) {
        // Don't interfere with company strip scrolling
        if (e.target.closest('.company-strip')) {
            return;
        }
        
        // Detect if it's a trackpad gesture (smaller deltaY values, more frequent events)
        const isTrackpad = Math.abs(e.deltaY) < 50 && e.deltaMode === 0;
        
        if (isTrackpad) {
            // For trackpad, use native smooth scrolling
            if (!isScrolling) {
                document.documentElement.style.scrollBehavior = 'smooth';
                isScrolling = true;
            }
            
            // Clear existing timeout
            clearTimeout(scrollTimeout);
            
            // Reset scroll behavior after scrolling stops
            scrollTimeout = setTimeout(() => {
                isScrolling = false;
                document.documentElement.style.scrollBehavior = 'auto';
            }, 150);
        }
        
        // Update scroll progress
        requestAnimationFrame(updateScrollProgress);
    }
    
    // Add wheel event listener for smooth scrolling
    window.addEventListener('wheel', smoothScroll, { passive: true });
    
    // Update scroll progress on regular scroll
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    
    // Enhanced smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Smooth scrolling for keyboard navigation
    document.addEventListener('keydown', function(e) {
        const scrollAmount = window.innerHeight * 0.8;
        
        switch(e.key) {
            case 'PageDown':
                e.preventDefault();
                window.scrollTo({
                    top: window.pageYOffset + scrollAmount,
                    behavior: 'smooth'
                });
                break;
            case 'PageUp':
                e.preventDefault();
                window.scrollTo({
                    top: window.pageYOffset - scrollAmount,
                    behavior: 'smooth'
                });
                break;
            case 'Home':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                }
                break;
            case 'End':
                if (e.ctrlKey) {
                    e.preventDefault();
                    window.scrollTo({
                        top: document.body.scrollHeight,
                        behavior: 'smooth'
                    });
                }
                break;
        }
    });
}

// Loading animation
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    const heroTitle = document.querySelector('.hero-title');
    const companyStrip = document.querySelector('.company-strip-container');
    const statsContainer = document.querySelector('.stats-container');
    
    if (heroTitle) heroTitle.style.animationPlayState = 'running';
    if (companyStrip) companyStrip.style.animationPlayState = 'running';
    if (statsContainer) statsContainer.style.animationPlayState = 'running';
    
    // Initialize additional animations
    setTimeout(() => {
        initSectionAnimations();
        initEnhancedScrollEffects();
    }, 1000);
});