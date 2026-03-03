(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Static site: no backend. Show a simple message; in production you'd POST to an endpoint.
    alert('Thanks for reaching out! We\'ll get back to you within 24 hours. For now, you can also email us at team@cogniqqai.com.');
  });
})();
