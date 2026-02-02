/* =========================================
   MCD GROUP - INTERACTION SCRIPT
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // Register GSAP Plugins
    gsap.registerPlugin(ScrollTrigger);

    /* ===== 1. LOADER ===== */
    const loader = document.getElementById('loader');

    // Hide loader after animation completes
    setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');

        // Refresh ScrollTrigger after loader hides
        setTimeout(() => {
            ScrollTrigger.refresh();
        }, 500);
    }, 2500);

    /* ===== 2. HEADER SCROLL EFFECT ===== */
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ===== 3. MOBILE NAVIGATION ===== */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        // Close nav when link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    /* ===== 4. MISSION TEXT FILL ANIMATION ===== */
    const missionText = document.getElementById('missionText');

    if (missionText) {
        // Calculate scroll progress and update background position
        ScrollTrigger.create({
            trigger: '.mission',
            start: 'top 80%',
            end: 'bottom 20%',
            scrub: 1,
            onUpdate: (self) => {
                const progress = self.progress;
                const position = 100 - (progress * 100);
                missionText.style.backgroundPosition = `${position}% 0`;
            }
        });
    }

    /* ===== 5. ACCORDION PROJECTS ===== */
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all
            accordionItems.forEach(i => i.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');
        });
    });

    /* ===== 6. GALLERY PARALLAX ===== */
    if (window.innerWidth > 768) {
        // Left column moves UP
        gsap.to('.gallery-col-left', {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
                trigger: '.gallery',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });

        // Right column moves DOWN
        gsap.to('.gallery-col-right', {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
                trigger: '.gallery',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

    /* ===== 7. SCROLL REVEAL ANIMATIONS ===== */
    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header.children, {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.2,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: header,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Team members
    gsap.utils.toArray('.team-member').forEach((member, i) => {
        gsap.from(member, {
            y: 60,
            opacity: 0,
            duration: 0.8,
            delay: i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: member,
                start: 'top 85%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Gallery items
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            y: 80,
            opacity: 0,
            duration: 1,
            delay: (i % 3) * 0.15,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                toggleActions: 'play none none none'
            }
        });
    });

    // Contact section
    gsap.from('.contact-info', {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    gsap.from('.contact-form', {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 70%',
            toggleActions: 'play none none none'
        }
    });

    /* ===== 8. SMOOTH SCROLLING FOR ANCHOR LINKS ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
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

    /* ===== 9. FORM SUBMISSION ===== */
    const contactForm = document.querySelector('.contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simple form validation feedback
            const btn = contactForm.querySelector('.form-submit');
            const originalText = btn.textContent;

            btn.textContent = 'Gönderiliyor...';
            btn.disabled = true;

            // Simulate submission
            setTimeout(() => {
                btn.textContent = 'Başarıyla Gönderildi!';
                btn.style.background = '#28a745';

                // Reset form
                contactForm.reset();

                // Restore button after 3 seconds
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }

    /* ===== 10. SLIDER PAUSE ON HOVER ===== */
    const sliderTrack = document.querySelector('.slider-track');

    if (sliderTrack) {
        sliderTrack.addEventListener('mouseenter', () => {
            sliderTrack.style.animationPlayState = 'paused';
        });

        sliderTrack.addEventListener('mouseleave', () => {
            sliderTrack.style.animationPlayState = 'running';
        });
    }

    console.log('🏢 MCD Group - Quiet Luxury Experience Loaded');

    /* =========================================
       PORTFOLIO PAGE SPECIFIC
       ========================================= */

    // Portfolio Cards - GSAP Scroll Reveal (Enhanced KOD 20)
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    if (portfolioCards.length > 0) {
        portfolioCards.forEach((card, index) => {
            gsap.fromTo(card,
                {
                    clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)',
                    opacity: 0
                },
                {
                    clipPath: 'polygon(0 0%, 100% 0%, 100% 100%, 0 100%)',
                    opacity: 1,
                    duration: 1.2,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 85%',
                        toggleActions: 'play none none none'
                    },
                    delay: (index % 3) * 0.15 // Stagger per row
                }
            );

            // Image scale animation on card
            const cardImg = card.querySelector('.portfolio-card-image img');
            if (cardImg) {
                gsap.fromTo(cardImg,
                    { scale: 1.3 },
                    {
                        scale: 1.05,
                        duration: 1.5,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 85%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }
        });
    }

    /* =========================================
       LISTING DETAIL PAGE SPECIFIC
       ========================================= */

    // Wipe Sections - Scroll-triggered image reveal
    const wipeSections = document.querySelectorAll('.wipe-section');

    if (wipeSections.length > 0) {
        wipeSections.forEach((section, index) => {
            const wipeImage = section.querySelector('.wipe-image');
            const wipeContent = section.querySelector('.wipe-content');

            if (wipeImage) {
                // Image reveal animation
                gsap.fromTo(wipeImage,
                    {
                        clipPath: 'inset(100% 0 0 0)',
                        scale: 1.2
                    },
                    {
                        clipPath: 'inset(0% 0 0 0)',
                        scale: 1,
                        duration: 1.5,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 60%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }

            if (wipeContent) {
                // Content fade in
                gsap.fromTo(wipeContent,
                    {
                        opacity: 0,
                        x: index % 2 === 0 ? -50 : 50
                    },
                    {
                        opacity: 1,
                        x: 0,
                        duration: 1,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: section,
                            start: 'top 70%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }
        });
    }

    // Amenity items animation
    const amenityItems = document.querySelectorAll('.amenity-item');

    if (amenityItems.length > 0) {
        amenityItems.forEach((item, index) => {
            gsap.fromTo(item,
                {
                    opacity: 0,
                    y: 30,
                    scale: 0.9
                },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.6,
                    ease: 'back.out(1.5)',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 90%',
                        toggleActions: 'play none none none'
                    },
                    delay: index * 0.1
                }
            );
        });
    }

    /* ===== 11. MOSAIC GALLERY LIGHTBOX & PARALLAX ===== */
    const mosaicItems = document.querySelectorAll('.mosaic-item');

    // Create Lightbox and add to body if it doesn't exist
    let lightbox = document.querySelector('.lightbox');
    if (!lightbox) {
        lightbox = document.createElement('div');
        lightbox.className = 'lightbox';
        lightbox.innerHTML = `
            <div class="lightbox-content">
                <span class="lightbox-close">&times;</span>
                <img src="" alt="Full size view">
            </div>
        `;
        document.body.appendChild(lightbox);
    }

    const lightboxImg = lightbox.querySelector('img');
    const lightboxClose = lightbox.querySelector('.lightbox-close');

    // Open Lightbox
    mosaicItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            // Use the high-res version by removing q=80&w=600 part if present
            lightboxImg.src = imgSrc.replace('&w=600', '&w=1600');
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent scroll
        });

        // GSAP Parallax for Mosaic Items
        if (window.innerWidth > 768) {
            gsap.fromTo(item.querySelector('img'),
                { y: -20 },
                {
                    y: 20,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true
                    }
                }
            );
        }
    });

    // Close Lightbox
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    };

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    // Detail hero parallax effect
    const detailHeroBg = document.querySelector('.detail-hero-bg img');

    if (detailHeroBg) {
        gsap.to(detailHeroBg, {
            yPercent: 30,
            ease: 'none',
            scrollTrigger: {
                trigger: '.detail-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 1
            }
        });
    }

});

/* =========================================
   PORTFOLIO FILTERING SYSTEM
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');
    const filterCount = document.getElementById('filterCount');

    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;

                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter cards with smooth animation
                let visibleCount = 0;

                portfolioCards.forEach((card, index) => {
                    const category = card.dataset.category;
                    const shouldShow = filter === 'all' || category === filter;

                    if (shouldShow) {
                        card.classList.remove('hidden');
                        visibleCount++;
                        
                        // Smooth fade-in animation
                        gsap.fromTo(card,
                            { opacity: 0, y: 20 },
                            { 
                                opacity: 1, 
                                y: 0, 
                                duration: 0.5,
                                delay: index * 0.1,
                                ease: 'power2.out'
                            }
                        );
                    } else {
                        // Fade out before hiding
                        gsap.to(card, {
                            opacity: 0,
                            y: -10,
                            duration: 0.3,
                            ease: 'power2.in',
                            onComplete: () => {
                                card.classList.add('hidden');
                            }
                        });
                    }
                });

                // Update count
                if (filterCount) {
                    filterCount.textContent = visibleCount;
                }

                // Update URL hash (optional)
                if (filter !== 'all') {
                    window.history.pushState(null, '', `#filter=${filter}`);
                } else {
                    window.history.pushState(null, '', window.location.pathname);
                }
            });
        });

        // Check URL hash on load
        const urlHash = window.location.hash;
        if (urlHash.startsWith('#filter=')) {
            const filterValue = urlHash.replace('#filter=', '');
            const targetBtn = document.querySelector(`[data-filter="${filterValue}"]`);
            if (targetBtn) {
                targetBtn.click();
            }
        }
    }
});
