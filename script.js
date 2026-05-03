/* ── Custom Cursor ── */
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0;

document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
    ring.style.left = mx + 'px';
    ring.style.top = my + 'px';
});

// Enlarge cursor on hover over interactive elements
document.querySelectorAll('a, button, .card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '22px';
        cursor.style.height = '22px';
        ring.style.width = '52px';
        ring.style.height = '52px';
        ring.style.opacity = '1';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '14px';
        cursor.style.height = '14px';
        ring.style.width = '36px';
        ring.style.height = '36px';
        ring.style.opacity = '0.6';
    });
});

/* ── Scroll Reveal ── */
const revealEls = document.querySelectorAll('.reveal, .reveal-left');
const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('visible');
            observer.unobserve(e.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));

/* ── Draggable Cards ── */
document.querySelectorAll('[data-drag]').forEach(card => {
    let dragging = false, startX, startY, origLeft, origTop;

    card.addEventListener('mousedown', e => {
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        const rect = card.getBoundingClientRect();
        origLeft = card.offsetLeft;
        origTop = card.offsetTop;
        card.classList.add('dragging');
        e.preventDefault();
    });

    document.addEventListener('mousemove', e => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        card.style.left = (origLeft + dx) + 'px';
        card.style.top = (origTop + dy) + 'px';
    });

    document.addEventListener('mouseup', () => {
        if (!dragging) return;
        dragging = false;
        card.classList.remove('dragging');

        // Snap back with spring feel
        card.style.transition = 'left 0.5s cubic-bezier(.22,1,.36,1), top 0.5s cubic-bezier(.22,1,.36,1), transform 0.3s ease, box-shadow 0.3s ease';
        card.style.left = '';
        card.style.top = '';
        setTimeout(() => { card.style.transition = ''; }, 500);
    });
});

/* Trigger reveal for above-the-fold elements */
window.addEventListener('load', () => {
    revealEls.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            el.classList.add('visible');
        }
    });
});


document.querySelectorAll('a, button, .img-wrapper').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '20px';
        cursor.style.height = '20px';
        ring.style.width = '56px';
        ring.style.height = '56px';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '12px';
        cursor.style.height = '12px';
        ring.style.width = '36px';
        ring.style.height = '36px';
    });
});


/* ─── TILT on image hover ─── */
document.querySelectorAll('.img-wrapper').forEach(card => {
    card.addEventListener('mousemove', e => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

const data = [
    { img: '/images/Ellipse 31.png', color: '#d4b8c7', quote: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the 1500s, when an unknown printer took type scrambled it to make a type specimen book. It has survived not only five centuries.', name: 'Anna Kim', role: 'Creative Studio' },
    { img: '/images/Ellipse 33.png', color: '#b8c7d4', quote: 'It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. Lorem Ipsum is simply dummy text of the printing and typesetting industry.', name: 'Jenny Wilson', role: 'Digital Agency' },
    { img: '/images/Ellipse 36.png', color: '#c7d4b8', quote: 'Lorem Ipsum has been the industry standard dummy text ever since the 1500s. Remaining essentially unchanged, it is a long established fact that a reader will be distracted by readable content.', name: 'Tom Nguyen', role: 'Tech Ventures' },
    { img: '/images/Ellipse 34.png', color: '#d4c7b8', quote: 'The standard chunk of Lorem Ipsum used since the 1500s is reproduced below for those interested. Sections with injected humour, or randomised words which do not look even slightly believable.', name: 'Sara Lee', role: 'Brand Strategy' },
    { img: '/images/Ellipse 35.png', color: '#c7b8d4', quote: 'There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which do not look even slightly believable.', name: 'James Brown', role: 'Growth Labs' },
];

let current = 1;

function render() {
    const avatarsEl = document.getElementById('avatars');
    const dotsEl = document.getElementById('dots');

    avatarsEl.innerHTML = data.map((d, i) => `
  <div class="t-avatar${i === current ? ' active' : ''}" onclick="go(${i})">
    <img src="${d.img}" alt="${d.name}" />
  </div>
`).join('');

    dotsEl.innerHTML = data.map((d, i) =>
        `<div class="t-dot${i === current ? ' active' : ''}" onclick="go(${i})"></div>`
    ).join('');

    document.getElementById('tQuote').textContent = data[current].quote;
    document.getElementById('tName').innerHTML =
        `${data[current].name} <span>| ${data[current].role}</span>`;
}

function go(i) { current = i; render(); }

render();


/* ── Hamburger Menu Logic ── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const body = document.body;

// Close menu when clicking a link
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        body.style.overflow = 'auto';
    });
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active'); // This turns the lines into an X
    mobileMenu.classList.toggle('active'); // This slides the menu in
    body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : 'auto';
});