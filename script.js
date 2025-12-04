// ============================================
//          NAVIGATION FUNCTIONALITY
// ============================================

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMenu.classList.toggle('active');

    // Prevent body scroll when menu is open
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

// Close mobile menu when clicking nav links
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Add 'scrolled' class when scrolling down
    if (scrollTop > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScrollTop = scrollTop;
});

// Active link highlighting based on scroll position
const sections = document.querySelectorAll('section[id]');

function highlightNavLink() {
    const scrollPosition = window.scrollY + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const correspondingLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            if (correspondingLink) {
                correspondingLink.classList.add('active');
            }
        }
    });
}

window.addEventListener('scroll', highlightNavLink);

// ============================================
//          SMOOTH SCROLLING
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Skip if it's just "#" or doesn't start with "#"
        if (href === '#' || !href.startsWith('#')) return;

        e.preventDefault();
        const target = document.querySelector(href);

        if (target) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = target.offsetTop - navbarHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ============================================
//          CONTACT FORM VALIDATION
// ============================================

const contactForm = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

// Form field elements
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const serviceSelect = document.getElementById('service');
const messageTextarea = document.getElementById('message');

// Error message elements
const fullNameError = document.getElementById('fullNameError');
const emailError = document.getElementById('emailError');
const serviceError = document.getElementById('serviceError');
const messageError = document.getElementById('messageError');

// Validation functions
function validateFullName() {
    const value = fullNameInput.value.trim();

    if (value === '') {
        showError(fullNameInput, fullNameError, 'Full name is required');
        return false;
    } else if (value.length < 2) {
        showError(fullNameInput, fullNameError, 'Name must be at least 2 characters');
        return false;
    } else {
        showSuccess(fullNameInput, fullNameError);
        return true;
    }
}

function validateEmail() {
    const value = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value === '') {
        showError(emailInput, emailError, 'Email is required');
        return false;
    } else if (!emailRegex.test(value)) {
        showError(emailInput, emailError, 'Please enter a valid email address');
        return false;
    } else {
        showSuccess(emailInput, emailError);
        return true;
    }
}

function validateService() {
    const value = serviceSelect.value;

    if (value === '') {
        showError(serviceSelect, serviceError, 'Please select a service');
        return false;
    } else {
        showSuccess(serviceSelect, serviceError);
        return true;
    }
}

function validateMessage() {
    const value = messageTextarea.value.trim();

    if (value === '') {
        showError(messageTextarea, messageError, 'Message is required');
        return false;
    } else if (value.length < 10) {
        showError(messageTextarea, messageError, 'Message must be at least 10 characters');
        return false;
    } else {
        showSuccess(messageTextarea, messageError);
        return true;
    }
}

// Helper functions for showing errors and success states
function showError(input, errorElement, message) {
    input.classList.add('error');
    input.classList.remove('success');
    errorElement.textContent = message;
    errorElement.classList.add('visible');
}

function showSuccess(input, errorElement) {
    input.classList.remove('error');
    input.classList.add('success');
    errorElement.textContent = '';
    errorElement.classList.remove('visible');
}

// Real-time validation on blur
fullNameInput.addEventListener('blur', validateFullName);
emailInput.addEventListener('blur', validateEmail);
serviceSelect.addEventListener('blur', validateService);
messageTextarea.addEventListener('blur', validateMessage);

// Form submission
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Validate all fields
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isServiceValid = validateService();
    const isMessageValid = validateMessage();

    // If all validations pass
    if (isFullNameValid && isEmailValid && isServiceValid && isMessageValid) {
        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Get form data
        const formData = {
            fullName: fullNameInput.value.trim(),
            email: emailInput.value.trim(),
            phone: phoneInput.value.trim(),
            service: serviceSelect.value,
            message: messageTextarea.value.trim(),
            timestamp: new Date().toISOString()
        };

        // Log form data (replace with actual submission)
        console.log('Form Data:', formData);

        // Hide form and show success message
        contactForm.style.display = 'none';
        successMessage.style.display = 'block';

        // Reset form
        contactForm.reset();

        // Remove success/error classes
        [fullNameInput, emailInput, phoneInput, serviceSelect, messageTextarea].forEach(input => {
            input.classList.remove('success', 'error');
        });

        // Reset button state
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;

        // Reset after 5 seconds
        setTimeout(() => {
            contactForm.style.display = 'flex';
            successMessage.style.display = 'none';
        }, 5000);
    } else {
        // Scroll to first error
        const firstError = contactForm.querySelector('.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// ============================================
//          NEWSLETTER SUBSCRIPTION
// ============================================

const newsletterForm = document.getElementById('newsletterForm');
const newsletterEmail = document.getElementById('newsletterEmail');
const newsletterSuccess = document.getElementById('newsletterSuccess');

newsletterForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = newsletterEmail.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailRegex.test(email)) {
        // Disable input and button
        newsletterEmail.disabled = true;
        const submitButton = newsletterForm.querySelector('.newsletter-submit');
        submitButton.disabled = true;

        // Simulate subscription (replace with actual API call)
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Log subscription
        console.log('Newsletter Subscription:', {
            email: email,
            timestamp: new Date().toISOString()
        });

        // Show success message
        newsletterSuccess.style.display = 'block';
        newsletterEmail.value = '';

        // Re-enable after showing success
        setTimeout(() => {
            newsletterEmail.disabled = false;
            submitButton.disabled = false;
            newsletterSuccess.style.display = 'none';
        }, 3000);
    } else {
        // Show error (could add a dedicated error element)
        newsletterEmail.style.borderColor = 'var(--color-accent)';
        setTimeout(() => {
            newsletterEmail.style.borderColor = '';
        }, 2000);
    }
});

