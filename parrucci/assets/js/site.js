(function () {
  document.documentElement.classList.add('js');

  // Abas de serviços (padrão WAI-ARIA, ativação automática)
  var list = document.querySelector('[role="tablist"]');
  if (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { select(tab, false); });
      tab.addEventListener('keydown', function (e) {
        var n = null;
        if (e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') n = tabs[0];
        else if (e.key === 'End') n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
  }

  // Borda do topo ao rolar + botões flutuantes depois do hero
  var topbar = document.querySelector('.topbar');
  var float = document.querySelector('.float');
  var hero = document.querySelector('.hero__actions');
  var footer = document.querySelector('.footer');
  if (float) float.classList.add('is-hidden');
  var heroVisible = true, footerVisible = false;
  var sync = function () { if (float) float.classList.toggle('is-hidden', heroVisible || footerVisible); };
  if ('IntersectionObserver' in window) {
    if (hero) new IntersectionObserver(function (e) { heroVisible = e[0].isIntersecting; sync(); }).observe(hero);
    if (footer) new IntersectionObserver(function (e) { footerVisible = e[0].isIntersecting; sync(); }, { rootMargin: '0px 0px -40% 0px' }).observe(footer);
  } else if (float) { float.classList.remove('is-hidden'); }
  var onScroll = function () { topbar.classList.toggle('is-scrolled', window.scrollY > 8); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
