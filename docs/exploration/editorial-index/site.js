/* Editorial Index — page behaviour.

   Four small systems, no dependency:
   1. the sticky masthead collapses its utility rail on scroll;
   2. the audience dropdowns are disclosures with one open panel at a time;
   3. figures reveal as they enter the viewport (skipped for reduced motion);
   4. the floating admissions shortcuts stand down over the footer.

   The Threshold menu lives in threshold-menu.js. */

(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function positionPanels() {
    if (!header) return;
    var bottom = Math.round(header.getBoundingClientRect().bottom);
    document.documentElement.style.setProperty('--panel-top', bottom + 'px');
    var cap = header.querySelector('.nav-capsule');
    if (cap) {
      var r = cap.getBoundingClientRect();
      var root = document.documentElement.style;
      root.setProperty('--panel-left', Math.round(r.left) + 'px');
      root.setProperty('--panel-width', Math.round(r.width) + 'px');
    }
  }

  /* ---------- 1. Masthead ---------- */

  if (header) {
    var stuck = false;
    var ticking = false;

    function readScroll() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      /* A page with no hero shows the floating Apply from the start. */
      var hero = document.querySelector('.hero');
      document.body.classList.toggle('past-hero', hero ? y > hero.offsetHeight : true);
      var next = stuck ? y > 8 : y > 36;
      if (next !== stuck) {
        stuck = next;
        header.setAttribute('data-stuck', String(stuck));
        closePanels();
        positionPanels();
      }
    }

    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(readScroll);
    }, { passive: true });

    /* The pill is still tall when the scroll starts the fold, so measure again
       when the top tier has finished closing. */
    var rail = header.querySelector('.capsule-top');
    if (rail) rail.addEventListener('transitionend', function (event) {
      if (event.propertyName === 'max-height') positionPanels();
    });

    positionPanels();
    readScroll();
    window.addEventListener('resize', positionPanels);
    window.addEventListener('orientationchange', positionPanels);
  }

  /* ---------- 2. Utility disclosures ---------- */

  var utilities = Array.prototype.slice.call(document.querySelectorAll('[data-utility-group]'))
    .map(function (group) {
      var trigger = group.querySelector('[data-utility]');
      var panel = trigger ? document.getElementById(trigger.getAttribute('aria-controls')) : null;
      return trigger && panel ? { group: group, trigger: trigger, panel: panel } : null;
    })
    .filter(Boolean);

  var openUtility = null;

  function closeUtility(item, returnFocus) {
    if (!item) return;
    item.trigger.setAttribute('aria-expanded', 'false');
    item.panel.setAttribute('data-open', 'false');
    if (returnFocus) item.trigger.focus();
    window.setTimeout(function () {
      if (item.panel.getAttribute('data-open') !== 'true') item.panel.inert = true;
    }, 200);
    if (openUtility === item) openUtility = null;
  }

  function closePanels() {
    if (openUtility) closeUtility(openUtility, false);
  }

  function checkFocus(item) {
    window.setTimeout(function () {
      if (openUtility !== item) return;
      var active = document.activeElement;
      if (item.group.contains(active) || item.panel.contains(active)) return;
      closeUtility(item, false);
    }, 0);
  }

  utilities.forEach(function (item) {
    item.trigger.addEventListener('click', function (event) {
      event.preventDefault();
      if (openUtility === item) {
        closeUtility(item, true);
        return;
      }
      closePanels();
      openUtility = item;
      item.panel.inert = false;
      item.panel.setAttribute('data-open', 'true');
      item.trigger.setAttribute('aria-expanded', 'true');
      positionPanels();
    });
    item.group.addEventListener('keydown', onUtilityKey);
    item.trigger.addEventListener('focusout', function () { checkFocus(item); });
    item.panel.addEventListener('focusout', function () { checkFocus(item); });

    item.trigger.addEventListener('keydown', function (event) {
      if (openUtility !== item) return;
      if (event.key !== 'ArrowDown' && !(event.key === 'Tab' && !event.shiftKey)) return;
      var first = item.panel.querySelector('a[href], button');
      if (!first) return;
      event.preventDefault();
      first.focus();
    });

    item.panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeUtility(item, true);
        return;
      }
      if (event.key !== 'Tab') return;
      var focusables = Array.prototype.filter.call(
        item.panel.querySelectorAll('a[href], button'),
        function (node) { return node.getClientRects().length > 0; }
      );
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        item.trigger.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        var index = utilities.indexOf(item);
        var next = utilities[(index + 1) % utilities.length];
        closeUtility(item, false);
        next.trigger.focus();
      }
    });
  });

  function onUtilityKey(event) {
    if (event.key !== 'Escape' || !openUtility) return;
    event.preventDefault();
    closeUtility(openUtility, true);
  }

  document.addEventListener('pointerdown', function (event) {
    if (!openUtility) return;
    if (openUtility.trigger.contains(event.target) || openUtility.panel.contains(event.target)) return;
    closeUtility(openUtility, false);
  });

  document.addEventListener('keydown', onUtilityKey);

  /* ---------- 3. Section reveals ---------- */

  var reveals = Array.prototype.slice.call(document.querySelectorAll('[data-reveal]'));
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.1 });

    reveals.forEach(function (node) {
      var top = node.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.92) return;
      node.classList.add('will-reveal');
      observer.observe(node);
    });
  }

  /* ---------- 3b. Search field ---------- */

  /* Escape folds the field back to the icon; an empty submit just refocuses. */
  Array.prototype.slice.call(document.querySelectorAll('.header-search'))
    .forEach(function (form) {
      var input = form.querySelector('input[type="search"]');
      if (!input) return;
      form.addEventListener('submit', function (event) {
        if (input.value.trim()) return;
        event.preventDefault();
        input.focus();
      });
      input.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;
        event.preventDefault();
        input.value = '';
        input.blur();
      });
    });

  /* ---------- 4. Floating admissions control ---------- */

  var dock = document.querySelector('[data-dock]');
  if (dock) {
    var dockToggle = dock.querySelector('[data-dock-toggle]');
    var dockActions = dock.querySelector('.float-actions');

    function setDockOpen(open, returnFocus) {
      if (!dockToggle || !dockActions) return;
      dockActions.setAttribute('data-open', String(open));
      dockActions.inert = !open;
      dockToggle.setAttribute('aria-expanded', String(open));
      dockToggle.setAttribute('aria-label', open ? 'Close quick links' : 'Open quick links');
      if (returnFocus) dockToggle.focus();
    }

    if (dockToggle && dockActions) {
      dockToggle.addEventListener('click', function () {
        setDockOpen(dockToggle.getAttribute('aria-expanded') !== 'true', false);
      });
      dockToggle.addEventListener('keydown', function (event) {
        if (event.key !== 'ArrowDown' || dockToggle.getAttribute('aria-expanded') === 'true') return;
        var first = dockActions.querySelector('a[href]');
        if (!first) return;
        event.preventDefault();
        setDockOpen(true, false);
        first.focus();
      });
      dock.addEventListener('focusout', function () {
        window.setTimeout(function () {
          if (!dock.contains(document.activeElement)) setDockOpen(false, false);
        }, 0);
      });
      document.addEventListener('pointerdown', function (event) {
        if (dockActions.getAttribute('data-open') === 'true' && !dock.contains(event.target)) {
          setDockOpen(false, false);
        }
      });
      document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape' || dockToggle.getAttribute('aria-expanded') !== 'true') return;
        event.preventDefault();
        setDockOpen(false, true);
      });
      var menuToggle = document.getElementById('menu-open');
      if (menuToggle) menuToggle.addEventListener('click', function () { setDockOpen(false, false); });
    }

    /* The dock stands down over the footer, so it never covers its links. */
    var footer = document.querySelector('.site-footer');
    if (footer && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var atFooter = entries[0].isIntersecting;
        document.body.classList.toggle('at-footer', atFooter);
        if (atFooter) setDockOpen(false, false);
      }, { threshold: 0.02 }).observe(footer);
    }
  }
})();
