$(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap) return;

  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  gsap.fromTo('.intro__art',
    { autoAlpha: 0, y: 70 },
    { autoAlpha: 1, y: 0, duration: 1.25, ease: 'power3.out', clearProps: 'transform,visibility,opacity' }
  );

  if (!window.ScrollTrigger) return;

  gsap.fromTo('[data-slide="left"]',
    { autoAlpha: 0, x: -90 },
    {
      autoAlpha: 1, x: 0, duration: 1.1, ease: 'power3.out',
      clearProps: 'transform,visibility,opacity',
      scrollTrigger: { trigger: '.profile', start: 'top 78%', once: true }
    }
  );

  gsap.fromTo('[data-slide="right"]',
    { autoAlpha: 0, x: 90 },
    {
      autoAlpha: 1, x: 0, duration: 1.1, delay: 0.12, ease: 'power3.out',
      clearProps: 'transform,visibility,opacity',
      scrollTrigger: { trigger: '.profile', start: 'top 78%', once: true }
    }
  );
});
