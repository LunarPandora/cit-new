/* The Instagram rail scrolls sideways. The arrows move it by one card and stop
   at each end. Touch, trackpad, arrow keys and the scrollbar work without this
   file; the buttons only add a pointer route. */

(function () {
  var rail = document.querySelector('[data-insta-rail]');
  if (!rail) return;

  var block = rail.closest('.insta-block');
  if (!block) return;

  var prev = block.querySelector('[data-insta-prev]');
  var next = block.querySelector('[data-insta-next]');
  var slide = rail.querySelector('.insta-slide');

  function step() {
    if (!slide) return 240;
    var gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return slide.getBoundingClientRect().width + gap;
  }

  function update() {
    var max = rail.scrollWidth - rail.clientWidth;
    if (prev) prev.disabled = rail.scrollLeft <= 1;
    if (next) next.disabled = rail.scrollLeft >= max - 1;
  }

  function move(dir) {
    rail.scrollBy({ left: dir * step(), behavior: 'smooth' });
  }

  if (prev) prev.addEventListener('click', function () { move(-1); });
  if (next) next.addEventListener('click', function () { move(1); });
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
