document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('[data-menu-toggle]');
  const header = document.querySelector('.site-header');
  if (toggle && header) {
    toggle.addEventListener('click', () => header.classList.toggle('menu-open'));
  }

  const roomCards = document.querySelectorAll('.room-card, .panel, .stat-card');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.12 }) : null;

  roomCards.forEach((card) => observer ? observer.observe(card) : card.classList.add('is-visible'));
});
