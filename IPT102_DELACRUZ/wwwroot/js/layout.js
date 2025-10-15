// Layout JavaScript - Dark Romantic Navigation

document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation features
    initMobileMenu();
    initScrollProgress();
    initActiveNavLink();
    initFloatingHearts();
    initSmoothScrolling();
    initNavigationIndicator();
});

// Mobile Menu Toggle
function initMobileMenu() {
    const navbarToggle = document.getElementById('navbarToggle');
    const navbarMenu = document.getElementById('navbarMenu');
    
    if (navbarToggle && navbarMenu) {
        navbarToggle.addEventListener('click', function() {
            navbarMenu.classList.toggle('active');
            
            // Animate toggle icon
            const icons = this.querySelectorAll('.toggler-icon');
            if (navbarMenu.classList.contains('active')) {
                icons[0].style.transform = 'rotate(45deg) translateY(8px)';
                icons[1].style.opacity = '0';
                icons[2].style.transform = 'rotate(-45deg) translateY(-8px)';
            } else {
                icons.forEach(icon => {
                    icon.style.transform = '';
                    icon.style.opacity = '';
                });
            }
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!navbarToggle.contains(e.target) && !navbarMenu.contains(e.target)) {
                navbarMenu.classList.remove('active');
                const icons = navbarToggle.querySelectorAll('.toggler-icon');
                icons.forEach(icon => {
                    icon.style.transform = '';
                    icon.style.opacity = '';
                });
            }
        });
        
        // Close menu when clicking a link
        const navLinks = navbarMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navbarMenu.classList.remove('active');
                const icons = navbarToggle.querySelectorAll('.toggler-icon');
                icons.forEach(icon => {
                    icon.style.transform = '';
                    icon.style.opacity = '';
                });
            });
        });
    }
}

// Scroll Progress Bar
function initScrollProgress() {
    // Create progress bar element
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    document.body.appendChild(progressBar);
    
    // Update progress on scroll
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

// Highlight Active Navigation Link
function initActiveNavLink() {
    const currentPath = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const linkPath = href.toLowerCase();
            
            // Check if current path matches
            if (currentPath.includes('dashboard') && linkPath.includes('dashboard')) {
                link.classList.add('active');
            } else if (currentPath.includes('skills') && linkPath.includes('skills')) {
                link.classList.add('active');
            } else if (currentPath.includes('personality') && linkPath.includes('personality')) {
                link.classList.add('active');
            } else if (currentPath.includes('benefits') && linkPath.includes('benefits')) {
                link.classList.add('active');
            }
        }
    });
}

