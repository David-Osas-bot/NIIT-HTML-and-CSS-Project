const hamburger = document.getElementById('hamburger');
const mobileMenu = document.querySelector('.mobile-page-links');

hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
});

// --- Partner Carousel ---
const track = document.getElementById('partnerTrack');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const carousel = document.querySelector('.partner-carousel');

const scrollSpeed = 0.8;
let isPaused = false;
let pauseTimeout;
let position = 0;

function autoScroll() {
    if (!isPaused) {
        position += scrollSpeed;

        const half = track.scrollWidth / 2;
        if (position >= half) {
            position = 0;
        }

        track.scrollLeft = position;
    }

    requestAnimationFrame(autoScroll);
}

requestAnimationFrame(autoScroll);

carousel.addEventListener('mouseenter', () => isPaused = true);
carousel.addEventListener('mouseleave', () => isPaused = false);

const scrollAmount = 200;

nextBtn.addEventListener('click', () => {
    isPaused = true;
    position += scrollAmount;

    const half = track.scrollWidth / 2;
    if (position >= half) position = 0;

    track.scrollLeft = position;

    clearTimeout(pauseTimeout);
    pauseTimeout = setTimeout(() => {
        isPaused = false;
    }, 1000);
});

prevBtn.addEventListener('click', () => {
    isPaused = true;
    position -= scrollAmount;

    if (position < 0) position = track.scrollWidth / 2;

    track.scrollLeft = position;

    clearTimeout(pauseTimeout);
    pauseTimeout = setTimeout(() => {
        isPaused = false;
    }, 1000);
});

// --- Tab Switcher ---
function switchTab(el, content) {
    document.querySelectorAll('.choose-tab').forEach(tab => tab.classList.remove('active'));
    el.classList.add('active');
}

// --- Hero Carousel ---
const heroBgs = document.querySelectorAll('.hero-bg');
let heroIndex = 0;

function changeHeroImage() {
    const current = heroIndex;
    heroIndex = (heroIndex + 1) % heroBgs.length; // cycles 0 → 1 → 2 → 0

    // Fade out current layer
    heroBgs[current].classList.remove('active');

    // Fade in next layer
    heroBgs[heroIndex].classList.add('active');
}

setInterval(changeHeroImage, 6000);





const resNext = document.getElementById('resNext');
const resPrev = document.getElementById('resPrev');

const caseStudies = [
    { img: 'Images/Mask Group (2).png' },
    { img: 'Images/vitaly-gariev-V1MU7K8aPwU-unsplash.jpg' },
    { img: 'Images/vitaly-gariev-lSufsQM5Wkg-unsplash.jpg' },
];

let resIndex = 0;
let resAutoInterval;

const imgA = document.querySelector('.img-a');
const imgB = document.querySelector('.img-b');
let activeSlot = 'a'; 

function updateResearch() {
    const nextImg = caseStudies[resIndex].img;

    if (activeSlot === 'a') {
        imgB.src = nextImg;
        imgB.classList.add('active-img');
        imgA.classList.remove('active-img');
        activeSlot = 'b';
    } else {
       
        imgA.src = nextImg;
        imgA.classList.add('active-img');
        imgB.classList.remove('active-img');
        activeSlot = 'a';
    }
}

function startResAuto() {
    resAutoInterval = setInterval(() => {
        resIndex = (resIndex + 1) % caseStudies.length;
        updateResearch();
    }, 5000);
}

function resetResAuto() {
    clearInterval(resAutoInterval);
    startResAuto();
}

resNext.addEventListener('click', () => {
    resIndex = (resIndex + 1) % caseStudies.length;
    updateResearch();
    resetResAuto();
});

resPrev.addEventListener('click', () => {
    resIndex = (resIndex - 1 + caseStudies.length) % caseStudies.length;
    updateResearch();
    resetResAuto();
});

startResAuto();




// --- Testimonials ---
const testimonials = [
    {
        quote: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s, when an unknown printer took type scrambled it to make a type specimen book. It has survived not only five centuries,',
        author: 'Jenny Wilson',
        role: 'Digital Agency'
    },
    {
        quote: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Another testimonial text goes here when you add more content.',
        author: 'John Smith',
        role: 'Marketing Lead'
    },
    {
        quote: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. A third testimonial text goes here for variety.',
        author: 'Sarah Connor',
        role: 'CEO, TechCorp'
    },
    {
        quote: 'Another great testimonial from a satisfied client about your amazing services.',
        author: 'Mike Johnson',
        role: 'Product Manager'
    },
    {
        quote: 'Fifth testimonial text goes here. Lorem Ipsum is simply dummy text of the printing.',
        author: 'Lisa Adams',
        role: 'Freelancer'
    }
];

let activeTestimonial = 2; 
const avatars = document.querySelectorAll('.avatar-item');
const quoteEl = document.querySelector('.testimonial-quote');
const authorEl = document.querySelector('.testimonial-author');
const dots = document.querySelectorAll('.t-dot');

function updateTestimonial(index) {
    // update avatars
    avatars.forEach(a => a.classList.remove('active-avatar'));
    avatars[index].classList.add('active-avatar');

    // fade text out
    quoteEl.style.opacity = '0';
    authorEl.style.opacity = '0';
    quoteEl.style.transition = 'opacity 0.3s ease';
    authorEl.style.transition = 'opacity 0.3s ease';

    setTimeout(() => {
        quoteEl.textContent = testimonials[index].quote;
        authorEl.innerHTML = `${testimonials[index].author} <span>| ${testimonials[index].role}</span>`;

        quoteEl.style.opacity = '1';
        authorEl.style.opacity = '1';
    }, 300);

    // update dots (only 3 dots for 5 avatars — maps to first 3)
    dots.forEach(d => d.classList.remove('active-dot'));
const dotIndex = index % dots.length;
dots[dotIndex].classList.add('active-dot');

    activeTestimonial = index;
}

// click avatar to switch
avatars.forEach((avatar, i) => {
    avatar.addEventListener('click', () => updateTestimonial(i));
});

// click dots to switch
dots.forEach((dot, i) => {
    dot.addEventListener('click', () => updateTestimonial(i));
});

// auto rotate
let testimonialInterval = setInterval(() => {
    const next = (activeTestimonial + 1) % testimonials.length;
    updateTestimonial(next);
}, 5000);

// init first render
updateTestimonial(2);






// --- Scroll Reveal ---
const revealElements = document.querySelectorAll(
    '.partners, .clients, .solutions, .choose-us, .research, .blogs, .testimonials, .contact-section, .footer'
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        } else {
            setTimeout(() => {
                entry.target.classList.remove('revealed');
            }, 300);
        }
    });
}, {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));