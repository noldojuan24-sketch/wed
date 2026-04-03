// Carousel Variables
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-slide');
const indicators = document.querySelectorAll('.indicator');

// Show slide at index
function showSlide(index) {
    // Remove active class from all
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));

    // Validate index
    if (index >= slides.length) {
        currentSlide = 0;
    } else if (index < 0) {
        currentSlide = slides.length - 1;
    } else {
        currentSlide = index;
    }

    // Add active class
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
}

// Navigation functions
function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function goToSlide(index) {
    showSlide(index);
}

// Auto rotate carousel
function autoRotate() {
    nextSlide();
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Show first slide
    showSlide(0);

    // Auto rotate every 7 seconds
    setInterval(autoRotate, 7000);

    // Smooth scroll for nav links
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

    // Pause carousel on hover
    const carousel = document.querySelector('.carousel');
    let autoPlayInterval;

    if (carousel) {
        carousel.addEventListener('mouseenter', function() {
            clearInterval(autoPlayInterval);
        });

        carousel.addEventListener('mouseleave', function() {
            autoPlayInterval = setInterval(autoRotate, 7000);
        });
    }
});
