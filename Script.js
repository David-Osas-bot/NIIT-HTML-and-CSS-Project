// ================================
// JAVASCRIPT — TheFirm Website
// ================================

document.addEventListener('DOMContentLoaded', function () {

  // ==============================
  // MOBILE MENU TOGGLE
  // ==============================
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
  });

  // Close menu when a nav link is clicked
  document.querySelectorAll('.nav-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
    });
  });


  // ==============================
  // NAVBAR SHADOW ON SCROLL
  // ==============================
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', function () {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


  // ==============================
  // SCROLL FADE-IN ANIMATION
  // Elements with class "fade-in" animate when they enter the viewport
  // ==============================
  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once visible (animation only happens once)
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  fadeEls.forEach(function (el) {
    observer.observe(el);
  });

});