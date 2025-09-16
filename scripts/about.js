// About Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    console.log('About page loaded');

    // Navigation functionality
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navbar = document.getElementById('navbar');

    // Toggle mobile menu
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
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

    // Navbar scroll effect
    function updateNavbar() {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    }

    // Scroll event listeners
    window.addEventListener('scroll', function() {
        updateScrollProgress();
        updateNavbar();
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    document.querySelectorAll('.leader-card, .feature-item, .placement-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Add hover effects for leader cards
    document.querySelectorAll('.leader-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click to expand functionality for leader descriptions (compact by default)
    document.querySelectorAll('.leader-description').forEach(description => {
        const text = description.textContent.trim();
        const limit = 180;
        if (text.length > limit) {
            const shortText = text.substring(0, limit) + '...';
            description.textContent = shortText;
            description.style.cursor = 'pointer';
            description.setAttribute('title', 'Click to read more');

            let isExpanded = false;

            description.addEventListener('click', function () {
                if (!isExpanded) {
                    this.textContent = text;
                    this.setAttribute('title', 'Click to show less');
                    isExpanded = true;
                } else {
                    this.textContent = shortText;
                    this.setAttribute('title', 'Click to read more');
                    isExpanded = false;
                }
            });
        }
    });

    // Initialize scroll progress and navbar state
    updateScrollProgress();
    updateNavbar();
});