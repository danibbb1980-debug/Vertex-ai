(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Topo sólido ao rolar + barra de agendamento depois do hero
  const topbar = document.querySelector('.topbar');
  const dock = document.querySelector('[data-dock]');
  const heroCta = document.querySelector('[data-cta="hero"]');
  const onScroll = () => topbar.classList.toggle('is-solid', scrollY > 40);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const setDock = (show) => {
    dock.classList.toggle('is-visible', show);
    dock.setAttribute('aria-hidden', String(!show));
    dock.querySelectorAll('a').forEach((a) => (show ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
  };
  if ('IntersectionObserver' in window && heroCta) {
    new IntersectionObserver(([e]) => setDock(!e.isIntersecting && e.boundingClientRect.top < 0)).observe(heroCta);
  } else setDock(true);

  // Vídeos: tocam mudos só quando visíveis; com movimento reduzido mostram controles
  document.querySelectorAll('.g--video video').forEach((v) => {
    if (reduce || !('IntersectionObserver' in window)) { v.controls = true; v.preload = 'metadata'; return; }
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => { v.controls = true; });
      else v.pause();
    }, { threshold: 0.35 }).observe(v);
  });

  // Horário de hoje e status (fuso de Poços de Caldas)
  const hours = { 0: null, 1: [11, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [9, 20], 6: [8, 18] };
  try {
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' })
      .formatToParts(new Date()).map((p) => [p.type, p.value]));
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(parts.weekday);
    const now = +parts.hour + +parts.minute / 60;
    document.querySelectorAll('.hours tr').forEach((tr) => {
      if (tr.dataset.days.split(' ').map(Number).includes(day)) tr.classList.add('is-today');
    });
    const status = document.querySelector('[data-status]');
    const h = hours[day];
    const fmt = (n) => String(n).padStart(2, '0') + ':00';
    if (h && now >= h[0] && now < h[1]) {
      status.textContent = `Aberto agora, fecha às ${fmt(h[1])}`;
      status.classList.add('is-open');
    } else if (h && now < h[0]) {
      status.textContent = `Fechado agora, abre hoje às ${fmt(h[0])}`;
    } else {
      let d = (day + 1) % 7; while (!hours[d]) d = (d + 1) % 7;
      const names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
      status.textContent = `Fechado agora, abre ${d === (day + 1) % 7 ? 'amanhã' : names[d]} às ${fmt(hours[d][0])}`;
    }
    status.hidden = false;
  } catch (_) { /* sem Intl: a tabela continua completa */ }
})();
