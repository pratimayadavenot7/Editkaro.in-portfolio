// ============================================
// PORTFOLIO DATA
// ============================================

const portfolioData = [
    // Short Form Videos
    {
        id: 1,
        title: "TikTok Viral Edit #1",
        category: "short-form",
        videoId: "dQw4w9WgXcQ",
        description: "Fast-paced 15-second TikTok edit with trending audio"
    },
    {
        id: 2,
        title: "Instagram Reels Collection",
        category: "short-form",
        videoId: "dQw4w9WgXcQ",
        description: "Trending short-form content for Instagram Reels"
    },
    {
        id: 3,
        title: "YouTube Shorts Compilation",
        category: "short-form",
        videoId: "dQw4w9WgXcQ",
        description: "Mobile-optimized vertical video content"
    },
    
    // Long Form Videos
    {
        id: 4,
        title: "Documentary Feature",
        category: "long-form",
        videoId: "dQw4w9WgXcQ",
        description: "In-depth storytelling and cinematic narrative"
    },
    {
        id: 5,
        title: "Brand Story Documentary",
        category: "long-form",
        videoId: "dQw4w9WgXcQ",
        description: "Company narrative and mission-driven content"
    },
    {
        id: 6,
        title: "Tutorial Series",
        category: "long-form",
        videoId: "dQw4w9WgXcQ",
        description: "Educational long-form content and how-to guides"
    },
    
    // Gaming Videos
    {
        id: 7,
        title: "Gaming Highlights Reel",
        category: "gaming",
        videoId: "dQw4w9WgXcQ",
        description: "Best gameplay moments and epic fails"
    },
    {
        id: 8,
        title: "Esports Montage",
        category: "gaming",
        videoId: "dQw4w9WgXcQ",
        description: "Professional esports highlights and gameplay"
    },
    {
        id: 9,
        title: "Speedrun Challenge Edit",
        category: "gaming",
        videoId: "dQw4w9WgXcQ",
        description: "Fast-paced gaming action and speedrun highlights"
    },
    
    // Sports Videos
    {
        id: 10,
        title: "Football Goals Compilation",
        category: "sports",
        videoId: "dQw4w9WgXcQ",
        description: "Epic football goals and match-winning moments"
    },
    {
        id: 11,
        title: "Cricket Highlights",
        category: "sports",
        videoId: "dQw4w9WgXcQ",
        description: "Match highlights and stunning cricket performances"
    },
    {
        id: 12,
        title: "Sports Training Montage",
        category: "sports",
        videoId: "dQw4w9WgXcQ",
        description: "Athlete training sessions and development"
    },
    
    // eCommerce Ads
    {
        id: 13,
        title: "Product Launch Ad",
        category: "ecommerce",
        videoId: "dQw4w9WgXcQ",
        description: "High-conversion product advertisement video"
    },
    {
        id: 14,
        title: "Fashion Product Promo",
        category: "ecommerce",
        videoId: "dQw4w9WgXcQ",
        description: "Clothing line showcase and product highlights"
    },
    {
        id: 15,
        title: "Sales Campaign Video",
        category: "ecommerce",
        videoId: "dQw4w9WgXcQ",
        description: "Promotional product video for seasonal sales"
    },
    
    // Documentary Style
    {
        id: 16,
        title: "Life Story Documentary",
        category: "documentary",
        videoId: "dQw4w9WgXcQ",
        description: "Cinematic documentary with personal narrative"
    },
    {
        id: 17,
        title: "Journey Film",
        category: "documentary",
        videoId: "dQw4w9WgXcQ",
        description: "Travel documentary with storytelling mastery"
    },
    {
        id: 18,
        title: "Cultural Documentary",
        category: "documentary",
        videoId: "dQw4w9WgXcQ",
        description: "Cultural exploration and documentary piece"
    },
    
    // Anime Videos
    {
        id: 19,
        title: "Anime AMV - Action",
        category: "anime",
        videoId: "dQw4w9WgXcQ",
        description: "Anime music video with dynamic action scenes"
    },
    {
        id: 20,
        title: "Anime Compilation",
        category: "anime",
        videoId: "dQw4w9WgXcQ",
        description: "Epic anime action montage"
    },
    {
        id: 21,
        title: "Anime Series Trailer",
        category: "anime",
        videoId: "dQw4w9WgXcQ",
        description: "Anime trailer and series promotion"
    },
    
    // Ads/Advertisements
    {
        id: 22,
        title: "Social Media Advertisement",
        category: "ads",
        videoId: "dQw4w9WgXcQ",
        description: "Targeted social media ad campaign video"
    },
    {
        id: 23,
        title: "Brand Announcement",
        category: "ads",
        videoId: "dQw4w9WgXcQ",
        description: "Company announcement and brand promotion"
    },
    {
        id: 24,
        title: "Influencer Collaboration",
        category: "ads",
        videoId: "dQw4w9WgXcQ",
        description: "Influencer partnership advertisement"
    },
    
    // Color Grading
    {
        id: 25,
        title: "Cinematic Color Grade",
        category: "color-grading",
        videoId: "dQw4w9WgXcQ",
        description: "Professional color correction and grading"
    },
    {
        id: 26,
        title: "Drone Footage Grade",
        category: "color-grading",
        videoId: "dQw4w9WgXcQ",
        description: "Aerial footage with stunning color grading"
    },
    {
        id: 27,
        title: "Vintage Color Grade",
        category: "color-grading",
        videoId: "dQw4w9WgXcQ",
        description: "Vintage aesthetic with professional color grading"
    }
];

