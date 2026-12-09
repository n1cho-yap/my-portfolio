document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('header nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('active');
            menuToggle.classList.toggle('open');
            const isExpanded = nav.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', isExpanded);
        });

        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('active')) {
                    nav.classList.remove('active');
                    menuToggle.classList.remove('open');
                    menuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });
    }

    const faqTitles = document.querySelectorAll('.faq-accordion dt');
    faqTitles.forEach(title => {
        title.addEventListener('click', () => {
            const answer = title.nextElementSibling;
            const isOpen = title.classList.contains('active');

            faqTitles.forEach(otherTitle => {
                if (otherTitle !== title) {
                    otherTitle.classList.remove('active');
                    if (otherTitle.nextElementSibling) {
                        otherTitle.nextElementSibling.style.display = 'none';
                    }
                }
            });

            if (isOpen) {
                title.classList.remove('active');
                if (answer) answer.style.display = 'none';
            } else {
                title.classList.add('active');
                if (answer) answer.style.display = 'block';
            }
        });
    });

    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
});
