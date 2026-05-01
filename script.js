// ==================== NAVIGATION ==================== */

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger
    hamburger.style.animation = 'none';
    setTimeout(() => {
        hamburger.style.animation = '';
    }, 10);
});

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.navbar-container')) {
        navMenu.classList.remove('active');
    }
});

// ==================== SCROLL EFFECTS ==================== */

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 15, 30, 0.98)';
        navbar.style.boxShadow = '0 8px 30px rgba(124, 58, 237, 0.15)';
    } else {
        navbar.style.background = 'rgba(15, 15, 30, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(124, 58, 237, 0.1)';
    }
});

// Smooth scroll helper
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== SENSITIVITY TABS ==================== */

// Handle sensitivity tab switching
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons and profiles
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.sensitivity-profile').forEach(p => p.classList.remove('active'));
        
        // Add active class to clicked button and corresponding profile
        btn.classList.add('active');
        const profile = btn.getAttribute('data-profile');
        document.querySelector(`.sensitivity-profile[data-profile="${profile}"]`).classList.add('active');
    });
});

// ==================== COPY SENSITIVITY ==================== */

// Copy sensitivity to clipboard
function copySensitivity(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show success feedback
        event.target.closest('.copy-btn').style.opacity = '0.7';
        const originalText = event.target.closest('.copy-btn').innerHTML;
        event.target.closest('.copy-btn').innerHTML = '<i class="fas fa-check"></i> Copied!';
        
        setTimeout(() => {
            event.target.closest('.copy-btn').innerHTML = originalText;
            event.target.closest('.copy-btn').style.opacity = '1';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

// ==================== FORM HANDLING ==================== */

// Join Team Form Submission
const joinForm = document.getElementById('joinForm');
const successModal = document.getElementById('successModal');

joinForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(joinForm);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateForm(data)) {
        return;
    }
    
    // Log form data (in real app, send to server)
    console.log('Form submitted:', data);
    
    // Show success modal
    showModal();
    
    // Reset form
    joinForm.reset();
});

// Form validation
function validateForm(data) {
    if (!data.name || data.name.trim() === '') {
        showAlert('Please enter your full name');
        return false;
    }
    if (!data.ign || data.ign.trim() === '') {
        showAlert('Please enter your IGN');
        return false;
    }
    if (!data.rank) {
        showAlert('Please select your rank');
        return false;
    }
    if (!data.experience) {
        showAlert('Please select your experience level');
        return false;
    }
    if (!data.role) {
        showAlert('Please select your preferred role');
        return false;
    }
    if (!data.email || !isValidEmail(data.email)) {
        showAlert('Please enter a valid email address');
        return false;
    }
    if (!data.phone || data.phone.trim() === '') {
        showAlert('Please enter your phone number');
        return false;
    }
    return true;
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show alert
function showAlert(message) {
    alert(message);
}

// Show success modal
function showModal() {
    successModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    successModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === successModal) {
        closeModal();
    }
});

// ==================== ANIMATIONS ON SCROLL ==================== */

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// ==================== PARTICLE EFFECT ==================== */

// Create particles in hero section
function createParticles() {
    const particlesContainer = document.querySelector('.hero-particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = ['#a855f7', '#ec4899', '#06b6d4'][Math.floor(Math.random() * 3)];
        particle.style.borderRadius = '50%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        
        particlesContainer.appendChild(particle);
        
        animateParticle(particle);
    }
}

function animateParticle(particle) {
    const duration = Math.random() * 20 + 20;
    const keyframes = `
        @keyframes float ${Math.random()} {
            0% {
                transform: translateY(0px) translateX(0px);
                opacity: ${Math.random() * 0.5 + 0.2};
            }
            50% {
                opacity: ${Math.random() * 0.3 + 0.1};
            }
            100% {
                transform: translateY(${Math.random() * -200 - 100}px) translateX(${Math.random() * 200 - 100}px);
                opacity: 0;
            }
        }
    `;
    
    const style = document.createElement('style');
    style.textContent = keyframes;
    document.head.appendChild(style);
    
    particle.style.animation = `float ${Math.random()} ${duration}s infinite linear`;
}

// Initialize particles when page loads
window.addEventListener('load', createParticles);

// ==================== COUNTER ANIMATION ==================== */

// Animate numbers when they come into view
function animateCounters() {
    const stats = document.querySelectorAll('.stat-value');
    
    stats.forEach(stat => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const value = parseFloat(entry.target.textContent);
                    if (!isNaN(value)) {
                        animateValue(entry.target, 0, value, 1000);
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

function animateValue(element, start, end, duration) {
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            element.textContent = end;
            clearInterval(timer);
        } else {
            element.textContent = current.toFixed(1);
        }
    }, 16);
}

// Call counter animation
window.addEventListener('load', animateCounters);

// ==================== LAZY LOADING SIMULATION ==================== */

// Add loading animations to cards
window.addEventListener('load', () => {
    const cards = document.querySelectorAll('.player-card, .discord-card, .sensitivity-card');
    cards.forEach((card, index) => {
        card.style.animation = `none`;
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.5s ease-out forwards`;
        }, index * 100);
    });
});

// ==================== MOBILE OPTIMIZATION ==================== */

// Disable animations on mobile for better performance
if (window.innerWidth < 768) {
    document.documentElement.style.setProperty('--transition', 'all 0.15s ease');
}

// ==================== KEYBOARD NAVIGATION ==================== */

// Add keyboard navigation for accessibility
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        navMenu.classList.remove('active');
    }
});

// ==================== INITIALIZATION ==================== */

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    console.log('Website loaded successfully!');
    
    // Add any initialization code here
    // e.g., fetch data from API, set active tab, etc.
});

// ==================== UTILITY FUNCTIONS ==================== */

// Debounce function for scroll events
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

// Throttle function for frequent events
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ==================== ERROR HANDLING ==================== */

// Global error handler
window.addEventListener('error', (event) => {
    console.error('An error occurred:', event.error);
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled promise rejection:', event.reason);
});
