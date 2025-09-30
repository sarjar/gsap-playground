import gsap from "gsap";

gsap.set('.gsap-box', {x: -200});

gsap.to('.gsap-box', {
    x: 200,
    duration: 2,
    ease: 'power1.inOut',
    repeat: -1,
    yoyo: true
});