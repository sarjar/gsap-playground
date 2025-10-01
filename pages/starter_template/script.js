import gsap from "gsap";

// Basic GSAP layered reveal
gsap
  .timeline({
    scrollTrigger: {
      trigger: ".your-section",
      start: "top 70%",
    },
  })
  .to(
    ".background",
    {
      /* your background animation */
    },
    0
  )
  .to(
    ".headline",
    {
      /* your headline animation */
    },
    0.1
  )
  .to(
    ".hero",
    {
      /* your hero animation */
    },
    0.3
  )
  .to(
    ".details",
    {
      /* your details animation */
    },
    0.6
  );
