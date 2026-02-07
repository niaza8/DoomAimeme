/* ==========================================
   DoomAI ($DOOM) - Website Scripts
   ========================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ==========================================
    // Particles Background
    // ==========================================
    function createParticles() {
        var container = document.getElementById('particles');
        var particleCount = 50;

        for (var i = 0; i < particleCount; i++) {
            var particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
            particle.style.animationDelay = (Math.random() * 10) + 's';
            particle.style.width = (Math.random() * 3 + 1) + 'px';
            particle.style.height = particle.style.width;
            container.appendChild(particle);
        }
    }

    createParticles();

    // ==========================================
    // Mobile Navigation Toggle
    // ==========================================
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    if (navToggle) {
        navToggle.addEventListener('click', function () {
            navToggle.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile nav when clicking a link
    var navLinkItems = document.querySelectorAll('.nav-links a');
    navLinkItems.forEach(function (link) {
        link.addEventListener('click', function () {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // ==========================================
    // Copy Contract Address
    // ==========================================
    var copyBtn = document.getElementById('copyBtn');
    var caText = document.getElementById('caText');

    if (copyBtn) {
        copyBtn.addEventListener('click', function () {
            var text = caText.textContent;
            if (text === 'TBA - Coming Soon') return;

            navigator.clipboard.writeText(text).then(function () {
                var originalText = caText.textContent;
                caText.textContent = 'Copied!';
                setTimeout(function () {
                    caText.textContent = originalText;
                }, 2000);
            });
        });
    }

    // ==========================================
    // Scroll Reveal Animation
    // ==========================================
    var revealElements = document.querySelectorAll(
        '.about-card, .token-card, .roadmap-item, .step-card, .community-card, .section-title, .section-subtitle'
    );

    revealElements.forEach(function (el) {
        el.classList.add('reveal');
    });

    function checkReveal() {
        var windowHeight = window.innerHeight;
        revealElements.forEach(function (el) {
            var elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - 80) {
                el.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', checkReveal);
    checkReveal();

    // ==========================================
    // Navbar Background on Scroll
    // ==========================================
    var navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.9)';
        }
    });

    // ==========================================
    // Smooth scroll for anchor links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

});