// ============================================
// DOM ELEMENTS
// ============================================

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioGrid = document.getElementById('portfolioGrid');
const noResults = document.getElementById('noResults');
const videoModal = document.getElementById('videoModal');
const closeModalBtn = document.querySelector('.close-modal');
const contactForm = document.getElementById('contactForm');
let currentFilter = 'all';

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderPortfolio('all');
    setupEventListeners();
    setupIntersectionObserver();
    setupNavigation();
});

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Hamburger menu
    hamburger?.addEventListener('click', toggleMobileMenu);

    // Close mobile menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
            hamburger?.classList.remove('active');
        });
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterBtns.forEach(b => b.classList.remove('active'));
            e.target.closest('.filter-btn').classList.add('active');
            currentFilter = e.target.closest('.filter-btn').dataset.filter;
            renderPortfolio(currentFilter);
        });
    });

    // Modal close
    closeModalBtn?.addEventListener('click', closeModal);
    videoModal?.addEventListener('click', (e) => {
        if (e.target === videoModal) closeModal();
    });

    // Keyboard escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Contact form
    contactForm?.addEventListener('submit', handleContactForm);
}

// ============================================
// NAVIGATION FUNCTIONS
// ============================================

function toggleMobileMenu() {
    navMenu?.classList.toggle('active');
    hamburger?.classList.toggle('active');
}

function setupNavigation() {
    window.addEventListener('scroll', () => {
        updateActiveNavLink();
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

function updateActiveNavLink() {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 60) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// ============================================
// PORTFOLIO RENDERING
// ============================================

function renderPortfolio(filter) {
    let filteredData = portfolioData;

    if (filter !== 'all') {
        filteredData = portfolioData.filter(video => video.category === filter);
    }

    portfolioGrid.innerHTML = '';

    if (filteredData.length === 0) {
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    filteredData.forEach((video, index) => {
        const card = createPortfolioCard(video);
        card.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s both`;
        portfolioGrid.appendChild(card);
    });

    // Add click listeners to new cards
    document.querySelectorAll('.portfolio-card').forEach(card => {
        card.addEventListener('click', () => {
            const videoId = card.dataset.videoId;
            const title = card.dataset.title;
            const desc = card.dataset.desc;
            openModal(videoId, title, desc);
        });
    });
}

function createPortfolioCard(video) {
    const card = document.createElement('div');
    card.className = 'portfolio-card';
    card.dataset.videoId = video.videoId;
    card.dataset.title = video.title;
    card.dataset.desc = video.description;

    card.innerHTML = `
        <div class="portfolio-image">
            <iframe src="https://www.youtube.com/embed/jefp7vkPnuE" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen></iframe>
            <div class="portfolio-overlay">
                <div class="play-button">
                    <i class="fas fa-play"></i>
                </div>
            </div>
        </div>
        <div class="portfolio-info">
            <span class="portfolio-category">${formatCategory(video.category)}</span>
            <h3>${video.title}</h3>
            <p class="portfolio-desc">${video.description}</p>
        </div>
    `;

    return card;
}

function formatCategory(category) {
    return category
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// ============================================
// MODAL FUNCTIONS
// ============================================

function openModal(videoId, title, description) {
    const lightboxVideo = document.getElementById('lightboxVideo');
    const videoTitle = document.getElementById('videoTitle');
    const videoDesc = document.getElementById('videoDesc');

    lightboxVideo.src = `https://www.youtube.com/embed/jefp7vkPnuE`;
    videoTitle.textContent = title;
    videoDesc.textContent = description;

    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Focus on close button for accessibility
    closeModalBtn.focus();
}

function closeModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    document.getElementById('lightboxVideo').src = '';
}

// ============================================
// CONTACT FORM
// ============================================

function handleContactForm(e) {
    e.preventDefault();

    const name = e.target[0].value;
    const email = e.target[1].value;
    const message = e.target[2].value;

    // Validate
    if (!name.trim() || !email.trim() || !message.trim()) {
        alert('Please fill in all fields');
        return;
    }

    if (!isValidEmail(email)) {
        alert('Please enter a valid email');
        return;
    }

    // Show success message
    const btn = e.target.querySelector('.cta-btn');
    const originalText = btn.textContent;
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #4ade80, #22c55e)';

    // Reset form
    e.target.reset();

    // Restore button
    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
    }, 3000);

    // In production, send to backend
    console.log('Form submitted:', { name, email, message });
}

function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ============================================
// INTERSECTION OBSERVER (Scroll Animations)
// ============================================

function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.portfolio-card, .stat-card, .info-card').forEach(el => {
        el.classList.add('scroll-fade');
        observer.observe(el);
    });
}

// ============================================
// SMOOTH SCROLL
// ============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// ============================================
// WINDOW RESIZE HANDLER
// ============================================

window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu?.classList.remove('active');
        hamburger?.classList.remove('active');
    }
});
