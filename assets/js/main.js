// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navElement = document.querySelector('.nav');
if (navToggleButton && navElement) {
  navToggleButton.addEventListener('click', () => {
    const expanded = navToggleButton.getAttribute('aria-expanded') === 'true';
    navToggleButton.setAttribute('aria-expanded', String(!expanded));
    navElement.classList.toggle('show');
  });
}

// Smooth scroll active link highlight (basic)
const links = document.querySelectorAll('.nav a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY + 120; // header offset
  for (const section of sections) {
    if (section.offsetTop <= scrollPos && section.offsetTop + section.offsetHeight > scrollPos) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav a[href='#${section.id}']`);
      if (active) active.classList.add('active');
      break;
    }
  }
});
