
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const casesGrid = document.getElementById('casesGrid');

  // Mobile menu toggle
  mobileMenuBtn.addEventListener('click', function() {
    navLinks.classList.toggle('active');
    this.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
  });

  // Close menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
      mobileMenuBtn.textContent = '☰';
    });
  });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


  // Filter functionality
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.timeline-item').forEach(item => {
        item.classList.remove('active');
      });
      this.closest('.timeline-item').classList.add('active');

      const filter = this.dataset.filter;
      caseCards.forEach(card => {
        if (filter === 'all' && filter === coaching || card.dataset.category === filter) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Search functionality
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    caseCards.forEach(card => {
      const title = card.querySelector('h3').textContent.toLowerCase();
      const desc = card.querySelector('p').textContent.toLowerCase();
      if (title.includes(searchTerm) || desc.includes(searchTerm)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });

  // LOAD MORE FUNCTIONALITY
  let visibleCount = 9; // Show first 9 cards initially
  const allCards = Array.from(casesGrid.querySelectorAll('.case-card'));
  
  // Hide cards beyond visibleCount
  function updateVisibleCards() {
    allCards.forEach((card, index) => {
      if (index < visibleCount) {
        card.style.display = 'block';
        card.style.animation = 'fadeIn 0.5s ease';
      } else {
        card.style.display = 'none';
      }
    });

    // Hide button if all cards shown
    if (visibleCount >= allCards.length) {
      loadMoreBtn.classList.add('hidden');
    }
  }

  // Initial hide
  updateVisibleCards();

  // Load more on click
  loadMoreBtn.addEventListener('click', function() {
    this.classList.add('loading');
    this.textContent = 'Loading...';

    // Simulate loading delay
    setTimeout(() => {
      visibleCount += 2; // Show 3 more
      updateVisibleCards();
      
      this.classList.remove('loading');
      this.textContent = 'Load More';
    }, 500);
  });
});