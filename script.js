// --- CONFIGURATION SETTINGS ---
// IMPORTANT: Update this string with her exact birthday details!
// Change this line at the top of your script.js:
const BIRTHDAY_DATE = "May 20, 2026 00:00:00";

// Using your exact image assets for background photo rain
const photoRainAssets = [
    'IMG-20260519-WA0009.jpg',
    'IMG-20260519-WA0010.jpg',
    'PXL_20260421_060123222.NIGHT.jpg',
    'PXL_20260421_061824661.NIGHT.jpg'
];

const romanticQuotes = [
    "Every single moment with you is pure magic. ✨",
    "My heart beats completely and only for you. ❤️",
    "I love you infinitely more than words can ever say. 👑",
    "You are my absolute favorite thought. 💭💖",
    "In your smile, I see something more beautiful than stars. 🌌"
];

const loveLetterMessage = "My dearest Madam, \n\nFrom the moment you stepped into my life, you changed it for the better. Your laugh is my favorite soundtrack, and your happiness is my single highest priority. On this incredibly special day, I want to remind you of how deeply loved and cherished you are. This corner of the internet is dedicated completely to you. Happy Birthday, my love! \n\nForever yours,\nAyush ❤️";

// --- STATE INITIALIZATION & INTRO ---
window.addEventListener('DOMContentLoaded', () => {
    // Elegant Intro Overlay Fade Out Handling
    setTimeout(() => {
        const intro = document.getElementById('intro-overlay');
        if(intro) {
            intro.style.opacity = '0';
            setTimeout(() => intro.remove(), 1500);
        }
        // Start typing effect after introduction
        typeWriter();
    }, 3500);

    // Run core dynamic design generations
    initStarsAndFireworks();
    initRomanticLoops();
    startCountdown();
});

// --- AUDIO PLAYER CONTROLLER ---
const musicToggle = document.getElementById('music-toggle');
const bgMusic = document.getElementById('bg-music');
let isPlaying = false;

musicToggle.addEventListener('click', () => {
    if (!isPlaying) {
        bgMusic.play().then(() => {
            musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
            isPlaying = true;
        }).catch(err => console.log("Audio playback user permission note:", err));
    } else {
        bgMusic.pause();
        musicToggle.innerHTML = '<i class="fas fa-play"></i>';
        isPlaying = false;
    }
});

// --- COUNTDOWN SYSTEM ---
function startCountdown() {
    const targetTime = new Date(BIRTHDAY_DATE).getTime();

    const interval = setInterval(() => {
        const now = new Date().getTime();
        const difference = targetTime - now;

        if (difference <= 0) {
            clearInterval(interval);
            document.getElementById('days').innerText = "00";
            document.getElementById('hours').innerText = "00";
            document.getElementById('minutes').innerText = "00";
            document.getElementById('seconds').innerText = "00";
            
            // Trigger automatic celebration state changes
            document.querySelector('.glowing-heading').innerText = "THE WAIT IS OVER! HAPPY BIRTHDAY! 🎆❤️";
            triggerMidnightFireworks();
            return;
        }

        const d = Math.floor(difference / (1000 * 60 * 60 * 24));
        const h = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = d < 10 ? '0' + d : d;
        document.getElementById('hours').innerText = h < 10 ? '0' + h : h;
        document.getElementById('minutes').innerText = m < 10 ? '0' + m : m;
        document.getElementById('seconds').innerText = s < 10 ? '0' + s : s;
    }, 1000);
}

// --- ROTATING QUOTES ---
function initRomanticLoops() {
    let quoteIndex = 0;
    const quoteEl = document.getElementById('changing-quote');
    
    setInterval(() => {
        quoteEl.style.opacity = '0';
        setTimeout(() => {
            quoteIndex = (quoteIndex + 1) % romanticQuotes.length;
            quoteEl.innerText = romanticQuotes[quoteIndex];
            quoteEl.style.opacity = '1';
        }, 800);
    }, 6000);

    // Continual Generations for Atmosphere backgrounds
    setInterval(createFloatingHeart, 400);
    setInterval(createFallingPhoto, 2500);
}

// --- DECORATIVE AMBIENCE ENGINE ---
const container = document.getElementById('animation-container');

