/* ============================================
   ROMANTIC & ELEGANT MONTHSARY WEBSITE
   JavaScript — Animations & Interactions
   ============================================ */

// ===== CONSTANTS =====
const ANNIVERSARY_DATE = new Date('2024-08-14T00:00:00');
const TOTAL_SLIDES = document.querySelectorAll('.gallery-slide').length;

// ===== DOM REFERENCES =====
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const splashScreen = $('#splash-screen');
const enterBtn = $('#enter-btn');
const mainContent = $('#main-content');
const envelope = $('#envelope');
const envelopeHint = $('#envelope-hint');
const scrollPrompt = $('#scroll-prompt');
const galleryTrack = $('#gallery-track');
const galleryDots = $('#gallery-dots');
const galleryCounter = $('#gallery-counter');
const galleryPrev = $('#gallery-prev');
const galleryNext = $('#gallery-next');
const musicToggle = $('#music-toggle');
const bgMusic = $('#bg-music');
const confettiCanvas = $('#confetti-canvas');
const particlesCanvas = $('#particles-canvas');

// ============================================
// CONFETTI ANIMATION (Splash Screen)
// ============================================
class ConfettiSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  createBurst(count = 80) {
    const colors = [
      '#a855f7', '#c084fc', '#e9d5ff', // purples
      '#f472b6', '#fbcfe8',             // pinks
      '#d4a574', '#f0dcc0',             // golds
      '#ffffff'                          // white
    ];

    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: this.canvas.width / 2 + (Math.random() - 0.5) * 200,
        y: this.canvas.height / 2,
        vx: (Math.random() - 0.5) * 12,
        vy: (Math.random() - 1) * 12 - 3,
        w: Math.random() * 8 + 4,
        h: Math.random() * 6 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.12 + Math.random() * 0.08,
        opacity: 1,
        decay: 0.003 + Math.random() * 0.004,
        shape: Math.random() > 0.5 ? 'rect' : 'circle'
      });
    }
  }

  update() {
    this.particles.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.vx *= 0.99;
      p.rotation += p.rotSpeed;
      p.opacity -= p.decay;

      if (p.opacity <= 0) {
        this.particles.splice(i, 1);
      }
    });
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      this.ctx.save();
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.globalAlpha = Math.max(0, p.opacity);
      this.ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.w / 2, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      }

      this.ctx.restore();
    });
  }

  start() {
    this.running = true;
    this.createBurst(100);
    // Second burst delayed
    setTimeout(() => this.createBurst(60), 400);
    setTimeout(() => this.createBurst(40), 800);
    this.loop();
  }

  loop() {
    if (!this.running) return;
    this.update();
    this.draw();
    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.loop());
    }
  }

  stop() {
    this.running = false;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }
}

// ============================================
// FLOATING PARTICLES BACKGROUND
// ============================================
class ParticlesBG {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.mouseX = 0;
    this.mouseY = 0;
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.init();
    this.animate();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    const count = Math.min(35, Math.floor(window.innerWidth / 20));
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2.5 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? '#a855f7' : '#f472b6',
        twinkleSpeed: Math.random() * 0.02 + 0.005,
        twinkleOffset: Math.random() * Math.PI * 2
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    this.particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      // Wrap around
      if (p.x < 0) p.x = this.canvas.width;
      if (p.x > this.canvas.width) p.x = 0;
      if (p.y < 0) p.y = this.canvas.height;
      if (p.y > this.canvas.height) p.y = 0;

      // Twinkle
      const twinkle = Math.sin(Date.now() * p.twinkleSpeed + p.twinkleOffset) * 0.3 + 0.7;
      const alpha = p.opacity * twinkle;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = alpha;
      this.ctx.fill();

      // Glow effect
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = alpha * 0.15;
      this.ctx.fill();
    });

    this.ctx.globalAlpha = 1;
    requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// FLOATING HEARTS ON SPLASH
