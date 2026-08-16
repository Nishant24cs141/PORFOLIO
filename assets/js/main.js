/*=============== MENU SHOW & HIDE ===============*/
const navMenu = document.getElementById('nav-menu'),
      navToggle = document.getElementById('nav-toggle'),
      navClose = document.getElementById('nav-close');

/* Show Menu */
if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

/* Hide Menu */
if(navClose){
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/* Remove Menu Mobile on Nav Link Click */
const navLinks = document.querySelectorAll('.nav__link');
const linkAction = () => {
    const navMenu = document.getElementById('nav-menu');
    navMenu.classList.remove('show-menu');
};
navLinks.forEach(n => n.addEventListener('click', linkAction));

/*=============== CHANGE BACKGROUND HEADER ===============*/
const scrollHeader = () => {
    const header = document.getElementById('header');
    this.scrollY >= 50 ? header.classList.add('scroll-header') 
                       : header.classList.remove('scroll-header');
};
window.addEventListener('scroll', scrollHeader);

/*=============== SWIPER PROJECTS ===============*/
let swiperProjects = new Swiper('.projects__swiper', {
    loop: true,
    spaceBetween: 24,
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    breakpoints: {
        576: {
          slidesPerView: 1,
        },
        768: {
          slidesPerView: 2,
          spaceBetween: 24,
        },
        1024: {
          slidesPerView: 2,
          spaceBetween: 32,
        },
    },
});

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');
const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight,
              sectionTop = current.offsetTop - 58,
              sectionId = current.getAttribute('id'),
              sectionsClass = document.querySelector('.nav__menu a[href*=' + sectionId + ']');

        if(sectionsClass) {
            if(scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight){
                sectionsClass.classList.add('active-link');
            } else {
                sectionsClass.classList.remove('active-link');
            }
        }
    });
};
window.addEventListener('scroll', scrollActive);

/*=============== SHOW SCROLL UP ===============*/
const scrollUp = () => {
    const scrollUp = document.getElementById('scroll-up');
    this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
						: scrollUp.classList.remove('show-scroll');
};
window.addEventListener('scroll', scrollUp);

/*=============== CUSTOM FIRE CURSOR & TRAIL ===============*/
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

if(cursorDot && cursorOutline) {
    let lastEmberTime = 0;

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 400, fill: "forwards" });

        // Spawn trailing flame ember particles
        const now = Date.now();
        if (now - lastEmberTime > 35) {
            lastEmberTime = now;
            createEmber(posX, posY);
        }
    });

    function createEmber(x, y) {
        const ember = document.createElement('div');
        ember.className = 'flame-ember';
        const size = Math.random() * 4 + 2;
        ember.style.width = `${size}px`;
        ember.style.height = `${size}px`;
        const offsetX = (Math.random() - 0.5) * 10;
        const offsetY = (Math.random() - 0.5) * 10;
        ember.style.left = `${x + offsetX}px`;
        ember.style.top = `${y + offsetY}px`;

        document.body.appendChild(ember);

        setTimeout(() => {
            ember.remove();
        }, 500);
    }

    const interactiveElements = document.querySelectorAll('a, button, input, textarea, select, .projects__card, .skills__card, .nav__link, .nav__logo');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.7)';
            cursorOutline.style.borderColor = '#ffffff';
            cursorOutline.style.boxShadow = '0 0 30px #ff5500, inset 0 0 25px #ffcc00, 0 0 10px #ffffff';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
        });
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorOutline.style.borderColor = 'rgba(255, 255, 255, 0.85)';
            cursorOutline.style.boxShadow = '0 0 25px rgba(255, 85, 0, 0.6), inset 0 0 20px rgba(255, 200, 0, 0.4), 0 0 4px #ffffff';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });
}

