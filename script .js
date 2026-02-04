document.addEventListener('DOMContentLoaded', () => {


    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Carousel Logic ---
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds
    let slideTimer;

    function startTimer() {
        if (slideTimer) clearInterval(slideTimer);
        slideTimer = setInterval(nextSlide, slideInterval);
    }

    function resetTimer() {
        if (slideTimer) clearInterval(slideTimer);
        startTimer();
    }

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            if (indicators[i]) {
                indicators[i].classList.remove('active');
                // Creating a clean state for the progress bar
                const pb = indicators[i].querySelector('.progress-bar');
                if (pb) {
                    gsap.killTweensOf(pb);
                    gsap.set(pb, { width: '0%' });
                }
            }

            if (i === index) {
                slide.classList.add('active');
                if (indicators[index]) {
                    indicators[index].classList.add('active');
                    // Animate progress bar
                    const progressBar = indicators[index].querySelector('.progress-bar');
                    if (progressBar) {
                        gsap.fromTo(progressBar,
                            { width: '0%' },
                            { width: '100%', duration: slideInterval / 1000, ease: 'linear' }
                        );
                    }
                }
            }
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Initial Start
    if (slides.length > 0) {
        showSlide(0);
        startTimer();
    }

    // Indicator Click
    indicators.forEach((ind, i) => {
        ind.addEventListener('click', () => {
            if (currentSlide !== i) {
                currentSlide = i;
                showSlide(currentSlide);
                resetTimer(); // Reset timer on manual interaction
            }
        });
    });


    // --- Scroll Reveal Animation ---
    gsap.utils.toArray('.reveal').forEach(element => {
        gsap.fromTo(element,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: element,
                    start: "top 85%", // Start animation when top of element hits 85% of viewport height
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // --- Testimonial Slider Navigation ---
    const testSlider = document.querySelector('.test-slider');
    const prevBtn = document.querySelector('.nav-btn.prev');
    const nextBtn = document.querySelector('.nav-btn.next');

    if (testSlider && prevBtn && nextBtn) {
        nextBtn.addEventListener('click', () => {
            testSlider.scrollBy({ left: 350, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            testSlider.scrollBy({ left: -350, behavior: 'smooth' });
        });
    }
});

// --- Interactive Calculator Logic ---
window.calculateChance = function () {
    // Safe check if elements exist
    const countryEl = document.getElementById('calcCountry');
    const gpaEl = document.getElementById('calcGPA');
    const budgetEl = document.getElementById('calcBudget');
    const scoreEl = document.getElementById('admissionScore');

    if (!countryEl || !gpaEl || !budgetEl || !scoreEl) return;

    const countryWeight = parseInt(countryEl.value);
    const gpa = parseInt(gpaEl.value);
    const budgetWeight = parseInt(budgetEl.value);

    // Simple mock algorithm
    let baseScore = (gpa / 100) * 50; // Max 50 points from GPA

    // Score = GPA_contribution + Budget_Contribution + Country_Base
    let score = baseScore + budgetWeight + countryWeight;

    // Normalize to 100 max roughly
    let finalPercentage = Math.min(Math.round((score / 75) * 100), 98); // Cap at 98%

    if (finalPercentage < 40) finalPercentage = 40; // Min floor

    // Animate counter
    let start = 0;
    const duration = 1000; // 1 second
    const stepTime = 20;
    const steps = duration / stepTime;
    const increment = finalPercentage / steps;

    // Clear any existing timer to avoid overlaps
    if (window.calcTimer) clearInterval(window.calcTimer);

    window.calcTimer = setInterval(() => {
        start += increment;
        if (start >= finalPercentage) {
            start = finalPercentage;
            clearInterval(window.calcTimer);
        }
        scoreEl.innerText = Math.round(start) + "%";

        // Color coding
        if (start > 75) scoreEl.style.color = "#10b981"; // Green
        else if (start > 50) scoreEl.style.color = "#f59e0b"; // Orange
        else scoreEl.style.color = "#ef4444"; // Red

    }, stepTime);
}
