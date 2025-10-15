// JavaScript for Dashboard.cshtml - Dark Romantic Dating Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize card animations
    initCardAnimations();
    
    // Initialize parallax effect for cards
    initParallaxCards();
    
    // Add floating hearts animation
    createFloatingHearts();
    
    // Initialize card entrance animations
    animateCardsOnLoad();
});

// Card hover animations with 3D tilt effect
function initCardAnimations() {
    const cards = document.querySelectorAll('.reason-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function(e) {
            this.style.transition = 'transform 0.1s ease';
        });
        
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function(e) {
            this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// Parallax effect for cards on scroll
function initParallaxCards() {
    const cards = document.querySelectorAll('.reason-card');
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        
        cards.forEach((card, index) => {
            const speed = (index % 2 === 0) ? 0.5 : 0.3;
            const yPos = -(scrolled * speed);
            
            if (!card.matches(':hover')) {
                card.style.transform = `translateY(${yPos}px)`;
            }
        });
    });
}

// Create floating hearts animation
function createFloatingHearts() {
    const container = document.querySelector('.dashboard-container');
    
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '?';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        heart.style.color = `rgba(255, 23, 68, ${Math.random() * 0.5 + 0.3})`;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '0';
        heart.style.animation = `floatHeart ${Math.random() * 3 + 4}s linear`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 7000);
    }, 3000);
    
    // Add CSS animation for floating hearts
    if (!document.getElementById('floatingHeartsStyle')) {
        const style = document.createElement('style');
        style.id = 'floatingHeartsStyle';
        style.innerHTML = `
            @keyframes floatHeart {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-100vh) rotate(360deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animate cards on page load
function animateCardsOnLoad() {
    const cards = document.querySelectorAll('.reason-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 150);
    });
}

// Add click ripple effect to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('card-button') || e.target.closest('.card-button')) {
        const button = e.target.classList.contains('card-button') ? e.target : e.target.closest('.card-button');
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        const rippleContainer = button.querySelector('.ripple');
        if (rippleContainer) {
            rippleContainer.remove();
        }
        
        button.appendChild(ripple);
        
        // Add ripple animation CSS if not exists
        if (!document.getElementById('rippleStyle')) {
            const style = document.createElement('style');
            style.id = 'rippleStyle';
            style.innerHTML = `
                .ripple {
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.6);
                    transform: scale(0);
                    animation: rippleEffect 0.6s ease-out;
                    pointer-events: none;
                }
                
                @keyframes rippleEffect {
                    to {
                        transform: scale(2);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }
});

// Add smooth scroll effect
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

// Particle effect on card hover
function createParticles(card) {
    const rect = card.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = rect.left + Math.random() * rect.width + 'px';
        particle.style.top = rect.top + Math.random() * rect.height + 'px';
        particle.style.width = '4px';
        particle.style.height = '4px';
        particle.style.background = '#ff1744';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        particle.style.animation = 'particleFade 1s ease-out forwards';
        
        document.body.appendChild(particle);
        
        setTimeout(() => particle.remove(), 1000);
    }
}

// Add particle animation CSS
if (!document.getElementById('particleStyle')) {
    const style = document.createElement('style');
    style.id = 'particleStyle';
    style.innerHTML = `
        @keyframes particleFade {
            0% {
                transform: translate(0, 0) scale(1);
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Add particle effect to card hover
document.querySelectorAll('.reason-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        createParticles(this);
    });
});

console.log('?? Dating Portfolio Dashboard Initialized');
