const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';

    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('is-open', !isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('is-open');
    });
  });
}

const caseStudyNav = document.querySelector('.case-study-nav');

if (caseStudyNav) {
  const links = [...caseStudyNav.querySelectorAll('a')];
  const sectionIds = new Set(links.map((link) => link.hash.slice(1)));
  const sections = [...document.querySelectorAll('main > section[id]')]
    .filter((section) => sectionIds.has(section.id));
  const dropdown = caseStudyNav.querySelector('details');
  const siteHeader = document.querySelector('.site-header');

  const updateCurrentSection = () => {
    const boundary = caseStudyNav.getBoundingClientRect().bottom + 12;
    const lastSection = sections[sections.length - 1];
    const atPageEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atPageEnd ? lastSection : sections.findLast(
      (section) => section.getBoundingClientRect().top <= boundary
    );

    links.forEach((link) => {
      if (current && link.hash === '#' + current.id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  dropdown.addEventListener('click', (event) => {
    if (event.target.closest('a')) dropdown.open = false;
  });

  const updateNavOffsets = () => {
    document.body.style.setProperty('--site-header-height', siteHeader.getBoundingClientRect().height + 'px');
    document.body.style.setProperty('--case-study-nav-height', caseStudyNav.getBoundingClientRect().height + 'px');
    updateCurrentSection();
  };

  const navObserver = new ResizeObserver(updateNavOffsets);
  navObserver.observe(siteHeader);
  navObserver.observe(caseStudyNav);
  updateNavOffsets();

  window.addEventListener('scroll', updateCurrentSection, { passive: true });
  window.addEventListener('resize', updateCurrentSection);
  window.addEventListener('load', updateCurrentSection);
}

