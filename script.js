const menu = document.querySelector('.menu-circle');
const menuCross = document.querySelector('.cross');
const goToTop = document.querySelector('.goToTop');
const header = document.querySelector('header');
const nav = document.querySelector('nav');

menu.addEventListener('click', (e) => {
  e.stopPropagation();
  header.classList.add('menu-open');
});
nav.addEventListener('click', (e) => {
  e.stopPropagation();
});

menuCross.addEventListener('click', () => {
  header.classList.remove('menu-open');
});

goToTop.addEventListener('click', () => {
  goToTop.scrollTo(0, 0);
});

window.addEventListener('click', () => {
  header.classList.remove('menu-open');
});