// ============================================
//          INTERSECTION OBSERVER
//          (Scroll Animations)
// ============================================

// Observer for service cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Stagger animation for service cards
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);

            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Apply to service cards (if they exist)
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// ============================================
//       TESTIMONIALS CAROUSEL
// ============================================

const carouselTrack = document.getElementById('carouselTrack');
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const indicators = document.querySelectorAll('.indicator');

if (carouselTrack && testimonialCards.length > 0) {
    let currentIndex = 0;
    let autoPlayInterval;
    const autoPlayDelay = 5000; // 5 seconds

    // Function to show specific testimonial
    function showTestimonial(index) {
        // Remove active class from all cards and indicators

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowLeft') {
                prevTestimonial();
                resetAutoPlay();
            } else if (e.key === 'ArrowRight') {
                nextTestimonial();
                resetAutoPlay();
            }
        });

        // Touch/Swipe support (basic)
        let touchStartX = 0;
        let touchEndX = 0;

        if (carouselTrack) {
            carouselTrack.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            });

            carouselTrack.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                handleSwipe();
            });
        }

        function handleSwipe() {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) {
                // Swipe left - next
                nextTestimonial();
                resetAutoPlay();
            } else if (touchEndX > touchStartX + swipeThreshold) {
                // Swipe right - previous
                prevTestimonial();
                resetAutoPlay();
            }
        }
    }

    // ============================================
    //          PERFORMANCE OPTIMIZATIONS
    // ============================================

    // Debounce function for scroll events
    function debounce(func, wait = 10) {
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

    // Apply debounce to scroll-heavy functions
    window.addEventListener('scroll', debounce(highlightNavLink, 10));

    // ============================================
    //          ACCESSIBILITY ENHANCEMENTS
    // ============================================

    // Trap focus in mobile menu when open
    function trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );

        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        element.addEventListener('keydown', (e) => {
            if (e.key !== 'Tab') return;

            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        });
    }

    // Apply focus trap when mobile menu is active
    menuToggle.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
            trapFocus(navMenu);
        }
    });

    // Escape key to close mobile menu
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
            menuToggle.focus();
        }
    });

    // ============================================
    //          PRELOAD CRITICAL RESOURCES
    // ============================================

    // Preload Google Fonts
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    console.log('');
    console.log('📋 Generated Sections:');
    console.log('  ✓ Navigation Bar - Mobile responsive with smooth animations');
    console.log('  ✓ Hero Section - Gradient background with floating elements');
    console.log('  ✓ Services Section - 6 cards with hover effects and icons');
    console.log('  ✓ Contact Form - Full validation with success/error states');
    console.log('  ✓ Footer - 4 columns with newsletter and social links');
    console.log('');
    console.log('🎨 Design System Features:');
    console.log('  • CSS Custom Properties for theming');
    console.log('  • Mobile-first responsive design');
    console.log('  • Smooth scroll-triggered animations');
    console.log('  • Accessibility-focused (WCAG AA)');
    console.log('  • No external dependencies (except Google Fonts)');
    console.log('');
    console.log('🔗 Check out the prompts in PROMPTS.md');
    console.log('%c━'.repeat(50), 'color: #cbd5e1;');
    // ============================================
    //       INTERACTIVE HERO ANIMATION
    // ============================================

    const heroVisual = document.querySelector('.hero-visual');
    const heroIllustration = document.querySelector('.hero-illustration');

    if (heroVisual && heroIllustration) {
        // 3D Tilt Effect on Mouse Move
        heroVisual.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10; // Max 10deg rotation
            const rotateY = ((x - centerX) / centerX) * 10;

            heroIllustration.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
        });

        // Reset on Mouse Leave
        heroVisual.addEventListener('mouseleave', () => {
            heroIllustration.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });

        // Flip on Click
        let isFlipped = false;
        heroIllustration.addEventListener('click', () => {
            isFlipped = !isFlipped;

            // Add a temporary flip class or manually animate
            heroIllustration.style.transition = 'transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)';

            if (isFlipped) {
                heroIllustration.style.transform = 'perspective(1000px) rotateY(180deg) scale(1.1)';
            } else {
                heroIllustration.style.transform = 'perspective(1000px) rotateY(0deg) scale(1.1)';
            }

            // Reset transition after animation
            setTimeout(() => {
                heroIllustration.style.transition = 'transform 0.1s ease-out';
            }, 800);
        });
    }
    // ============================================
    //       MAGNETIC PARALLAX LOGO
    // ============================================

    const logo = document.querySelector('.geometric-logo');

    if (logo) {
        logo.addEventListener('mousemove', (e) => {
            const rect = logo.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move layers at different speeds for 3D effect
            const layers = logo.querySelectorAll('.layer');

            layers.forEach((layer, index) => {
                const speed = (index + 1) * 0.5; // Inner layers move more
                const xOffset = x * speed * 0.1;
                const yOffset = y * speed * 0.1;

                layer.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
            });
        });

        logo.addEventListener('mouseleave', () => {
            const layers = logo.querySelectorAll('.layer');
            layers.forEach(layer => {
                layer.style.transform = 'translate(0, 0)';
            });
        });
    }
}
