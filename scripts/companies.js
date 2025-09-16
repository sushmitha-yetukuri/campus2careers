// Companies Page JavaScript
console.log('Companies page loaded');

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing companies page...');
    initNavbar();
    initCompanyCards();
    initFilters();
    initScrollEffects();
});

// Navbar Functionality
function initNavbar() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a nav link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });
    }

    // Scroll progress indicator
    const scrollProgress = document.getElementById('scroll-progress');
    
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        if (scrollProgress) {
            scrollProgress.style.width = scrollPercent + '%';
        }
    }

    // Navbar scroll effect and scroll progress
    window.addEventListener('scroll', function() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        updateScrollProgress();
    });
}

// Company Cards Enhancement
function initCompanyCards() {
    const companyCards = document.querySelectorAll('.company-card');
    
    companyCards.forEach((card, index) => {
        // Add entrance animation delay
        card.style.animationDelay = `${index * 0.1}s`;
        
        // Enhanced hover effects
        card.addEventListener('mouseenter', function() {
            // Add subtle animation to other cards
            companyCards.forEach(otherCard => {
                if (otherCard !== this) {
                    otherCard.style.opacity = '0.7';
                    otherCard.style.transform = 'scale(0.98)';
                }
            });
        });
        
        card.addEventListener('mouseleave', function() {
            // Reset all cards
            companyCards.forEach(otherCard => {
                otherCard.style.opacity = '';
                otherCard.style.transform = '';
            });
        });

        // Button click effects
        const buttons = card.querySelectorAll('.actions button');
        buttons.forEach(button => {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add ripple effect
                const ripple = document.createElement('span');
                ripple.classList.add('ripple');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.6)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 600ms linear';
                ripple.style.left = e.offsetX - 10 + 'px';
                ripple.style.top = e.offsetY - 10 + 'px';
                ripple.style.width = ripple.style.height = '20px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);

                // Button specific actions
                const buttonText = this.textContent.trim();
                if (buttonText === 'View More') {
                    console.log('View More clicked for:', card.querySelector('h3').textContent);
                } else if (buttonText === 'Interview Qs') {
                    console.log('Interview Questions clicked for:', card.querySelector('h3').textContent);
                } else if (buttonText === 'Stats') {
                    console.log('Stats clicked for:', card.querySelector('h3').textContent);
                }
            });
        });
    });
}

// Filter Functionality
function initFilters() {
    const searchInput = document.querySelector('.sidebar input[type="text"]');
    const selectFilters = document.querySelectorAll('.sidebar select');
    const companyCards = document.querySelectorAll('.company-card');

    // Search functionality
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            filterCompanies();
        });
    }

    // Select filter functionality
    selectFilters.forEach(select => {
        select.addEventListener('change', function() {
            filterCompanies();
        });
    });

    function filterCompanies() {
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        
        companyCards.forEach(card => {
            const companyName = card.querySelector('h3').textContent.toLowerCase();
            const companyTags = card.querySelector('.tags').textContent.toLowerCase();
            
            const matchesSearch = companyName.includes(searchTerm) || companyTags.includes(searchTerm);
            
            if (matchesSearch) {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.4s ease';
            } else {
                card.style.display = 'none';
            }
        });
    }
}

// Scroll Effects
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
    const animateElements = document.querySelectorAll('.company-card, .sidebar');
    animateElements.forEach(el => observer.observe(el));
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

// Enhanced Search with Debouncing
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.querySelector('.sidebar input[type="text"]');
    if (searchInput) {
        const debouncedSearch = debounce(function() {
            // Enhanced search logic here
            console.log('Searching for:', searchInput.value);
        }, 300);
        
        searchInput.addEventListener('input', debouncedSearch);
    }
});

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .actions button {
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Keyboard Navigation Support
document.addEventListener('keydown', function(e) {
    const companyCards = document.querySelectorAll('.company-card');
    const focusedElement = document.activeElement;
    
    if (e.key === 'Tab') {
        // Enhanced tab navigation
        companyCards.forEach(card => {
            card.setAttribute('tabindex', '0');
        });
    }
    
    if (e.key === 'Enter' && focusedElement.classList.contains('company-card')) {
        // Activate first button in the card
        const firstButton = focusedElement.querySelector('.actions button');
        if (firstButton) {
            firstButton.click();
        }
    }
});

// Performance: Pause animations when page is not visible
document.addEventListener('visibilitychange', function() {
    const companyCards = document.querySelectorAll('.company-card');
    
    if (document.hidden) {
        companyCards.forEach(card => {
            card.style.animationPlayState = 'paused';
        });
    } else {
        companyCards.forEach(card => {
            card.style.animationPlayState = 'running';
        });
    }
});

console.log('Companies page JavaScript initialized successfully!');