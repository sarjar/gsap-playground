import gsap from 'gsap';

const repeat = document.querySelector('.repeat');

const animation = gsap.from('.card', {
  y: 100,
  scale: 0.8,
  opacity: 0,
  duration: 1,
  ease: 'power2.out',
  delay: 0.5,
  stagger: 0.2,
});

// gsap.from('.card-1', {
//   y: 100,
//   scale: 0.8,
//   opacity: 0,
//   duration: 1,
//   ease: 'power2.out',
//   stagger: 0.2,
//   delay: 0.5,
// });

// gsap.from('.card-2', {
//   y: 100,
//   scale: 0.8,
//   opacity: 0,
//   duration: 1,
//   ease: 'power2.out',
//   stagger: 0.2,
//   delay: 1,
// });

// gsap.from('.card-3', {
//   y: 100,
//   scale: 0.8,
//   opacity: 0,
//   duration: 1,
//   ease: 'power2.out',
//   stagger: 0.2,
//   delay: 1.5,
// });

repeat.addEventListener('click', () => {
    animation.restart();
});
