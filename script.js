// ===== DOM ELEMENTS =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const backToTopBtn = document.getElementById('back-to-top');
const typingText = document.getElementById('typing-text');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const contactForm = document.getElementById('contact-form');
const skillItems = document.querySelectorAll('.skill-item');
const statNumbers = document.querySelectorAll('.stat-number');
const langToggle = document.getElementById('lang-toggle');

// ===== LANGUAGE STATE =====
let currentLang = 'es';

// ===== PROFESSIONAL TITLES - BILINGUAL =====
const titlesES = [
    'Ingeniero Químico',
    'Líder de Planificación',
    'Especialista en Control de Proyectos',
    'Experto en Power BI & SAP'
];

const titlesEN = [
    'Chemical Engineer',
    'Planning Lead',
    'Project Control Specialist',
    'Power BI & SAP Expert'
];

let titles = titlesES;
let titleIndex = 0;

// ===== SIMPLE TITLE ROTATION (No typing effect - more executive) =====
function rotateTitles() {
    if (!typingText) return;

    // Fade out
    typingText.style.opacity = '0';

    setTimeout(() => {
        titleIndex = (titleIndex + 1) % titles.length;
        typingText.textContent = titles[titleIndex];
        // Fade in
        typingText.style.opacity = '1';
    }, 400);
}

function initTitleRotation() {
    if (!typingText) return;

    // Set initial title
    typingText.textContent = titles[0];
    typingText.style.transition = 'opacity 0.4s ease';

    // Rotate every 4 seconds
    setInterval(rotateTitles, 4000);
}

// ===== LANGUAGE TOGGLE =====
function toggleLanguage() {
    currentLang = currentLang === 'es' ? 'en' : 'es';

    // Update toggle button
    const langFlag = langToggle.querySelector('.lang-flag');
    const langText = langToggle.querySelector('.lang-text');

    if (currentLang === 'en') {
        langFlag.textContent = '🇺🇸';
        langText.textContent = 'EN';
        titles = titlesEN;
    } else {
        langFlag.textContent = '🇪🇸';
        langText.textContent = 'ES';
        titles = titlesES;
    }

    // Update all translatable elements
    updatePageLanguage();

    // Update current title immediately
    if (typingText) {
        typingText.textContent = titles[titleIndex];
    }

    // Save preference
    localStorage.setItem('preferredLang', currentLang);
}

function updatePageLanguage() {
    // Update all elements with data-es and data-en attributes
    const translatableElements = document.querySelectorAll('[data-es][data-en]');

    translatableElements.forEach(element => {
        const text = element.getAttribute(`data-${currentLang}`);
        if (text) {
            element.textContent = text;
        }
    });

    // Update placeholders for form inputs
    const inputsWithPlaceholders = document.querySelectorAll('[data-placeholder-es][data-placeholder-en]');

    inputsWithPlaceholders.forEach(input => {
        const placeholder = input.getAttribute(`data-placeholder-${currentLang}`);
        if (placeholder) {
            input.placeholder = placeholder;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
}

function loadSavedLanguage() {
    const savedLang = localStorage.getItem('preferredLang');
    if (savedLang && (savedLang === 'es' || savedLang === 'en') && savedLang !== currentLang) {
        toggleLanguage();
    }
}

// ===== NAVBAR SCROLL EFFECT =====
function handleNavbarScroll() {
    if (!navbar) return;
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ===== MOBILE MENU TOGGLE =====
function toggleMobileMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
}

// ===== CLOSE MOBILE MENU ON LINK CLICK =====
function closeMobileMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.classList.remove('active');
    navMenu.classList.remove('active');
    document.body.style.overflow = '';
}

// ===== ACTIVE NAV LINK ON SCROLL =====
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPos = window.scrollY + 200;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

        if (navLink && scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
            navLinks.forEach(link => link.classList.remove('active'));
            navLink.classList.add('active');
        }
    });
}

// ===== BACK TO TOP BUTTON =====
function handleBackToTop() {
    if (!backToTopBtn) return;
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===== PROJECT FILTER =====
function filterProjects(category) {
    projectCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');

        if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

// ===== SKILL BARS ANIMATION =====
function animateSkillBars() {
    skillItems.forEach(item => {
        const skillLevel = item.getAttribute('data-skill');
        const progressBar = item.querySelector('.skill-progress');

        if (progressBar && isElementInViewport(item)) {
            progressBar.style.width = `${skillLevel}%`;
        }
    });
}

// ===== STAT COUNTER - SIMPLE (No animation for executive look) =====
function displayStatNumbers() {
    statNumbers.forEach(stat => {
        if (!stat.classList.contains('displayed')) {
            stat.classList.add('displayed');
            const target = parseInt(stat.getAttribute('data-target'), 10);
            if (isNaN(target)) return;
            const suffix = stat.getAttribute('data-suffix') || '';
            stat.textContent = target + suffix;
        }
    });
}

// ===== UTILITY: CHECK IF ELEMENT IS IN VIEWPORT =====
function isElementInViewport(el) {
    const rect = el.getBoundingClientRect();
    return (
        rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.85 &&
        rect.bottom >= 0
    );
}

// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                const navbarHeight = navbar.offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                closeMobileMenu();
            }
        });
    });
}

