{
  // Cambia aquí la fecha real del drop y el link del grupo de WhatsApp
  const TARGET = new Date('2027-01-01T20:00:00-04:00');
  const WA = ''; // ej: https://chat.whatsapp.com/XXXXXXXX
  const $ = id => document.getElementById(id), p = n => String(n).padStart(2,'0');
  function tick(){
    let t = Math.max(0, TARGET - Date.now());
    const d = Math.floor(t/864e5); t -= d*864e5;
    const h = Math.floor(t/36e5); t -= h*36e5;
    const m = Math.floor(t/6e4); t -= m*6e4;
    const v = {d, h, m, s: Math.floor(t/1e3)};
    for (const k in v) { const e = $(k); if (e) e.textContent = p(v[k]); }
    if (TARGET <= Date.now() && $('when')) $('when').textContent = '¡El drop ya salió!';
  }
  tick(); setInterval(tick, 1000);
  document.querySelectorAll('.wa').forEach(a => {
    if (WA) { a.href = WA; return; }
    a.addEventListener('click', e => {
      e.preventDefault();
      let n = a.parentElement.querySelector('.wanote');
      if (!n) { n = document.createElement('small'); n.className = 'wanote'; a.after(n); }
      n.textContent = 'Demo: aquí va el link real del grupo de WhatsApp.';
    });
  });
}
