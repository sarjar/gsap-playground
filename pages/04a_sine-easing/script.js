import gsap from 'gsap';

const button = document.querySelector('.scroll-to-top');

let isFloating = true;

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    button.classList.add('show');

    if (isFloating) {
      gsap.to(button, {
        y: -10,
        duration: 1.5,
        ease: 'sine.out',
        yoyo: true,
        repeat: -1,
      });
      isFloating = false;
    }
  } else {
    button.classList.remove('show');
  }
});

button.addEventListener('mouseenter', () => {
  gsap.to(button, {
    scale: 1.2,
    duration: 0.3,
    ease: 'sine.out',
  });
});

button.addEventListener('mouseleave', () => {
  gsap.to(button, {
    scale: 1,
    duration: 0.3,
    ease: 'sine.out',
  });
});

button.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
