// ===== COURSES PAGE SPECIFIC JAVASCRIPT =====

// ===== GLOBAL VARIABLES =====
let currentCategory = 'all';
let currentLevel = 'all';
let currentDuration = 'all';
let currentPrice = 'all';
let currentView = 'grid';
let searchQuery = '';

// ===== DOM ELEMENTS =====
const searchInput = document.getElementById('course-search');
const filterTabs = document.querySelectorAll('.filter-tab');
const levelFilter = document.getElementById('level-filter');
const durationFilter = document.getElementById('duration-filter');
const priceFilter = document.getElementById('price-filter');
const viewButtons = document.querySelectorAll('.view-btn');
const coursesGrid = document.getElementById('courses-grid');
const courseCards = document.querySelectorAll('.course-card');

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    initializeCoursesPage();
});

function initializeCoursesPage() {
    setupSearch();
    setupCategoryFilters();
    setupDropdownFilters();
    setupViewToggle();
    setupCourseInteractions();
    
    console.log('📚 Courses page initialized successfully!');
}

// ===== SEARCH FUNCTIONALITY =====
function setupSearch() {
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            searchQuery = this.value.toLowerCase().trim();
            filterCourses();
        });
    }
}

// ===== CATEGORY FILTERS =====
function setupCategoryFilters() {
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            filterTabs.forEach(t => t.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Update current category
            currentCategory = this.getAttribute('data-category');
            
            // Filter courses
            filterCourses();
            
            // Track event
            trackEvent('category_filter', { category: currentCategory });
        });
    });
}

// ===== DROPDOWN FILTERS =====
function setupDropdownFilters() {
    if (levelFilter) {
        levelFilter.addEventListener('change', function() {
            currentLevel = this.value;
            filterCourses();
            trackEvent('level_filter', { level: currentLevel });
        });
    }
    
    if (durationFilter) {
        durationFilter.addEventListener('change', function() {
            currentDuration = this.value;
            filterCourses();
            trackEvent('duration_filter', { duration: currentDuration });
        });
    }
    
    if (priceFilter) {
        priceFilter.addEventListener('change', function() {
            currentPrice = this.value;
            filterCourses();
            trackEvent('price_filter', { price: currentPrice });
        });
    }
}

// ===== VIEW TOGGLE =====
function setupViewToggle() {
    viewButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            viewButtons.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Update current view
            currentView = this.getAttribute('data-view');
            
            // Update grid class
            if (coursesGrid) {
                coursesGrid.classList.toggle('list-view', currentView === 'list');
            }
            
            // Track event
            trackEvent('view_toggle', { view: currentView });
        });
    });
}

// ===== COURSE INTERACTIONS =====
function setupCourseInteractions() {
    // Course card hover effects
    courseCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Play button animations
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            
            // Add ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

// ===== FILTERING LOGIC =====
function filterCourses() {
    if (!courseCards.length) return;
    
    let visibleCount = 0;
    
    courseCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const level = card.getAttribute('data-level');
        const duration = card.getAttribute('data-duration');
        const price = card.getAttribute('data-price');
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('p').textContent.toLowerCase();
        
        // Check category filter
        const categoryMatch = currentCategory === 'all' || category === currentCategory;
        
        // Check level filter
        const levelMatch = currentLevel === 'all' || level === currentLevel;
        
        // Check duration filter
        const durationMatch = currentDuration === 'all' || 
            (currentDuration === '30' && parseInt(duration) <= 30) ||
            (currentDuration === '60' && parseInt(duration) <= 60) ||
            (currentDuration === '120' && parseInt(duration) <= 120);
        
        // Check price filter
        const priceMatch = currentPrice === 'all' || price === currentPrice;
        
        // Check search query
        const searchMatch = !searchQuery || 
            title.includes(searchQuery) || 
            description.includes(searchQuery);
        
        // Show/hide card based on all filters
        if (categoryMatch && levelMatch && durationMatch && priceMatch && searchMatch) {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.transform = 'translateY(0)';
            visibleCount++;
        } else {
            card.style.display = 'none';
            card.style.opacity = '0';
            card.style.visibility = 'hidden';
            card.style.transform = 'translateY(20px)';
        }
    });
    
    // Update results count
    updateResultsCount(visibleCount);
    
    // Show no results message if needed
    showNoResultsMessage(visibleCount === 0);
}

// ===== RESULTS COUNT =====
function updateResultsCount(count) {
    let resultsElement = document.getElementById('results-count');
    
    if (!resultsElement) {
        resultsElement = document.createElement('div');
        resultsElement.id = 'results-count';
        resultsElement.className = 'results-count';
        resultsElement.style.cssText = `
            text-align: center;
            margin: 20px 0;
            padding: 12px 24px;
            background: var(--gray-100);
            border-radius: 12px;
            color: var(--gray-600);
            font-weight: 500;
        `;
        
        const coursesHeader = document.querySelector('.courses-header');
        if (coursesHeader) {
            coursesHeader.appendChild(resultsElement);
        }
    }
    
    resultsElement.textContent = `${count} cours trouvé${count > 1 ? 's' : ''}`;
}

