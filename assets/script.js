/* Light/dark switch. The page works fully without JavaScript and then follows the system setting. */
(function () {
  var root = document.documentElement;
  var button = document.querySelector('.theme');
  var label = button.querySelector('.theme__label');
  var system = window.matchMedia('(prefers-color-scheme: dark)');

  function isDark() {
    return root.dataset.theme ? root.dataset.theme === 'dark' : system.matches;
  }

  function update() {
    label.textContent = isDark() ? 'Light mode' : 'Dark mode';
  }

  button.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) { /* storage can be blocked */ }
    update();
  });

  system.addEventListener('change', update);
  update();
  button.hidden = false;
})();
