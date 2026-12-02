/**
 * Responsive navigation menu toggle.
 * Toggles `.is-open` on the navigation list and updates `aria-expanded`.
 */
(function initNavigation() {
  const toggleBtn = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');

  if (!toggleBtn || !navList) {
    return;
  }

  toggleBtn.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navList.addEventListener('click', (event) => {
    if (event.target.classList.contains('nav-link') && navList.classList.contains('is-open')) {
      navList.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }
  });
})();
