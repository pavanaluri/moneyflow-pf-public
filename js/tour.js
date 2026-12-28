// The tour page: one player for the device picked above it. Nothing is loaded from YouTube until Play is pressed.
// To publish a video, put its 11-character id in that device's data-video in tour/index.html.
(function () {
  'use strict';
  var box = document.getElementById('tour-player');
  var link = document.getElementById('tour-youtube');
  var transcript = document.getElementById('tour-transcript');
  var tiles = document.querySelectorAll('.tile');
  if (!box || !link) return;
  var picked;

  function valid(id) { return /^[\w-]{11}$/.test(id); }

  function show(tile) {
    picked = tile;
    var name = tile.getAttribute('data-name');
    var id = tile.getAttribute('data-video');
    var device = tile.getAttribute('data-device');
    tiles.forEach(function (t) { t.setAttribute('aria-pressed', String(t === tile)); });

    var poster = document.createElement('img');
    poster.src = tile.getAttribute('data-poster');
    poster.alt = 'Moneyflow on ' + name + ', with made-up data';
    var play = document.createElement('button');
    play.type = 'button';
    play.disabled = !valid(id);
    play.textContent = valid(id) ? '\u25B6 Play ' + name + ' tour' : name + ' video coming soon';
    play.addEventListener('click', start);
    box.replaceChildren(poster, play);

    link.hidden = !valid(id);
    if (valid(id)) link.href = 'https://www.youtube.com/watch?v=' + id;
    if (transcript) transcript.hidden = device !== 'windows';
    document.querySelectorAll('[data-store]').forEach(function (s) { s.hidden = s.getAttribute('data-store') !== device; });
  }

  function start() {
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + picked.getAttribute('data-video') + '?autoplay=1&rel=0';
    frame.title = 'Moneyflow tour on ' + picked.getAttribute('data-name');
    frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(frame);
    frame.focus();
  }

  function fromAddress() {
    var wanted = location.hash.slice(1);
    return Array.prototype.find.call(tiles, function (t) { return t.getAttribute('data-device') === wanted; });
  }

  tiles.forEach(function (t) {
    t.addEventListener('click', function () {
      show(t);
      history.replaceState(null, '', '#' + t.getAttribute('data-device'));
    });
  });
  window.addEventListener('hashchange', function () { var t = fromAddress(); if (t) show(t); });
  show(fromAddress() || tiles[0]);
})();
