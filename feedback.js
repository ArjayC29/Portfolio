document.addEventListener('DOMContentLoaded', function() {
        const scroller = document.querySelector('.testimonials-scroller');
        const dots = document.querySelectorAll('.nav-dot');
        const cards = document.querySelectorAll('.testimonial-card');
        
        // Initialize scroll position tracking
        function updateNavDots() {
            const scrollPosition = scroller.scrollLeft;
            const cardWidth = cards[0].offsetWidth + 30; // Include margin
            const currentIndex = Math.round(scrollPosition / cardWidth);
            
            dots.forEach((dot, index) => {
                if(index === currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        // Handle dot clicks
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                const cardWidth = cards[0].offsetWidth + 30;
                scroller.scrollTo({
                    left: cardWidth * index,
                    behavior: 'smooth'
                });
            });
        });
        
        // Handle scroll events
        scroller.addEventListener('scroll', updateNavDots);
        
        // Auto-scroll for demo (optional)
        let autoScrollInterval;
        const startAutoScroll = () => {
            autoScrollInterval = setInterval(() => {
                if(scroller.scrollLeft + scroller.offsetWidth >= scroller.scrollWidth - 10) {
                    scroller.scrollTo({left: 0, behavior: 'smooth'});
                } else {
                    scroller.scrollBy({left: scroller.offsetWidth, behavior: 'smooth'});
                }
            }, 6000);
        };
        
        const stopAutoScroll = () => {
            clearInterval(autoScrollInterval);
        };
        
        // Pause auto-scroll on user interaction
        scroller.addEventListener('mouseenter', stopAutoScroll);
        scroller.addEventListener('touchstart', stopAutoScroll);
        scroller.addEventListener('mouseleave', startAutoScroll);
        scroller.addEventListener('touchend', startAutoScroll);
        
        // Start auto-scroll initially
        startAutoScroll();
        
        // Animate cards on scroll (using Intersection Observer)
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if(entry.isIntersecting) {
                    entry.target.classList.add('animate__fadeInUp');
                }
            });
        }, {threshold: 0.1});
        
        cards.forEach(card => {
            observer.observe(card);
        });
    });
