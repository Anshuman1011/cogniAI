(function () {
  'use strict';

  function runPopAnimation() {
    var elements = document.querySelectorAll('.animate-pop');
    if (!elements.length) return;

    function show(el) {
      el.classList.add('visible');
    }

    // Prefer Intersection Observer so sections pop as they enter viewport
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        { rootMargin: '0px 0px -40px 0px', threshold: 0.1 }
      );
      elements.forEach(function (el) {
        observer.observe(el);
      });
      // Hero: show immediately so page doesn't look empty
      var hero = document.querySelector('.about-hero.animate-pop');
      if (hero) hero.classList.add('visible');
    } else {
      // Fallback: show all after a short delay (stagger via CSS delay)
      elements.forEach(function (el) {
        show(el);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', runPopAnimation);
  } else {
    runPopAnimation();
  }
})();
