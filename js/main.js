(function () {
  'use strict';

  var navToggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Close mobile nav when a link is clicked (same-page anchor)
  if (nav) {
    nav.addEventListener('click', function (e) {
      if (e.target.classList.contains('nav-link')) {
        nav.classList.remove('open');
      }
    });
  }
})();
