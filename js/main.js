/* TV10 Live Pune — site JS */

(function () {
  'use strict';

  /* ---- footer year ---- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- latest videos ----
     Reads data/videos.json, which is refreshed by the GitHub Action in
     .github/workflows/update-videos.yml. The YouTube RSS feed is fetched
     server-side there because it sends no CORS headers to browsers.      */

  var section  = document.getElementById('videos');
  var grid     = document.getElementById('video-grid');
  var fallback = document.getElementById('video-fallback');
  var navLink  = document.querySelector('.site-nav a[href="#videos"]');

  if (!grid) return;

  function hideSection() {
    if (section) section.hidden = true;
    if (navLink) navLink.hidden = true;
  }

  function showSection() {
    if (section) section.hidden = false;
    if (navLink) navLink.hidden = false;
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  function render(videos) {
    var html = videos.map(function (v) {
      var url = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id);
      return '' +
        '<a class="video-card" href="' + url + '" target="_blank" rel="noopener">' +
          '<div class="video-thumb">' +
            '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(v.id) + '/mqdefault.jpg" ' +
                 'alt="" loading="lazy" width="320" height="180">' +
            '<span class="video-play" aria-hidden="true"></span>' +
          '</div>' +
          '<h3 class="video-title">' + esc(v.title) + '</h3>' +
          '<p class="video-date">' + esc(formatDate(v.published)) + '</p>' +
        '</a>';
    }).join('');

    grid.innerHTML = html;
    showSection();
  }

  fetch('data/videos.json', { cache: 'no-cache' })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (data) {
      var videos = Array.isArray(data) ? data : data.videos;
      if (!videos || !videos.length) throw new Error('empty');
      render(videos.slice(0, 6));
    })
    .catch(function () {
      // No data yet, or the fetch failed. Show the section with the
      // YouTube link rather than an empty grid.
      if (fallback) {
        fallback.hidden = false;
        showSection();
      } else {
        hideSection();
      }
    });
  /* ---- prefilled WhatsApp complaint template ---- */
  var WA_NUMBER = '918483804599';
  var WA_TEMPLATE = [
    '📍 TV10 तक्रार / Civic Complaint',
    '',
    '१. नाव:',
    '२. प्रभाग क्रमांक व परिसर:',
    '३. महानगरपालिका: PMC / PCMC',
    '४. तक्रारीचा विषय:',
    '   (रस्ता / ड्रेनेज / पाणी / स्वच्छता / अतिक्रमण / इतर)',
    '',
    '५. समस्या किती दिवसांपासून आहे:',
    '६. महापालिकेकडे तक्रार नोंदवली आहे का?',
    '   होय / नाही — असल्यास तक्रार क्रमांक:',
    '',
    '७. कॅमेऱ्यासमोर बोलण्याची तयारी आहे का?',
    '   होय / नाही',
    '',
    '८. संपर्क क्रमांक:',
    '',
    '📷 कृपया फोटो किंवा व्हिडिओ सोबत पाठवा.'
  ].join('\n');

  var waHref = 'https://wa.me/' + WA_NUMBER +
               '?text=' + encodeURIComponent(WA_TEMPLATE);

  Array.prototype.forEach.call(
    document.querySelectorAll('a[href^="https://wa.me/"]'),
    function (a) { a.href = waHref; }
  );
})();
