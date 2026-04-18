// Fluid Header: Transforms to Dynamic Island pill on scroll
const header = document.getElementById('header');

const handleScroll = () => {
  header.classList.toggle('scrolled', window.scrollY > 100);
};

document.addEventListener('scroll', handleScroll, { passive: true });
handleScroll(); // Check initial state