// ===== NO RESULTS MESSAGE =====
function showNoResultsMessage(show) {
    let noResultsElement = document.getElementById('no-results');
    
    if (show && !noResultsElement) {
        noResultsElement = document.createElement('div');
        noResultsElement.id = 'no-results';
        noResultsElement.className = 'no-results';
        noResultsElement.innerHTML = `
            <div style="text-align: center; padding: 60px 20px;">
                <div style="font-size: 4rem; margin-bottom: 20px;">🔍</div>
                <h3 style="color: var(--gray-700); margin-bottom: 12px;">Aucun cours trouvé</h3>
                <p style="color: var(--gray-500); margin-bottom: 24px;">
                    Essayez de modifier vos critères de recherche ou de supprimer certains filtres.
                </p>
                <button onclick="clearAllFilters()" class="btn btn-primary">
                    <i class="fas fa-refresh"></i>
                    Réinitialiser les filtres
                </button>
            </div>
        `;
        
        if (coursesGrid) {
            coursesGrid.appendChild(noResultsElement);
        }
    } else if (!show && noResultsElement) {
        noResultsElement.remove();
    }
}

// ===== CLEAR ALL FILTERS =====
function clearAllFilters() {
    // Reset search
    if (searchInput) {
        searchInput.value = '';
        searchQuery = '';
    }
    
    // Reset category filter
    filterTabs.forEach(tab => tab.classList.remove('active'));
    const allTab = document.querySelector('[data-category="all"]');
    if (allTab) allTab.classList.add('active');
    currentCategory = 'all';
    
    // Reset dropdown filters
    if (levelFilter) {
        levelFilter.value = 'all';
        currentLevel = 'all';
    }
    
    if (durationFilter) {
        durationFilter.value = 'all';
        currentDuration = 'all';
    }
    
    if (priceFilter) {
        priceFilter.value = 'all';
        currentPrice = 'all';
    }
    
    // Filter courses
    filterCourses();
    
    // Track event
    trackEvent('filters_cleared');
}

// ===== LOAD MORE COURSES =====
function loadMoreCourses() {
    showNotification('🔄 Chargement de plus de cours...', 'info');
    
    // Simulate loading more courses
    setTimeout(() => {
        showNotification('✅ Plus de cours chargés !', 'success');
        
        // Here you would typically make an API call to load more courses
        // For now, we'll just show a message
        trackEvent('load_more_courses');
    }, 1500);
}

// ===== COURSE FUNCTIONS =====
function playCourse(courseId) {
    showNotification(`🎥 Lecture du cours ${courseId} en cours...`, 'info');
    
    // Simulate course loading
    setTimeout(() => {
        showNotification('✅ Cours chargé avec succès !', 'success');
    }, 1500);
    
    trackEvent('course_play', { course_id: courseId });
}

function enrollCourse(courseId) {
    const courseName = getCourseName(courseId);
    showModal('Inscription au cours', `Voulez-vous vous inscrire au cours "${courseName}" ?`, [
        {
            text: 'Annuler',
            class: 'btn-outline',
            action: () => closeModal()
        },
        {
            text: 'S\'inscrire',
            class: 'btn-primary',
            action: () => {
                closeModal();
                processEnrollment(courseId);
            }
        }
    ]);
    
    trackEvent('course_enroll_click', { course_id: courseId });
}

function getCourseName(courseId) {
    const courseNames = {
        1: 'Marketing Digital pour Débutants',
        2: 'Excel Avancé - Tableaux de Bord',
        3: 'Gestion de Projet Agile',
        4: 'Communication Professionnelle',
        5: 'Design Graphique avec Canva',
        6: 'Développement Web Frontend'
    };
    return courseNames[courseId] || 'Cours inconnu';
}

function processEnrollment(courseId) {
    showNotification('🔄 Traitement de votre inscription...', 'info');
    
    // Simulate enrollment process
    setTimeout(() => {
        showNotification('🎉 Inscription réussie ! Bienvenue dans le cours !', 'success');
        
        // Update button state
        const button = document.querySelector(`[onclick="enrollCourse(${courseId})"]`);
        if (button) {
            button.innerHTML = '<i class="fas fa-check"></i> Inscrit';
            button.classList.remove('btn-primary');
            button.classList.add('btn-secondary');
            button.onclick = null;
        }
    }, 2000);
    
    trackEvent('course_enrolled', { course_id: courseId });
}

function toggleFavorite(courseId) {
    const button = document.querySelector(`[onclick="toggleFavorite(${courseId})"]`);
    const icon = button.querySelector('i');
    
    if (button.classList.contains('active')) {
        button.classList.remove('active');
        icon.classList.remove('fas');
        icon.classList.add('far');
        showNotification('Cours retiré des favoris', 'info');
    } else {
        button.classList.add('active');
        icon.classList.remove('far');
        icon.classList.add('fas');
        showNotification('Cours ajouté aux favoris ❤️', 'success');
    }
    
    trackEvent('course_favorite_toggle', { course_id: courseId });
}

function shareCourse(courseId) {
    const courseName = getCourseName(courseId);
    const shareText = `Découvrez ce cours sur Akowé : ${courseName}`;
    
    if (navigator.share) {
        navigator.share({
            title: courseName,
            text: shareText,
            url: window.location.href
        });
    } else {
        // Fallback pour les navigateurs qui ne supportent pas l'API Share
        navigator.clipboard.writeText(shareText + ' - ' + window.location.href).then(() => {
            showNotification('Lien copié dans le presse-papiers !', 'success');
        });
    }
    
    trackEvent('course_shared', { course_id: courseId });
}

// ===== ANALYTICS TRACKING =====
function trackEvent(eventName, properties = {}) {
    // Placeholder for analytics tracking
    console.log('📊 Event tracked:', eventName, properties);
    
    // Example: Google Analytics 4
    // gtag('event', eventName, properties);
}

// ===== CSS ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== EXPORT FOR GLOBAL ACCESS =====
window.CoursesPage = {
    filterCourses,
    clearAllFilters,
    loadMoreCourses,
    playCourse,
    enrollCourse,
    toggleFavorite,
    shareCourse
};

console.log('📚 Courses page JavaScript loaded successfully!');
