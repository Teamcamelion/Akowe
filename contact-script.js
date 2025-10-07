// ===== CONTACT PAGE JAVASCRIPT =====

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    initializeContactPage();
});

function initializeContactPage() {
    setupContactForm();
    setupFAQ();
    setupFloatingIcons();
    setupMethodCards();
    setupFormValidation();
    setupCharacterCounter();
    setupFormSubmission();
}

// ===== CONTACT FORM FUNCTIONALITY =====
function setupContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    // Add form animations
    const formGroups = form.querySelectorAll('.form-group');
    formGroups.forEach((group, index) => {
        group.style.opacity = '0';
        group.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            group.style.transition = 'all 0.5s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ===== FORM VALIDATION =====
function setupFormValidation() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    const inputs = form.querySelectorAll('input, select, textarea');
    
    inputs.forEach(input => {
        // Real-time validation
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
        
        // Special handling for email
        if (input.type === 'email') {
            input.addEventListener('input', validateEmail);
        }
        
        // Special handling for phone
        if (input.type === 'tel') {
            input.addEventListener('input', formatPhoneNumber);
        }
    });
}

function validateField(event) {
    const field = event.target;
    const value = field.value.trim();
    
    // Remove existing error
    clearFieldError(event);
    
    // Required field validation
    if (field.hasAttribute('required') && !value) {
        showFieldError(field, 'Ce champ est obligatoire');
        return false;
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer une adresse email valide');
            return false;
        }
    }
    
    // Phone validation
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{8,}$/;
        if (!phoneRegex.test(value)) {
            showFieldError(field, 'Veuillez entrer un numéro de téléphone valide');
            return false;
        }
    }
    
    return true;
}

function validateEmail(event) {
    const field = event.target;
    const value = field.value.trim();
    
    if (value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(value)) {
            showFieldSuccess(field);
        } else {
            showFieldError(field, 'Format d\'email invalide');
        }
    }
}

function formatPhoneNumber(event) {
    const field = event.target;
    let value = field.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.startsWith('229')) {
            value = '+229 ' + value.substring(3);
        } else if (value.startsWith('0')) {
            value = '+229 ' + value.substring(1);
        } else {
            value = '+229 ' + value;
        }
    }
    
    field.value = value;
}

function showFieldError(field, message) {
    clearFieldError({ target: field });
    
    field.style.borderColor = '#ef4444';
    field.style.boxShadow = '0 0 0 3px rgba(239, 68, 68, 0.1)';
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.textContent = message;
    errorDiv.style.color = '#ef4444';
    errorDiv.style.fontSize = '0.8rem';
    errorDiv.style.marginTop = '4px';
    errorDiv.style.animation = 'fadeInUp 0.3s ease';
    
    field.parentNode.appendChild(errorDiv);
}

function showFieldSuccess(field) {
    clearFieldError({ target: field });
    
    field.style.borderColor = '#10b981';
    field.style.boxShadow = '0 0 0 3px rgba(16, 185, 129, 0.1)';
    
    const successDiv = document.createElement('div');
    successDiv.className = 'field-success';
    successDiv.innerHTML = '<i class="fas fa-check"></i> Email valide';
    successDiv.style.color = '#10b981';
    successDiv.style.fontSize = '0.8rem';
    successDiv.style.marginTop = '4px';
    successDiv.style.animation = 'fadeInUp 0.3s ease';
    
    field.parentNode.appendChild(successDiv);
}

function clearFieldError(event) {
    const field = event.target;
    
    field.style.borderColor = '';
    field.style.boxShadow = '';
    
    const existingError = field.parentNode.querySelector('.field-error');
    const existingSuccess = field.parentNode.querySelector('.field-success');
    
    if (existingError) {
        existingError.remove();
    }
    if (existingSuccess) {
        existingSuccess.remove();
    }
}

// ===== CHARACTER COUNTER =====
function setupCharacterCounter() {
    const messageField = document.getElementById('message');
    const charCounter = document.getElementById('charCount');
    
    if (!messageField || !charCounter) return;
    
    messageField.addEventListener('input', function() {
        const length = this.value.length;
        charCounter.textContent = length;
        
        // Change color based on length
        if (length > 450) {
            charCounter.style.color = '#ef4444';
        } else if (length > 400) {
            charCounter.style.color = '#f59e0b';
        } else {
            charCounter.style.color = '#6b7280';
        }
        
        // Limit to 500 characters
        if (length > 500) {
            this.value = this.value.substring(0, 500);
            charCounter.textContent = '500';
        }
    });
}

// ===== FORM SUBMISSION =====
function setupFormSubmission() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', handleFormSubmission);
}

function handleFormSubmission(event) {
    event.preventDefault();
    
    const form = event.target;
    const submitBtn = form.querySelector('.btn-submit');
    
    // Validate all fields
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField({ target: input })) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Veuillez corriger les erreurs dans le formulaire', 'error');
        return;
    }
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
        // Reset form
        form.reset();
        document.getElementById('charCount').textContent = '0';
        
        // Reset button
        submitBtn.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success message
        showNotification('Message envoyé avec succès ! Nous vous répondrons rapidement.', 'success');
        
        // Animate success
        animateFormSuccess();
        
    }, 2000);
}

