// Enhanced Smooth Timer for IGGS Countdown

document.addEventListener('DOMContentLoaded', function() {
    
    // Enhanced Countdown Timer dengan smooth animations
    function initSmoothCountdown() {
        const targetDate = new Date('2026-05-04T23:59:59+07:00').getTime();
        let previousValues = { days: null, hours: null, minutes: null, seconds: null };
        let isAnimating = false;
        
        // Add breathing animation to countdown items
        const countdownItems = document.querySelectorAll('.countdown-item');
        countdownItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('breathing');
            }, index * 150);
        });
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                handleCountdownExpired();
                return;
            }
            
            // Hitung waktu
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const currentValues = { days, hours, minutes, seconds };
            
            // Update hanya jika nilai berubah dan tidak sedang animasi
            if (!isAnimating) {
                Object.keys(currentValues).forEach(key => {
                    if (currentValues[key] !== previousValues[key] && previousValues[key] !== null) {
                        updateNumberWithFlipAnimation(key, currentValues[key]);
                    } else if (previousValues[key] === null) {
                        // Initial load tanpa animasi
                        document.getElementById(key).textContent = currentValues[key];
                    }
                });
                
                previousValues = { ...currentValues };
            }
        }
        
        function updateNumberWithFlipAnimation(elementId, newValue) {
            const element = document.getElementById(elementId);
            if (!element) return;
            
            isAnimating = true;
            const container = element.closest('.countdown-item');
            
            // Phase 1: Flip out (0-300ms)
            element.style.transition = 'all 0.3s cubic-bezier(0.55, 0.085, 0.68, 0.53)';
            element.style.transform = 'rotateX(-90deg) scale(0.8)';
            element.style.opacity = '0';
            
            // Add container pulse
            if (container) {
                container.style.transition = 'all 0.3s ease';
                container.style.transform = 'scale(1.05)';
                container.style.background = 'rgba(251, 191, 36, 0.25)';
                container.style.borderColor = 'rgba(251, 191, 36, 0.4)';
            }
            
            // Phase 2: Update value and flip in (300-600ms)
            setTimeout(() => {
                element.textContent = newValue;
                element.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                element.style.transform = 'rotateX(0deg) scale(1)';
                element.style.opacity = '1';
                element.style.color = '#fbbf24';
                element.style.textShadow = '0 0 20px rgba(251, 191, 36, 0.8), 0 2px 10px rgba(0, 0, 0, 0.3)';
                
                // Enhanced ripple effect
                createSmoothRipple(container);
                
            }, 300);
            
            // Phase 3: Reset styles (600-900ms)
            setTimeout(() => {
                element.style.color = 'white';
                element.style.textShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
                
                if (container) {
                    container.style.transform = '';
                    container.style.background = '';
                    container.style.borderColor = '';
                }
                
            }, 600);
            
            // Phase 4: Complete animation (900ms)
            setTimeout(() => {
                element.style.transition = '';
                isAnimating = false;
            }, 900);
        }
        
        function createSmoothRipple(container) {
            if (!container) return;
            
            // Remove existing ripples
            const existingRipples = container.querySelectorAll('.smooth-ripple');
            existingRipples.forEach(ripple => ripple.remove());
            
            // Create layered ripple effect
            for (let i = 0; i < 2; i++) {
                const ripple = document.createElement('div');
                ripple.className = 'smooth-ripple';
                
                const size = 40 + (i * 20);
                const opacity = 0.6 - (i * 0.2);
                const duration = 0.8 + (i * 0.3);
                
                ripple.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: ${size}px;
                    height: ${size}px;
                    margin-left: ${-size/2}px;
                    margin-top: ${-size/2}px;
                    border-radius: 50%;
                    background: radial-gradient(circle, rgba(251, 191, 36, ${opacity}) 0%, transparent 70%);
                    transform: scale(0);
                    animation: smoothRippleExpand ${duration}s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    pointer-events: none;
                    z-index: 1;
                `;
                
                container.appendChild(ripple);
                
                // Remove after animation
                setTimeout(() => {
                    if (ripple.parentNode) {
                        ripple.remove();
                    }
                }, duration * 1000);
            }
        }
        
        function handleCountdownExpired() {
            ['days', 'hours', 'minutes', 'seconds'].forEach(id => {
                document.getElementById(id).textContent = '0';
            });
            
            const countdownSection = document.querySelector('.countdown-section');
            if (countdownSection) {
                countdownSection.style.transition = 'all 1s ease-in-out';
                countdownSection.style.opacity = '0';
                countdownSection.style.transform = 'scale(0.95)';
                
                setTimeout(() => {
                    countdownSection.innerHTML = `
                        <div class="container">
                            <div class="row">
                                <div class="col-12 text-center">
                                    <h2 class="text-white fw-bold mb-3" style="animation: fadeInUp 1s ease-out;">
                                        <i class="fas fa-times-circle me-2"></i>Pendaftaran Telah Ditutup
                                    </h2>
                                    <p class="text-white opacity-75" style="animation: fadeInUp 1s ease-out 0.2s both;">
                                        Terima kasih atas antusiasme Anda. Nantikan periode pendaftaran berikutnya!
                                    </p>
                                </div>
                            </div>
                        </div>
                    `;
                    countdownSection.style.opacity = '1';
                    countdownSection.style.transform = 'scale(1)';
                }, 500);
            }
        }
        
        // Start countdown
        updateCountdown();
        setInterval(updateCountdown, 1000);
        
        // Add urgency effects
        setInterval(() => {
            const now = new Date().getTime();
            const distance = targetDate - now;
            const daysLeft = Math.floor(distance / (1000 * 60 * 60 * 24));
            
            const countdownSection = document.querySelector('.countdown-section');
            
            if (daysLeft <= 7 && daysLeft > 0) {
                countdownSection?.classList.add('countdown-urgent');
                countdownSection?.classList.remove('countdown-warning');
                
                if (daysLeft <= 3 && !document.querySelector('.urgent-notice')) {
                    showUrgentNotification();
                }
            } else if (daysLeft <= 30 && daysLeft > 7) {
                countdownSection?.classList.add('countdown-warning');
                countdownSection?.classList.remove('countdown-urgent');
            }
        }, 60000);
    }
    
    function showUrgentNotification() {
        const notice = document.createElement('div');
        notice.className = 'urgent-notice alert alert-warning alert-dismissible fade show position-fixed';
        notice.style.cssText = `
            top: 100px;
            right: 20px;
            z-index: 9999;
            max-width: 320px;
            animation: slideInRight 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        `;
        notice.innerHTML = `
            <strong><i class="fas fa-exclamation-triangle me-2"></i>Perhatian!</strong>
            Waktu pendaftaran hampir habis! Segera daftar sebelum terlambat.
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        document.body.appendChild(notice);
        
        setTimeout(() => {
            if (notice.parentNode) {
                notice.style.animation = 'slideOutRight 0.5s ease-in-out';
                setTimeout(() => notice.remove(), 500);
            }
        }, 8000);
    }
    
    // Initialize smooth countdown
    if (document.getElementById('days')) {
        initSmoothCountdown();
    }
    
    // Add required CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes smoothRippleExpand {
            0% {
                transform: scale(0);
                opacity: 1;
            }
            50% {
                opacity: 0.8;
            }
            100% {
                transform: scale(3);
                opacity: 0;
            }
        }
        
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(30px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        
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
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .countdown-item {
            position: relative;
            overflow: hidden;
        }
        
        .countdown-number {
            transform-style: preserve-3d;
            backface-visibility: hidden;
        }
    `;
    document.head.appendChild(style);
    
    console.log('🎯 Enhanced Smooth Timer loaded successfully!');
});