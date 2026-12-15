/* THE THRESHOLD — the question, and everything that answers it.

   One list of reasons feeds the in-page question on the home page and the
   overlay on every page. The reason a visitor chooses decides the panel they
   see; the panel's "Also from here" switches reason in place, so no one has to
   leave the question to change their mind.

   No other direction uses this model. */

(function () {
  'use strict';

  var REASONS = [
    {
      key: 'study', name: 'To study', page: 'Study', href: 'study.html',
      line: 'Nine programmes in two faculties, and one curriculum that holds them together.',
      links: [
        ['Explore Study Programs', 'study.html'],
        ['Reformed Liberal Arts Curriculum (RLAC)', 'study.html#curriculum'],
        ['Faculty & Mentors', 'study.html#teaching'],
        ['Other Programs', 'study.html#other'],
        ['Calvin Research Center', 'research.html']
      ],
      also: ['costs', 'visit', 'apply']
    },
    {
      key: 'costs', name: 'To know what it costs', page: 'Tuition and scholarships', href: 'costs.html',
      line: 'Tuition, scholarships, payment and referral, in one place, before you apply.',
      links: [
        ['Tuition & Scholarships', 'costs.html'],
        ['Scholarships', 'costs.html#scholarships'],
        ['Payment and referral', 'costs.html#payment'],
        ['What Parents Need to Know', 'costs.html#parents'],
        ['Parent FAQ', 'costs.html#questions']
      ],
      also: ['apply', 'study', 'visit']
    },
    {
      key: 'life', name: 'To live here', page: 'Living at Calvin', href: 'life.html',
      line: 'Dormitory, chapel, student life, and the city around the campus.',
      links: [
        ['Student Life', 'life.html#student'],
        ['Dormitory Life', 'life.html#dormitory'],
        ['Spiritual Life', 'life.html#spiritual'],
        ['Student Care', 'life.html#care'],
        ['Career & Calling', 'life.html#career'],
        ['Campus Spaces', 'life.html#spaces']
      ],
      also: ['visit', 'costs', 'study']
    },
    {
      key: 'apply', name: 'To apply', page: 'Admissions', href: 'apply.html',
      line: 'Admissions are rolling, all year. Apply online, or talk to a counsellor first.',
      links: [
        ['How to Apply', 'apply.html'],
        ['Apply Now', 'https://apply.calvin.ac.id'],
        ['Requirements & Documents', 'apply.html#requirements'],
        ['Admissions FAQ', 'apply.html#questions'],
        ['Schedule a Visit', 'visit.html']
      ],
      also: ['costs', 'study', 'visit']
    },
    {
      key: 'visit', name: 'To visit', page: 'Visit', href: 'visit.html',
      line: 'Menara Calvin, eighth floor, Kemayoran. Come and see before you decide.',
      links: [
        ['Schedule a Visit', 'visit.html#arrange'],
        ['Campus Spaces', 'visit.html#spaces'],
        ['The future campus', 'visit.html#future'],
        ['Contact Us', 'connect.html']
      ],
      also: ['apply', 'life', 'costs']
    },
    {
      key: 'about', name: 'To understand CIT', page: 'About Calvin', href: 'about.html',
      line: 'Who we are, what we hold to, and the campus we are building in BSD.',
      links: [
        ['Calvin in Brief', 'about.html'],
        ['Vision & Mission', 'about.html#vision'],
        ['Statement of Faith', 'about.html#faith'],
        ['Reformed Liberal Arts Curriculum', 'about.html#curriculum'],
        ['Calvin Research Center', 'research.html'],
        ['News & Events', 'about.html#news'],
        ['Future of Calvin', 'about.html#future']
      ],
      also: ['study', 'life', 'visit']
    }
  ];

  var byKey = {};
  REASONS.forEach(function (r) { byKey[r.key] = r; });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* One function builds every question: the one in the home page and the one
     in the overlay. */
  function buildAsk(root) {
    var name = root.getAttribute('data-ask') || 'ask';
    var doors = root.querySelector('[data-doors]');
    var panel = root.querySelector('[data-panel]');
    if (!doors || !panel) return null;

    var panelId = name + '-panel';
    var state = { current: null };
    var page = document.body.getAttribute('data-reason') || '';

    /* tabs */
    REASONS.forEach(function (r) {
      var b = el('button', 'door');
      b.type = 'button';
      b.id = name + '-tab-' + r.key;
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-controls', panelId);
      b.setAttribute('aria-selected', 'false');
      b.tabIndex = -1;
      b.dataset.reason = r.key;
      b.innerHTML = r.name + '<span aria-hidden="true">→</span>';
      b.addEventListener('click', function () { select(r.key, true); });
      b.addEventListener('focus', function () { select(r.key, false); });
      b.addEventListener('keydown', onKey);
      doors.appendChild(b);
    });

    function tabs() {
      return Array.prototype.slice.call(doors.querySelectorAll('[role="tab"]'));
    }

    function onKey(e) {
      var list = tabs();
      var i = list.indexOf(document.activeElement);
      if (i < 0) return;
      var next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = list[(i + 1) % list.length];
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = list[(i - 1 + list.length) % list.length];
      else if (e.key === 'Home') next = list[0];
      else if (e.key === 'End') next = list[list.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    }

    function select(key, fromClick) {
      var r = byKey[key];
      if (!r) return;
      state.current = key;

      tabs().forEach(function (t) {
        var on = t.dataset.reason === key;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });

      panel.id = panelId;
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', name + '-tab-' + key);
      panel.innerHTML = '';

      var back = el('button', 'door-panel__back', '← All six reasons');
      back.type = 'button';
      back.addEventListener('click', function () {
        root.dataset.view = 'list';
        var t = doors.querySelector('[data-reason="' + state.current + '"]');
        if (t) t.focus();
      });
      panel.appendChild(back);

      panel.appendChild(el('h2', null, r.name));
      panel.appendChild(el('p', 'door-panel__line', r.line));

      var ul = el('ul', 'door-links');
      r.links.forEach(function (pair) {
        var li = el('li');
        var a = el('a');
        a.href = pair[1];
        a.innerHTML = pair[0] + '<i aria-hidden="true">→</i>';
        li.appendChild(a);
        ul.appendChild(li);
      });
      panel.appendChild(ul);

      var open = el('a', 'act');
      open.href = r.href;
      open.innerHTML = 'Open the ' + r.page.toLowerCase() + ' page' +
        '<svg viewBox="0 0 20 10" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M0 5h18M14 1l4 4-4 4"/></svg>';
      panel.appendChild(open);

      var also = el('div', 'door-panel__also');
      also.appendChild(el('p', null, 'Also from here'));
      var alsoList = el('ul');
      r.also.forEach(function (k) {
        var other = byKey[k];
        if (!other) return;
        var li = el('li');
        var b = el('button', null, other.name);
        b.type = 'button';
        b.addEventListener('click', function () {
          select(k, true);
          var t = doors.querySelector('[data-reason="' + k + '"]');
          if (t) t.focus({ preventScroll: true });
        });
        li.appendChild(b);
        alsoList.appendChild(li);
      });
      also.appendChild(alsoList);
      panel.appendChild(also);

      if (fromClick && window.matchMedia('(max-width: 720px)').matches) {
        root.dataset.view = 'panel';
        var scroller = root.closest('.reasons');
        if (scroller) {
          scroller.scrollTop = 0;
        } else {
          var top = root.getBoundingClientRect().top + window.pageYOffset - 78;
          window.scrollTo({ top: top, behavior: 'auto' });
        }
        back.focus({ preventScroll: true });
      }
    }

    root.dataset.view = 'list';
    select(page && byKey[page] ? page : 'study', false);

    /* On a wide screen, the first door that is not the current one should not
       grab focus; only the selected tab is tabbable. */

    return { select: select };
  }

  /* The in-page question (home) */
  Array.prototype.forEach.call(document.querySelectorAll('.ask[data-ask]'), function (root) {
    buildAsk(root);
  });

  /* The overlay question (every page) */
  var overlay = document.getElementById('reasons');
  if (overlay) {
    var openBtn = document.getElementById('open');
    var closeBtn = document.getElementById('close');
    var lastFocus = null;

    function openNav() {
      if (!overlay.querySelector('[role="tab"]')) buildAsk(overlay);
      lastFocus = document.activeElement;
      overlay.dataset.open = 'true';
      document.body.dataset.nav = 'open';
      if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
      ['header', 'main', 'footer'].forEach(function (sel) {
        var node = document.querySelector(sel);
        if (node) node.inert = true;
      });
      overlay.dataset.view = 'list';
      var chosen = overlay.querySelector('[role="tab"][aria-selected="true"]');
      if (chosen) chosen.focus(); else if (closeBtn) closeBtn.focus();
    }

    function closeNav() {
      overlay.dataset.open = 'false';
      delete document.body.dataset.nav;
      if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
      ['header', 'main', 'footer'].forEach(function (sel) {
        var node = document.querySelector(sel);
        if (node) node.inert = false;
      });
      if (lastFocus) lastFocus.focus();
    }

    if (openBtn) openBtn.addEventListener('click', openNav);
    if (closeBtn) closeBtn.addEventListener('click', closeNav);

    document.addEventListener('keydown', function (e) {
      if (overlay.dataset.open !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); closeNav(); return; }
      if (e.key === 'Tab') {
        var f = overlay.querySelectorAll('button, a[href]');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    /* The home page opens the question where it stands; no overlay needed. */
    var jump = document.getElementById('hero-reasons');
    if (jump) jump.addEventListener('click', function () {
      var ask = document.querySelector('.ask[data-ask]');
      if (ask) {
        var first = ask.querySelector('[role="tab"]');
        if (first) first.focus();
      }
    });
  }

  /* Programme plate: one ruled list, one preview. */
  var btns = Array.prototype.slice.call(document.querySelectorAll('.prog-btn'));
  if (btns.length) {
    var img = document.getElementById('prog-img');
    var nm = document.getElementById('prog-name');
    var tags = document.getElementById('prog-tags');
    var count = document.getElementById('prog-count');
    var choose = function (b, i) {
      btns.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      if (img) { img.src = b.dataset.img; img.alt = b.dataset.name; }
      if (nm) nm.textContent = b.dataset.name;
      if (tags) tags.textContent = b.dataset.tags || '';
      if (count) count.textContent = ('0' + (i + 1)).slice(-2) + ' / ' + ('0' + btns.length).slice(-2);
    };
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { choose(b, i); });
      b.addEventListener('focus', function () { choose(b, i); });
    });
  }
})();
