// Simple JavaScript for interactivity
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll on nav link click
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Add fade-in effect to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.opacity = '0';
        section.style.animation = `fadeInUp 0.8s ease-out ${index * 0.1}s forwards`;
    });
});

// Add CSS animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Slideshow functionality
let slideIndex = 1;
let slideInterval = null;
const SLIDE_DELAY = 2500; // 2.5 seconds (shorter autoplay)
let slideCounterEl = null; // element to show current/total slides

function changeSlide(n) {
    stopAutoPlay();
    showSlide(slideIndex += n);
    startAutoPlay();
}

function currentSlide(n) {
    stopAutoPlay();
    showSlide(slideIndex = n);
    startAutoPlay();
}

function showSlide(n) {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    if (slides.length === 0) return;

    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('active', 'fade');
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }

    slides[slideIndex - 1].classList.add('active', 'fade');
    if (dots[slideIndex - 1]) dots[slideIndex - 1].classList.add('active');
}

function startAutoPlay() {
    if (slideInterval) return; // already running
    slideInterval = setInterval(() => {
        slideIndex += 1;
        showSlide(slideIndex);
    }, SLIDE_DELAY);
}

function stopAutoPlay() {
    if (slideInterval) {
        clearInterval(slideInterval);
        slideInterval = null;
    }
}

// Initialize slideshow on page load
document.addEventListener('DOMContentLoaded', function() {
    showSlide(slideIndex);
    startAutoPlay();

    // Pause on hover over slideshow container
    const container = document.querySelector('.slideshow-container');
    if (container) {
        container.addEventListener('mouseenter', stopAutoPlay);
        container.addEventListener('mouseleave', startAutoPlay);
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') changeSlide(-1);
        if (e.key === 'ArrowRight') changeSlide(1);
    });

    // Attach listeners to prev/next controls (in case inline onclick isn't firing)
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    if (prevBtn) prevBtn.addEventListener('click', (e) => { e.preventDefault(); changeSlide(-1); });
    if (nextBtn) nextBtn.addEventListener('click', (e) => { e.preventDefault(); changeSlide(1); });

    // Attach listeners to dots (programmatically) to ensure they call currentSlide
    const dotElems = document.querySelectorAll('.dot');
    dotElems.forEach((dot, idx) => {
        dot.addEventListener('click', (e) => { e.preventDefault(); currentSlide(idx + 1); });
    });
});
