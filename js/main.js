/* =========================================================
   Vignesh weds Dhivyasai · Wedding Invitation
   ========================================================= */
var CONFIG = {
  // Google Maps link for the venue
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Sri+Abirami+Mahal%2C+Mahadhana+Street%2C+Mayiladuthurai%2C+Tamil+Nadu',

  // Seconds the gatefold cover stays before opening automatically (tap opens sooner)
  autoOpenAfter: 3.4
};
/* ========================================================= */

(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement, body = document.body;
  var VENUE = 'Sri Abirami Mahal, Mahadhana Street, Mayiladuthurai, Tamil Nadu, India';

  /* ---- Personalized guest greeting: ?to=Ravi%20%26%20Family ---- */
  try {
    var q = new URLSearchParams(location.search);
    var g = (q.get('to') || q.get('guest') || '').trim();
    if (g) {
      var dear = $('#dear');
      dear.textContent = ('Dear ' + g.slice(0, 44) + ',').replace(/ (\S+)$/, '\u00a0$1');
      dear.hidden = false;
    }
  } catch (e) {}

  /* ---- Apply map links ---- */
  $$('[data-map]').forEach(function (a) { a.href = CONFIG.mapUrl; });

  /* ---- Opening sequence: envelope -> cover -> gatefold ---- */
  var env = $('#env'), card = $('#card'), stage = 0, autoT, petalsStarted = false;
  /* ---- Wedding Background Music ---- */
var weddingMusic = $('#weddingMusic');
var musicToggle = $('#musicToggle');

function startWeddingMusic() {
  if (!weddingMusic) return;

  if (weddingMusic.paused) {
    weddingMusic.play().then(function () {
      weddingMusic.muted = false;
      if (musicToggle) musicToggle.textContent = '♫';
    }).catch(function (error) {
      console.log('Music playback:', error);
    });
  }
}

if (musicToggle && weddingMusic) {
  musicToggle.addEventListener('click', function () {
    weddingMusic.muted = !weddingMusic.muted;

    musicToggle.textContent = weddingMusic.muted ? '♪' : '♫';
  });
}
  function openEnvelope() {
    if (stage) return;

    startWeddingMusic();

    stage = 1;
    env.classList.add('go');
    card.classList.add('show');
    setTimeout(function () { env.classList.add('gone'); }, 1400);
    autoT = setTimeout(openCard, (CONFIG.autoOpenAfter + 1) * 1000);
    setTimeout(function () { stage = 2; }, 1450);
  }

  function openCard() {
    if (stage >= 3) return;
    stage = 3;
    clearTimeout(autoT);
    card.classList.add('open');
    setTimeout(function () {
      body.classList.add('opened');
      if (!petalsStarted) startPetals();
    }, 650);
    setTimeout(function () {
      card.classList.add('gone');
      html.classList.remove('locked');
      window.scrollTo(0, 0);
    }, 2350);
  }

  function replayOpening() {
    clearTimeout(autoT);
    stage = 0;
    window.scrollTo({ top: 0, behavior: 'instant' });
    html.classList.add('locked');
    body.classList.remove('opened');
    card.classList.remove('gone', 'show', 'open');
    env.classList.remove('gone', 'go');
    void env.offsetWidth;
  }

  env.addEventListener('click', openEnvelope);
  env.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });
  card.addEventListener('click', function () {
    if (stage === 2) openCard();
  });

  var replayBtn = $('#replay-open');
  if (replayBtn) replayBtn.addEventListener('click', replayOpening);

  if (location.hash === '#skip') {
    stage = 3;
    env.classList.add('gone');
    card.classList.add('gone');
    html.classList.remove('locked');
    body.classList.add('opened');
    startPetals();
  }

  /* ---- Falling jasmine petals & gold dust ---- */
  function startPetals() {
    petalsStarted = true;
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var box = $('#petals');
    if (!box || box.children.length) return;
    var n = 13;
    for (var i = 0; i < n; i++) {
      var p = document.createElement('i');
      if (i % 4 === 0) p.className = 'g';
      p.style.left = (Math.random() * 100) + '%';
      p.style.setProperty('--x', (Math.random() * 80 - 40) + 'px');
      p.style.animationDuration = (9 + Math.random() * 9) + 's';
      p.style.animationDelay = (Math.random() * 8) + 's';
      var s = 6 + Math.random() * 6;
      if (i % 4) p.style.width = p.style.height = s + 'px';
      box.appendChild(p);
    }
  }

  /* ---- Reveal on scroll + progress bar ---- */
  var rv = $$('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else {
    rv.forEach(function (el) { el.classList.add('in'); });
  }

  var prog = $('#prog');
  var wScroll = $('.w-scroll');

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    var h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    if (wScroll) wScroll.classList.toggle('off', y > 28);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (wScroll) {
    wScroll.addEventListener('click', function (e) {
      e.preventDefault();
      var target = $('#schedule');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  /* ---- Add to Calendar (Google + Apple/Outlook .ics) ---- */
  var EVENTS = {
    reception: { t: 'Wedding Reception · A. Vignesh & S. Dhivyasai', s: '20270204T190000', e: '20270204T220000' },
    muhurtham: { t: 'Subha Muhurtham · A. Vignesh & S. Dhivyasai', s: '20270205T060000', e: '20270205T073000' }
  };

  var pop = $('#calpop'), cb = $('#calbody');
  function gUrl(ev) {
    return 'https://calendar.google.com/calendar/render?action=TEMPLATE' +
      '&text=' + encodeURIComponent(ev.t) +
      '&dates=' + ev.s + '/' + ev.e +
      '&ctz=Asia/Kolkata' +
      '&location=' + encodeURIComponent(VENUE) +
      '&details=' + encodeURIComponent('Wedding of Selvan A. Vignesh B.E., M.S. & Selvi S. Dhivyasai B.E.');
  }
  function makeIcs(keys) {
    var L = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vignesh-Dhivyasai-Wedding//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VTIMEZONE', 'TZID:Asia/Kolkata',
      'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0530', 'TZOFFSETTO:+0530', 'TZNAME:IST', 'END:STANDARD',
      'END:VTIMEZONE'
    ];
    keys.forEach(function (k) {
      var ev = EVENTS[k];
      L.push(
        'BEGIN:VEVENT',
        'UID:' + k + '@vignesh-weds-dhivyasai',
        'DTSTAMP:20261221T000000Z',
        'DTSTART;TZID=Asia/Kolkata:' + ev.s,
        'DTEND;TZID=Asia/Kolkata:' + ev.e,
        'SUMMARY:' + ev.t,
        'LOCATION:' + VENUE.replace(/,/g, '\\,'),
        'END:VEVENT'
      );
    });
    L.push('END:VCALENDAR');
    return 'data:text/calendar;charset=utf8,' + encodeURIComponent(L.join('\r\n'));
  }
  function calBtn(href, label, dl) {
    return '<a class="btn' + (dl ? '' : ' solid') + '" href="' + href + '" ' +
      (dl ? 'download="' + dl + '"' : 'target="_blank" rel="noopener"') + '>' + label + '</a>';
  }
  $$('[data-cal]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.getAttribute('data-cal');
      if (k === 'all') {
        $('#calt').textContent = 'Add to Calendar';
        cb.innerHTML = '<div class="calpick">' +
          Object.keys(EVENTS).map(function (x) {
            return calBtn(gUrl(EVENTS[x]), EVENTS[x].t.split(' · ')[0] + ' · Google');
          }).join('') +
          calBtn(makeIcs(Object.keys(EVENTS)), 'Both Events · Apple / Outlook', 'vignesh-dhivyasai-wedding.ics') +
          '</div>';
      } else {
        $('#calt').textContent = EVENTS[k].t.split(' · ')[0];
        cb.innerHTML = calBtn(gUrl(EVENTS[k]), 'Google Calendar') +
          calBtn(makeIcs([k]), 'Apple / Outlook (.ics)', k + '.ics');
      }
      pop.classList.add('on');
    });
  });
  $('#cal-x').addEventListener('click', function () { pop.classList.remove('on'); });
  pop.addEventListener('click', function (e) { if (e.target === pop) pop.classList.remove('on'); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') pop.classList.remove('on');
  });

  /* ---- Share & Copy Link ---- */
  var shareUrl = location.href.split('#')[0];
  var shareText = 'You are warmly invited to the wedding of Selvan A. Vignesh B.E., M.S. & Selvi S. Dhivyasai B.E. Reception: 4 February 2027, 7:00 PM onwards. Muhurtham: 5 February 2027, 6:00 AM – 7:30 AM at Sri Abirami Mahal, Mahadhana Street, Mayiladuthurai.\n' + shareUrl;
  $('#share').href = 'https://wa.me/?text=' + encodeURIComponent(shareText);

  var copyBtn = $('#copy-link');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var orig = copyBtn.innerHTML;
      function done() {
        copyBtn.textContent = 'LINK COPIED ✓';
        setTimeout(function () { copyBtn.innerHTML = orig; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(done).catch(function () {
          fallbackCopy(shareUrl);
          done();
        });
      } else {
        fallbackCopy(shareUrl);
        done();
      }
    });
  }
  function fallbackCopy(txt) {
    var ta = document.createElement('textarea');
    ta.value = txt;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }
})();
