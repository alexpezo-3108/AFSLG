(function () {
  if (window.afslgForm) return;
  var L = 'A-Za-zÁÉÍÓÚÜÑáéíóúüñ';
  window.afslgForm = {
    sanitize: function (t) {
      if (!t || !t.name) return;
      var v = t.value, n = v;
      if (t.name === 'nombre') n = v.replace(new RegExp('[^' + L + ' ]', 'g'), '').replace(/ {2,}/g, ' ').replace(/^ /, '');
      else if (t.name === 'celular') n = v.replace(/\D/g, '').slice(0, 9);
      if (n !== v) t.value = n;
    },
    validate: function (fm) {
      var e = {}, val = function (k) { return fm[k] ? String(fm[k].value || '').trim() : null; };
      var nom = val('nombre');
      if (nom !== null) { if (!nom) e.nombre = 'Escribe tu nombre y apellido.'; else if (!new RegExp('^[' + L + ' ]+$').test(nom)) e.nombre = 'Usa solo letras y espacios, sin números ni signos.'; else if (nom.replace(/ /g, '').length < 3) e.nombre = 'Escribe tu nombre completo.'; }
      var cel = val('celular');
      if (cel !== null) { if (!cel) e.celular = 'Escribe tu número de celular.'; else if (!/^\d+$/.test(cel)) e.celular = 'Usa solo números, sin espacios ni signos.'; else if (!/^9\d{8}$/.test(cel)) e.celular = 'Debe tener 9 dígitos y empezar con 9.'; }
      var cor = val('correo');
      if (cor && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cor)) e.correo = 'Revisa el correo. Ejemplo: nombre@correo.com';
      if (fm.asunto && !val('asunto')) e.asunto = 'Selecciona un asunto.';
      var msg = val('mensaje');
      if (msg !== null) { if (!msg) e.mensaje = 'Escribe tu mensaje.'; else if (msg.length < 10) e.mensaje = 'Cuéntanos un poco más (mínimo 10 caracteres).'; }
      if (fm.privacidad && !fm.privacidad.checked) e.privacidad = 'Acepta la Política de privacidad para continuar.';
      return e;
    }
  };
  window.afslgDemoPanel = function (o) {
    var root = document.createElement('div');
    root.setAttribute('data-afslg-demo', '');
    root.style.cssText = 'position:fixed;right:20px;bottom:20px;z-index:9000;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:Montserrat,sans-serif;';
    var panel = document.createElement('div');
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Modo demo');
    panel.style.cssText = 'display:none;width:260px;box-sizing:border-box;padding:14px;border-radius:16px;background:#FFFFFF;box-shadow:0 10px 30px rgba(17,38,23,0.18);border:1px solid #E4E6DA;';
    panel.innerHTML = '<div style="display:flex;flex-direction:column;gap:2px;padding:2px 6px 10px;border-bottom:1px solid #ECECE8;margin-bottom:8px;"><span style="font-family:Poppins,sans-serif;font-weight:600;font-size:15px;color:#17331F;">' + (o.title || 'Modo demo') + '</span><span style="font-weight:500;font-size:12px;color:#707070;">' + (o.sub || 'Prueba el formulario y sus estados') + '</span></div>';
    o.actions.forEach(function (a) {
      var b = document.createElement('button'); b.type = 'button';
      b.style.cssText = 'display:flex;align-items:center;gap:10px;width:100%;min-height:40px;padding:8px 10px;border:0;border-radius:10px;background:transparent;color:#1C1C1B;font-family:Montserrat,sans-serif;font-weight:600;font-size:13px;text-align:left;cursor:pointer;';
      b.innerHTML = '<i class="ph-fill ph-' + a.icon + '" aria-hidden="true" style="font-size:17px;color:' + (a.color || '#32502A') + ';"></i><span style="flex:1;">' + a.label + '</span>' + (a.active ? '<i class="ph-bold ph-check" aria-hidden="true" style="font-size:15px;color:#32502A;"></i>' : ''); if (a.active) b.style.background = '#EEF0DC'; b.onmouseleave = null;
      b.onmouseenter = function () { if (!a.active) b.style.background = '#F3F4EC'; }; b.onmouseleave = function () { if (!a.active) b.style.background = 'transparent'; };
      b.onclick = function () { a.run(); };
      panel.appendChild(b);
    });
    var row = document.createElement('label');
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:8px;padding:10px 10px 4px;border-top:1px solid #ECECE8;font-weight:600;font-size:13px;color:#1C1C1B;cursor:pointer;';
    row.innerHTML = '<span style="display:flex;align-items:center;gap:10px;"><i class="ph-fill ph-confetti" aria-hidden="true" style="font-size:17px;color:#758434;"></i>Confetti al enviar</span>';
    var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = localStorage.getItem('afslg-confetti') !== '0';
    cb.style.cssText = 'width:18px;height:18px;margin:0;accent-color:#32502A;';
    cb.onchange = function () { localStorage.setItem('afslg-confetti', cb.checked ? '1' : '0'); };
    row.appendChild(cb); if (o.confetti !== false) panel.appendChild(row);
    var fab = document.createElement('button'); fab.type = 'button';
    fab.setAttribute('aria-label', 'Abrir modo demo'); fab.setAttribute('aria-expanded', 'false'); fab.title = 'Modo demo';
    fab.style.cssText = 'width:52px;height:52px;border-radius:50%;border:2px solid #FFFFFF;background:linear-gradient(150deg,#32502A 0%,#17331F 100%);color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer;box-shadow:0 6px 18px rgba(17,38,23,0.28);transition:transform .15s;';
    fab.innerHTML = '<i class="ph-fill ph-user-gear" aria-hidden="true"></i>';
    var open = !!o.startOpen, set = function (v) { open = v; panel.style.display = v ? 'block' : 'none'; fab.setAttribute('aria-expanded', String(v)); fab.innerHTML = v ? '<i class="ph-bold ph-x" aria-hidden="true" style="font-size:20px;"></i>' : '<i class="ph-fill ph-user-gear" aria-hidden="true"></i>'; };
    fab.onclick = function (e) { e.stopPropagation(); set(!open); };
    var out = function (e) { if (open && !root.contains(e.target)) set(false); };
    var esc = function (e) { if (e.key === 'Escape' && open) set(false); };
    document.addEventListener('pointerdown', out); document.addEventListener('keydown', esc);
    root.appendChild(panel); root.appendChild(fab); document.body.appendChild(root); if (open) set(true);
    return { destroy: function () { document.removeEventListener('pointerdown', out); document.removeEventListener('keydown', esc); root.remove(); } };
  };
})();
