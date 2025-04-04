// Enhanced animations and interactions for StoryWork website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize loader
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = `
        <div class="loader-content">
            <div class="loader-logo">STORYWORK</div>
            <div class="loader-bar"></div>
        </div>
    `;
    document.body.appendChild(loader);
    
    // Hide loader after page loads
    window.addEventListener('load', function() {
        setTimeout(function() {
            loader.classList.add('hidden');
            // Start initial animations after loader is hidden
            startInitialAnimations();
        }, 1000);
    });
    
    // Initialize custom cursor
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    // Update cursor position
    document.addEventListener('mousemove', function(e) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    
    // Add cursor effects on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .portfolio-item, .gallery-item, .video-item');
    interactiveElements.forEach(function(element) {
        element.addEventListener('mouseenter', function() {
            cursor.classList.add('active');
        });
        element.addEventListener('mouseleave', function() {
            cursor.classList.remove('active');
        });
    });
    
    // Page transition effect for navigation
    const navLinks = document.querySelectorAll('.nav-link');
    const pageTransition = document.createElement('div');
    pageTransition.className = 'page-transition';
    document.body.appendChild(pageTransition);
    
    navLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.charAt(0) !== '#') {
                e.preventDefault();
                pageTransition.classList.add('active');
                
                setTimeout(function() {
                    window.location.href = href;
                }, 500);
            }
        });
    });
    
    // Parallax effect for hero sections
    const parallaxElements = document.querySelectorAll('.parallax');
    
    window.addEventListener('scroll', function() {
        parallaxElements.forEach(function(element) {
            const scrollPosition = window.pageYOffset;
            const parallaxBg = element.querySelector('.parallax-bg');
            if (parallaxBg) {
                parallaxBg.style.transform = 'translateY(' + scrollPosition * 0.4 + 'px)';
            }
        });
    });
    
    // Scroll animations
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-up');
    
    function checkReveal() {
        const windowHeight = window.innerHeight;
        const windowTopPosition = window.pageYOffset;
        const windowBottomPosition = windowTopPosition + windowHeight;
        
        revealElements.forEach(function(element) {
            const elementHeight = element.offsetHeight;
            const elementTopPosition = element.offsetTop;
            const elementBottomPosition = elementTopPosition + elementHeight;
            
            // Check if element is in viewport
            if (elementBottomPosition >= windowTopPosition && elementTopPosition <= windowBottomPosition) {
                element.classList.add('active');
                
                // Handle staggered animations for child elements
                if (element.classList.contains('stagger-parent')) {
                    const staggerItems = element.querySelectorAll('.stagger-item');
                    staggerItems.forEach(function(item, index) {
                        setTimeout(function() {
                            item.classList.add('active');
                        }, 100 * index);
                    });
                }
            }
        });
    }
    
    // Check for elements in view on load and scroll
    window.addEventListener('load', checkReveal);
    window.addEventListener('scroll', checkReveal);
    
    // Video modal functionality
    const videoItems = document.querySelectorAll('.video-item');
    
    videoItems.forEach(function(item) {
        item.addEventListener('click', function() {
            const videoUrl = this.getAttribute('data-video');
            if (videoUrl) {
                const modal = document.createElement('div');
                modal.className = 'modal';
                
                let videoEmbed;
                if (videoUrl.includes('youtube')) {
                    // Extract YouTube video ID
                    const videoId = videoUrl.split('v=')[1].split('&')[0];
                    videoEmbed = `<iframe width="1280" height="720" src="https://www.youtube.com/embed/${videoId}?autoplay=1" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
                } else if (videoUrl.includes('vimeo')) {
                    // Extract Vimeo video ID
                    const videoId = videoUrl.split('/').pop();
                    videoEmbed = `<iframe src="https://player.vimeo.com/video/${videoId}?autoplay=1" width="1280" height="720" frameborder="0" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
                }
                
                modal.innerHTML = `
                    <div class="modal-content">
                        ${videoEmbed}
                    </div>
                    <div class="modal-close">
                        <i class="fas fa-times"></i>
                    </div>
                `;
                
                document.body.appendChild(modal);
                
                // Show modal with animation
                setTimeout(function() {
                    modal.classList.add('active');
                }, 10);
                
                // Close modal functionality
                const closeButton = modal.querySelector('.modal-close');
                closeButton.addEventListener('click', function() {
                    modal.classList.remove('active');
                    setTimeout(function() {
                        modal.remove();
                    }, 300);
                });
                
                // Close modal on background click
                modal.addEventListener('click', function(e) {
                    if (e.target === modal) {
                        modal.classList.remove('active');
                        setTimeout(function() {
                            modal.remove();
                        }, 300);
                    }
                });
            }
        });
    });
    
    // Function to start initial animations
    function startInitialAnimations() {
        // Hero section animation
        const heroContent = document.querySelector('.hero-content');
        if (heroContent) {
            heroContent.classList.add('fade-in');
        }
        
        // Navbar animation
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.classList.add('slide-in-left');
        }
        
        // Portfolio items staggered animation
        const portfolioItems = document.querySelectorAll('.portfolio-item');
        portfolioItems.forEach(function(item, index) {
            setTimeout(function() {
                item.classList.add('fade-in');
            }, 100 * index);
        });
        
        // Gallery items staggered animation
        const galleryItems = document.querySelectorAll('.gallery-item');
        galleryItems.forEach(function(item, index) {
            setTimeout(function() {
                item.classList.add('fade-in');
            }, 100 * index);
        });
    }
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add active class to current navigation item
    const currentPage = window.location.pathname.split('/').pop();
    navLinks.forEach(function(link) {
        const linkPage = link.getAttribute('href').split('/').pop();
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
    
    // Initialize hero section as parallax
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const heroImage = heroSection.querySelector('.hero-image');
        if (heroImage) {
            heroSection.classList.add('parallax');
            const parallaxBg = document.createElement('div');
            parallaxBg.className = 'parallax-bg';
            parallaxBg.style.backgroundImage = `url(${heroImage.src})`;
            heroSection.insertBefore(parallaxBg, heroSection.firstChild);
            heroImage.style.opacity = '0';
        }
    }
});
