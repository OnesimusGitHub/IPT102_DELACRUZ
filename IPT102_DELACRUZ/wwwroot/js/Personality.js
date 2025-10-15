// JavaScript for Personality Page - Dark Romantic Dating Portfolio

document.addEventListener('DOMContentLoaded', function() {
    // Initialize card animations
    initPersonalityCards();
    
    // Add floating elements
    createFloatingElements();
    
    // Initialize card entrance animations
    animateCardsOnLoad();
    
    // Add special effects for confession card
    initConfessionCard();
    
    // Add interactive hover effects
    addHoverEffects();
});

// Personality card animations with 3D tilt effect
function initPersonalityCards() {
    const cards = document.querySelectorAll('.personality-card');
    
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
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
        });
        
        card.addEventListener('mouseleave', function(e) {
            this.style.transition = 'transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });
}

// Create floating elements (hearts, stars, masks)
function createFloatingElements() {
    setInterval(() => {
        const element = document.createElement('div');
        const symbols = ['??', '??', '??', '?', '?', '??', '??'];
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
    const cards = document.querySelectorAll('.personality-card');
    
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(50px) scale(0.9)';
        
        setTimeout(() => {
            card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0) scale(1)';
        }, index * 80);
    });
    
    // Animate summary items
    const summaryItems = document.querySelectorAll('.summary-item');
    summaryItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'scale(0.8)';
        
        setTimeout(() => {
            item.style.transition = 'all 0.5s ease-out';
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
        }, 1500 + (index * 200));
    });
}

// Special effects for confession card
function initConfessionCard() {
    const confessionCard = document.querySelector('.confession-card');
    
    if (confessionCard) {
        // Add extra pulse effect
        setInterval(() => {
            confessionCard.style.transition = 'all 0.3s ease';
            confessionCard.style.transform = 'scale(1.05)';
            
            setTimeout(() => {
                confessionCard.style.transform = 'scale(1)';
            }, 300);
        }, 4000);
        
        // Create heart burst on click
        confessionCard.addEventListener('click', function() {
            createHeartBurst(this);
        });
    }
}

// Create heart burst effect
function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.innerHTML = '??';
        heart.style.position = 'fixed';
        heart.style.left = centerX + 'px';
        heart.style.top = centerY + 'px';
        heart.style.fontSize = '24px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '9999';
        
        document.body.appendChild(heart);
        
        const angle = (Math.PI * 2 * i) / 12;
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
    const cards = document.querySelectorAll('.personality-card');
    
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

// Create particle effects on icon hover
document.querySelectorAll('.personality-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        const rect = this.getBoundingClientRect();
        const colors = ['#ff1744', '#ff4569', '#ff6b9d', '#f50057'];
        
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
    const cards = document.querySelectorAll('.personality-card');
    
    cards.forEach((card, index) => {
        if (!card.matches(':hover')) {
            const speed = (index % 3 === 0) ? 0.3 : (index % 3 === 1) ? 0.2 : 0.1;
            const yPos = -(scrolled * speed);
            card.style.transform = `translateY(${yPos}px)`;
        }
    });
});

// Add special effect for hero cards (Peter Parker, Batman)
const heroCards = document.querySelectorAll('.hero-card');
heroCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        // Create hero glow effect
        this.style.boxShadow = '0 0 50px rgba(255, 23, 68, 0.6)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 8px 32px rgba(0, 0, 0, 0.4)';
    });
});

// Add typing effect to confession card title on hover
const confessionCard = document.querySelector('.mega-featured');
if (confessionCard) {
    const title = confessionCard.querySelector('.personality-title');
    const originalText = title.textContent;
    
    confessionCard.addEventListener('mouseenter', function() {
        let index = 0;
        title.textContent = '';
        
        const typingInterval = setInterval(() => {
            if (index < originalText.length) {
                title.textContent += originalText.charAt(index);
                index++;
            } else {
                clearInterval(typingInterval);
            }
        }, 50);
    });
}

// Create continuous hearts around confession card
function createConfessionHearts() {
    const confessionCard = document.querySelector('.mega-featured');
    if (!confessionCard) return;
    
    setInterval(() => {
        const rect = confessionCard.getBoundingClientRect();
        const heart = document.createElement('div');
        heart.innerHTML = ['??', '??', '??', '??', '??'][Math.floor(Math.random() * 5)];
        
        // Random position around the card
        const side = Math.floor(Math.random() * 4); // 0=top, 1=right, 2=bottom, 3=left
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
        
        heart.style.position = 'fixed';
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        heart.style.fontSize = '16px';
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1000';
        heart.style.animation = 'heartFloat 2s ease-out forwards';
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }, 500);
    
    // Add animation
    if (!document.getElementById('heartFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'heartFloatStyle';
        style.innerHTML = `
            @keyframes heartFloat {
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

createConfessionHearts();

console.log('?? Personality Page Initialized - All Personalities Loaded!');
