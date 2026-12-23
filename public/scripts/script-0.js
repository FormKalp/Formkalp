
(function() {
  try {
    var v = localStorage.getItem('formkalp-theme');
    var isLight = (v === 'light' || v === 'day' || v === 'light-silver');
    if (isLight) {
      document.documentElement.classList.add('theme-light');
      document.documentElement.classList.remove('theme-dark');
      document.documentElement.setAttribute('data-theme', 'light');
      document.documentElement.style.colorScheme = 'light';
    } else {
      document.documentElement.classList.remove('theme-light');
      document.documentElement.classList.add('theme-dark');
      document.documentElement.setAttribute('data-theme', 'dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  } catch(e) {}
})();
