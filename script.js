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
        const typedElement = document.getElementById('typed-text');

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

        function animateSkills() {
            const fills = document.querySelectorAll('.skill-bar .fill');
            fills.forEach(fill => {
                const width = fill.getAttribute('data-width');
                fill.style.width = width + '%';
            });
        }

        const skillsSection = document.getElementById('skills');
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
