import gsap from "gsap";

gsap.to('.box', {
    x: 150,
    opacity: 1,
    rotate: 360,
    background: "#f59e0b", // orange
    borderRadius: "50%",
    scale: 1.25,
    duration: 3,
    delay: 0.5,
    ease: 'power1.inOut',
    yoyo: true
});