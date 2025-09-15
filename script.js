 // Smooth scrolling untuk navigasi
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Animasi scroll untuk elemen produk
        function animateOnScroll() {
            const elements = document.querySelectorAll('.product-card, .about-text, .about-image');
            
            elements.forEach(element => {
                const elementPosition = element.getBoundingClientRect().top;
                const screenPosition = window.innerHeight / 1.3;
                
                if (elementPosition < screenPosition) {
                    element.style.opacity = 1;
                    element.style.transform = 'translateY(0)';
                }
            });
        }

        // Set initial state for animation
        document.addEventListener('DOMContentLoaded', function() {
            const productCards = document.querySelectorAll('.product-card');
            const aboutText = document.querySelector('.about-text');
            const aboutImage = document.querySelector('.about-image');
            
            productCards.forEach(card => {
                card.style.opacity = 0;
                card.style.transform = 'translateY(50px)';
                card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            });
            
            aboutText.style.opacity = 0;
            aboutText.style.transform = 'translateX(-50px)';
            aboutText.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            aboutImage.style.opacity = 0;
            aboutImage.style.transform = 'translateX(50px)';
            aboutImage.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            
            // Trigger animation on load
            setTimeout(animateOnScroll, 100);
        });

        window.addEventListener('scroll', animateOnScroll);