// Floating Hearts Animation
function initFloatingHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.innerHTML = '??';
        heart.style.position = 'fixed';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.bottom = '-50px';
        heart.style.fontSize = (Math.random() * 15 + 10) + 'px';
        heart.style.opacity = Math.random() * 0.3 + 0.2;
        heart.style.pointerEvents = 'none';
        heart.style.zIndex = '1';
        heart.style.animation = `floatUp ${Math.random() * 4 + 5}s linear`;
        
        document.body.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 9000);
    }, 3000);
    
    // Add float animation
    if (!document.getElementById('floatUpStyle')) {
        const style = document.createElement('style');
        style.id = 'floatUpStyle';
        style.innerHTML = `
            @keyframes floatUp {
                0% {
                    transform: translateY(0) rotate(0deg);
                    opacity: 0.5;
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

// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
}

// Navigation Indicator (underline)
function initNavigationIndicator() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navLinksContainer = document.querySelector('.nav-links');
    
    if (navLinks.length > 0 && navLinksContainer) {
        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = 'nav-indicator';
        navLinksContainer.appendChild(indicator);
        
        // Position indicator on active link
        const activeLink = document.querySelector('.nav-link.active');
        if (activeLink) {
            updateIndicator(activeLink, indicator);
        }
        
        // Update on hover
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                updateIndicator(this, indicator);
            });
        });
        
        // Reset to active on mouse leave
        navLinksContainer.addEventListener('mouseleave', function() {
            const activeLink = document.querySelector('.nav-link.active');
            if (activeLink) {
                updateIndicator(activeLink, indicator);
            } else {
                indicator.style.width = '0';
            }
        });
    }
}

function updateIndicator(link, indicator) {
    const linkRect = link.getBoundingClientRect();
    const containerRect = link.closest('.nav-links').getBoundingClientRect();
    
    indicator.style.width = linkRect.width + 'px';
    indicator.style.left = (linkRect.left - containerRect.left) + 'px';
}

// Add particle effect on nav link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        createClickParticles(e.clientX, e.clientY);
    });
});

function createClickParticles(x, y) {
    for (let i = 0; i < 8; i++) {
        const particle = document.createElement('div');
        particle.innerHTML = '?';
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.fontSize = '16px';
        particle.style.color = '#ff1744';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';
        
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 8;
        const velocity = 50;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        particle.animate([
            { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
            { transform: `translate(${vx}px, ${vy}px) scale(0)`, opacity: 0 }
        ], {
            duration: 600,
            easing: 'ease-out'
        }).onfinish = () => particle.remove();
    }
}

// Add sparkle effect to brand logo
const brandLogo = document.querySelector('.brand-logo');
if (brandLogo) {
    brandLogo.addEventListener('mouseenter', function() {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '?';
                sparkle.style.position = 'absolute';
                sparkle.style.left = Math.random() * 100 + '%';
                sparkle.style.top = Math.random() * 100 + '%';
                sparkle.style.fontSize = '20px';
                sparkle.style.pointerEvents = 'none';
                sparkle.style.animation = 'sparkleFade 1s ease-out forwards';
                
                this.style.position = 'relative';
                this.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }, i * 100);
        }
    });
    
    // Add sparkle animation
    if (!document.getElementById('sparkleFadeStyle')) {
        const style = document.createElement('style');
        style.id = 'sparkleFadeStyle';
        style.innerHTML = `
            @keyframes sparkleFade {
                0% {
                    transform: translate(0, 0) scale(1) rotate(0deg);
                    opacity: 1;
                }
                100% {
                    transform: translate(${Math.random() * 30 - 15}px, ${Math.random() * 30 - 15}px) scale(0) rotate(180deg);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Add pulse effect to footer heart
const footerHeart = document.querySelector('.footer-heart i');
if (footerHeart) {
    setInterval(() => {
        footerHeart.style.transition = 'transform 0.3s ease';
        footerHeart.style.transform = 'scale(1.3)';
        
        setTimeout(() => {
            footerHeart.style.transform = 'scale(1)';
        }, 300);
    }, 3000);
}

// Navigation link hover effect - create mini hearts
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('mouseenter', function() {
        const rect = this.getBoundingClientRect();
        
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const miniHeart = document.createElement('div');
                miniHeart.innerHTML = '??';
                miniHeart.style.position = 'fixed';
                miniHeart.style.left = rect.left + Math.random() * rect.width + 'px';
                miniHeart.style.top = rect.top + 'px';
                miniHeart.style.fontSize = '12px';
                miniHeart.style.pointerEvents = 'none';
                miniHeart.style.zIndex = '9999';
                miniHeart.style.animation = 'miniHeartFloat 1s ease-out forwards';
                
                document.body.appendChild(miniHeart);
                
                setTimeout(() => miniHeart.remove(), 1000);
            }, i * 100);
        }
    });
    
    // Add mini heart float animation
    if (!document.getElementById('miniHeartFloatStyle')) {
        const style = document.createElement('style');
        style.id = 'miniHeartFloatStyle';
        style.innerHTML = `
            @keyframes miniHeartFloat {
                0% {
                    transform: translateY(0) scale(1);
                    opacity: 1;
                }
                100% {
                    transform: translateY(-50px) scale(0);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});

// Page visibility - pause animations when tab is not active
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations
        document.body.style.animationPlayState = 'paused';
    } else {
        // Resume animations
        document.body.style.animationPlayState = 'running';
    }
});

// Add loading transition between pages
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';
});

console.log('?? Romantic Layout Initialized!');
