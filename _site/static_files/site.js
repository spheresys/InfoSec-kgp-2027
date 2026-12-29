// Opens the menu on phones, and marks the next class on the schedule.
(function () {
  var button = document.querySelector('.nav-toggle');
  var menu = document.getElementById('menu');
  if (button && menu) {
    button.addEventListener('click', function () {
      var open = menu.classList.toggle('open');
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  var classes = document.querySelectorAll('.ledger-row[data-type="lecture"]');
  var now = Date.now();
  for (var i = 0; i < classes.length; i++) {
    // A class stays "next" until two hours after it starts.
    if (Date.parse(classes[i].getAttribute('data-date')) + 7200000 > now) {
      classes[i].classList.add('is-next');
      classes[i].querySelector('.what').textContent = 'Next class';
      break;
    }
  }
})();
