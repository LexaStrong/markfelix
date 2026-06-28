// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", (event) => {
    // Hamburger Menu Logic
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // 1. Hero Animations
    const tlHero = gsap.timeline();
    
    tlHero.from(".hero-title", {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2
    })
    .from(".hero-subtitle", {
        y: 20,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    }, "-=0.5")
    .from(".scroll-indicator", {
        opacity: 0,
        duration: 1
    }, "-=0.2");

    // Scroll indicator line animation
    gsap.to(".scroll-indicator .line", {
        scaleY: 1.5,
        transformOrigin: "top center",
        yoyo: true,
        repeat: -1,
        duration: 1.5,
        ease: "power1.inOut"
    });

    // 2. Reveal Animations (General Text/Containers)
    const revealElements = document.querySelectorAll(".gs-reveal");
    
    revealElements.forEach((elem) => {
        let x = 0, y = 50;
        
        if(elem.classList.contains("gs-reveal-left")) {
            x = -50;
            y = 0;
        } else if (elem.classList.contains("gs-reveal-right")) {
            x = 50;
            y = 0;
        }

        gsap.fromTo(elem, 
            { autoAlpha: 0, x: x, y: y }, 
            {
                duration: 1, 
                autoAlpha: 1, 
                x: 0, 
                y: 0, 
                ease: "power3.out",
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%", // Trigger when top of element hits 85% of viewport height
                    toggleActions: "play none none reverse"
                }
            }
        );
    });

    // 3. Portfolio Image Animations (Staggered fade in)
    const portfolioItems = gsap.utils.toArray('.gs-image');
    
    // Animate items when they enter the viewport
    portfolioItems.forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 90%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 0.8,
            ease: "power2.out"
        });
    });

    // 4. Random Image Fading Logic
    const totalImages = 43; // The number of images we renamed
    const imageArray = [];
    for(let i = 1; i <= totalImages; i++) {
        const num = i.toString().padStart(2, '0');
        imageArray.push(`assets/images/mariana_${num}.jpg`);
    }

    // Select all images inside the portfolio grid (and optionally comp card) that we want to swap
    // Let's swap the images in the portfolio grid to keep it dynamic.
    const animatableImages = document.querySelectorAll('.portfolio-item img, .comp-card-grid img');

    function swapRandomImage() {
        if (animatableImages.length === 0) return;
        
        // Pick a random image element
        const randomImgElement = animatableImages[Math.floor(Math.random() * animatableImages.length)];
        
        // Pick a random image source from the array
        const randomSrc = imageArray[Math.floor(Math.random() * imageArray.length)];
        
        // Ensure it's not currently using this source to avoid useless fades
        if (randomImgElement.getAttribute('src') === randomSrc) return;
        
        // GSAP fade out, swap src, fade in
        gsap.to(randomImgElement, {
            opacity: 0, 
            duration: 0.8,
            ease: "power2.inOut",
            onComplete: () => {
                randomImgElement.src = randomSrc;
                gsap.to(randomImgElement, {
                    opacity: 1, 
                    duration: 0.8,
                    ease: "power2.inOut"
                });
            }
        });
    }

    // Start the random swapping every 3 seconds
    setInterval(swapRandomImage, 3000);
});
