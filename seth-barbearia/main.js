(() => {
  // Horário de hoje e status "aberto agora", sempre no fuso de Poços de Caldas.
  const HOURS = { 0: null, 1: [14, 20], 2: [9, 20], 3: [9, 20], 4: [9, 20], 5: [8, 20], 6: [8, 20] };
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo', weekday: 'long', hour: 'numeric', minute: 'numeric', hourCycle: 'h23'
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = DAYS.indexOf(get('weekday'));
    const now = Number(get('hour')) + Number(get('minute')) / 60;

    document.querySelectorAll('.hours tr[data-days]').forEach((tr) => {
      if (tr.dataset.days.split(' ').includes(String(day))) tr.classList.add('is-today');
    });

    const status = document.querySelector('[data-status]');
    if (status && day > -1) {
      const h = HOURS[day];
      const open = !!h && now >= h[0] && now < h[1];
      let text;
      if (open) {
        text = 'Aberto agora, até as 20:00';
      } else {
        // próximo dia com expediente
        let d = day, label = '';
        if (h && now < h[0]) {
          label = 'hoje';
        } else {
          for (let i = 1; i <= 7; i++) {
            d = (day + i) % 7;
            if (HOURS[d]) { label = i === 1 ? 'amanhã' : ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'][d]; break; }
          }
        }
        const start = String(HOURS[d][0]).padStart(2, '0') + ':00';
        text = `Fechado agora. Abre ${label} às ${start}`;
      }
      status.textContent = text;
      status.dataset.open = String(open);
      status.hidden = false;
    }
  } catch (e) { /* sem Intl: a tabela continua legível */ }

  // Galeria: foto ampliada num <dialog>.
  const dialog = document.querySelector('.lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const big = dialog.querySelector('img');
    let opener = null;
    document.querySelectorAll('.grid button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const thumb = btn.querySelector('img');
        opener = btn;
        big.src = btn.dataset.full;
        big.alt = thumb.alt;
        dialog.showModal();
      });
    });
    dialog.querySelector('.lightbox__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { big.removeAttribute('src'); if (opener) opener.focus(); });
  } else if (dialog) {
    document.querySelectorAll('.grid button').forEach((btn) => {
      btn.addEventListener('click', () => window.open(btn.dataset.full, '_blank', 'noopener'));
    });
  }

  // Botões flutuantes: escondidos enquanto o CTA do hero está na tela.
  const dock = document.querySelector('[data-dock]');
  const heroCta = document.getElementById('hero-cta');
  if (dock && heroCta && 'IntersectionObserver' in window) {
    dock.classList.add('is-hidden');
    new IntersectionObserver(([entry]) => {
      dock.classList.toggle('is-hidden', entry.isIntersecting);
    }).observe(heroCta);
  }
})();
