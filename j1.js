(function() {
 
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');
    const allNavLinks = navLinks.querySelectorAll('a:not(.nav-cta)');
    const contactForm = document.getElementById('contactForm');


    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) return;
        scrollTimeout = requestAnimationFrame(() => {
            const scrollY = window.scrollY;

     
            if (scrollY > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

   
            updateActiveNavLink();

            scrollTimeout = null;
        });
    });


    allNavLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            const logoIcon = navbar.querySelector('.logo-icon');
            if (logoIcon) {
                logoIcon.style.transform = 'scale(1.1) rotate(5deg)';
                logoIcon.style.boxShadow = '0 6px 25px rgba(108, 92, 231, 0.6)';
            }
        });

        link.addEventListener('mouseleave', function() {
            const logoIcon = navbar.querySelector('.logo-icon');
            if (logoIcon) {
                logoIcon.style.transform = 'scale(1) rotate(0deg)';
                logoIcon.style.boxShadow = '0 4px 15px rgba(108, 92, 231, 0.4)';
            }
        });
    });


    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 120;

        let currentSection = 'home';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        allNavLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-section') === currentSection) {
                link.classList.add('active');
            }
        });
    }


    function openMenu() {
        navLinks.classList.add('active');
        hamburger.classList.add('open');
        navOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        hamburger.classList.remove('open');
        navOverlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', function() {
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    navOverlay.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', function() {
            if (navLinks.classList.contains('active')) {
                closeMenu();
            }
        });
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = '✅ Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #00b894, #00cec9)';
        btn.style.pointerEvents = 'none';

        contactForm.reset();

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.pointerEvents = '';
        }, 2500);
    });


    if (window.scrollY > 60) {
        navbar.classList.add('scrolled');
    }
    updateActiveNavLink();


    window.addEventListener('resize', function() {
        if (window.innerWidth > 900 && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });
})();