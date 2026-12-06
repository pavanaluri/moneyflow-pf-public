(function () {
  'use strict';

  // The tour page loads nothing from YouTube until the visitor presses Play: then the privacy-enhanced player
  // (youtube-nocookie.com) replaces the still picture. To publish a new video, change data-video in tour/index.html.
  var box = document.getElementById('tour-player');
  if (!box) return;
  var id = box.getAttribute('data-video') || '';
  var play = box.querySelector('button');
  var link = document.getElementById('tour-youtube');

  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) {
    // No video yet: say so instead of offering a button that does nothing.
    if (play) {
      play.disabled = true;
      play.textContent = 'The video is coming soon';
    }
    if (link) link.hidden = true;
    return;
  }

  if (link) link.href = 'https://www.youtube.com/watch?v=' + id;

  play.addEventListener('click', function () {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0&cc_load_policy=1';
    frame.title = 'Moneyflow - Personal Finance: a 90-second tour';
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(frame);
    frame.focus();
  });
})();
