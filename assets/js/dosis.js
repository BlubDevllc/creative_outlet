// Pillen-interactie op de homepage: per ingenomen pil een melding tonen
// en de dosis (0-4) opslaan, zodat de hele site via [data-dosis] op <html>
// progressief verzadigder wordt (zie style.css). De dosis wordt in
// localStorage bewaard - "er is geen weg terug" geldt ook na een refresh.
(function () {
  var pills = document.querySelectorAll('.pill');
  var messageEl = document.querySelector('.dosis-message');
  if (!pills.length || !messageEl) return;

  var MAX_DOSIS = 4;

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      if (pill.classList.contains('taken')) return;

      pill.classList.add('taken');

      var dosis = parseInt(localStorage.getItem('dosis') || '0', 10) + 1;
      if (dosis > MAX_DOSIS) dosis = MAX_DOSIS;
      localStorage.setItem('dosis', String(dosis));
      document.documentElement.dataset.dosis = String(dosis);

      if (dosis >= MAX_DOSIS) {
        messageEl.textContent = 'er is geen weg terug.';
        messageEl.dataset.final = 'true';
      } else {
        messageEl.textContent = pill.dataset.message || '';
        messageEl.removeAttribute('data-final');
      }
    });
  });
}());