/*=============== COPY EMAIL IN CONTACT ===============*/
const copyEmailBtn = document.getElementById('copy-email-btn');
if(copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
        const emailText = 'nishantjayaraman2006@gmail.com';
        navigator.clipboard.writeText(emailText).then(() => {
            const originalHTML = copyEmailBtn.innerHTML;
            copyEmailBtn.innerHTML = 'Copied! <i class="ri-check-line"></i>';
            copyEmailBtn.style.background = 'var(--first-color)';
            copyEmailBtn.style.color = '#fff';

            setTimeout(() => {
                copyEmailBtn.innerHTML = originalHTML;
                copyEmailBtn.style.background = 'transparent';
                copyEmailBtn.style.color = 'var(--first-color-light)';
            }, 2500);
        }).catch(err => {
            console.error('Could not copy email: ', err);
        });
    });
}

/*=============== CONTACT FORM SUBMIT ===============*/
const contactForm = document.getElementById('contact-form');
const contactToast = document.getElementById('contact-toast');

if(contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = document.getElementById('contact-submit-btn');
        const originalBtnHTML = submitBtn ? submitBtn.innerHTML : 'Send Message';
        if(submitBtn) {
            submitBtn.innerHTML = 'Sending... <i class="ri-loader-4-line ri-spin"></i>';
            submitBtn.disabled = true;
        }

        const formData = new FormData(contactForm);
        const name = formData.get('name') || document.getElementById('contact-name')?.value || 'Visitor';
        const email = formData.get('email') || document.getElementById('contact-email')?.value || '';
        const message = formData.get('message') || document.getElementById('contact-message')?.value || '';

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                if(contactToast) {
                    contactToast.style.background = 'rgba(46, 213, 115, 0.95)';
                    contactToast.style.color = '#fff';
                    contactToast.innerHTML = '<i class="ri-checkbox-circle-fill"></i> Message sent successfully to nishantjayaraman2006@gmail.com!';
                    contactToast.classList.add('show-toast');
                }
                contactForm.reset();
            } else {
                throw new Error(data.message || 'Web3Forms key required');
            }
        } catch (err) {
            console.log('Web3Forms dispatch fallback to mailto:', err);
            
            // Fallback: Open mail client directly to email nishantjayaraman2006@gmail.com
            const mailtoUrl = `mailto:nishantjayaraman2006@gmail.com?subject=${encodeURIComponent('Portfolio Contact from ' + name)}&body=${encodeURIComponent('Sender Name: ' + name + '\nSender Email: ' + email + '\n\nMessage:\n' + message)}`;
            window.open(mailtoUrl, '_blank');

            if(contactToast) {
                contactToast.style.background = 'rgba(124, 77, 255, 0.95)';
                contactToast.style.color = '#fff';
                contactToast.innerHTML = '<i class="ri-mail-send-fill"></i> Opening email client to send message to nishantjayaraman2006@gmail.com...';
                contactToast.classList.add('show-toast');
            }
            contactForm.reset();
        } finally {
            if(submitBtn) {
                submitBtn.innerHTML = originalBtnHTML;
                submitBtn.disabled = false;
            }

            setTimeout(() => {
                if(contactToast) contactToast.classList.remove('show-toast');
            }, 6000);
        }
    });
}

/*=============== CURRENT YEAR FOOTER ===============*/
const footerYear = document.getElementById('footer-year');
if(footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

/*=============== SCROLL REVEAL ANIMATION ===============*/
if(typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
        origin: 'top',
        distance: '60px',
        duration: 2000,
        delay: 300,
        reset: false
    });

    sr.reveal(`.home__greeting, .home__name, .home__profession, .home__college, .home__description, .home__buttons`, { interval: 100 });
    sr.reveal(`.home__image`, { origin: 'bottom', delay: 400 });
    sr.reveal(`.about__info-box, .about__details-grid, .about__stats`, { interval: 200 });
    sr.reveal(`.skills__card`, { interval: 150 });
    sr.reveal(`.education__card`, { interval: 200 });
    sr.reveal(`.certifications__card`, { interval: 150 });
    sr.reveal(`.achievements__card`, { interval: 150 });
    sr.reveal(`.resume__card`, { origin: 'bottom' });
    sr.reveal(`.contact__card, .contact__form-container`, { interval: 200 });
}
