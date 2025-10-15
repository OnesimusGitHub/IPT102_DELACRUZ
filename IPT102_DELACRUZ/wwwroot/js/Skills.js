// JavaScript for Skills Page - Dark Romantic Dating Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize card animations
    initSkillCards();
    
    // Animate progress bars
    animateProgressBars();
    
    // Add floating particles
    createFloatingParticles();
    
    // Initialize card entrance animations
    animateCardsOnLoad();
    
    // Add interactive hover effects
    addHoverEffects();
});

// Skill card animations with 3D tilt effect
function initSkillCards() {
    const cards = document.querySelectorAll('.skill-card');
    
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
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function(e) {
            this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Animate progress bars on scroll
function animateProgressBars() {
    const progressBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fillBar 2s ease-out forwards';
            }
        });
    }, { threshold: 0.5 });
    
    progressBars.forEach(bar => observer.observe(bar));
}

// Create floating particles effect
function createFloatingParticles() {
    setInterval(() => {
        const particle = document.createElement('div');
        const icons = ['?', '?', '?', '??', '??'];
        particle.innerHTML = icons[Math.floor(Math.random() * icons.length)];
        
        particle.style.position = 'fixed';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.bottom = '-50px';
        particle.style.fontSize = (Math.random() * 15 + 10) + 'px';
        particle.style.color = `rgba(255, 23, 68, ${Math.random() * 0.5 + 0.3})`;
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '0';
        particle.style.animation = `floatUp ${Math.random() * 3 + 4}s linear`;
        
        document.body.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 7000);
    }, 2000);
    
    // Add CSS animation for floating particles
    if (!document.getElementById('floatingParticlesStyle')) {
        const style = document.createElement('style');
        style.id = 'floatingParticlesStyle';
        style.innerHTML = `
            @keyframes floatUp {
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
    const cards = document.querySelectorAll('.skill-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
    
    // Animate stats
    const stats = document.querySelectorAll('.stat-item');
    stats.forEach((stat, index) => {
        stat.style.opacity = '0';
        stat.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            stat.style.transition = 'all 0.5s ease-out';
            stat.style.opacity = '1';
            stat.style.transform = 'scale(1)';
        }, 1000 + (index * 150));
    });
}

// Add hover effects
function addHoverEffects() {
    const cards = document.querySelectorAll('.skill-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
}

// Create sparkle effect on card hover
function createSparkles(card) {
    const rect = card.getBoundingClientRect();
    
    for (let i = 0; i < 3; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'fixed';
            sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
            sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
            sparkle.style.width = '8px';
            sparkle.style.height = '8px';
            sparkle.style.background = '#ff1744';
            sparkle.style.borderRadius = '50%';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9999';
            sparkle.style.boxShadow = '0 0 10px #ff1744';
            sparkle.style.animation = 'sparkleFade 0.8s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 800);
        }, i * 100);
    }
    
    // Add sparkle animation CSS
    if (!document.getElementById('sparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'sparkleStyle';
        style.innerHTML = `
            @keyframes sparkleFade {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 60 - 30}px, ${Math.random() * 60 - 30}px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animate stats numbers on scroll
const statNumbers = document.querySelectorAll('.stat-number');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const target = entry.target;
            const text = target.textContent;
            
            // Skip if it's infinity symbol
            if (text === '?') return;
            
            const finalNumber = parseInt(text.replace('%', ''));
            let current = 0;
            const increment = finalNumber / 50;
            const isPercentage = text.includes('%');
            
            const counter = setInterval(() => {
                current += increment;
                if (current >= finalNumber) {
                    target.textContent = isPercentage ? finalNumber + '%' : finalNumber;
                    clearInterval(counter);
                } else {
                    target.textContent = isPercentage ? Math.floor(current) + '%' : Math.floor(current);
                }
            }, 30);
            
            statsObserver.unobserve(target);
        }
    });
}, { threshold: 0.5 });

statNumbers.forEach(stat => statsObserver.observe(stat));

// Add pulse effect to featured skill
const featuredSkill = document.querySelector('.featured-skill');
if (featuredSkill) {
    setInterval(() => {
        featuredSkill.style.transition = 'all 0.3s ease';
        featuredSkill.style.transform = 'scale(1.02)';
        
        setTimeout(() => {
            featuredSkill.style.transform = 'scale(1)';
        }, 300);
    }, 3000);
}

// Create skill particles on hover
document.querySelectorAll('.skill-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            const angle = (Math.PI * 2 * i) / 8;
            const velocity = 50;
            
            particle.style.position = 'fixed';
            particle.style.width = '4px';
            particle.style.height = '4px';
            particle.style.background = '#ff1744';
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            
            const rect = this.getBoundingClientRect();
            particle.style.left = rect.left + rect.width / 2 + 'px';
            particle.style.top = rect.top + rect.height / 2 + 'px';
            
            document.body.appendChild(particle);
            
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            particle.animate([
                { transform: 'translate(0, 0) scale(1)', opacity: 1 },
                { transform: `translate(${vx}px, ${vy}px) scale(0)`, opacity: 0 }
            ], {
                duration: 600,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }
    });
});

console.log('? Skills Page Initialized with Super Powers!');
