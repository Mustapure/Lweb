/* ==========================================================================
   JCI India Zone XII Launching Portal - Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Core Configuration
    const REDIRECT_TARGET = "https://zone-12.vercel.app/";
    const REDIRECT_DURATION = 10; // in seconds
    
    // Target Launch Date: Today at 6:30 PM (18:30) local time
    const targetDate = new Date();
    targetDate.setHours(18, 30, 0, 0); // 18:30:00 local time
    const LAUNCH_DATE = targetDate.getTime(); 

    // Creed Phrases
    const creedPhrases = [
        "That faith in God gives meaning and purpose to human life;",
        "That the brotherhood of man transcends the sovereignty of nations;",
        "That economic justice can best be won by free men through free enterprise;",
        "That government should be of laws rather than of men;",
        "That earth’s great treasure lies in human personality;",
        "And that service to humanity is the best work of life."
    ];

    // Initialize Components
    const now = new Date().getTime();
    const difference = LAUNCH_DATE - now;
    if (difference <= 0) {
        initRedirectBanner(REDIRECT_TARGET, REDIRECT_DURATION);
    }
    initLaunchCountdown(LAUNCH_DATE, REDIRECT_TARGET, REDIRECT_DURATION);
    initCreedCarousel(creedPhrases);
    initParticleCanvas();
    initNewsletterForm();
});

/* ==========================================================================
   1. Smart Redirect Banner System
   ========================================================================== */
function initRedirectBanner(targetUrl, durationSeconds) {
    const banner = document.getElementById('redirect-header');
    const progressBar = document.getElementById('redirect-progress-bar');
    const secondsSpan = document.getElementById('redirect-seconds');
    const textSpan = document.getElementById('redirect-text');
    const spinner = document.getElementById('redirect-spinner');

    if (!banner || !progressBar || !secondsSpan) return;

    // Make banner visible
    banner.style.display = 'block';

    let timeLeftMs = durationSeconds * 1000;
    const intervalTickMs = 50; // High resolution tick for smooth progress bar

    const timer = setInterval(() => {
        timeLeftMs -= intervalTickMs;
        const percentLeft = (timeLeftMs / (durationSeconds * 1000)) * 100;
        
        // Update visual progress bar width
        progressBar.style.width = `${percentLeft}%`;

        // Update seconds text (rounded up)
        const secondsToShow = Math.ceil(timeLeftMs / 1000);
        secondsSpan.textContent = secondsToShow;

        if (timeLeftMs <= 0) {
            clearInterval(timer);
            progressBar.style.width = '0%';
            // Trigger beautiful redirect transition
            textSpan.innerHTML = "Redirecting now...";
            spinner.className = "fa-solid fa-arrow-rotate-right fa-spin redirect-spinner";
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 300);
        }
    }, intervalTickMs);
}

/* ==========================================================================
   2. Main Launch Countdown System
   ========================================================================== */
