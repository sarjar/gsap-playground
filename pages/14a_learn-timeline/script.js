import gsap from "gsap";

// Create the timeline
const tl = gsap.timeline();

// Add tweens
tl.fromTo(".box", { x: -300 }, { x: 300, duration: 5 }); // let's do a fromTo() animation and give a long duration so that we can notice different options
