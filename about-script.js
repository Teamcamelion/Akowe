// ===== ABOUT PAGE SPECIFIC JAVASCRIPT =====

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeAboutPage();
});

function initializeAboutPage() {
    setupAboutAnimations();
    setupTeamInteractions();
    setupTimelineAnimations();
    setupCounterAnimations();
    setupParallaxEffects();
    
    console.log('📖 About page initialized successfully!');
}

// ===== ABOUT PAGE ANIMATIONS =====
function setupAboutAnimations() {
    // Hero section animation
    const heroContent = document.querySelector('.about-hero-content');
    if (heroContent) {
        heroContent.classList.add('fade-in-up');
    }
    
    // Mission points staggered animation
    const missionPoints = document.querySelectorAll('.mission-point');
    missionPoints.forEach((point, index) => {
        point.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Value cards staggered animation
    const valueCards = document.querySelectorAll('.value-card');
    valueCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Team members staggered animation
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach((member, index) => {
        member.style.animationDelay = `${index * 0.15}s`;
    });
}

// ===== TEAM INTERACTIONS =====
function setupTeamInteractions() {
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        const photo = member.querySelector('.member-photo');
        const overlay = member.querySelector('.member-overlay');
        const socialLinks = member.querySelectorAll('.social-link');
        
        // Hover effect
        member.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        member.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
        
        // Social links click handlers
        socialLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                const icon = this.querySelector('i');
                const platform = getSocialPlatform(icon);
                
                showNotification(`Ouverture de ${platform}...`, 'info');
                
                // Simulate opening social media
                setTimeout(() => {
                    showNotification(`Redirection vers ${platform}`, 'success');
                }, 1000);
            });
        });
    });
}

function getSocialPlatform(icon) {
    const classList = icon.classList;
    if (classList.contains('fa-linkedin')) return 'LinkedIn';
    if (classList.contains('fa-twitter')) return 'Twitter';
    if (classList.contains('fa-envelope')) return 'Email';
    return 'Réseau social';
}

// ===== TIMELINE ANIMATIONS =====
function setupTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const timelineObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // Animate timeline year
                const year = entry.target.querySelector('.timeline-year');
                if (year) {
                    setTimeout(() => {
                        year.style.transform = 'scale(1.1)';
                        setTimeout(() => {
                            year.style.transform = 'scale(1)';
                        }, 200);
                    }, 300);
                }
            }
        });
    }, { threshold: 0.3 });
    
    timelineItems.forEach(item => {
        item.classList.add('scroll-reveal');
        timelineObserver.observe(item);
    });
}

// ===== COUNTER ANIMATIONS =====
function setupCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number');
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element) {
    const text = element.textContent;
    const target = parseInt(text.replace(/[^\d]/g, ''));
    const suffix = text.replace(/[\d]/g, '');
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        
        // Format the number
        let displayValue = Math.floor(current);
        if (target >= 1000) {
            displayValue = (displayValue / 1000).toFixed(1) + 'K+';
        } else if (target >= 100) {
            displayValue = displayValue + '+';
        } else if (target < 100 && target > 10) {
            displayValue = displayValue + '%';
        }
        
        element.textContent = displayValue + suffix;
    }, 16);
}

// ===== PARALLAX EFFECTS =====
function setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('.about-hero::before');
    
    window.addEventListener('scroll', throttle(function() {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach(element => {
            element.style.transform = `translateY(${rate}px)`;
        });
    }, 16));
}

// ===== MISSION STATS INTERACTIONS =====
function setupMissionStats() {
    const statItems = document.querySelectorAll('.stat-item');
    
    statItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.05)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Click to show more details
        item.addEventListener('click', function() {
            const number = this.querySelector('.stat-number').textContent;
            const label = this.querySelector('.stat-label').textContent;
            
            showModal(
                `Statistique: ${label}`,
                `Akowé compte actuellement ${number} ${label.toLowerCase()}. Cette croissance témoigne de notre impact positif sur l'éducation en Afrique francophone.`,
                [
                    {
                        text: 'Fermer',
                        class: 'btn-outline',
                        action: () => closeModal()
                    }
                ]
            );
        });
    });
}

