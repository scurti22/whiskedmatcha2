gsap.registerPlugin(ScrollTrigger);


document.querySelectorAll('.item').forEach(function (section) {
    gsap.from(section,{
        y: 60,
        opacity:0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play reverse play reverse'
        }
    });
});

gsap.from('.hero-content', {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power2.out',
    scrollTrigger: {
        trigger: '.hero-content',
        start: 'top 80%',
        toggleActions: 'play none none none'
    }
});

const menuIcon = document.querySelector('.menu-icon');
const nav = document.querySelector('nav');


menuIcon.addEventListener('click', function () {

    if (!nav.classList.contains('active')) {
        nav.classList.add('active');
    
        gsap.fromTo(nav,
            { y: -20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
        );
    
        gsap.from('nav.active a, nav.active img', {
            y: -10,
            opacity: 0,
            duration: 0.3,
            stagger: 0.06,
            delay: 0.1
        });
    
    } else {
       
        gsap.to(nav, {
            y: -20,
            opacity: 0,
            duration: 0.25,
            ease: 'power2.in',
            onComplete: function () {
                nav.classList.remove('active');
                gsap.set(nav, { clearProps: 'all' });
            }
        });
    }
});

document.querySelectorAll('.item').forEach(function (item) {
    const img = item.querySelector('img');
    const original = img.src;
    const hover = img.dataset.hover;

    if (!hover) return; 

    item.addEventListener('mouseenter', function () {
        img.src = hover;
            gsap.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.4, overwrite: true });
            
        });
    

    item.addEventListener('mouseleave', function () {
        img.src = original;
        gsap.fromTo(img, { opacity: 0 }, { opacity: 1, duration: 0.4, overwrite: true });
        });
});