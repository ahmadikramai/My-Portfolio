 const hamburger = document.getElementById('hamburger');
        const menu = document.getElementById('menu');

        hamburger.addEventListener('click', () => {
            menu.classList.toggle('active');
        });

        document.querySelectorAll('.menu a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (menu.classList.contains('active') && !menu.contains(e.target) && e.target !== hamburger) {
                menu.classList.remove('active');
            }
        });

        const nav = document.querySelector('nav');
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.className = 'scroll-top';
        scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
        scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(scrollTopBtn);

        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            nav.classList.toggle('scrolled', y > 50);
            scrollTopBtn.classList.toggle('show', y > 400);
        }, { passive: true });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        const typedElement = document.getElementById('typed-text');

        if (typedElement) {
            const words = [
                'Laravel Developer',
                'Angular Developer',
                'SEO Backlinks Expert',
                'Full Stack Developer',
                'Problem Solver'
            ];
            let wordIndex = 0;
            let charIndex = 0;
            let isDeleting = false;

            function typeEffect() {
                const currentWord = words[wordIndex];
                if (!isDeleting) {
                    typedElement.textContent = currentWord.substring(0, charIndex + 1);
                    charIndex++;
                    if (charIndex === currentWord.length) {
                        isDeleting = true;
                        setTimeout(typeEffect, 2000);
                        return;
                    }
                    setTimeout(typeEffect, 100);
                } else {
                    typedElement.textContent = currentWord.substring(0, charIndex - 1);
                    charIndex--;
                    if (charIndex === 0) {
                        isDeleting = false;
                        wordIndex = (wordIndex + 1) % words.length;
                        setTimeout(typeEffect, 500);
                        return;
                    }
                    setTimeout(typeEffect, 60);
                }
            }

            typeEffect();
        }

        const skillsSection = document.getElementById('skills');

        function animateSkills() {
            const fills = document.querySelectorAll('.skill-bar .fill');
            fills.forEach(fill => {
                const width = fill.getAttribute('data-width');
                fill.style.width = width + '%';
            });
        }

        if (skillsSection) {
            let skillsAnimated = false;

            function checkSkillsVisibility() {
                if (skillsAnimated) return;
                const rect = skillsSection.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    animateSkills();
                    skillsAnimated = true;
                }
            }

            window.addEventListener('scroll', checkSkillsVisibility);
            window.addEventListener('load', () => {
                setTimeout(checkSkillsVisibility, 500);
            });
        }

        const revealElements = document.querySelectorAll(
            '.section, .page-header, .footer, .education-grid, .services-grid, .projects, .skills-container, .contact-grid, .about-content'
        );

        if ('IntersectionObserver' in window && revealElements.length) {
            const revealObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        revealObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.12 });

            revealElements.forEach(el => {
                el.classList.add('reveal');
                revealObserver.observe(el);
            });
        } else {
            revealElements.forEach(el => el.classList.add('visible'));
        }

        document.querySelectorAll('.footer-bottom').forEach(el => {
            const currentYear = new Date().getFullYear();
            el.textContent = el.textContent.replace(/\d{4}/, currentYear);
        });