// ===== PARTNER INTERACTIONS =====
function setupPartnerInteractions() {
    const partnerCards = document.querySelectorAll('.partner-card');
    
    partnerCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            showModal(
                `Partenariat: ${title}`,
                `${description}\n\nCes partenariats nous permettent d'offrir une éducation de qualité et de créer un écosystème d'apprentissage robuste en Afrique francophone.`,
                [
                    {
                        text: 'Fermer',
                        class: 'btn-outline',
                        action: () => closeModal()
                    },
                    {
                        text: 'Devenir partenaire',
                        class: 'btn-primary',
                        action: () => {
                            closeModal();
                            showNotification('Merci pour votre intérêt ! Notre équipe vous contactera bientôt.', 'success');
                        }
                    }
                ]
            );
        });
    });
}

// ===== VALUE CARDS INTERACTIONS =====
function setupValueInteractions() {
    const valueCards = document.querySelectorAll('.value-card');
    
    valueCards.forEach(card => {
        card.addEventListener('click', function() {
            const title = this.querySelector('h3').textContent;
            const description = this.querySelector('p').textContent;
            
            showModal(
                `Valeur: ${title}`,
                `${description}\n\nCette valeur guide toutes nos décisions et actions au quotidien, de la création de contenu à l'accompagnement de nos étudiants.`,
                [
                    {
                        text: 'Fermer',
                        class: 'btn-outline',
                        action: () => closeModal()
                    }
                ]
            );
        });
    });
}

// ===== SCROLL PROGRESS INDICATOR =====
function setupScrollProgress() {
    const progressBar = document.createElement('div');
    progressBar.className = 'scroll-progress';
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        z-index: 10001;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', throttle(function() {
        const scrollTop = window.pageYOffset;
        const docHeight = document.body.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        
        progressBar.style.width = scrollPercent + '%';
    }, 16));
}

// ===== SMOOTH SCROLLING FOR INTERNAL LINKS =====
function setupSmoothScrolling() {
    const internalLinks = document.querySelectorAll('a[href^="#"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== LAZY LOADING FOR IMAGES =====
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== ACCESSIBILITY IMPROVEMENTS =====
function setupAccessibility() {
    // Add keyboard navigation for team members
    const teamMembers = document.querySelectorAll('.team-member');
    
    teamMembers.forEach(member => {
        member.setAttribute('tabindex', '0');
        member.setAttribute('role', 'button');
        member.setAttribute('aria-label', 'Voir les détails du membre de l\'équipe');
        
        member.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
    
    // Add ARIA labels for interactive elements
    const interactiveElements = document.querySelectorAll('.stat-item, .value-card, .partner-card');
    
    interactiveElements.forEach(element => {
        element.setAttribute('role', 'button');
        element.setAttribute('tabindex', '0');
        
        element.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// ===== PERFORMANCE OPTIMIZATIONS =====
function setupPerformanceOptimizations() {
    // Preload critical images
    const criticalImages = [
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face',
        'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face'
    ];
    
    criticalImages.forEach(src => {
        const link = document.createElement('link');
        link.rel = 'preload';
        link.as = 'image';
        link.href = src;
        document.head.appendChild(link);
    });
    
    // Debounce resize events
    window.addEventListener('resize', debounce(function() {
        // Recalculate animations on resize
        setupAboutAnimations();
    }, 250));
}

// ===== ANALYTICS TRACKING =====
function trackAboutPageEvents() {
    // Track section views
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionName = entry.target.className.split(' ')[0];
                trackEvent('section_view', { section: sectionName, page: 'about' });
            }
        });
    }, { threshold: 0.5 });
    
    sections.forEach(section => {
        sectionObserver.observe(section);
    });
    
    // Track team member interactions
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('click', function() {
            const memberName = this.querySelector('h3').textContent;
            trackEvent('team_member_view', { member_name: memberName });
        });
    });
}

// ===== INITIALIZE ALL FEATURES =====
function initializeAboutPage() {
    setupAboutAnimations();
    setupTeamInteractions();
    setupTimelineAnimations();
    setupCounterAnimations();
    setupParallaxEffects();
    setupMissionStats();
    setupPartnerInteractions();
    setupValueInteractions();
    setupScrollProgress();
    setupSmoothScrolling();
    setupLazyLoading();
    setupAccessibility();
    setupPerformanceOptimizations();
    trackAboutPageEvents();
    
    console.log('📖 About page fully initialized!');
}

// ===== UTILITY FUNCTIONS =====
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

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ===== EXPORT FOR GLOBAL ACCESS =====
window.AboutPage = {
    initializeAboutPage,
    setupTeamInteractions,
    setupTimelineAnimations,
    setupCounterAnimations
};

console.log('📖 About page JavaScript loaded successfully!');
