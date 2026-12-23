        // Loading animation
        window.addEventListener('load', function() {
            const loading = document.getElementById('loading');
            setTimeout(() => {
                loading.classList.add('hidden');
            }, 800);
        });

        // Mobile menu toggle
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Smooth scroll animation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Optimized scroll animation
        function checkScroll() {
            const elements = document.querySelectorAll('.service-card, .product-card, .contact-card');
            const windowHeight = window.innerHeight;
            const triggerPoint = windowHeight * 0.85;
            
            elements.forEach(element => {
                const elementTop = element.getBoundingClientRect().top;
                
                if(elementTop < triggerPoint) {
                    element.classList.add('animated');
                }
            });
        }

        // Initial check
        checkScroll();
        
        // Efficient scroll listener
        let ticking = false;
        window.addEventListener('scroll', function() {
            if(!ticking) {
                window.requestAnimationFrame(function() {
                    checkScroll();
                    ticking = false;
                });
                ticking = true;
            }
            
            // Header effect
            const header = document.querySelector('header');
            if (window.scrollY > 50) {
                header.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.15)';
            } else {
                header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.1)';
            }
        });

        // Add hover effects to buttons
        document.querySelectorAll('.btn, .contact-card, .floating-call, .floating-fb').forEach(button => {
            button.addEventListener('mouseenter', function() {
                this.style.transform = this.classList.contains('floating-call') || this.classList.contains('floating-fb') 
                    ? 'translateY(-10px) scale(1.1)' 
                    : 'translateY(-3px)';
            });
            
            button.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
            });
        });

        // Optimized floating button position for mobile
        function adjustFloatingButtons() {
            const floatingButtons = document.querySelector('.floating-buttons');
            if(window.innerWidth <= 768) {
                floatingButtons.style.right = '15px';
                floatingButtons.style.bottom = '15px';
            } else {
                floatingButtons.style.right = '30px';
                floatingButtons.style.bottom = '30px';
            }
        }

        // Call on load and resize
        adjustFloatingButtons();
        window.addEventListener('resize', adjustFloatingButtons);

        // Preload critical images for better performance
        function preloadImages() {
            const imageUrls = [
                'https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80',
                'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80'
            ];
            
            imageUrls.forEach(url => {
                const img = new Image();
                img.src = url;
            });
        }

        // Start preloading after page loads
        window.addEventListener('load', preloadImages);