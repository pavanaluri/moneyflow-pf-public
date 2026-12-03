(function () {
  'use strict';

  var dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return; // falls back to opening the image link

  var img = dialog.querySelector('img');
  var caption = dialog.querySelector('.caption');
  var closeBtn = dialog.querySelector('.close');
  var opener = null;

  function open(link) {
    opener = link;
    var thumb = link.querySelector('img');
    img.src = link.getAttribute('href');
    img.alt = thumb ? thumb.alt : '';
    caption.textContent = link.getAttribute('data-caption') || '';
    dialog.showModal();
    closeBtn.focus();
  }

  document.querySelectorAll('a.shot').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      open(link);
    });
  });

  closeBtn.addEventListener('click', function () { dialog.close(); });

  // Click on the backdrop (outside the frame) closes it
  dialog.addEventListener('click', function (e) {
    if (e.target === dialog) dialog.close();
  });

  dialog.addEventListener('close', function () {
    img.removeAttribute('src');   // release the image
    if (opener) opener.focus();   // return focus to the thumbnail
    opener = null;
  });
})();