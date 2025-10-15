// JavaScript for Benefits Page - Dark Romantic Dating Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize card animations
    initBenefitCards();
    
    // Add floating elements
    createFloatingElements();
    
    // Initialize card entrance animations
    animateCardsOnLoad();
    
    // Add special effects for priority card
    initPriorityCard();
    
    // Add interactive hover effects
    addHoverEffects();
    
    // Initialize stats counter
    animateStats();
});

// Benefit card animations with 3D tilt effect
function initBenefitCards() {
    const cards = document.querySelectorAll('.benefit-card');
    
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
            
            const rotateX = (y - centerY) / 12;
            const rotateY = (centerX - x) / 12;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function(e) {
            this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// Create floating elements (hearts, stars, gifts)
function createFloatingElements() {
    setInterval(() => {
        const element = document.createElement('div');
        const symbols = ['??', '??', '??', '?', '?', '??', '??', '??'];
        element.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
        
        element.style.position = 'fixed';
        element.style.left = Math.random() * 100 + 'vw';
        element.style.bottom = '-50px';
        element.style.fontSize = (Math.random() * 20 + 12) + 'px';
        element.style.opacity = Math.random() * 0.5 + 0.3;
        element.style.pointerEvents = 'none';
        element.style.zIndex = '0';
        element.style.animation = `floatUpSpin ${Math.random() * 3 + 4}s linear`;
        
        document.body.appendChild(element);
        
        setTimeout(() => {
            element.remove();
        }, 7000);
    }, 1500);
    
    // Add CSS animation
    if (!document.getElementById('floatingElementsStyle')) {
        const style = document.createElement('style');
        style.id = 'floatingElementsStyle';
        style.innerHTML = `
            @keyframes floatUpSpin {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.8;
                }
                100% {
                    transform: translateY(-100vh) rotate(${Math.random() > 0.5 ? '360' : '-360'}deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animate cards on page load
function animateCardsOnLoad() {
    const cards = document.querySelectorAll('.benefit-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, index * 100);
    });
}

// Special effects for priority card
function initPriorityCard() {
    const priorityCard = document.querySelector('.mega-featured-benefit');
    
    if (priorityCard) {
        // Add extra pulse effect
        setInterval(() => {
            priorityCard.style.transition = 'all 0.3s ease';
            priorityCard.style.transform = 'scale(1.05)';
            
            setTimeout(() => {
                priorityCard.style.transform = 'scale(1)';
            }, 300);
        }, 4000);
        
        // Create heart burst on click
        priorityCard.addEventListener('click', function() {
            createHeartBurst(this);
        });
    }
}

// Create heart burst effect
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 15; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = ['??', '??', '??', '??', '??'][Math.floor(Math.random() * 5)];
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '24px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        
        document.body.appendChild(heart);
        
        const angle = (Math.PI * 2 * i) / 15;
        const distance = 150;
        const endX = centerX + Math.cos(angle) * distance;
        const endY = centerY + Math.sin(angle) * distance;
        
        heart.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(${endX - centerX}px, ${endY - centerY}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'ease-out'
        }).onfinish = () => heart.remove();
    }
}

// Add hover effects
function addHoverEffects() {
    const cards = document.querySelectorAll('.benefit-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            createSparkles(this);
        });
    });
}

// Create sparkle effect on card hover
function createSparkles(card) {
    const rect = card.getBoundingClientRect();
    
    for (let i = 0; i < 4; i++) {
        setTimeout(() => {
            const sparkle = document.createElement('div');
            sparkle.innerHTML = '?';
            sparkle.style.position = 'fixed';
            sparkle.style.left = rect.left + Math.random() * rect.width + 'px';
            sparkle.style.top = rect.top + Math.random() * rect.height + 'px';
            sparkle.style.fontSize = '20px';
            sparkle.style.pointerEvents = 'none';
            sparkle.style.zIndex = '9999';
            sparkle.style.animation = 'sparkleFade 1s ease-out forwards';
            
            document.body.appendChild(sparkle);
            
            setTimeout(() => sparkle.remove(), 1000);
        }, i * 100);
    }
    
    // Add sparkle animation CSS
    if (!document.getElementById('sparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'sparkleStyle';
        style.innerHTML = `
            @keyframes sparkleFade {
                0% {
                    transform: translate(0, 0) scale(1) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px) scale(0) rotate(180deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Animate stats on scroll
function animateStats() {
    const statValues = document.querySelectorAll('.stat-value');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const text = target.textContent.trim();
                
                // Skip if it's infinity or contains #
                if (text === '?' || text.includes('#')) {
                    // Add pulse effect
                    target.style.animation = 'statPulse 1s ease-out forwards';
                } else {
                    // Animate number counting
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
                }
                
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });
    
    statValues.forEach(stat => observer.observe(stat));
    
    // Add stat pulse animation
    if (!document.getElementById('statPulseStyle')) {
        const style = document.createElement('style');
        style.id = 'statPulseStyle';
        style.innerHTML = `
            @keyframes statPulse {
                0%, 100% {
                    transform: scale(1);
                }
                50% {
                    transform: scale(1.2);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Create particle effects on icon hover
document.querySelectorAll('.benefit-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        const rect = this.getBoundingClientRect();
        const colors = ['#ff1744', '#ff4569', '#ff6b9d', '#f50057', '#ffd700'];
        
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'fixed';
            particle.style.width = '6px';
            particle.style.height = '6px';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.borderRadius = '50%';
            particle.style.pointerEvents = 'none';
            particle.style.zIndex = '9999';
            particle.style.boxShadow = '0 0 10px currentColor';
            
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            
            document.body.appendChild(particle);
            
            const angle = (Math.PI * 2 * i) / 8;
            const velocity = 60;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity;
            
            particle.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(${vx}px, ${vy}px) scale(0)`, opacity: 0 }
            ], {
                duration: 700,
                easing: 'ease-out'
            }).onfinish = () => particle.remove();
        }
    });
});

