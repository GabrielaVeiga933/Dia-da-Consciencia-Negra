
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);


document.querySelectorAll('.section, .content-grid, .figure-card, .achievement-card, .challenge-card').forEach(el => {
    observer.observe(el);
});

function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}


const statsObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = 'true';
            
            const statValue = entry.target.querySelector('.stat-value');
            if (statValue) {
                const text = statValue.textContent.trim();
                const number = parseFloat(text);
                
                if (!isNaN(number)) {
                    animateCounter(statValue, number);
                }
            }
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-box').forEach(box => {
    statsObserver.observe(box);
});

function revealOnScroll() {
    const reveals = document.querySelectorAll('.section, .content-grid, .figure-card');
    
    reveals.forEach(reveal => {
        const windowHeight = window.innerHeight;
        const elementTop = reveal.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            reveal.style.opacity = '1';
            reveal.style.transform = 'translateY(0)';
        }
    });
}

function parallaxScroll() {
    const scrollPosition = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');
    
    if (heroBackground) {
        heroBackground.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
}

window.addEventListener('scroll', () => {
    revealOnScroll();
    parallaxScroll();
});

document.addEventListener('DOMContentLoaded', () => {
    
    document.querySelectorAll('.section, .content-grid, .figure-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    revealOnScroll();
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const lightbox = document.getElementById('lightbox');
        if (lightbox && lightbox.style.display === 'flex') {
            lightbox.style.display = 'none';
        }
    }
});
console.log('%c🎉 Bem-vindo ao site Dia da Consciência Negra!', 'color: #d4a574; font-size: 16px; font-weight: bold;');
console.log('%cLuta, Resistência e Protagonismo da População Negra no Brasil', 'color: #8b6f47; font-size: 14px;');