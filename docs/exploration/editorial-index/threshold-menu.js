/* THE THRESHOLD — the institute's own menu, for the Editorial Index study.

   Six parts of the institute, as CIT names them in its own menu: About,
   Academics, Life at Calvin, Admissions, News & Events, More To Explore. The
   visitor chooses a part and its pages open beside it. The menu asks what the
   visitor is looking for; it never asks who the visitor is.

   Every destination is a page CIT publishes today, and the link goes to it.
   Where CIT names a page but publishes none yet, the link opens CIT's site
   search and the panel says so. The path in data-path is the same destination,
   so the menu and the directory can be checked against one list. */

(function () {
  'use strict';

  var SECTIONS = [
    {
      key: 'about',
      name: 'About',
      line: 'Who CIT is, what it holds to, and where it is going.',
      open: { label: 'Calvin in Brief', path: '/why/', href: 'https://calvin.ac.id/why/' },
      links: [
        { label: 'Vision & Mission', path: '/vision-and-mission/', href: 'https://calvin.ac.id/vision-and-mission/' },
        { label: 'More Than Education', path: '/?s=more+than+education', href: 'https://calvin.ac.id/?s=more+than+education' },
        { label: 'Statement of Faith', path: '/statement-of-faith/', href: 'https://calvin.ac.id/statement-of-faith/' },
        { label: 'Reformed Liberal Arts Curriculum (RLAC)', path: '/rlac-cit/', href: 'https://calvin.ac.id/rlac-cit/' },
        { label: 'Calvin Research Center', path: 'crc.calvin.ac.id', href: 'https://crc.calvin.ac.id/' },
        { label: 'Partnerships', path: '/?s=partnership', href: 'https://calvin.ac.id/?s=partnership' },
        { label: 'Future of Calvin', path: 'bsd.calvin.ac.id', href: 'https://bsd.calvin.ac.id/' }
      ],
      also: ['academics', 'life', 'admissions']
    },
    {
      key: 'academics',
      name: 'Academics',
      line: 'Two schools, ten programme pages and one curriculum.',
      open: { label: 'Explore Study Programs', path: '/undergraduate-program/', href: 'https://calvin.ac.id/undergraduate-program/' },
      links: [
        { label: 'Other Programs', path: '/program-minor/', href: 'https://calvin.ac.id/program-minor/' },
        { label: 'Academic Calendar', path: '/academic-calendar/', href: 'https://calvin.ac.id/academic-calendar/' },
        { label: 'Faculty & Mentors', path: '/faculty/', href: 'https://calvin.ac.id/faculty/' }
      ],
      also: ['about', 'admissions', 'life']
    },
    {
      key: 'life',
      name: 'Life at Calvin',
      line: 'Dormitory, chapel, student life, and the rooms students use each day.',
      open: { label: 'Student Life', path: '/life-at-calvin/', href: 'https://calvin.ac.id/life-at-calvin/' },
      links: [
        { label: 'Spiritual Life', path: '/chapel/', href: 'https://calvin.ac.id/chapel/' },
        { label: 'Dormitory Life', path: '/dormitory/', href: 'https://calvin.ac.id/dormitory/' },
        { label: 'Student Care', path: '/?s=student+care', href: 'https://calvin.ac.id/?s=student+care' },
        { label: 'Career & Calling', path: 'vocations.calvin.ac.id', href: 'https://vocations.calvin.ac.id/' },
        { label: 'Campus Spaces', path: '/facility-and-services/', href: 'https://calvin.ac.id/facility-and-services/' }
      ],
      also: ['academics', 'admissions', 'about']
    },
    {
      key: 'admissions',
      name: 'Admissions',
      line: 'How to apply, what a year costs, and how to visit.',
      open: { label: 'How to Apply', path: '/how-to-apply/', href: 'https://calvin.ac.id/how-to-apply/' },
      links: [
        { label: 'Tuition & Scholarships', path: '/tuition-fee/', href: 'https://calvin.ac.id/tuition-fee/' },
        { label: 'Referral Program', path: '/?s=referral+program', href: 'https://calvin.ac.id/?s=referral+program' },
        { label: 'Schedule a Visit', path: '/visit', href: 'https://cit.to/calvinvisit' },
        { label: 'Admissions FAQ', path: '/faq/', href: 'https://calvin.ac.id/faq/' },
        { label: 'Apply Now', path: 'apply.calvin.ac.id', href: 'https://apply.calvin.ac.id/' }
      ],
      also: ['about', 'academics', 'life']
    },
    {
      key: 'news',
      name: 'News & Events',
      line: 'What CIT has published, shown and celebrated.',
      open: { label: 'News', path: '/news-events-2-3/', href: 'https://calvin.ac.id/news-events-2-3/' },
      links: [
        { label: 'Events', path: '/news-events-2-2/', href: 'https://calvin.ac.id/news-events-2-2/' },
        { label: 'Student Achievements', path: '/?s=student+achievements', href: 'https://calvin.ac.id/?s=student+achievements' },
        { label: 'Gallery', path: '/gallery/', href: 'https://calvin.ac.id/gallery/' }
      ],
      also: ['life', 'academics', 'about']
    },
    {
      key: 'more',
      name: 'More To Explore',
      line: 'Further pages that CIT names, and its site search where no page exists yet.',
      open: { label: 'Wonder Space', path: '/?s=wonder+space', href: 'https://calvin.ac.id/?s=wonder+space' },
      links: [
        { label: 'The U Project', path: '/?s=u+project', href: 'https://calvin.ac.id/?s=u+project' },
        { label: 'Your Next Chapter', path: '/?s=your+next+chapter', href: 'https://calvin.ac.id/?s=your+next+chapter' },
        { label: 'Challenge Accepted!', path: '/?s=challenge+accepted', href: 'https://calvin.ac.id/?s=challenge+accepted' }
      ],
      also: ['admissions', 'news', 'life']
    }
  ];

  var byKey = {};
  SECTIONS.forEach(function (section) { byKey[section.key] = section; });

  /* The page finder reads the same six parts, so the menu and the search can
     never list different pages. */
  window.CIT_SECTIONS = SECTIONS;

  /* THE PILL ROW — the same six parts, one control each, inside the header
     pill. The open part is the selection and takes the maroon; its pages open
     in the dropdown under the pill. Built from SECTIONS so the two menus can
     never disagree. */

  var pillNav = document.querySelector('[data-section-nav]');
  var sectionPanel = document.querySelector('[data-section-panel]');

  if (pillNav && sectionPanel) {
    var openButton = null;

    function closeSection(returnFocus) {
      if (!openButton) return;
      var button = openButton;
      openButton = null;
      button.setAttribute('aria-expanded', 'false');
      sectionPanel.setAttribute('data-open', 'false');
      window.setTimeout(function () {
        if (!openButton) sectionPanel.inert = true;
      }, 260);
      if (returnFocus) button.focus();
    }

    function openSection(button) {
      var intent = byKey[button.dataset.section];
      if (!intent) return;
      if (openButton && openButton !== button) {
        openButton.setAttribute('aria-expanded', 'false');
      }
      openButton = button;
      button.setAttribute('aria-expanded', 'true');

      var list = sectionPanel.querySelector('[data-section-list]');
      list.innerHTML = '';
      [intent.open].concat(intent.links).forEach(function (link) {
        var item = el('li');
        var anchor = el('a');
        anchor.href = link.href;
        anchor.dataset.path = link.path;
        anchor.innerHTML = link.label + '<span aria-hidden="true">→</span>';
        item.appendChild(anchor);
        list.appendChild(item);
      });

      sectionPanel.querySelector('[data-section-title]').textContent = intent.name;
      sectionPanel.querySelector('[data-section-note]').textContent = intent.line;
      sectionPanel.querySelector('[data-section-footnote]').hidden = !usesSearch(intent);
      sectionPanel.setAttribute('aria-labelledby', button.id);
      sectionPanel.inert = false;
      sectionPanel.setAttribute('data-open', 'true');

      /* Replay the content rise, so a switch between parts reads as one move
         and not as a jump. */
      var inner = sectionPanel.querySelector('.utility-panel-inner');
      if (inner) {
        inner.classList.remove('is-swapping');
        void inner.offsetWidth;
        inner.classList.add('is-swapping');
      }
    }

    SECTIONS.forEach(function (intent) {
      var button = el('button', 'header-link', intent.name);
      button.type = 'button';
      button.id = 'section-trigger-' + intent.key;
      button.dataset.section = intent.key;
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-controls', 'section-panel');
      button.addEventListener('click', function () {
        if (openButton === button) closeSection(true);
        else openSection(button);
      });
      button.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowDown') return;
        event.preventDefault();
        openSection(button);
        /* The panel is still hidden on this tick, so it cannot take focus yet. */
        window.setTimeout(function () {
          var first = sectionPanel.querySelector('a[href]');
          if (first) first.focus();
        }, 30);
      });
      pillNav.appendChild(button);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape' || !openButton) return;
      event.preventDefault();
      closeSection(true);
    });

    sectionPanel.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!openButton) return;
        var active = document.activeElement;
        if (active === openButton || sectionPanel.contains(active)) return;
        closeSection(false);
      }, 0);
    });

    document.addEventListener('pointerdown', function (event) {
      if (!openButton) return;
      if (openButton.contains(event.target) || sectionPanel.contains(event.target)) return;
      closeSection(false);
    });

    /* The pill collapses on scroll, so the dropdown must not outstay it. */
    window.addEventListener('scroll', function () {
      if (openButton) closeSection(false);
    }, { passive: true });

    var menuKey = document.getElementById('menu-open');
    if (menuKey) menuKey.addEventListener('click', function () { closeSection(false); });
  }

  var overlay = document.getElementById('reasons');
  if (!overlay) return;

  var doors = overlay.querySelector('[data-doors]');
  var panel = overlay.querySelector('[data-panel]');
  var openBtn = document.getElementById('menu-open');
  var closeBtn = document.getElementById('reasons-close');
  var lastFocus = null;
  var current = null;
  var built = false;
  var closing = false;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    return node;
  }

  function links() {
    return Array.prototype.slice.call(doors.querySelectorAll('[role="tab"]'));
  }

  function usesSearch(section) {
    var all = [section.open].concat(section.links);
    return all.some(function (link) { return link.href.indexOf('?s=') > -1; });
  }

  function build() {
    SECTIONS.forEach(function (intention, index) {
      var tab = el('button', 'threshold-door');
      tab.type = 'button';
      tab.id = 'threshold-tab-' + intention.key;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'threshold-panel');
      tab.setAttribute('aria-selected', 'false');
      tab.tabIndex = -1;
      tab.dataset.intention = intention.key;
      tab.style.setProperty('--i', index);
      tab.innerHTML = intention.name + '<span aria-hidden="true">→</span>';
      tab.addEventListener('click', function () { select(intention.key, true); });
      tab.addEventListener('focus', function () { select(intention.key, false); });
      tab.addEventListener('keydown', onKey);
      doors.appendChild(tab);
    });
    built = true;
  }

  function onKey(event) {
    var list = links();
    var index = list.indexOf(document.activeElement);
    if (index < 0) return;
    var next = null;
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = list[(index + 1) % list.length];
    else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = list[(index - 1 + list.length) % list.length];
    else if (event.key === 'Home') next = list[0];
    else if (event.key === 'End') next = list[list.length - 1];
    if (next) {
      event.preventDefault();
      next.focus();
    }
  }

  /* One part's pages, painted into the panel. The enter move is two frames long
     so the browser can settle the starting opacity before it runs. */
  function paint(intention, key, fromActivation) {
    panel.id = 'threshold-panel';
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', 'threshold-tab-' + key);
    panel.innerHTML = '';

    var back = el('button', 'threshold-back', '\u2190 All six parts');
    back.type = 'button';
    back.addEventListener('click', function () {
      overlay.dataset.view = 'list';
      var tab = doors.querySelector('[data-intention="' + current + '"]');
      if (tab) tab.focus();
    });
    panel.appendChild(back);

    panel.appendChild(el('h3', null, intention.name));
    panel.appendChild(el('p', 'threshold-panel-line', intention.line));

    var list = el('ul', 'threshold-links');
    intention.links.forEach(function (link) {
      var item = el('li');
      var anchor = el('a');
      anchor.href = link.href;
      anchor.dataset.path = link.path;
      anchor.innerHTML = link.label + '<i aria-hidden="true">\u2192</i>';
      item.appendChild(anchor);
      list.appendChild(item);
    });
    panel.appendChild(list);

    var open = el('a', 'threshold-open');
    open.href = intention.open.href;
    open.dataset.path = intention.open.path;
    open.innerHTML = 'Open ' + intention.open.label +
      '<svg viewBox="0 0 20 10" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M0 5h18M14 1l4 4-4 4"/></svg>';
    panel.appendChild(open);

    if (usesSearch(intention)) {
      panel.appendChild(el('p', 'threshold-panel-note',
        'Where CIT names a page but publishes none yet, the link opens its site search.'));
    }

    var also = el('div', 'threshold-also');
    also.appendChild(el('p', null, 'Also from here'));
    var alsoList = el('ul');
    intention.also.forEach(function (otherKey) {
      var other = byKey[otherKey];
      if (!other) return;
      var item = el('li');
      var button = el('button', null, other.name);
      button.type = 'button';
      button.addEventListener('click', function () {
        select(otherKey, true);
        var tab = doors.querySelector('[data-intention="' + otherKey + '"]');
        if (tab) tab.focus({ preventScroll: true });
      });
      item.appendChild(button);
      alsoList.appendChild(item);
    });
    also.appendChild(alsoList);
    panel.appendChild(also);

    if ((fromActivation || focusBack) && window.matchMedia('(max-width: 720px)').matches) {
      focusBack = false;
      overlay.dataset.view = 'panel';
      overlay.scrollTop = 0;
      panel.scrollTop = 0;
      window.requestAnimationFrame(function () {
        back.focus({ preventScroll: true });
      });
    }

    if (reduceMotion.matches) {
      panel.classList.remove('is-leaving', 'is-entering');
      return;
    }
    panel.classList.remove('is-leaving');
    panel.classList.add('is-entering');
    void panel.offsetWidth;
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        panel.classList.remove('is-entering');
      });
    });
  }

  var swapTimer = null;
  var swapId = 0;
  var focusBack = false;

  function select(key, fromActivation) {
    var intention = byKey[key];
    if (!intention) return;
    var same = current === key && panel.firstChild;
    var changed = current !== null && current !== key && panel.firstChild;
    current = key;

    links().forEach(function (tab) {
      var on = tab.dataset.intention === key;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
    });

    /* A click follows its own focus event. The panel is already changing, so
       this call only asks the next paint to open the panel view and focus it. */
    if (same) {
      if (fromActivation && window.matchMedia('(max-width: 720px)').matches) focusBack = true;
      return;
    }

    swapId += 1;
    var id = swapId;
    window.clearTimeout(swapTimer);

    if (changed && !reduceMotion.matches) {
      /* The old pages step out first, then the new ones step in. */
      panel.classList.add('is-leaving');
      swapTimer = window.setTimeout(function () {
        if (id !== swapId) return;
        paint(intention, key, fromActivation);
      }, 130);
      return;
    }
    paint(intention, key, fromActivation);
  }

  function open() {
    if (closing) return;
    if (!built) {
      build();
      select(SECTIONS[0].key, false);
    }
    lastFocus = document.activeElement;
    overlay.dataset.open = 'true';
    overlay.dataset.closing = 'false';
    overlay.dataset.view = 'list';
    document.body.classList.add('menu-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    ['header', 'main', 'footer'].forEach(function (selector) {
      var node = document.querySelector(selector);
      if (node) node.inert = true;
    });
    var chosen = doors.querySelector('[role="tab"][aria-selected="true"]');
    if (chosen) chosen.focus();
    else if (closeBtn) closeBtn.focus();
  }

  function finishClose() {
    closing = false;
    overlay.dataset.open = 'false';
    overlay.dataset.closing = 'false';
    document.body.classList.remove('menu-open');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    ['header', 'main', 'footer'].forEach(function (selector) {
      var node = document.querySelector(selector);
      if (node) node.inert = false;
    });
    if (lastFocus) lastFocus.focus();
  }

  function close() {
    if (overlay.dataset.open !== 'true' || closing) return;
    if (reduceMotion.matches) {
      finishClose();
      return;
    }
    closing = true;
    overlay.dataset.closing = 'true';
    window.setTimeout(finishClose, 240);
  }

  if (openBtn) openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);

  document.addEventListener('keydown', function (event) {
    if (overlay.dataset.open !== 'true') return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === 'Tab') {
      var focusable = Array.prototype.filter.call(
        overlay.querySelectorAll('button, a[href]'),
        function (node) { return node.getClientRects().length > 0; }
      );
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  build();
  select(SECTIONS[0].key, false);
})();
