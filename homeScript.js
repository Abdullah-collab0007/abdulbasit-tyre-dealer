// 1. SYSTEM INTRO TIMEOUT CLOSER (2-Second Track)
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const intro = document.getElementById('intro-screen');
        intro.style.opacity = '0';
        setTimeout(() => {
            intro.style.visibility = 'hidden';
            triggerCookieBanner();
        }, 800);
    }, 2000);
});

// 2. COOKIE POPUP CONTROL INJECTOR
function triggerCookieBanner() {
    const banner = document.getElementById('cookie-banner');
    if (!localStorage.getItem('basit_cookies')) {
        banner.classList.add('active');
    }
}
document.getElementById('accept-cookies').addEventListener('click', () => {
    document.getElementById('cookie-banner').classList.remove('active');
    localStorage.setItem('basit_cookies', 'true');
});

// 3. SCROLL DECK DETECTION: BLUR ON SCROLL ACTIVE
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 30) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// 4. SMART HAMBURGER DECK TRANSITION FOR PHONE TARGETING
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileDeck = document.getElementById('mobile-deck');

hamburgerBtn.addEventListener('click', () => {
    hamburgerBtn.classList.toggle('active');
    mobileDeck.classList.toggle('open');
    
    // Prevent background scrolling while phone user menu layout is configured open
    if(mobileDeck.classList.contains('open')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

// Close menu link overrides when a touch interface execution triggers
document.querySelectorAll('.mobile-item').forEach(item => {
    item.addEventListener('click', () => {
        hamburgerBtn.classList.remove('active');
        mobileDeck.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// 5. HIGH-DENSITY RADIAL GLOW PARTICLE STARS GENERATOR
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
        
        // Linear slow movement downward 
        p.y += p.speedY;
        if (p.y > canvas.height) {
            p.y = 0;
            p.x = Math.random() * canvas.width;
        }

        // Pulse alpha opacity naturally for ambient glow look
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

// 6. ADAPTIVE DESKTOP LAPTOP ONLY MICRO-3D MOUSE INCLINE
const triggerRegion = document.getElementById('card-trigger');
const targetedCard = document.getElementById('3d-card');

if (window.innerWidth > 992) {
    triggerRegion.addEventListener('mousemove', (event) => {
        const dimensions = triggerRegion.getBoundingClientRect();
        const centerPointX = event.clientX - dimensions.left - (dimensions.width / 2);
        const centerPointY = event.clientY - dimensions.top - (dimensions.height / 2);
        
        // Premium calibrated subtle tilt vectors
        const calcRotationY = centerPointX / 12;
        const calcRotationX = -centerPointY / 12;
        
        targetedCard.style.transform = `rotateY(${calcRotationY}deg) rotateX(${calcRotationX}deg)`;
    });
    
    triggerRegion.addEventListener('mouseleave', () => {
        targetedCard.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
}