function animateFormSuccess() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    // Create success overlay
    const overlay = document.createElement('div');
    overlay.className = 'form-success-overlay';
    overlay.innerHTML = `
        <div class="success-content">
            <div class="success-icon">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3>Message envoyé !</h3>
            <p>Merci pour votre message. Notre équipe vous répondra dans les plus brefs délais.</p>
        </div>
    `;
    
    // Style the overlay
    overlay.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.95);
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 24px;
        z-index: 10;
        animation: fadeIn 0.5s ease;
    `;
    
    form.style.position = 'relative';
    form.appendChild(overlay);
    
    // Remove overlay after 3 seconds
    setTimeout(() => {
        overlay.style.animation = 'fadeOut 0.5s ease';
        setTimeout(() => {
            overlay.remove();
        }, 500);
    }, 3000);
}

// ===== FAQ FUNCTIONALITY =====
function setupFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
}

// ===== FLOATING ICONS =====
function setupFloatingIcons() {
    const floatingIcons = document.querySelectorAll('.floating-icon');
    
    floatingIcons.forEach(icon => {
        icon.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(1.2) rotate(360deg)';
            this.style.background = 'rgba(255, 255, 255, 0.4)';
            
            setTimeout(() => {
                this.style.transform = '';
                this.style.background = '';
            }, 300);
            
            // Show tooltip
            showIconTooltip(this);
        });
        
        // Add hover effects
        icon.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1) translateY(-5px)';
        });
        
        icon.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });
}

function showIconTooltip(icon) {
    const tooltips = {
        'icon-1': 'Envoyez-nous un email',
        'icon-2': 'Appelez-nous directement',
        'icon-3': 'Chattez avec nous',
        'icon-4': 'Visitez notre bureau'
    };
    
    const iconClass = Array.from(icon.classList).find(cls => cls.startsWith('icon-'));
    const message = tooltips[iconClass] || 'Contactez-nous';
    
    showNotification(message, 'info');
}

// ===== METHOD CARDS =====
function setupMethodCards() {
    const methodCards = document.querySelectorAll('.method-card');
    
    methodCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
        
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'translateY(-5px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// ===== UTILITY FUNCTIONS =====
function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Email copié dans le presse-papiers !', 'success');
        }).catch(() => {
            fallbackCopyToClipboard(text);
        });
    } else {
        fallbackCopyToClipboard(text);
    }
}

function fallbackCopyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        document.execCommand('copy');
        showNotification('Email copié dans le presse-papiers !', 'success');
    } catch (err) {
        showNotification('Impossible de copier l\'email', 'error');
    }
    
    document.body.removeChild(textArea);
}

function callNumber(phoneNumber) {
    window.location.href = `tel:${phoneNumber}`;
    showNotification('Ouverture de l\'application téléphone...', 'info');
}

function openWhatsApp(phoneNumber) {
    const message = encodeURIComponent('Bonjour ! Je souhaite obtenir des informations sur vos formations.');
    const url = `https://wa.me/${phoneNumber.replace(/\D/g, '')}?text=${message}`;
    window.open(url, '_blank');
    showNotification('Ouverture de WhatsApp...', 'info');
}

function openMaps(address) {
    const encodedAddress = encodeURIComponent(address);
    const url = `https://www.google.com/maps/search/?api=1&query=${encodedAddress}`;
    window.open(url, '_blank');
    showNotification('Ouverture de Google Maps...', 'info');
}

// ===== NOTIFICATION SYSTEM =====
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    const icons = {
        success: 'fas fa-check-circle',
        error: 'fas fa-exclamation-circle',
        info: 'fas fa-info-circle',
        warning: 'fas fa-exclamation-triangle'
    };
    
    notification.innerHTML = `
        <div class="notification-content">
            <i class="${icons[type]}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: white;
        border-radius: 12px;
        padding: 16px 20px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 300px;
        max-width: 400px;
        animation: slideInRight 0.3s ease;
        border-left: 4px solid ${getNotificationColor(type)};
    `;
    
    // Add notification content styles
    const content = notification.querySelector('.notification-content');
    content.style.cssText = `
        display: flex;
        align-items: center;
        gap: 8px;
        flex: 1;
    `;
    
    content.querySelector('i').style.cssText = `
        color: ${getNotificationColor(type)};
        font-size: 1.2rem;
    `;
    
    content.querySelector('span').style.cssText = `
        color: #374151;
        font-weight: 500;
    `;
    
    // Add close button styles
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        padding: 4px;
        border-radius: 4px;
        transition: all 0.2s ease;
    `;
    
    closeBtn.addEventListener('mouseenter', function() {
        this.style.background = '#f3f4f6';
        this.style.color = '#374151';
    });
    
    closeBtn.addEventListener('mouseleave', function() {
        this.style.background = 'none';
        this.style.color = '#9ca3af';
    });
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

function getNotificationColor(type) {
    const colors = {
        success: '#10b981',
        error: '#ef4444',
        info: '#3b82f6',
        warning: '#f59e0b'
    };
    return colors[type] || colors.info;
}

// ===== ANIMATIONS CSS =====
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
    
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
    
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    .success-content {
        text-align: center;
    }
    
    .success-icon {
        font-size: 3rem;
        color: #10b981;
        margin-bottom: 16px;
    }
    
    .success-content h3 {
        color: #1f2937;
        margin-bottom: 8px;
        font-size: 1.5rem;
    }
    
    .success-content p {
        color: #6b7280;
        line-height: 1.5;
    }
`;
document.head.appendChild(style);


