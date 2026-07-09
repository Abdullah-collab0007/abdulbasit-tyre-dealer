// 1. DYNAMIC SYSTEM GLASS NAVBAR SCROLL CONTROLLER
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 30) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 2. MOBILE HAMBURGER TOGGLE INTERACTION INTERFACE
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileDeck = document.getElementById('mobile-deck');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileDeck.classList.toggle('open');
    
    if(mobileDeck.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// 3. CORE BACKGROUND AMBIENT GLOW STARFIELD MOTOR
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 75;

function resizeField() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeField);
resizeField();

for (let i = 0; i < particleCount; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speedY: Math.random() * 0.2 + 0.05,
        alpha: Math.random() * 0.6 + 0.2,
        fadeSpeed: Math.random() * 0.01 + 0.005,
        fading: true
    });
}

function runStarField() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    for (let i = 0; i < particleCount; i++) {
        let p = particles[i];
        
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = '#00f2fe';
        ctx.shadowBlur = 8;
        ctx.shadowColor = '#00f2fe';
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        
        p.y += p.speedY;
        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }

        if (p.fading) {
            p.alpha -= p.fadeSpeed;
            if (p.alpha <= 0.2) p.fading = false;
        } else {
            p.alpha += p.fadeSpeed;
            if (p.alpha >= 0.8) p.fading = true;
        }
    }
    requestAnimationFrame(runStarField);
}
runStarField();