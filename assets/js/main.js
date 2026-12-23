/**
 * Main Portfolio Logic
 * Handles animations, interactions, accessibility, and theme state
 */

document.addEventListener('DOMContentLoaded', () => {
    initHeroAnimation();
    initScrollAnimations();
    initMobileNav();
    initThemeToggle();
    initCopyEmail();
});

/* =========================================
   1. Hero Canvas Animation (Neural Network)
   ========================================= */
function initHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    // Respect user reduced motion preference
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotion.matches) {
        canvas.style.display = 'none';
        return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width, height;
    let particles = [];
    let animationId = null;
    let running = true;
    let resizeTimer = null;

    const particleCount = 55;
    const connectionDistance = 150;
    const mouseDistance = 200;

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    }

    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(resize, 120);
    });
    resize();

    let mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
        mouse.x = null;
        mouse.y = null;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.size = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;

            if (mouse.x !== null) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance > 0 && distance < mouseDistance) {
                    const force = (mouseDistance - distance) / mouseDistance;
                    this.vx += (dx / distance) * force * 0.5;
                    this.vy += (dy / distance) * force * 0.5;
                }
            }
        }
    }

    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    const darkColor = 'rgba(0, 191, 196, 0.5)';
    const lightColor = 'rgba(248, 118, 109, 0.5)';

    function animate() {
        if (!running) return;
        ctx.clearRect(0, 0, width, height);

        const isLight = document.body.classList.contains('theme-light');
        const particleColor = isLight ? lightColor : darkColor;
        const lineColorStr = isLight ? '248, 118, 109' : '0, 191, 196';

        ctx.fillStyle = particleColor;

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();

            ctx.beginPath();
            ctx.arc(particles[i].x, particles[i].y, particles[i].size, 0, Math.PI * 2);
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    ctx.beginPath();
                    const baseAlpha = 1 - distance / connectionDistance;
                    const alpha = isLight ? baseAlpha * 0.4 : baseAlpha;

                    ctx.strokeStyle = `rgba(${lineColorStr}, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
        animationId = requestAnimationFrame(animate);
    }

    const start = () => {
        if (running) return;
        running = true;
        animationId = requestAnimationFrame(animate);
    };

    const stop = () => {
        running = false;
        if (animationId) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }
    };

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            stop();
        } else {
            start();
        }
    });

    animate();
}

/* =========================================
   2. Scroll Animations (Fade In Up)
   ========================================= */
function initScrollAnimations() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Exclude #hero so above-the-fold LCP content is immediately visible
    document.querySelectorAll('section:not(#hero) > div').forEach(section => {
        section.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
        observer.observe(section);
    });
}

/* =========================================
   3. Mobile Navigation Toggle
   ========================================= */
function initMobileNav() {
    const toggle = document.getElementById('nav-toggle');
    const menu = document.getElementById('nav-menu');
    if (!toggle || !menu) return;

    const setMenuOpen = (open) => {
        menu.classList.toggle('hidden', !open);
        toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = !menu.classList.contains('hidden');
        setMenuOpen(!isOpen);
    });

    menu.querySelectorAll('a, button').forEach(item => {
        item.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (e) => {
        if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !toggle.contains(e.target)) {
            setMenuOpen(false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
            setMenuOpen(false);
            toggle.focus();
        }
    });
}

/* =========================================
   4. Theme Toggle (Light/Dark)
   ========================================= */
function initThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const icon = toggle.querySelector('i');
    const setTheme = (mode) => {
        const isLight = mode === 'light';
        document.documentElement.classList.toggle('theme-light', isLight);
        document.body.classList.toggle('theme-light', isLight);
        toggle.setAttribute('aria-pressed', String(isLight));
        if (icon) {
            icon.classList.toggle('fa-sun', isLight);
            icon.classList.toggle('fa-moon', !isLight);
        }
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    };

    const saved = window.__PREFERRED_THEME || localStorage.getItem('theme');
    setTheme(saved ? saved : 'dark');

    toggle.addEventListener('click', () => {
        const isLight = document.body.classList.contains('theme-light');
        setTheme(isLight ? 'dark' : 'light');
    });
}

/* =========================================
   5. Copy Email Action
   ========================================= */
function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    if (!btn) return;

    const label = btn.querySelector('span');
    const icon = btn.querySelector('i');
    const email = btn.getAttribute('data-email');
    if (!email) return;

    let resetTimer = null;

    const showCopiedFeedback = () => {
        const copiedText = (typeof window.getTranslation === 'function' && window.getTranslation('footer_copied')) || 'Copied!';
        if (label) label.textContent = copiedText;
        if (icon) {
            icon.classList.remove('fa-regular', 'fa-copy');
            icon.classList.add('fa-solid', 'fa-check');
        }
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
            const defaultText = (typeof window.getTranslation === 'function' && window.getTranslation('footer_copy_email')) || 'Copy email';
            if (label) label.textContent = defaultText;
            if (icon) {
                icon.classList.remove('fa-solid', 'fa-check');
                icon.classList.add('fa-regular', 'fa-copy');
            }
        }, 2000);
    };

    btn.addEventListener('click', async () => {
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(email);
            } else {
                const ta = document.createElement('textarea');
                ta.value = email;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            showCopiedFeedback();
        } catch (err) {
            window.location.href = `mailto:${email}`;
        }
    });
}
