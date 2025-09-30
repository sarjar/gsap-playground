import gsap from "gsap";

const bars = document.querySelectorAll(".bar");

bars.forEach((bar, index) => {
    gsap.fromTo(bar, {
        scaleY: 0.4,
    } , {
        scaleY: 1.6,
        duration: 0.5,
        repeat: -1,
        ease: "power1.inOut",
        yoyo: true,
        delay: index * 0.1
    })
});
    