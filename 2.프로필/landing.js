(() => {
  "use strict";

  const $ = window.jQuery;
  const gsap = window.gsap;
  if (!$ || !gsap) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function playLandingIntro() {
    const $landing = $(".ka-first-glide").first();
    const path = $landing.find("#ka-first-glide-path")[0];
    if (!path || reducedMotion.matches) return;

    // PNG의 빛 질감은 그대로 두고 SVG 마스크 경로만 움직입니다.
    const length = path.getTotalLength();
    const timeline = gsap.timeline({ defaults: { ease: "power2.out" } });

    timeline
      .fromTo(path, { strokeDasharray: `${length} ${length}`, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 3.4, ease: "power1.inOut" }, 0)
      .from($landing.find(".ka-first-glide__stars").get(), { opacity: 0.3, duration: 2.3 }, 0)
      .from($landing.find(".ka-first-glide__dancer")[0], { opacity: 0, y: 12, duration: 1 }, 1.15)
      .from($landing.find(".ka-first-glide__heading")[0], { opacity: 0, y: 11, duration: 0.85 }, 2.75)
      .from($landing.find(".ka-first-glide__star")[0],
        { opacity: 0, scale: 0.75, duration: 0.65, clearProps: "transform" }, 3.05);

    reducedMotion.addEventListener("change", (event) => {
      if (event.matches) timeline.progress(1).pause();
    });
  }

  $(() => {
    if (document.readyState === "complete") playLandingIntro();
    else $(window).one("load", playLandingIntro);
  });
})();
