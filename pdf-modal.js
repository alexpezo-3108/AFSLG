(function () {
  if (!window.afslgLightbox) window.afslgLightbox = function (o) {
    var prev = document.activeElement, ov = document.createElement('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', o.alt || 'Imagen ampliada'); ov.setAttribute('data-lenis-prevent', '');
    ov.style.cssText = 'position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:32px 24px;box-sizing:border-box;background:rgba(17,38,23,0.55);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);opacity:0;transition:opacity .22s ease;cursor:zoom-out;';
    var inner = o.src ? '<img src="' + String(o.src).replace(/"/g, '&quot;') + '" alt="' + String(o.alt || '').replace(/"/g, '&quot;') + '" style="display:block;max-width:100%;max-height:100%;object-fit:contain;border-radius:12px;box-shadow:0 20px 60px rgba(17,38,23,0.4);cursor:default;">' : '<div style="width:min(1000px,100%,calc(100vh - 64px));aspect-ratio:1/1;box-sizing:border-box;border-radius:16px;background:#F3F2EC repeating-linear-gradient(45deg,rgba(17,38,23,0.045) 0 1px,transparent 1px 14px);border:1px solid rgba(255,255,255,0.6);box-shadow:0 20px 60px rgba(17,38,23,0.4);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:24px;text-align:center;font-family:Montserrat,sans-serif;cursor:default;"><span aria-hidden="true" style="width:88px;height:88px;border-radius:20px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(17,38,23,0.08);"><i class="ph ph-image" style="font-size:44px;color:#758434;"></i></span><span style="font-family:Poppins,sans-serif;font-weight:600;font-size:22px;color:#17331F;">Afiche de la convocatoria</span><span style="max-width:360px;font-weight:500;font-size:14px;line-height:1.5;color:#707070;">Aquí se mostrará el afiche en alta resolución.</span></div>';
    ov.innerHTML = '<button type="button" aria-label="Cerrar" style="position:absolute;top:20px;right:20px;width:44px;height:44px;border-radius:50%;border:0;background:#FFFFFF;color:#17331F;display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;box-shadow:0 4px 14px rgba(17,38,23,0.2);"><i class="ph-bold ph-x" aria-hidden="true"></i></button><div data-c style="width:100%;max-width:min(1100px,100%);max-height:100%;height:100%;display:flex;align-items:center;justify-content:center;transform:scale(.96);transition:transform .25s cubic-bezier(.22,1,.36,1);">' + inner + '</div>';
    document.body.appendChild(ov);
    var ofl = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden'; if (window.__lenis && window.__lenis.stop) window.__lenis.stop();
    requestAnimationFrame(function () { ov.style.opacity = '1'; ov.querySelector('[data-c]').style.transform = 'none'; });
    var close = function () { document.removeEventListener('keydown', key); ov.style.opacity = '0'; setTimeout(function () { ov.remove(); }, 220); document.documentElement.style.overflow = ofl; if (window.__lenis && window.__lenis.start) window.__lenis.start(); prev && prev.focus && prev.focus({ preventScroll: true }); };
    var key = function (e) { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', key);
    ov.addEventListener('click', function (e) { if (e.target === ov || e.target.closest('button')) close(); });
    ov.querySelector('button').focus({ preventScroll: true });
  };

  window.afslgPdfView = function (host, o) {
    var src = o.href, dead = false, PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
    var IB = 'display:flex;align-items:center;justify-content:center;width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:#17331F;cursor:pointer;font-size:17px;';
    var G = o.theme === 'green'; if (G) IB = IB.replace('color:#17331F', 'color:#FFFFFF');
    host.style.display = 'flex'; host.style.flexDirection = 'column'; host.style.fontFamily = 'Montserrat,sans-serif';
    host.innerHTML = '<div data-bar role="toolbar" aria-label="Controles del documento" style="flex:none;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 16px;padding:6px 12px;' + (G ? 'border-bottom:0;background:linear-gradient(100deg,#32502A 0%,#17331F 100%);color:#FFFFFF;' : 'border-bottom:1px solid #ECECE8;background:#FAFAF7;color:#1C1C1B;') + 'font-weight:600;font-size:13px;"' + (G ? ' data-green' : '') + '>' +
      '<div style="display:flex;align-items:center;gap:4px;"><button type="button" data-prev aria-label="Página anterior" style="' + IB + '"><i class="ph-bold ph-caret-up"></i></button><input data-pg type="text" inputmode="numeric" aria-label="Página actual" value="1" style="width:40px;height:32px;box-sizing:border-box;border:1px solid #E2E2E2;border-radius:6px;text-align:center;font-family:Montserrat,sans-serif;font-weight:600;font-size:13px;color:#17331F;background:#FFFFFF;"><span>de <span data-tot>–</span></span><button type="button" data-next aria-label="Página siguiente" style="' + IB + '"><i class="ph-bold ph-caret-down"></i></button></div>' +
      '<span aria-hidden="true" style="width:1px;height:20px;background:' + (G ? 'rgba(255,255,255,0.25)' : '#E2E2E2') + ';"></span>' +
      '<div style="display:flex;align-items:center;gap:4px;"><button type="button" data-zo aria-label="Alejar" style="' + IB + '"><i class="ph-bold ph-minus"></i></button><span data-zl aria-live="polite" style="min-width:48px;text-align:center;">100 %</span><button type="button" data-zi aria-label="Acercar" style="' + IB + '"><i class="ph-bold ph-plus"></i></button><button type="button" data-fit aria-label="Ajustar al ancho" title="Ajustar al ancho" style="' + IB + '"><i class="ph-bold ph-arrows-out-line-horizontal"></i></button></div>' + (o.onFull ? '<span aria-hidden="true" style="width:1px;height:20px;background:' + (G ? 'rgba(255,255,255,0.25)' : '#E2E2E2') + ';"></span><button type="button" data-full style="' + IB.replace('width:36px;', 'width:auto;padding:0 12px;gap:8px;') + 'font-family:Montserrat,sans-serif;font-weight:700;font-size:12px;letter-spacing:0.02em;text-transform:uppercase;"><i class="ph-bold ph-arrows-out" style="font-size:16px;"></i>Pantalla completa</button>' : '') + '</div>' +
      '<span data-live aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);"></span><div style="position:relative;flex:1;min-height:0;background:#ECECEA;"><span data-spin aria-hidden="true" style="position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:3px solid rgba(50,80,42,0.22);border-top-color:#32502A;border-right-color:#AACC4A;box-sizing:border-box;animation:afslgSpin .7s linear infinite;"></span><div data-pages data-lenis-prevent tabindex="0" aria-label="Páginas del documento" style="position:relative;height:100%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;padding:20px 16px;outline:none;"></div></div>';
    if (!document.getElementById('afslg-spin-kf')) { var st = document.createElement('style'); st.id = 'afslg-spin-kf'; st.textContent = '@keyframes afslgSpin{to{transform:rotate(360deg)}} [data-bar] button:hover{background:#EEF0DC!important} [data-bar] button:disabled{opacity:.35;cursor:default;background:transparent!important} [data-bar][data-green] button:hover{background:rgba(255,255,255,0.14)!important}'; document.head.appendChild(st); }
    var q = function (x) { return host.querySelector(x); };
    if (o.onFull) setTimeout(function () { var fb = q('[data-full]'); if (fb) fb.onclick = function () { o.onFull(); }; }, 0);
    var box = q('[data-pages]'), spin = q('[data-spin]'), bar = q('[data-bar]'), pgIn = q('[data-pg]'), totEl = q('[data-tot]'), zl = q('[data-zl]');
    if (o.embedded) {
      var touch = window.matchMedia && matchMedia('(hover: none)').matches, wrapP = box.parentNode;
      var ov = document.createElement('button'); ov.type = 'button'; ov.setAttribute('aria-label', 'Activar el desplazamiento del documento');
      ov.style.cssText = 'position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;border:0;padding:24px;background:rgba(17,38,23,0.68);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);opacity:0;transition:opacity .2s ease;cursor:pointer;font:inherit;';
      ov.innerHTML = '<span style="display:flex;flex-direction:column;align-items:center;gap:12px;color:#FFFFFF;text-align:center;"><span style="width:76px;height:76px;border-radius:50%;background:#FFFFFF;box-shadow:0 8px 24px rgba(0,0,0,0.25);display:flex;align-items:center;justify-content:center;color:#17331F;"><i class="ph-fill ph-hand-pointing" style="font-size:36px;"></i></span><span style="font-family:Poppins,sans-serif;font-weight:600;font-size:24px;line-height:1.3;text-shadow:0 2px 12px rgba(0,0,0,0.35);">' + (touch ? 'Toca para leer el documento' : 'Haz clic para leer el documento') + '</span><span style="font-weight:600;font-size:15px;color:#FFFFFF;text-shadow:0 2px 10px rgba(0,0,0,0.35);">Podrás desplazarte por sus páginas</span></span>';
      var ex = document.createElement('button'); ex.type = 'button'; ex.setAttribute('aria-label', 'Salir del documento');
      ex.style.cssText = 'position:absolute;top:16px;right:20px;z-index:3;display:none;align-items:center;gap:10px;height:48px;padding:0 20px;border:0;border-radius:999px;background:rgba(17,38,23,0.9);color:#FFFFFF;font-family:Montserrat,sans-serif;font-weight:700;font-size:14px;letter-spacing:0.02em;text-transform:uppercase;cursor:pointer;box-shadow:0 6px 18px rgba(17,38,23,0.3);';
      ex.innerHTML = '<i class="ph-bold ph-x" aria-hidden="true" style="font-size:18px;"></i>Salir del documento';
      wrapP.appendChild(ov); wrapP.appendChild(ex);
      var active = false, setActive = function (v) { active = v; box.style.overflowY = v ? 'auto' : 'hidden'; if (v) box.setAttribute('data-lenis-prevent', ''); else box.removeAttribute('data-lenis-prevent'); ov.style.pointerEvents = v ? 'none' : 'auto'; ov.style.opacity = v ? '0' : (touch ? '1' : '0'); ex.style.display = v ? 'flex' : 'none'; if (v) box.focus({ preventScroll: true }); var lv = q('[data-live]'); if (lv) lv.textContent = v ? 'Documento activo. Pulsa Esc para salir.' : 'Documento inactivo.'; };
      setActive(false);
      wrapP.addEventListener('pointerenter', function () { if (!active) ov.style.opacity = '1'; });
      wrapP.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch' && !active) ov.style.opacity = touch ? '1' : '0'; });
      host.addEventListener('pointerleave', function (e) { if (e.pointerType === 'touch') return; if (active) setActive(false); });
      var anchor = function () { var r = host.getBoundingClientRect(), top = 96, vh = innerHeight; if (r.top >= top - 4 && r.bottom <= vh + 4) return; var y = window.scrollY + r.top - top; if (window.__lenis && window.__lenis.scrollTo) window.__lenis.scrollTo(y, { duration: 0.6 }); else window.scrollTo({ top: y, behavior: 'smooth' }); };
      ov.addEventListener('click', function () { anchor(); setActive(true); });
      ex.addEventListener('click', function () { setActive(false); if (!touch) ov.style.opacity = '1'; });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && active) setActive(false); });
      document.addEventListener('pointerdown', function (e) { if (active && !host.contains(e.target)) setActive(false); });
    }
    var doc = null, zoom = 1, fit = 1, canv = [], cur = 1, gen = 0;
    var fallback = function () { if (dead) return; bar.style.display = 'none'; spin.style.display = 'none'; box.style.padding = '0'; box.innerHTML = '<iframe title="' + (o.title || 'Documento') + '" src="' + src + '#view=FitH" style="width:100%;height:100%;border:0;"></iframe>'; };
    var setCur = function (n) { cur = n; pgIn.value = n; q('[data-prev]').disabled = n <= 1; q('[data-next]').disabled = !doc || n >= doc.numPages; };
    var go = function (n) { if (!doc) return; n = Math.max(1, Math.min(doc.numPages, n | 0 || 1)); var c = canv[n - 1]; if (c) box.scrollTop = c.offsetTop - 20; setCur(n); };
    var draw = function () {
      if (!doc || dead) return; var my = ++gen, dpr = Math.min(window.devicePixelRatio || 1, 2);
      zl.textContent = Math.round(zoom * 100) + ' %'; q('[data-zo]').disabled = zoom <= 0.5; q('[data-zi]').disabled = zoom >= 3;
      box.innerHTML = ''; canv = []; var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:16px;width:max-content;min-width:100%;margin:0 auto;box-sizing:border-box;'; box.appendChild(wrap);
      var n = 1, next = function () {
        if (dead || my !== gen) return; if (n > doc.numPages) { go(cur); box.scrollLeft = Math.max(0, (box.scrollWidth - box.clientWidth) / 2); return; }
        doc.getPage(n).then(function (pg) { if (my !== gen) return; var v1 = pg.getViewport({ scale: 1 }); fit = Math.min((Math.max(box.clientWidth, 320) - 48) / v1.width, (o.maxPageW || 900) / v1.width); var vp = pg.getViewport({ scale: fit * zoom * dpr });
          var cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; cv.style.cssText = 'display:block;flex:none;width:' + (vp.width / dpr) + 'px;height:' + (vp.height / dpr) + 'px;background:#FFFFFF;border-radius:4px;box-shadow:0 2px 10px rgba(17,38,23,0.15);'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Página ' + n + ' de ' + doc.numPages); wrap.appendChild(cv); canv.push(cv);
          pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () { spin.style.display = 'none'; n++; next(); }); });
      }; next();
    };
    var setZoom = function (z) { zoom = Math.max(0.5, Math.min(3, Math.round(z * 4) / 4)); draw(); };
    box.addEventListener('scroll', function () { if (!doc || canv.length < doc.numPages) return; var mid = box.scrollTop + box.clientHeight / 3, n = 1; for (var i = 0; i < canv.length; i++) if (canv[i].offsetTop <= mid) n = i + 1; if (n !== cur) setCur(n); }, { passive: true });
    q('[data-prev]').onclick = function () { go(cur - 1); }; q('[data-next]').onclick = function () { go(cur + 1); };
    q('[data-zi]').onclick = function () { setZoom(zoom + 0.25); }; q('[data-zo]').onclick = function () { setZoom(zoom - 0.25); }; q('[data-fit]').onclick = function () { setZoom(1); };
    pgIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { go(parseInt(pgIn.value, 10)); pgIn.blur(); } });
    pgIn.addEventListener('blur', function () { pgIn.value = cur; }); pgIn.addEventListener('input', function () { pgIn.value = pgIn.value.replace(/\D/g, '').slice(0, 3); });
    box.addEventListener('wheel', function (e) { if (e.ctrlKey || e.metaKey) { e.preventDefault(); setZoom(zoom + (e.deltaY < 0 ? 0.25 : -0.25)); } }, { passive: false });
    setCur(1);
    var start = function (lib) { lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; lib.getDocument(src).promise.then(function (d) { if (dead) return; doc = d; totEl.textContent = d.numPages; setCur(1); draw(); }).catch(fallback); };
    if (window.pdfjsLib) start(window.pdfjsLib); else { var sc = document.createElement('script'); sc.src = PDFJS + 'pdf.min.js'; sc.onload = function () { window.pdfjsLib ? start(window.pdfjsLib) : fallback(); }; sc.onerror = fallback; document.head.appendChild(sc); }
    return { destroy: function () { dead = true; host.innerHTML = ''; }, prev: function () { go(cur - 1); }, next: function () { go(cur + 1); } };
  };
  window.afslgPdfThumb = function (host, src) {
    var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
    var run = function (lib) { lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; lib.getDocument(src).promise.then(function (d) { return d.getPage(1); }).then(function (pg) { var W = host.clientWidth || 320, dpr = Math.min(window.devicePixelRatio || 1, 2), v1 = pg.getViewport({ scale: 1 }), vp = pg.getViewport({ scale: W / v1.width * dpr }); var cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height; cv.style.cssText = 'display:block;width:100%;height:auto;'; host.innerHTML = ''; host.appendChild(cv); pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }); }).catch(function () {}); };
    if (window.pdfjsLib) run(window.pdfjsLib); else { var sc = document.createElement('script'); sc.src = PDFJS + 'pdf.min.js'; sc.onload = function () { window.pdfjsLib && run(window.pdfjsLib); }; document.head.appendChild(sc); }
  };
  if (window.afslgPdf) return;
  var PDFJS = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var B = 'display:flex;align-items:center;justify-content:center;gap:8px;height:40px;padding:0 14px;border-radius:8px;font-family:Montserrat,sans-serif;font-weight:700;font-size:12px;letter-spacing:0.02em;text-transform:uppercase;text-decoration:none;cursor:pointer;box-sizing:border-box;';
  var IB = 'display:flex;align-items:center;justify-content:center;width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:#17331F;cursor:pointer;font-size:17px;';
  window.afslgPdf = function (o) {
    var src = o.href, prev = document.activeElement, dead = false;
    var ov = document.createElement('div');
    ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', o.title || 'Documento'); ov.setAttribute('data-lenis-prevent', '');
    ov.style.cssText = 'position:fixed;inset:0;z-index:9500;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;background:rgba(17,38,23,0.72);opacity:0;transition:opacity .2s ease;font-family:Montserrat,sans-serif;';
    var pn = document.createElement('div');
    pn.style.cssText = 'width:100%;max-width:1120px;height:100%;max-height:920px;display:flex;flex-direction:column;border-radius:16px;overflow:hidden;background:#FFFFFF;box-shadow:0 20px 60px rgba(17,38,23,0.35);transform:translateY(10px) scale(.985);transition:transform .25s cubic-bezier(.22,1,.36,1);';
    pn.innerHTML = '<div style="flex:none;display:flex;align-items:center;gap:14px;padding:12px 12px 12px 20px;border-bottom:1px solid #ECECE8;">' +
      '<span aria-hidden="true" style="flex:none;width:36px;height:36px;border-radius:8px;background:linear-gradient(160deg,#EE6A5F 0%,#D63A32 100%);color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:9px;">PDF</span>' +
      '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:2px;"><span style="font-family:Poppins,sans-serif;font-weight:600;font-size:16px;line-height:1.3;color:#17331F;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(o.title) + '</span>' + (o.size ? '<span style="font-weight:500;font-size:12px;color:#707070;">PDF · ' + esc(o.size) + '</span>' : '') + '</div>' +
      '<a href="' + esc(src) + '" download style="' + B + 'background:linear-gradient(100deg,#32502A 0%,#17331F 100%);color:#FFFFFF;"><i class="ph-bold ph-download-simple" aria-hidden="true" style="font-size:15px;"></i><span data-lbl>Descargar</span></a>' +
      '<button type="button" data-x aria-label="Cerrar visor" style="' + B + 'width:40px;padding:0;border:1px solid #E2E2E2;background:#FFFFFF;color:#17331F;"><i class="ph-bold ph-x" aria-hidden="true" style="font-size:16px;"></i></button></div>' +
      '<div data-bar role="toolbar" aria-label="Controles del documento" style="flex:none;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 16px;padding:6px 12px;border-bottom:1px solid #ECECE8;background:#FAFAF7;font-weight:600;font-size:13px;color:#1C1C1B;">' +
        '<div style="display:flex;align-items:center;gap:4px;"><button type="button" data-prev aria-label="Página anterior" style="' + IB + '"><i class="ph-bold ph-caret-up"></i></button>' +
        '<input data-pg type="text" inputmode="numeric" aria-label="Página actual" value="1" style="width:40px;height:32px;box-sizing:border-box;border:1px solid #E2E2E2;border-radius:6px;text-align:center;font-family:Montserrat,sans-serif;font-weight:600;font-size:13px;color:#17331F;background:#FFFFFF;">' +
        '<span>de <span data-tot>–</span></span><button type="button" data-next aria-label="Página siguiente" style="' + IB + '"><i class="ph-bold ph-caret-down"></i></button></div>' +
        '<span aria-hidden="true" style="width:1px;height:20px;background:#E2E2E2;"></span>' +
        '<div style="display:flex;align-items:center;gap:4px;"><button type="button" data-zo aria-label="Alejar" style="' + IB + '"><i class="ph-bold ph-minus"></i></button>' +
        '<span data-zl aria-live="polite" style="min-width:48px;text-align:center;">100 %</span>' +
        '<button type="button" data-zi aria-label="Acercar" style="' + IB + '"><i class="ph-bold ph-plus"></i></button>' +
        '<button type="button" data-fit aria-label="Ajustar al ancho" title="Ajustar al ancho" style="' + IB + '"><i class="ph-bold ph-arrows-out-line-horizontal"></i></button></div></div>' +
      '<div style="position:relative;flex:1;min-height:0;background:#ECECEA;"><span data-spin aria-hidden="true" style="position:absolute;left:50%;top:50%;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;border:3px solid rgba(50,80,42,0.22);border-top-color:#32502A;border-right-color:#AACC4A;box-sizing:border-box;animation:afslgSpin .7s linear infinite;"></span>' +
      '<div data-pages tabindex="0" aria-label="Páginas del documento" style="position:relative;height:100%;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;box-sizing:border-box;padding:20px 16px;outline:none;"></div></div>';
    ov.appendChild(pn); document.body.appendChild(ov);
    if (!document.getElementById('afslg-spin-kf')) { var st = document.createElement('style'); st.id = 'afslg-spin-kf'; st.textContent = '@keyframes afslgSpin{to{transform:rotate(360deg)}} [data-bar] button:hover{background:#EEF0DC!important} [data-bar] button:disabled{opacity:.35;cursor:default;background:transparent!important}'; document.head.appendChild(st); }
    var q = function (s) { return pn.querySelector(s); };
    var box = q('[data-pages]'), spin = q('[data-spin]'), bar = q('[data-bar]'), pgIn = q('[data-pg]'), totEl = q('[data-tot]'), zl = q('[data-zl]');
    var narrow = innerWidth < 640;
    if (narrow) { ov.style.padding = '0'; pn.style.maxHeight = 'none'; pn.style.borderRadius = '0'; var l = q('[data-lbl]'); if (l) l.style.display = 'none'; }
    var doc = null, zoom = 1, fitScale = 1, canv = [], cur = 1, gen = 0;
    var fallback = function () { if (dead) return; bar.style.display = 'none'; spin.style.display = 'none'; box.style.padding = '0'; box.innerHTML = '<iframe title="' + esc(o.title) + '" src="' + esc(src) + '#view=FitH" style="width:100%;height:100%;border:0;"></iframe>'; };
    var setCur = function (n) { cur = n; pgIn.value = n; q('[data-prev]').disabled = n <= 1; q('[data-next]').disabled = !doc || n >= doc.numPages; };
    var draw = function () {
      if (!doc || dead) return;
      var my = ++gen, dpr = Math.min(window.devicePixelRatio || 1, 2);
      zl.textContent = Math.round(zoom * 100) + ' %';
      q('[data-zo]').disabled = zoom <= 0.5; q('[data-zi]').disabled = zoom >= 3;
      box.innerHTML = ''; canv = [];
      var wrap = document.createElement('div'); wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:16px;width:max-content;min-width:100%;margin:0 auto;box-sizing:border-box;'; box.appendChild(wrap);
      var n = 1;
      var next = function () {
        if (dead || my !== gen || n > doc.numPages) { if (n > doc.numPages && my === gen) go(cur, true); return; }
        doc.getPage(n).then(function (pg) {
          if (my !== gen) return;
          var v1 = pg.getViewport({ scale: 1 }); fitScale = Math.min((Math.max(box.clientWidth, 320) - 48) / v1.width, 900 / v1.width);
          var css = fitScale * zoom, vp = pg.getViewport({ scale: css * dpr });
          var cv = document.createElement('canvas'); cv.width = vp.width; cv.height = vp.height;
          cv.style.cssText = 'display:block;flex:none;width:' + (vp.width / dpr) + 'px;height:' + (vp.height / dpr) + 'px;background:#FFFFFF;border-radius:4px;box-shadow:0 2px 10px rgba(17,38,23,0.15);';
          cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Página ' + n + ' de ' + doc.numPages);
          wrap.appendChild(cv); canv.push(cv);
          pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () { spin.style.display = 'none'; n++; next(); });
        });
      };
      next();
    };
    var go = function (n, instant) { if (!doc) return; n = Math.max(1, Math.min(doc.numPages, n | 0 || 1)); var c = canv[n - 1]; if (c) box.scrollTop = c.offsetTop - 20; setCur(n); };
    box.addEventListener('scroll', function () { if (!doc || canv.length < doc.numPages) return; var mid = box.scrollTop + box.clientHeight / 3, n = 1; for (var i = 0; i < canv.length; i++) if (canv[i].offsetTop <= mid) n = i + 1; if (n !== cur) setCur(n); }, { passive: true });
    var setZoom = function (z) { zoom = Math.max(0.5, Math.min(3, Math.round(z * 4) / 4)); draw(); };
    q('[data-prev]').onclick = function () { go(cur - 1); };
    q('[data-next]').onclick = function () { go(cur + 1); };
    q('[data-zi]').onclick = function () { setZoom(zoom + 0.25); };
    q('[data-zo]').onclick = function () { setZoom(zoom - 0.25); };
    q('[data-fit]').onclick = function () { setZoom(1); };
    pgIn.addEventListener('keydown', function (e) { if (e.key === 'Enter') { go(parseInt(pgIn.value, 10)); pgIn.blur(); } });
    pgIn.addEventListener('blur', function () { pgIn.value = cur; });
    pgIn.addEventListener('input', function () { pgIn.value = pgIn.value.replace(/\D/g, '').slice(0, 3); });
    box.addEventListener('wheel', function (e) { if (e.ctrlKey || e.metaKey) { e.preventDefault(); setZoom(zoom + (e.deltaY < 0 ? 0.25 : -0.25)); } }, { passive: false });
    setCur(1);
    var start = function (lib) { lib.GlobalWorkerOptions.workerSrc = PDFJS + 'pdf.worker.min.js'; lib.getDocument(src).promise.then(function (d) { if (dead) return; doc = d; totEl.textContent = d.numPages; setCur(1); draw(); }).catch(fallback); };
    if (window.pdfjsLib) start(window.pdfjsLib);
    else { var sc = document.createElement('script'); sc.src = PDFJS + 'pdf.min.js'; sc.onload = function () { window.pdfjsLib ? start(window.pdfjsLib) : fallback(); }; sc.onerror = fallback; document.head.appendChild(sc); }
    var ofl = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    if (window.__lenis && window.__lenis.stop) window.__lenis.stop();
    requestAnimationFrame(function () { ov.style.opacity = '1'; pn.style.transform = 'none'; });
    var close = function () { dead = true; document.removeEventListener('keydown', key); ov.style.opacity = '0'; setTimeout(function () { ov.remove(); }, 200); document.documentElement.style.overflow = ofl; if (window.__lenis && window.__lenis.start) window.__lenis.start(); prev && prev.focus && prev.focus({ preventScroll: true }); };
    var key = function (e) {
      if (e.key === 'Escape') return close();
      if (e.target === pgIn) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
      else if ((e.key === '+' || e.key === '=') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setZoom(zoom + 0.25); }
      else if (e.key === '-' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setZoom(zoom - 0.25); }
    };
    document.addEventListener('keydown', key);
    ov.addEventListener('click', function (e) { if (e.target === ov) close(); });
    q('[data-x]').onclick = close;
    q('[data-x]').focus({ preventScroll: true });
    return close;
  };
})();
