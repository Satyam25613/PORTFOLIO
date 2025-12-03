// Initialize Lenis for Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Anti-Gravity Floating Effect
const floatCards = document.querySelectorAll('.float-card');

floatCards.forEach((card) => {
    const speed = card.getAttribute('data-speed') || 1;

    // Randomize start position slightly for organic feel
    const yStart = Math.random() * 10 - 5;

    gsap.to(card, {
        y: yStart + 15 * speed,
        duration: 2 + Math.random(),
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
    });
});

// Hero Animation
gsap.from(".hero-text > *", {
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
    ease: "power3.out",
    delay: 0.5
});

gsap.from(".hero-image", {
    x: 50,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out",
    delay: 0.8
});

// Scroll Reveal Animations
const sections = document.querySelectorAll('section');

sections.forEach(section => {
    gsap.from(section.children, {
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse"
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    });
});