// ===== CONTACT FORM HANDLING (Web3Forms) =====
async function handleContactForm(e) {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.btn-submit');
    const feedbackEl = document.getElementById('form-feedback');
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
        showFormFeedback(
            currentLang === 'es' ? 'Por favor ingresa un email valido.' : 'Please enter a valid email.',
            'error'
        );
        return;
    }

    const originalHTML = submitBtn.innerHTML;
    submitBtn.innerHTML = currentLang === 'es' ? 'Enviando...' : 'Sending...';
    submitBtn.disabled = true;

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify({
                access_key: data.access_key,
                name: data.name,
                email: data.email,
                subject: data.subject,
                message: data.message,
                botcheck: data.botcheck || ''
            })
        });

        const result = await response.json();

        if (result.success) {
            showFormFeedback(
                currentLang === 'es' ? 'Mensaje enviado correctamente. Te contactare pronto.' : 'Message sent successfully. I will get back to you soon.',
                'success'
            );
            contactForm.reset();
        } else {
            throw new Error(result.message || 'submission_failed');
        }
    } catch {
        // Fallback: open mailto client when network or API fails
        const subject = encodeURIComponent(data.subject || 'Contacto desde portafolio');
        const body = encodeURIComponent(`Nombre: ${data.name}\nEmail: ${data.email}\n\n${data.message}`);
        window.location.href = `mailto:nandrade.socias@gmail.com?subject=${subject}&body=${body}`;
        showFormFeedback(
            currentLang === 'es' ? 'Se abrio tu cliente de correo como alternativa.' : 'Your email client was opened as a fallback.',
            'info'
        );
    } finally {
        submitBtn.innerHTML = originalHTML;
        submitBtn.disabled = false;
    }
}

function showFormFeedback(message, type) {
    const feedbackEl = document.getElementById('form-feedback');
    if (!feedbackEl) return;
    feedbackEl.textContent = message;
    feedbackEl.className = `form-feedback form-feedback--${type}`;
    setTimeout(() => { feedbackEl.textContent = ''; feedbackEl.className = ''; }, 6000);
}

// ===== FORM FIELD INLINE VALIDATION =====
function initFormValidation() {
    if (!contactForm) return;
    const fields = contactForm.querySelectorAll('input[required], textarea[required]');
    fields.forEach(field => {
        field.addEventListener('blur', () => {
            const errorEl = document.getElementById(`${field.id}-error`);
            if (!errorEl) return;
            if (!field.validity.valid) {
                const label = field.previousElementSibling ? field.previousElementSibling.textContent : field.name;
                const msg = currentLang === 'es'
                    ? `${label} es requerido.`
                    : `${label} is required.`;
                errorEl.textContent = field.type === 'email'
                    ? (currentLang === 'es' ? 'Ingresa un email valido.' : 'Enter a valid email.')
                    : msg;
            } else {
                errorEl.textContent = '';
            }
        });
        field.addEventListener('input', () => {
            const errorEl = document.getElementById(`${field.id}-error`);
            if (errorEl && field.validity.valid) errorEl.textContent = '';
        });
    });
}

// ===== INTERSECTION OBSERVER FOR SUBTLE FADE-IN =====
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');

                // Animate skill bars when skills section is visible
                if (entry.target.closest('.habilidades')) {
                    animateSkillBars();
                }

                // Display stat numbers when about section is visible
                if (entry.target.closest('.sobre-mi')) {
                    displayStatNumbers();
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.timeline-item, .project-card, .skills-category, .education-item, .certification-item, .sobre-mi-stats').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// ===== KEYBOARD NAVIGATION =====
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
            closeMobileMenu();
        }
    });
}

// ===== DYNAMIC FOOTER YEAR =====
function updateFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
}

// ===== INITIALIZE =====
function init() {
    // Load saved language preference
    loadSavedLanguage();

    // Start title rotation (replaces typing effect)
    initTitleRotation();

    // Initialize smooth scroll
    initSmoothScroll();

    // Initialize intersection observer for fade-in effects
    initIntersectionObserver();

    // Initialize keyboard navigation
    initKeyboardNavigation();

    // Update footer year
    updateFooterYear();

    // Event Listeners (passive scroll for performance)
    window.addEventListener('scroll', () => {
        handleNavbarScroll();
        handleBackToTop();
        updateActiveNavLink();
    }, { passive: true });

    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    navLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', scrollToTop);
    }

    // Language toggle
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterProjects(btn.getAttribute('data-filter'));
        });
    });

    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
        initFormValidation();
    }

    // Initial calls
    handleNavbarScroll();
    handleBackToTop();
    updateActiveNavLink();
}

// ===== RUN ON DOM READY =====
document.addEventListener('DOMContentLoaded', init);

// ===== ON LOAD =====
window.addEventListener('load', () => {
    document.body.classList.add('loaded');

    // Initialize skill bars and stats after short delay
    setTimeout(() => {
        animateSkillBars();
        displayStatNumbers();
    }, 300);
});
