// Shared by the Publications and Blog pages.
// Buttons carry data-filter="Theme"; list items carry data-theme="Theme".
(function () {
  var buttons = document.querySelectorAll('.filter');
  var items = document.querySelectorAll('li[data-theme]');
  var groups = document.querySelectorAll('.year-group');

  function apply(theme) {
    buttons.forEach(function (b) {
      b.classList.toggle('active', b.dataset.filter === theme);
    });
    items.forEach(function (li) {
      li.hidden = !(theme === 'all' || li.dataset.theme === theme);
    });
    groups.forEach(function (g) {
      g.hidden = g.querySelectorAll('li:not([hidden])').length === 0;
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { apply(b.dataset.filter); });
  });
})();
