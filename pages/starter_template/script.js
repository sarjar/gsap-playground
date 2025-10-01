import gsap from "gsap";

// *** Learn Timeline Basics ***
// A timeline is a container for tweens or other timelines
// It helps you organize sequences of animations
// You can control the entire sequence as a whole (play, pause, reverse, etc.)
// You can also control individual parts of the sequence

// *** Layered Reveal Animation Concept ***

// A layered reveal animation is when multiple elements animate in a staggered way to create a cohesive entrance effect.
// The key is to have different layers (background, headline, hero image, details) animate in a way that feels connected.

// Considerations for a good layered reveal:
// Timing: Stagger the start times of each layer's animation
// Easing: Use complementary easing functions for each layer
// Visual Hierarchy: Ensure the most important elements stand out
// Cohesion: Make sure all animations feel like part of the same story

// Questions to ask yourself:
// Does it feel cohesive?
// Does it feel rushed or relaxed?
// Do layers compete or complement?
// Would you call it premium or basic?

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
