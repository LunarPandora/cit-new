/* THE PAGE FINDER — a small Spotlight over the pages CIT publishes.

   It reads window.CIT_SECTIONS, the six parts that threshold-menu.js already
   builds its menu from, so the menu and the finder list the same pages.

   Open it with the field under the news, the “Find a page” button in the menu
   foot, or Cmd/Ctrl and K. Type to filter, use the arrow keys to choose, Enter
   to open, Escape to close. */

(function () {
  'use strict';

  var dialog = document.querySelector('[data-finder]');
  var input = dialog ? dialog.querySelector('[data-finder-input]') : null;
  var list = dialog ? dialog.querySelector('[data-finder-results]') : null;
  var status = dialog ? dialog.querySelector('[data-finder-status]') : null;
  if (!dialog || !input || !list) return;

  var openers = document.querySelectorAll('[data-finder-open]');
  var lastFocus = null;
  var rows = [];
  var active = -1;

  function norm(text) {
    return String(text || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* One flat list of pages, with the part name kept beside each one. */
  function pages() {
    var out = [];
    var seen = {};
    (window.CIT_SECTIONS || []).forEach(function (section) {
      var all = [section.open].concat(section.links || []);
      all.forEach(function (link) {
        if (!link || !link.href || seen[link.href]) return;
        seen[link.href] = true;
        out.push({ label: link.label, href: link.href, part: section.name, path: link.path || '' });
      });
    });
    return out;
  }

  var ALL = pages();

  function score(page, tokens) {
    var label = norm(page.label);
    var part = norm(page.part);
    var total = 0;
    for (var i = 0; i < tokens.length; i += 1) {
      var token = tokens[i];
      var at = label.indexOf(token);
      if (at === 0) total += 0;
      else if (at > 0 && label.charAt(at - 1) === ' ') total += 1;
      else if (at > 0) total += 2;
      else if (part.indexOf(token) > -1) total += 4;
      else return -1;
    }
    return total + label.length / 100;
  }

  function find(query) {
    var tokens = norm(query).split(' ').filter(Boolean);
    /* Nothing typed yet: one opening page for each of the six parts. */
    if (!tokens.length) {
      return (window.CIT_SECTIONS || []).map(function (section) {
        return { label: section.open.label, href: section.open.href, part: section.name, path: section.open.path || '' };
      });
    }
    return ALL.map(function (page) {
      return { page: page, s: score(page, tokens) };
    })
      .filter(function (row) { return row.s > -1; })
      .sort(function (a, b) { return a.s - b.s; })
      .slice(0, 8)
      .map(function (row) { return row.page; });
  }

  function mark(text, query) {
    var tokens = norm(query).split(' ').filter(Boolean);
    if (!tokens.length) return document.createTextNode(text);
    var lower = text.toLowerCase();
    var ranges = [];
    tokens.forEach(function (token) {
      var from = 0;
      var at;
      while ((at = lower.indexOf(token, from)) > -1) {
        ranges.push([at, at + token.length]);
        from = at + token.length;
      }
    });
    if (!ranges.length) return document.createTextNode(text);
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [ranges[0]];
    ranges.slice(1).forEach(function (range) {
      var tail = merged[merged.length - 1];
      if (range[0] <= tail[1]) tail[1] = Math.max(tail[1], range[1]);
      else merged.push(range);
    });
    var frag = document.createDocumentFragment();
    var cursor = 0;
    merged.forEach(function (range) {
      if (range[0] > cursor) frag.appendChild(document.createTextNode(text.slice(cursor, range[0])));
      var strong = document.createElement('mark');
      strong.textContent = text.slice(range[0], range[1]);
      frag.appendChild(strong);
      cursor = range[1];
    });
    if (cursor < text.length) frag.appendChild(document.createTextNode(text.slice(cursor)));
    return frag;
  }

  function render(query) {
    var found = find(query);
    list.innerHTML = '';
    rows = [];
    active = -1;

    if (!found.length) {
      var empty = document.createElement('li');
      empty.className = 'finder-empty';
      empty.textContent = 'No page in the menu matches “' + query + '”. CIT site search can look further.';
      list.appendChild(empty);
      var fallback = document.createElement('li');
      fallback.className = 'finder-row';
      var search = document.createElement('a');
      search.href = 'https://calvin.ac.id/?s=' + encodeURIComponent(query);
      search.dataset.finderRow = 'fallback';
      search.innerHTML = 'Search calvin.ac.id<span class="finder-row-part">Site search</span>';
      fallback.appendChild(search);
      list.appendChild(fallback);
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      setStatus('No match');
      return;
    }

    found.forEach(function (page, index) {
      var item = document.createElement('li');
      item.className = 'finder-row';
      item.setAttribute('role', 'presentation');
      var link = document.createElement('a');
      link.href = page.href;
      link.id = 'finder-row-' + index;
      link.setAttribute('role', 'option');
      link.setAttribute('aria-selected', 'false');
      link.dataset.finderRow = String(index);
      var label = document.createElement('span');
      label.className = 'finder-row-label';
      label.appendChild(mark(page.label, query));
      var part = document.createElement('span');
      part.className = 'finder-row-part';
      part.textContent = page.part;
      link.appendChild(label);
      link.appendChild(part);
      item.appendChild(link);
      list.appendChild(item);
      rows.push(link);
    });

    input.setAttribute('aria-expanded', 'true');
    setStatus(found.length === 1 ? '1 page' : found.length + ' pages');
    setActive(0, false);
  }

  function setStatus(text) {
    if (status) status.textContent = text;
  }

  function setActive(index, scroll) {
    if (!rows.length) return;
    active = (index + rows.length) % rows.length;
    rows.forEach(function (row, i) {
      var on = i === active;
      row.setAttribute('aria-selected', on ? 'true' : 'false');
      row.classList.toggle('is-active', on);
    });
    input.setAttribute('aria-activedescendant', rows[active].id);
    if (scroll) rows[active].scrollIntoView({ block: 'nearest' });
  }

  function open() {
    if (!dialog.hasAttribute('hidden')) return;
    lastFocus = document.activeElement;
    dialog.removeAttribute('hidden');
    document.body.classList.add('finder-open');
    input.value = '';
    render('');
    window.setTimeout(function () { input.focus(); }, 0);
  }

  function close() {
    if (dialog.hasAttribute('hidden')) return;
    dialog.setAttribute('hidden', '');
    document.body.classList.remove('finder-open');
    input.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  openers.forEach(function (button) {
    button.addEventListener('click', open);
  });

  dialog.addEventListener('click', function (event) {
    if (event.target.hasAttribute('data-finder-close')) close();
  });

  input.addEventListener('input', function () { render(input.value); });

  input.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive(active + 1, true);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive(active - 1, true);
    } else if (event.key === 'Enter') {
      if (active > -1 && rows[active]) {
        event.preventDefault();
        rows[active].click();
      }
    }
  });

  document.addEventListener('keydown', function (event) {
    var key = event.key.toLowerCase();
    if ((event.metaKey || event.ctrlKey) && key === 'k') {
      event.preventDefault();
      if (dialog.hasAttribute('hidden')) open();
      else close();
      return;
    }
    if (event.key === 'Escape' && !dialog.hasAttribute('hidden')) {
      event.preventDefault();
      close();
    }
  });
})();