// Add parallax effect to cards on scroll
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const cards = document.querySelectorAll('.benefit-card');
    
    cards.forEach((card, index) => {
        if (!card.matches(':hover')) {
            const speed = (index % 3 === 0) ? 0.3 : (index % 3 === 1) ? 0.2 : 0.1;
            const yPos = -(scrolled * speed);
            card.style.transform = `translateY(${yPos}px)`;
        }
    });
});

// Create continuous sparkles around priority card
function createPrioritySparkles() {
    const priorityCard = document.querySelector('.mega-featured-benefit');
    if (!priorityCard) return;
    
    setInterval(() => {
        const rect = priorityCard.getBoundingClientRect();
        const sparkle = document.createElement('div');
        sparkle.innerHTML = ['?', '?', '??'][Math.floor(Math.random() * 3)];
        
        // Random position around the card
        const side = Math.floor(Math.random() * 4);
        let x, y;
        
        switch(side) {
            case 0: // top
                x = rect.left + Math.random() * rect.width;
                y = rect.top;
                break;
            case 1: // right
                x = rect.right;
                y = rect.top + Math.random() * rect.height;
                break;
            case 2: // bottom
                x = rect.left + Math.random() * rect.width;
                y = rect.bottom;
                break;
            case 3: // left
                x = rect.left;
                y = rect.top + Math.random() * rect.height;
                break;
        }
        
        sparkle.style.position = 'fixed';
        sparkle.style.left = x + 'px';
        sparkle.style.top = y + 'px';
        sparkle.style.fontSize = '16px';
        sparkle.style.pointerEvents = 'none';
        sparkle.style.zIndex = '1000';
        sparkle.style.animation = 'prioritySparkle 2s ease-out forwards';
        
        document.body.appendChild(sparkle);
        setTimeout(() => sparkle.remove(), 2000);
    }, 400);
    
    // Add animation
    if (!document.getElementById('prioritySparkleStyle')) {
        const style = document.createElement('style');
        style.id = 'prioritySparkleStyle';
        style.innerHTML = `
            @keyframes prioritySparkle {
                0% {
                    transform: translate(0, 0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 60 - 30}px, -50px) scale(0.5);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

createPrioritySparkles();

// Add special glow effect to featured benefit
const featuredBenefit = document.querySelector('.featured-benefit');
if (featuredBenefit) {
    setInterval(() => {
        featuredBenefit.style.transition = 'box-shadow 0.5s ease';
        featuredBenefit.style.boxShadow = '0 0 50px rgba(255, 23, 68, 0.6)';
        
        setTimeout(() => {
            featuredBenefit.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';
        }, 500);
    }, 3000);
}

// Animate benefit badges on scroll
const badges = document.querySelectorAll('.benefit-badge');
const badgeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'badgeBounce 0.6s ease-out';
            badgeObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

badges.forEach(badge => badgeObserver.observe(badge));

// Add badge bounce animation
if (!document.getElementById('badgeBounceStyle')) {
    const style = document.createElement('style');
    style.id = 'badgeBounceStyle';
    style.innerHTML = `
        @keyframes badgeBounce {
            0%, 100% {
                transform: translateY(0);
            }
            25% {
                transform: translateY(-10px);
            }
            50% {
                transform: translateY(0);
            }
            75% {
                transform: translateY(-5px);
            }
        }
    `;
    document.head.appendChild(style);
}

console.log('?? Benefits Page Initialized with All Promises!');