// ============================================
function createFloatingHearts() {
  const container = $('#floating-hearts');
  if (!container) return;

  const hearts = ['💜', '💕', '✨', '💖', '💗', '🤍', '💜'];
  const count = 12;

  for (let i = 0; i < count; i++) {
    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (Math.random() * 1.2 + 0.6) + 'rem';
    heart.style.animationDuration = (Math.random() * 4 + 5) + 's';
    heart.style.animationDelay = (Math.random() * 6) + 's';
    container.appendChild(heart);
  }
}

// ============================================
// SPLASH → MAIN TRANSITION
// ============================================
function initSplash() {
  const confetti = new ConfettiSystem(confettiCanvas);

  // Auto-burst confetti on load
  setTimeout(() => confetti.start(), 600);

  enterBtn.addEventListener('click', () => {
    // Try to play music
    playMusic();

    // Hide splash
    splashScreen.classList.add('hiding');

    setTimeout(() => {
      splashScreen.style.display = 'none';
      mainContent.classList.add('visible');
      musicToggle.classList.remove('hidden');
      confetti.stop();

      // Trigger entrance confetti burst on main content
      triggerEntranceEffect();
    }, 1000);
  });
}

// ============================================
// ENTRANCE EFFECT (when main opens)
// ============================================
function triggerEntranceEffect() {
  // Small confetti burst from the top
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:999;pointer-events:none;';
  document.body.appendChild(canvas);

  const miniConfetti = new ConfettiSystem(canvas);
  miniConfetti.start();

  setTimeout(() => {
    miniConfetti.stop();
    canvas.remove();
  }, 3000);
}

// ============================================
// ENVELOPE ANIMATION
// ============================================
function initEnvelope() {
  let opened = false;

  envelope.addEventListener('click', () => {
    if (opened) return;
    opened = true;

    envelope.classList.add('opened');
    envelopeHint.classList.add('hidden');

    // Show scroll prompt after animation
    setTimeout(() => {
      scrollPrompt.classList.add('visible');
    }, 1500);
  });
}

// ============================================
// LOVE COUNTER
// ============================================
function initCounter() {
  function updateCounter() {
    const now = new Date();
    const diff = now - ANNIVERSARY_DATE;

    // Calculate months
    let months = (now.getFullYear() - ANNIVERSARY_DATE.getFullYear()) * 12;
    months += now.getMonth() - ANNIVERSARY_DATE.getMonth();
    if (now.getDate() < ANNIVERSARY_DATE.getDate()) months--;

    // Total days
    const totalDays = Math.floor(diff / (1000 * 60 * 60 * 24));

    // Total hours
    const totalHours = Math.floor(diff / (1000 * 60 * 60));

    // Total minutes
    const totalMinutes = Math.floor(diff / (1000 * 60));

    // Total seconds
    const totalSeconds = Math.floor(diff / 1000);

    // Update DOM
    animateNumber('c-months', months);
    animateNumber('c-days', totalDays);
    animateNumber('c-hours', totalHours);
    animateNumber('c-minutes', totalMinutes);

    const secEl = $('#c-seconds');
    if (secEl) secEl.textContent = totalSeconds.toLocaleString();
  }

  // Animate number with counting effect (only on first load)
  const animated = {};
  function animateNumber(id, target) {
    const el = document.getElementById(id);
    if (!el) return;

    if (!animated[id]) {
      animated[id] = true;
      const duration = 1500;
      const start = performance.now();

      function tick(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = target.toLocaleString();
        }
      }
      requestAnimationFrame(tick);
    } else {
      el.textContent = target.toLocaleString();
    }
  }

  // Update immediately and every second
  updateCounter();
  setInterval(updateCounter, 1000);
}

