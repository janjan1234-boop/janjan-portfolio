/* global jQuery, gsap, ScrollTrigger */
(function ($) {
  'use strict';

  $(function () {
    if (!$ || !window.gsap || !window.ScrollTrigger) return;

    gsap.registerPlugin(ScrollTrigger);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduceMotion.matches) return;

    // 배너: 접속 시 순차 등장
    gsap.timeline({ defaults: { ease: 'power2.out' } })
      .from($('.hero__identity'), { autoAlpha: 0, y: 30, duration: 0.7 })
      .from($('.hero__mid'), { autoAlpha: 0, y: 50, duration: 0.85 }, '-=0.45')
      .from($('.hero__art'), { autoAlpha: 0, x: 70, duration: 0.95 }, '-=0.55')
      .from($('.hero__title'), { autoAlpha: 0, y: 35, duration: 0.75 }, '-=0.42')
      .from($('.hero__tagline'), { autoAlpha: 0, y: 25, duration: 0.65 }, '-=0.45');

    // 이력: 각 내용이 화면에 들어올 때 페이드 업
    $('[data-reveal]').each(function () {
      gsap.from(this, {
        autoAlpha: 0,
        y: 48,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: this,
          start: 'top 85%',
          once: true
        }
      });
    });

    // 포트폴리오: 데스크톱에서는 섹션을 고정하고 스크롤에 맞춰 좌우 이동
    const media = gsap.matchMedia();
    media.add('(min-width: 901px)', function () {
      const section = $('.portfolio')[0];
      const viewport = $('.portfolio__viewport')[0];
      const track = $('.portfolio__track')[0];
      if (!section || !viewport || !track) return;

      const travel = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
      if (travel() === 0) return;

      gsap.to(track, {
        x: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => '+=' + travel(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });
    });

    // 푸터: 스크롤 시 페이드 업
    gsap.from($('[data-footer-reveal]'), {
      autoAlpha: 0,
      y: 45,
      duration: 0.8,
      ease: 'power2.out',
      stagger: 0.14,
      scrollTrigger: {
        trigger: '.footer',
        start: 'top 82%',
        once: true
      }
    });

    $(window).on('load', function () { ScrollTrigger.refresh(); });
  });
})(window.jQuery);
