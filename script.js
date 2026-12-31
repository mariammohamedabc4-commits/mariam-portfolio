/* Mariam Shehata — portfolio
   The gate: the visitor types, the site answers, and the page reveals.
   No backend, no model. A fixed set of intents, plus one fallback line. */

(function () {
  'use strict';

  var body = document.body;
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var gate = document.getElementById('gate');
  var form = document.getElementById('askForm');
  var input = document.getElementById('ask');
  var replyEl = document.getElementById('reply');
  var skip = document.getElementById('skip');
  var revealCol = document.getElementById('revealCol');
  var nameEl = document.getElementById('name');
  var flyLayer = document.getElementById('fly');
  var capL = document.getElementById('capL');
  var capR = document.getElementById('capR');
  var media = document.getElementById('media');

  var opened = false;

  /* ---------------- intents ----------------
     Add a line to any list to teach the gate a new phrasing.
     The first intent whose phrase appears in what was typed wins. */
  var INTENTS = [
    { keys: ['hello', 'hi', 'hey', 'yo', 'salam', 'salaam', 'hola', 'أهلا', 'اهلا', 'مرحبا', 'هاي', 'ازيك'],
      say: 'hello. this is me.' },
    { keys: ['who are you', 'who is this', 'who is mariam', 'about you', 'your name', 'مين انتي', 'من انتي'],
      say: 'mariam. frontend developer.' },
    { keys: ['work', 'project', 'portfolio', 'built', 'show me', 'شغلك', 'مشاريع'],
      say: 'five projects. scroll.' },
    { keys: ['skill', 'stack', 'technolog', 'tools', 'what can you do'],
      say: 'javascript, c#, c++, figma. the list is below.' },
    { keys: ['experience', 'internship', 'datheon', 'تدريب', 'خبرة'],
      say: 'ui/ux internship at datheon, approved with distinction.' },
    { keys: ['education', 'study', 'university', 'lotus', 'college', 'student', 'بتدرسي'],
      say: 'computer science, lotus university. 2024 to 2028.' },
    { keys: ['contact', 'email', 'reach', 'hire', 'phone', 'whatsapp', 'تواصل'],
      say: 'the email is at the bottom.' },
    { keys: ['cv', 'resume', 'download', 'السيرة'],
      say: 'the cv downloads at the bottom.' },
    { keys: ['achiev', 'ecpc', 'award', 'competition', 'contest', 'انجاز'],
      say: 'honourable mention, ecpc 2026.' },
    { keys: ['looking for', 'available', 'opportunit', 'job', 'فرصة'],
      say: 'a front-end or software internship. say hello.' },
    { keys: ['thank', 'bye', 'شكرا', 'سلام'],
      say: 'thank you for stopping by.' }
  ];
  var FALLBACK = "i don't know that one. here i am anyway.";

  function answer(text) {
    var t = ' ' + String(text || '').toLowerCase().replace(/[.,!?;:"'’]/g, ' ').replace(/\s+/g, ' ') + ' ';
    for (var i = 0; i < INTENTS.length; i++) {
      for (var j = 0; j < INTENTS[i].keys.length; j++) {
        if (t.indexOf(INTENTS[i].keys[j]) !== -1) return INTENTS[i].say;
      }
    }
    return FALLBACK;
  }

  /* ---------------- reveal ---------------- */
  function open(instant) {
    if (opened) return;
    opened = true;

    replyEl.textContent = replyEl.textContent || 'hello.';
    capL.textContent = 'Minya, EG';
    capR.textContent = 'Focused';
    revealCol.setAttribute('aria-hidden', 'false');
    gate.setAttribute('aria-hidden', 'true');

    if (instant || reduce) {
      body.classList.add('is-open');
      return;
    }

    var typed = (input.value || 'hello').replace(/\s/g, '').slice(0, 5) || 'hello';
    var letters = flyLayer.children;
    var from = input.getBoundingClientRect();
    var to = nameEl.getBoundingClientRect();

    setTimeout(function () {
      body.classList.add('is-open');

      setTimeout(function () {
        flyLayer.classList.add('on');

        for (var i = 0; i < letters.length; i++) {
          var ch = letters[i];
          ch.textContent = typed[i] || '·';
          var startX = from.left + 14 + (i * Math.min(from.width - 28, 120)) / 4;
          var startY = from.top + from.height / 2;
          var endX = to.left + 24 + i * 22;
          var endY = to.top + 4;

          ch.animate([
            { transform: 'translate(' + startX + 'px,' + startY + 'px) translate(-50%,-50%) scale(1)', opacity: .95 },
            { transform: 'translate(' + ((startX + endX) / 2 + (i % 2 ? 26 : -26)) + 'px,' + (Math.min(startY, endY) - 70) + 'px) translate(-50%,-50%) scale(.8) rotate(' + (i % 2 ? 10 : -10) + 'deg)', opacity: .8, offset: .5 },
            { transform: 'translate(' + endX + 'px,' + endY + 'px) translate(-50%,-50%) scale(.32) rotate(0deg)', opacity: 0 }
          ], {
            duration: 680,
            delay: i * 55,
            easing: 'cubic-bezier(.3,.7,.2,1)',
            fill: 'both'
          });
        }

        setTimeout(function () { flyLayer.classList.remove('on'); }, 1200);
      }, 170);
    }, 430);

    try { sessionStorage.setItem('seen', '1'); } catch (e) {}
  }

  /* ---------------- gate wiring ---------------- */
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var value = input.value.trim();
      replyEl.textContent = answer(value || 'hello');
      input.blur();
      setTimeout(function () { open(false); }, 430);
    });
  }

  Array.prototype.forEach.call(document.querySelectorAll('.chip'), function (chip) {
    chip.addEventListener('click', function () {
      input.value = chip.getAttribute('data-say') || chip.textContent.replace('→', '').trim();
      if (form) {
        if (typeof form.requestSubmit === 'function') form.requestSubmit();
        else form.dispatchEvent(new Event('submit', { cancelable: true }));
      }
    });
  });

  if (skip) {
    skip.addEventListener('click', function () { open(true); });
  }

  /* already seen this visit, or arrived with ?intro to replay it */
  var seen = false;
  try { seen = sessionStorage.getItem('seen') === '1'; } catch (e) {}
  var force = /[?&]intro/.test(location.search);
  if ((seen && !force) || reduce) {
    open(true);
  }

  /* never leave someone at a blurred photo: opening on scroll is enough */
  window.addEventListener('scroll', function () {
    if (!opened && window.pageYOffset > 80) open(true);
  }, { passive: true });

  /* keyboard: esc closes the gate too */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !opened) open(true);
  });

  /* ---------------- motion tokens ----------------
     Every timing and distance on the page is declared in the :root block
     at the top of styles.css. Read them from there so there is one place
     to change how the whole site moves. */
  function token(name, fallback) {
    var v = getComputedStyle(root).getPropertyValue(name).trim();
    return v || fallback;
  }
  function timeToken(name, fallback) {
    var v = token(name, '');
    var n = parseFloat(v);
    if (!v || isNaN(n)) return fallback;
    return v.indexOf('ms') !== -1 ? n : n * 1000;
  }
  var MO = {
    stagger: timeToken('--mo-stagger', 110),
    staggerMax: parseInt(token('--mo-stagger-max', '5'), 10) || 5,
    parallax: parseFloat(token('--mo-parallax', '16')) || 0
  };

  /* ---------------- section numbers roll up ----------------
     Each digit becomes a column of 0 to 9 that slides to its value when the
     section arrives. Without JavaScript, or with reduced motion, the plain
     number stays where it is. */
  function buildCounter(el) {
    var text = (el.textContent || '').trim();
    if (!/^\d+$/.test(text)) return;
    var html = '';
    for (var i = 0; i < text.length; i++) {
      html += '<span class="dg"><span class="dc">';
      for (var n = 0; n < 10; n++) html += '<b>' + n + '</b>';
      html += '</span></span>';
    }
    el.innerHTML = html;
    el.setAttribute('data-to', text);
    el.setAttribute('aria-hidden', 'true');
  }
  function rollCounter(el) {
    var to = el.getAttribute('data-to');
    if (!to) return;
    var cols = el.querySelectorAll('.dc');
    for (var i = 0; i < cols.length; i++) {
      var d = parseInt(to.charAt(i), 10) || 0;
      cols[i].style.transitionDelay = (i * 60) + 'ms';
      cols[i].style.transform = 'translateY(' + (-d) + 'em)';
    }
  }
  if (!reduce) {
    Array.prototype.forEach.call(document.querySelectorAll('.sec-head .num'), buildCounter);
  }

  /* ---------------- scroll reveals ---------------- */
  var targets = document.querySelectorAll('.reveal-up');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var group = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
        el.style.setProperty('--d', Math.min(group, MO.staggerMax) * MO.stagger + 'ms');
        el.classList.add('in');
        var num = el.querySelector ? el.querySelector('.num') : null;
        if (num) rollCounter(num);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(targets, function (t) { io.observe(t); });
  } else {
    Array.prototype.forEach.call(targets, function (t) { t.classList.add('in'); });
  }

  /* ---------------- the photo drifts as the page scrolls ---------------- */
  var photo = document.querySelector('.hero .photo');
  if (photo && !reduce && MO.parallax) {
    var ticking = false;
    var drift = function () {
      ticking = false;
      var span = window.innerHeight * 0.9 || 1;
      var p = Math.min(1, Math.max(0, window.pageYOffset / span));
      photo.style.setProperty('--py', (p * MO.parallax).toFixed(2) + 'px');
    };
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(drift);
    }, { passive: true });
    drift();
  }

  /* ---------------- certificate viewer ---------------- */
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbClose = document.getElementById('lbClose');
  var lastCert = null;

  function openCert(link) {
    var title = link.querySelector('h3');
    lastCert = link;
    lbImg.src = link.getAttribute('href');
    lbImg.alt = title ? 'Certificate: ' + title.textContent : 'Certificate';
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    root.classList.add('lb-lock');
    lbClose.focus();
  }

  function closeCert() {
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    root.classList.remove('lb-lock');
    lbImg.removeAttribute('src');
    if (lastCert) lastCert.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.cert'), function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      openCert(link);
    });
  });

  lbClose.addEventListener('click', closeCert);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeCert(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb.classList.contains('open')) {
      e.stopPropagation();
      closeCert();
    }
  });

  /* ---------------- demo hook (used for previews) ---------------- */
  window.portfolio = {
    ask: function (text) {
      input.value = text;
      replyEl.textContent = answer(text);
      open(false);
    },
    open: open
  };
})();
