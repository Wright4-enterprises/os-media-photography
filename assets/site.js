// Shared behaviour for every public page: the phone menu, the footer year,
// and fading photos in once they've actually arrived.
(function () {
  var root = document.documentElement;
  var btn = document.getElementById('menuBtn');
  if (btn) {
    btn.addEventListener('click', function () {
      var open = !root.classList.contains('menu-open');
      root.classList.toggle('menu-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    document.querySelectorAll('.mobile-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        root.classList.remove('menu-open');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-label', 'Open menu');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && root.classList.contains('menu-open')) btn.click();
    });
  }

  document.querySelectorAll('.copy-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();

// Called from each photo's onload/onerror. The frame around it stops its
// loading shimmer either way. A photo that fails keeps the plain frame
// instead of showing the browser's broken-image icon.
function photoFrame(img) { return img.closest('.shot, .shimmer'); }
function photoLoaded(img) {
  img.classList.add('is-loaded');
  var f = photoFrame(img); if (f) f.classList.add('is-ready');
}
function photoFailed(img) {
  img.style.visibility = 'hidden';
  var f = photoFrame(img); if (f) f.classList.add('is-ready');
}

// Shoot titles are typed by Owen and can contain quotes or < >, so escape
// them before they go into HTML.
function esc(str) {
  return String(str == null ? '' : str).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

// "2026-09-06" -> "6 Sep 2026". A fixed month list, because the browser's own
// short months mix "Sep"/"Sept" and "Jul"/"July" depending on the phone.
var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function formatDate(date) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date || '');
  if (!m) return date || '';
  return Number(m[3]) + ' ' + MONTHS[Number(m[2]) - 1] + ' ' + m[1];
}

function photoUrl(key) { return '/.netlify/functions/photo?key=' + encodeURIComponent(key); }