function initLaunchCountdown(targetTime, redirectUrl, redirectDuration) {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function updateTimer() {
        const now = new Date().getTime();
        const difference = targetTime - now;

        if (difference <= 0) {
            daysEl.textContent = "00";
            hoursEl.textContent = "00";
            minutesEl.textContent = "00";
            secondsEl.textContent = "00";
            
            // Display dynamic live welcome state
            const heroSubtitle = document.querySelector('.hero-subtitle');
            if (heroSubtitle && !heroSubtitle.dataset.liveUpdated) {
                heroSubtitle.innerHTML = '<span style="display:inline-flex; align-items:center; gap:6px; background:rgba(0, 200, 160, 0.1); border:1px solid rgba(0, 200, 160, 0.25); color:hsl(175, 100%, 40%); padding:4px 12px; border-radius:50px; font-weight:600; font-size:0.85rem; margin-bottom:12px;"><i class="fa-solid fa-circle-check"></i> Portal is Live!</span><br>We have launched the official JCI Zone XII portal. Redirecting you to the portal...';
                heroSubtitle.dataset.liveUpdated = "true";
                
                // Initialize and start the redirect banner when the timer hits zero!
                initRedirectBanner(redirectUrl, redirectDuration);
            }
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        // Render values with padded zero leading
        daysEl.textContent = String(days).padStart(2, '0');
        hoursEl.textContent = String(hours).padStart(2, '0');
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    // Run immediately and update every second
    updateTimer();
    setInterval(updateTimer, 1000);
}

/* ==========================================================================
   3. Creed Carousel System
   ========================================================================== */
function initCreedCarousel(phrases) {
    const slideContainer = document.getElementById('creed-slide');
    const indicatorsContainer = document.getElementById('creed-indicators');

    if (!slideContainer || !indicatorsContainer) return;

    let currentIndex = 0;
    let carouselInterval;
    const SLIDE_DELAY = 5000; // 5 seconds per Creed clause

    // Generate indicator dots
    phrases.forEach((_, idx) => {
        const dot = document.createElement('div');
        dot.className = `indicator-dot ${idx === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => {
            goToSlide(idx);
            resetInterval();
        });
        indicatorsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.indicator-dot');

    function goToSlide(index) {
        slideContainer.style.opacity = 0;
        
        setTimeout(() => {
            // Remove previous active classes to trigger restart of fade keyframes
            slideContainer.classList.remove('creed-slideactive');
            
            currentIndex = index;
            slideContainer.textContent = `"${phrases[currentIndex]}"`;
            
            // Sync indicators
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentIndex);
            });
            
            // Re-add active animation class
            void slideContainer.offsetWidth; // Force reflow
            slideContainer.classList.add('creed-slideactive');
            slideContainer.style.opacity = 1;
        }, 300);
    }

    function startInterval() {
        carouselInterval = setInterval(() => {
            let nextIndex = (currentIndex + 1) % phrases.length;
            goToSlide(nextIndex);
        }, SLIDE_DELAY);
    }

    function resetInterval() {
        clearInterval(carouselInterval);
        startInterval();
    }

    startInterval();
}

/* ==========================================================================
   4. Canvas Particle Network (Branding Background)
   ========================================================================== */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    const connectionDistance = 120;
    
    // Set particle density based on resolution screen size
    let numberOfParticles = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 18000));

    // Handle screen resize
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        numberOfParticles = Math.min(80, Math.floor((window.innerWidth * window.innerHeight) / 18000));
        createParticles();
    });

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Particle {
        constructor(x, y, directionX, directionY, size, color) {
            this.x = x;
            this.y = y;
            this.directionX = directionX;
            this.directionY = directionY;
            this.size = size;
            this.color = color;
        }

        // Draw particle
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        // Move particle & keep within boundaries
        update() {
            if (this.x > canvas.width || this.x < 0) {
                this.directionX = -this.directionX;
            }
            if (this.y > canvas.height || this.y < 0) {
                this.directionY = -this.directionY;
            }
            this.x += this.directionX;
            this.y += this.directionY;
            this.draw();
        }
    }

    // Populate particles grid
    function createParticles() {
        particlesArray = [];
        for (let i = 0; i < numberOfParticles; i++) {
            let size = (Math.random() * 2) + 1;
            let x = Math.random() * (canvas.width - size * 2) + size;
            let y = Math.random() * (canvas.height - size * 2) + size;
            
            // Slow, majestic speed vector
            let directionX = (Math.random() * 0.4) - 0.2;
            let directionY = (Math.random() * 0.4) - 0.2;
            
            // Distribute JCI Blue and Gold colors
            let color = 'rgba(0, 196, 255, 0.12)';
            if (Math.random() > 0.8) {
                color = 'rgba(255, 230, 0, 0.1)';
            } else if (Math.random() > 0.6) {
                color = 'rgba(0, 200, 160, 0.1)'; // Teal
            }

            particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
        }
    }

    // Join close particles with fine elegant network lines
    function connect() {
        let opacityValue = 1;
        for (let a = 0; a < particlesArray.length; a++) {
            for (let b = a; b < particlesArray.length; b++) {
                let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                             + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
                
                if (distance < (connectionDistance * connectionDistance)) {
                    opacityValue = 1 - (distance / (connectionDistance * connectionDistance));
                    // Fine network connection line in JCI branding shade
                    ctx.strokeStyle = `rgba(0, 150, 214, ${opacityValue * 0.08})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                    ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                    ctx.stroke();
                }
            }
        }
    }

    // Animation Loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
        }
        connect();
        requestAnimationFrame(animate);
    }

    // Fire systems
    createParticles();
    animate();
}

/* ==========================================================================
   5. Subscription Form Validation & UI Success Trigger
   ========================================================================== */
function initNewsletterForm() {
    const form = document.getElementById('newsletter-form');
    const input = document.getElementById('email-input');
    const feedback = document.getElementById('form-feedback');
    const btn = document.getElementById('btn-subscribe');

    if (!form || !input || !feedback || !btn) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = input.value.trim();
        if (!validateEmail(email)) {
            showFeedback("Please enter a valid email address.", "error");
            return;
        }

        // Simulating modern network request
        btn.disabled = true;
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Subscribing...';
        feedback.textContent = "";

        setTimeout(() => {
            // Trigger premium success experience
            showFeedback(`Success! We've registered <strong>${email}</strong>. See you at launch!`, "success");
            input.value = "";
            btn.disabled = false;
            btn.innerHTML = '<span class="btn-text">Subscribed</span> <i class="fa-solid fa-check"></i>';
            
            // Revert button styling after a delay
            setTimeout(() => {
                btn.innerHTML = originalText;
            }, 3000);

        }, 1200);
    });

    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function showFeedback(message, type) {
        feedback.innerHTML = message;
        feedback.className = `form-feedback ${type}`;
    }
}