// ============================================
// PHOTO GALLERY / CAROUSEL
// ============================================
function initGallery() {
  let currentSlide = 0;
  let touchStartX = 0;
  let touchEndX = 0;
  let isDragging = false;

  // Create dots
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    const dot = document.createElement('button');
    dot.className = 'gallery-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to photo ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    galleryDots.appendChild(dot);
  }

  function goToSlide(index) {
    currentSlide = Math.max(0, Math.min(index, TOTAL_SLIDES - 1));
    galleryTrack.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update dots
    $$('.gallery-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });

    // Update counter
    galleryCounter.textContent = `${currentSlide + 1} / ${TOTAL_SLIDES}`;
  }

  // Navigation buttons
  galleryPrev.addEventListener('click', () => {
    goToSlide(currentSlide === 0 ? TOTAL_SLIDES - 1 : currentSlide - 1);
  });

  galleryNext.addEventListener('click', () => {
    goToSlide(currentSlide === TOTAL_SLIDES - 1 ? 0 : currentSlide + 1);
  });

  // Touch / Swipe support
  galleryTrack.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    isDragging = true;
    galleryTrack.style.transition = 'none';
  }, { passive: true });

  galleryTrack.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    const offset = -(currentSlide * 100) + (diff / galleryTrack.parentElement.offsetWidth * 100);
    galleryTrack.style.transform = `translateX(${offset}%)`;
  }, { passive: true });

  galleryTrack.addEventListener('touchend', (e) => {
    isDragging = false;
    galleryTrack.style.transition = 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    const threshold = 50;

    if (diff > threshold) {
      // Swipe right → previous
      goToSlide(currentSlide === 0 ? TOTAL_SLIDES - 1 : currentSlide - 1);
    } else if (diff < -threshold) {
      // Swipe left → next
      goToSlide(currentSlide === TOTAL_SLIDES - 1 ? 0 : currentSlide + 1);
    } else {
      goToSlide(currentSlide);
    }
  });

  // Auto-advance every 5 seconds
  let autoSlide = setInterval(() => {
    if (document.visibilityState === 'visible') {
      goToSlide(currentSlide === TOTAL_SLIDES - 1 ? 0 : currentSlide + 1);
    }
  }, 5000);

  // Pause auto-slide on interaction
  galleryTrack.addEventListener('touchstart', () => {
    clearInterval(autoSlide);
    autoSlide = setInterval(() => {
      if (document.visibilityState === 'visible') {
        goToSlide(currentSlide === TOTAL_SLIDES - 1 ? 0 : currentSlide + 1);
      }
    }, 5000);
  }, { passive: true });
}

// ============================================
// SCROLL REVEAL ANIMATIONS
// ============================================
function initScrollReveal() {
  const revealElements = $$('.reveal');
  const timelineItems = $$('.timeline-item');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));

  // Timeline items with stagger
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Stagger the animation
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 150 * Array.from(timelineItems).indexOf(entry.target) % 3);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -30px 0px'
  });

  timelineItems.forEach(el => timelineObserver.observe(el));
}

// ============================================
// MUSIC CONTROLLER
// ============================================
let isMusicPlaying = false;

function playMusic() {
  if (bgMusic && bgMusic.src) {
    bgMusic.volume = 0.4;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        isMusicPlaying = true;
        musicToggle.classList.add('playing');
        musicToggle.textContent = '🎵';
      }).catch(() => {
        // Autoplay blocked - user can click music toggle
        isMusicPlaying = false;
        musicToggle.classList.remove('playing');
        musicToggle.textContent = '🔇';
      });
    }
  }
}

function initMusic() {
  musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
      bgMusic.pause();
      isMusicPlaying = false;
      musicToggle.classList.remove('playing');
      musicToggle.textContent = '🔇';
    } else {
      playMusic();
    }
  });
}

// ============================================
// INITIALIZE EVERYTHING
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Background particles
  new ParticlesBG(particlesCanvas);

  // Floating hearts on splash
  createFloatingHearts();

  // Splash screen
  initSplash();

  // Envelope
  initEnvelope();

  // Love counter
  initCounter();

  // Photo gallery
  initGallery();

  // Scroll reveal
  initScrollReveal();

  // Music
  initMusic();

  console.log('💜 Happy 22nd Monthsary! Made with love 💜');
});
