// MNCU Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    
    // Countdown Timer ke 4 Mei 2026
    function initCountdown() {
        const targetDate = new Date('2026-05-04T23:59:59+07:00').getTime(); // WIB timezone
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                // Countdown selesai
                document.getElementById('days').textContent = '0';
                document.getElementById('hours').textContent = '0';
                document.getElementById('minutes').textContent = '0';
                document.getElementById('seconds').textContent = '0';
                
                // Tampilkan pesan pendaftaran ditutup
                const countdownSection = document.querySelector('.countdown-section');
                if (countdownSection) {
                    countdownSection.innerHTML = `
                        <div class="container">
                            <div class="row">
                                <div class="col-12 text-center">
                                    <h2 class="text-white fw-bold mb-3">
                                        <i class="fas fa-times-circle me-2"></i>Pendaftaran Telah Ditutup
                                    </h2>
                                    <p class="text-white opacity-75">
                                        Terima kasih atas antusiasme Anda. Nantikan periode pendaftaran berikutnya!
                                    </p>
                                </div>
                            </div>
                        </div>
                    `;
                }
                return;
            }
            
            // Hitung waktu
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            // Update display dengan animasi
            updateCounterWithAnimation('days', days);
            updateCounterWithAnimation('hours', hours);
            updateCounterWithAnimation('minutes', minutes);
            updateCounterWithAnimation('seconds', seconds);
        }
        
        function updateCounterWithAnimation(elementId, newValue) {
            const element = document.getElementById(elementId);
            if (element && element.textContent !== newValue.toString()) {
                const currentValue = element.textContent;
                
                // Smooth number transition dengan FLIP technique
                element.style.transition = 'none';
                element.style.transform = 'scale(1.2) rotateX(-90deg)';
                element.style.opacity = '0.7';
                
                // Force reflow
                element.offsetHeight;
                
                // Apply smooth transition
                element.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                
                // Animate to new value
                requestAnimationFrame(() => {
                    element.textContent = newValue;
                    element.style.transform = 'scale(1) rotateX(0deg)';
                    element.style.opacity = '1';
                    
                    // Add glow effect
                    element.style.textShadow = '0 0 20px rgba(251, 191, 36, 0.8), 0 2px 10px rgba(0, 0, 0, 0.2)';
                    
                    // Remove glow after animation
                    setTimeout(() => {
                        element.style.textShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                    }, 600);
                });
                
                // Create enhanced ripple effect
                createEnhancedRipple(element.parentElement);
            }
        }
        
        function createEnhancedRipple(container) {
            // Remove existing ripples
            const existingRipples = container.querySelectorAll('.ripple-effect');
            existingRipples.forEach(ripple => ripple.remove());
            
            // Create multiple ripple layers for depth
            for (let i = 0; i < 3; i++) {
                const ripple = document.createElement('div');
                ripple.className = 'ripple-effect';
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(251, 191, 36, ${0.4 - i * 0.1}) 0%, transparent 70%);
                    transform: scale(0);
                    animation: enhancedRipple ${0.8 + i * 0.2}s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    pointer-events: none;
                    top: 50%;
                    left: 50%;
                    width: ${30 + i * 10}px;
                    height: ${30 + i * 10}px;
                    margin-left: ${-(15 + i * 5)}px;
                    margin-top: ${-(15 + i * 5)}px;
                    z-index: ${10 - i};
                `;
                
                container.style.position = 'relative';
                container.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.remove();
                    }
                }, 1000 + i * 200);
            }
        }
        
        // Update setiap detik
        updateCountdown();
        setInterval(updateCountdown, 1000);
        
        // Tambahkan efek urgency ketika waktu semakin sedikit
        setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            const daysLeft = Math.floor(distance / (1000 * 60 * 60 * 24));
            
            const countdownSection = document.querySelector('.countdown-section');
            const countdownItems = document.querySelectorAll('.countdown-item');
            
            if (daysLeft <= 7) {
                // Kurang dari 7 hari - tambahkan efek urgent
                countdownSection?.classList.add('countdown-urgent');
                countdownSection?.classList.remove('countdown-warning');
                
                // Tambahkan notifikasi urgent
                if (daysLeft <= 3 && !document.querySelector('.urgent-notice')) {
                    addUrgentNotice();
                }
            } else if (daysLeft <= 30) {
                // Kurang dari 30 hari - tambahkan efek warning
                countdownSection?.classList.add('countdown-warning');
                countdownSection?.classList.remove('countdown-urgent');
            }
        }, 60000); // Check setiap menit
        
        function addUrgentNotice() {
            const notice = document.createElement('div');
            notice.className = 'urgent-notice alert alert-warning alert-dismissible fade show position-fixed';
            notice.style.cssText = `
                top: 100px;
                right: 20px;
                z-index: 9999;
                max-width: 300px;
                animation: slideInRight 0.5s ease-out;
            `;
            notice.innerHTML = `
                <strong><i class="fas fa-exclamation-triangle me-2"></i>Perhatian!</strong>
                Waktu pendaftaran hampir habis! Segera daftar sebelum terlambat.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            document.body.appendChild(notice);
            
            // Auto remove after 10 seconds
            setTimeout(() => {
                if (notice.parentNode) {
                    notice.remove();
                }
            }, 10000);
        }
    }
    
    // Initialize countdown jika element ada
    if (document.getElementById('days')) {
        initCountdown();
    }
    
    // Tambahkan CSS animation untuk slideInRight dan ripple
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        /* Enhanced scroll animations */
        .scroll-animate {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }
        
        .scroll-animate.visible {
            opacity: 1;
            transform: translateY(0);
        }
        
        /* Stagger animation for multiple elements */
        .scroll-animate:nth-child(1) { transition-delay: 0.1s; }
        .scroll-animate:nth-child(2) { transition-delay: 0.2s; }
        .scroll-animate:nth-child(3) { transition-delay: 0.3s; }
        .scroll-animate:nth-child(4) { transition-delay: 0.4s; }
        
        /* Enhanced button hover states */
        .btn {
            position: relative;
            overflow: hidden;
            transform: translateZ(0);
        }
        
        .btn:focus {
            outline: none;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
        }
        
        /* Smooth transitions for all interactive elements */
        .nav-link, .feature-card, .countdown-item, .btn {
            will-change: transform;
        }
    `;
    document.head.appendChild(style);
    
    // Enhanced scroll-triggered animations
    function initScrollAnimations() {
        const animateElements = document.querySelectorAll('.feature-card, .countdown-item, .stat-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('scroll-animate', 'visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animateElements.forEach(el => {
            el.classList.add('scroll-animate');
            observer.observe(el);
        });
    }
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Enhanced smooth scrolling untuk navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar
                
                // Enhanced smooth scroll dengan easing
                smoothScrollTo(offsetTop, 1000);
            }
        });
    });

    // Custom smooth scroll function dengan easing
    function smoothScrollTo(targetPosition, duration) {
        const startPosition = window.pageYOffset;
        const distance = targetPosition - startPosition;
        let startTime = null;

        function animation(currentTime) {
            if (startTime === null) startTime = currentTime;
            const timeElapsed = currentTime - startTime;
            const run = easeInOutCubic(timeElapsed, startPosition, distance, duration);
            window.scrollTo(0, run);
            if (timeElapsed < duration) requestAnimationFrame(animation);
        }

        // Easing function untuk smooth animation
        function easeInOutCubic(t, b, c, d) {
            t /= d / 2;
            if (t < 1) return c / 2 * t * t * t + b;
            t -= 2;
            return c / 2 * (t * t * t + 2) + b;
        }

        requestAnimationFrame(animation);
    }

    // Enhanced navbar scroll effect
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    function updateNavbar() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateNavbar);
            ticking = true;
        }
    });

    // Counter animation untuk stats
    const counters = document.querySelectorAll('.stat-number');
    const animateCounters = () => {
        counters.forEach(counter => {
            const target = parseInt(counter.textContent.replace(/[^\d]/g, ''));
            const increment = target / 100;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    if (counter.textContent.includes('+')) {
                        counter.textContent = Math.ceil(current) + '+';
                    } else if (counter.textContent.includes('%')) {
                        counter.textContent = Math.ceil(current) + '%';
                    } else {
                        counter.textContent = Math.ceil(current);
                    }
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = counter.textContent; // Reset to original
                }
            };
            
            updateCounter();
        });
    };

    // Intersection Observer untuk counter animation
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(statsSection);
    }

    // Form validation untuk login
    const loginForm = document.querySelector('form[action*="login"]');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            const email = this.querySelector('input[name="email"]');
            const password = this.querySelector('input[name="password"]');
            
            let isValid = true;
            
            // Email validation
            if (!email.value || !isValidEmail(email.value)) {
                showFieldError(email, 'Email tidak valid');
                isValid = false;
            } else {
                clearFieldError(email);
            }
            
            // Password validation
            if (!password.value || password.value.length < 6) {
                showFieldError(password, 'Password minimal 6 karakter');
                isValid = false;
            } else {
                clearFieldError(password);
            }
            
            if (!isValid) {
                e.preventDefault();
            }
        });
    }

    // Utility functions
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function showFieldError(field, message) {
        clearFieldError(field);
        field.classList.add('is-invalid');
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'invalid-feedback';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }

    function clearFieldError(field) {
        field.classList.remove('is-invalid');
        const errorDiv = field.parentNode.querySelector('.invalid-feedback');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    // Enhanced loading animation untuk buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        if (button.type === 'submit') {
            button.addEventListener('click', function(e) {
                if (this.classList.contains('loading')) return;
                
                const originalText = this.innerHTML;
                this.classList.add('loading');
                this.disabled = true;
                
                // Create loading spinner
                this.innerHTML = `
                    <span class="spinner-border spinner-border-sm me-2" role="status">
                        <span class="visually-hidden">Loading...</span>
                    </span>
                    Memproses...
                `;
                
                // Add loading animation
                this.style.transform = 'scale(0.95)';
                
                // Re-enable after 3 seconds (fallback)
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.disabled = false;
                    this.classList.remove('loading');
                    this.style.transform = '';
                }, 3000);
            });
        }
        
        // Add hover sound effect (visual feedback)
        button.addEventListener('mouseenter', function() {
            this.style.transform = this.style.transform.includes('scale') ? 
                this.style.transform : 'translateY(-2px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            if (!this.classList.contains('loading')) {
                this.style.transform = '';
            }
        });
    });

    // Mobile menu toggle
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close mobile menu when clicking on links
        const mobileNavLinks = navbarCollapse.querySelectorAll('.nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarCollapse.classList.remove('show');
            });
        });
    }

    // Enhanced parallax effect untuk hero section
    const heroSection = document.querySelector('.hero-section');
    const countdownSection = document.querySelector('.countdown-section');
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        
        if (heroSection) {
            const heroParallax = heroSection.querySelector('.hero-bg');
            if (heroParallax) {
                const speed = scrolled * 0.3;
                heroParallax.style.transform = `translate3d(0, ${speed}px, 0)`;
            }
            
            // Hero content parallax
            const heroContent = heroSection.querySelector('.hero-content');
            if (heroContent) {
                const contentSpeed = scrolled * 0.1;
                heroContent.style.transform = `translate3d(0, ${contentSpeed}px, 0)`;
            }
        }
        
        if (countdownSection) {
            const countdownBg = countdownSection.querySelector('::before');
            const countdownSpeed = scrolled * 0.2;
            countdownSection.style.backgroundPosition = `center ${countdownSpeed}px`;
        }
        
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });

    // Toast notifications
    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast align-items-center text-white bg-${type} border-0`;
        toast.setAttribute('role', 'alert');
        toast.innerHTML = `
            <div class="d-flex">
                <div class="toast-body">${message}</div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
        `;
        
        const toastContainer = document.querySelector('.toast-container') || createToastContainer();
        toastContainer.appendChild(toast);
        
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        // Remove toast after it's hidden
        toast.addEventListener('hidden.bs.toast', function() {
            toast.remove();
        });
    }

    function createToastContainer() {
        const container = document.createElement('div');
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = '9999';
        document.body.appendChild(container);
        return container;
    }

    // Expose functions globally
    window.showToast = showToast;
    
    console.log('IGGS Landing Page loaded successfully! 🎓');
});