function createFloatingHeart() {
    const heart = document.createElement('i');
    heart.className = 'fas fa-heart floating-heart';
    heart.style.left = Math.random() * 100 + 'vw';
    const size = Math.random() * 15 + 10;
    heart.style.fontSize = size + 'px';
    heart.style.animationDuration = Math.random() * 4 + 4 + 's';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 8000);
}

function createFallingPhoto() {
    if(photoRainAssets.length === 0) return;
    const img = document.createElement('img');
    const randomAsset = photoRainAssets[Math.floor(Math.random() * photoRainAssets.length)];
    img.src = randomAsset;
    img.className = 'falling-photo';
    img.style.left = Math.random() * 90 + 'vw';
    img.style.animationDuration = Math.random() * 6 + 6 + 's';
    container.appendChild(img);
    setTimeout(() => img.remove(), 11000);
}

// --- INTERACTIVE LOVE LETTER WRITER ---
let letterIndex = 0;
function typeWriter() {
    const textContainer = document.getElementById('typewriter-text');
    if (letterIndex < loveLetterMessage.length) {
        // Convert newlines explicitly into structural HTML linebreaks
        if(loveLetterMessage.charAt(letterIndex) === '\n') {
            textContainer.innerHTML += '<br>';
        } else {
            textContainer.innerHTML += loveLetterMessage.charAt(letterIndex);
        }
        letterIndex++;
        setTimeout(typeWriter, 45);
    }
}

// --- SURPRISE MODAL HANDLING ---
const modal = document.getElementById('surprise-modal');
const surpriseBtn = document.getElementById('surprise-btn');
const closeModal = document.querySelector('.close-modal');

surpriseBtn.addEventListener('click', () => {
    modal.classList.add('active');
    // Fire celebratory bursts inside canvas environment
    launchExplosionBurst();
});

closeModal.addEventListener('click', () => {
    modal.classList.remove('active');
});

window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

// --- CANVAS GRAPHICS CONTROLLER (STARS & FIREWORKS) ---
let canvas, ctx, stars = [], fireworks = [], particles = [];

function initStarsAndFireworks() {
    canvas = document.getElementById('effect-canvas');
    ctx = canvas.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Build Static Celestial Background Stars field array
    for (let i = 0; i < 120; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            speed: Math.random() * 0.02 + 0.005
        });
    }
    animateCanvasLoop();
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

function animateCanvasLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw and twinkle stars background layer
    stars.forEach(star => {
        star.alpha += star.speed;
        if (star.alpha > 1 || star.alpha < 0) star.speed = -star.speed;
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.abs(star.alpha)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    });

    // Update ongoing active firework physics paths
    fireworks.forEach((fw, index) => {
        fw.y -= fw.speedY;
        ctx.fillStyle = fw.color;
        ctx.beginPath();
        ctx.arc(fw.x, fw.y, 3, 0, Math.PI * 2);
        ctx.fill();

        if (fw.y <= fw.targetY) {
            createExplosionParticles(fw.x, fw.y, fw.color);
            fireworks.splice(index, 1);
        }
    });

    // Render active firework light particle sparks physics vectors
    particles.forEach((p, index) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.04; // Gentle simulate gravity pull down
        p.alpha -= 0.015;
        if (p.alpha <= 0) {
            particles.splice(index, 1);
        } else {
            ctx.fillStyle = p.color.replace(')', `, ${p.alpha})`).replace('rgb', 'rgba');
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
    });

    requestAnimationFrame(animateCanvasLoop);
}

function createExplosionParticles(x, y, color) {
    for (let i = 0; i < 50; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;
        particles.push({
            x: x, y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            size: Math.random() * 2 + 1,
            color: color,
            alpha: 1
        });
    }
}

function launchExplosionBurst() {
    const colors = ['rgb(255, 42, 109)', 'rgb(255, 215, 0)', 'rgb(138, 43, 226)', 'rgb(0, 255, 200)'];
    for(let i=0; i<3; i++) {
        setTimeout(() => {
            fireworks.push({
                x: Math.random() * (canvas.width - 200) + 100,
                y: canvas.height,
                targetY: Math.random() * (canvas.height * 0.5) + 100,
                speedY: Math.random() * 5 + 7,
                color: colors[Math.floor(Math.random() * colors.length)]
            });
        }, i * 300);
    }
}

function triggerMidnightFireworks() {
    setInterval(launchExplosionBurst, 2000);
}