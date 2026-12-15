/* Cost estimate for the costs section.

   The figures are the published 2026/2027 prices, not a quote:
   - one price a semester for each scholarship grade and school;
   - 20 credits a semester included, each extra credit Rp470,000;
   - a one-time orientation fee of Rp4,500,000;
   - the dormitory is free for the first two semesters, then Rp18,120,000
     for two semesters (one academic year).
   No other fee is added, because CIT publishes no other fee. */

(function () {
  'use strict';

  var PRICES = {
    se: [15600000, 16900000, 17550000, 18200000, 20800000, 22750000, 26000000],
    bmh: [15000000, 16200000, 16800000, 17400000, 19800000, 21600000, 24000000]
  };
  var SCHOOL_NAMES = {
    se: 'Science and Engineering',
    bmh: 'Business, Management and Humanities'
  };
  var CREDIT_PRICE = 470000;
  var CREDITS_INCLUDED = 20;
  var ORIENTATION = 4500000;
  var DORMITORY_YEAR = 18120000;

  var root = document.querySelector('[data-cost-calculator]');
  if (!root) return;

  var form = root.querySelector('[data-calc-form]');
  var programme = root.querySelector('[data-calc-programme]');
  var grade = root.querySelector('[data-calc-grade]');
  var credits = root.querySelector('[data-calc-credits-input]');
  var creditsOut = root.querySelector('[data-calc-credits]');
  var creditsNote = root.querySelector('[data-calc-credits-note]');
  var dorm = root.querySelector('[data-calc-dorm-input]');
  var dormField = root.querySelector('[data-calc-dorm-field]');
  var dormHint = root.querySelector('[data-calc-dorm-hint]');
  var out = {
    total: root.querySelector('[data-calc-total]'),
    tuition: root.querySelector('[data-calc-tuition]'),
    tuitionNote: root.querySelector('[data-calc-tuition-note]'),
    extra: root.querySelector('[data-calc-extra]'),
    extraNote: root.querySelector('[data-calc-extra-note]'),
    orientation: root.querySelector('[data-calc-orientation]'),
    dorm: root.querySelector('[data-calc-dorm]'),
    year: root.querySelector('[data-calc-year]')
  };

  var nf = new Intl.NumberFormat('id-ID');
  function rp(n) {
    return 'Rp' + nf.format(Math.round(n));
  }

  function currentYear() {
    var picked = form.querySelector('input[name="calc-year"]:checked');
    return picked ? parseInt(picked.value, 10) : 1;
  }

  function update() {
    var option = programme.options[programme.selectedIndex];
    var school = option.dataset.school;
    var gradeIndex = parseInt(grade.value, 10) - 1;
    var creditCount = parseInt(credits.value, 10);
    var year = currentYear();

    var tuition = PRICES[school][gradeIndex];
    var extraPerSemester = Math.max(0, creditCount - CREDITS_INCLUDED) * CREDIT_PRICE;
    var extraYear = extraPerSemester * 2;
    var orientationYear = year === 1 ? ORIENTATION : 0;
    var dormitoryYear = year === 1 ? 0 : (dorm.checked ? DORMITORY_YEAR : 0);
    var totalYear = tuition * 2 + extraYear + orientationYear + dormitoryYear;

    creditsOut.textContent = creditCount;
    creditsNote.textContent = extraPerSemester > 0
      ? 'Rp' + nf.format(extraPerSemester) + ' each semester for the extra ' +
        (creditCount - CREDITS_INCLUDED) + ' credit' + (creditCount - CREDITS_INCLUDED === 1 ? '' : 's') + '.'
      : 'All ' + CREDITS_INCLUDED + ' included credits or fewer.';

    out.total.textContent = rp(totalYear);
    out.year.textContent = year === 1 ? 'First year, two semesters' : 'One later year, two semesters';
    out.tuition.textContent = rp(tuition * 2);
    out.tuitionNote.textContent = 'Grade ' + grade.value + (grade.value === '7' ? ' (regular)' : '') +
      ', ' + SCHOOL_NAMES[school];
    out.extra.textContent = rp(extraYear);
    out.extraNote.textContent = creditCount > CREDITS_INCLUDED
      ? creditCount + ' credits each semester'
      : 'No extra credits';
    out.orientation.textContent = year === 1 ? rp(ORIENTATION) : 'Not charged';
    out.dorm.textContent = year === 1
      ? 'Free'
      : (dorm.checked ? rp(DORMITORY_YEAR) : 'Not included');

    dorm.disabled = year === 1;
    dormField.classList.toggle('is-locked', year === 1);
    dormHint.textContent = year === 1
      ? 'The first two semesters are free.'
      : 'Rp18,120,000 for two semesters.';

    if (year === 1) {
      dorm.checked = true;
    }
  }

  form.addEventListener('input', update);
  form.addEventListener('change', update);
  update();
})();
