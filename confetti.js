(function () {
  if (window.afslgConfetti) return;
  window.afslgConfetti = function (origin) {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'), dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = innerWidth, H = innerHeight;
    c.width = W * dpr; c.height = H * dpr;
    c.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:99998;';
    document.body.appendChild(c);
    var x = c.getContext('2d'); x.scale(dpr, dpr);
    var colors = ['#AACC4A', '#ECC725', '#32502A', '#758434', '#FFFFFF', '#C9DE7E'];
    var ox = origin && origin.x != null ? origin.x : W / 2, oy = origin && origin.y != null ? origin.y : H * 0.45;
    var P = [];
    for (var i = 0; i < 220; i++) {
      var a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.2, v = 6 + Math.random() * 9, top = i >= 140;
      P.push({ sw: Math.random() * 6.28, sws: 0.03 + Math.random() * 0.05, x: top ? Math.random() * W : ox, y: top ? -20 - Math.random() * H * 0.5 : oy, vx: top ? (Math.random() - 0.5) * 2 : Math.cos(a) * v, vy: top ? 1 + Math.random() * 2 : Math.sin(a) * v, w: 6 + Math.random() * 6, h: 4 + Math.random() * 4, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.3, c: colors[i % colors.length], round: Math.random() < 0.3 });
    }
    var t0 = performance.now();
    (function f(t) {
      var k = (t - t0) / 1000; x.clearRect(0, 0, W, H);
      var alpha = k < 4 ? 1 : Math.max(0, 1 - (k - 4) / 1.2);
      for (var i = 0; i < P.length; i++) {
        var p = P[i]; p.vy += 0.09; p.vx *= 0.975; p.vy *= 0.975; if (p.vy > 2.4) p.vy = 2.4; p.sw += p.sws; p.x += p.vx + Math.sin(p.sw) * 0.9; p.y += p.vy; p.r += p.vr * 0.6;
        x.save(); x.globalAlpha = alpha; x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c;
        if (p.c === '#FFFFFF') { x.strokeStyle = 'rgba(17,38,23,0.15)'; x.lineWidth = 1; }
        if (p.round) { x.beginPath(); x.arc(0, 0, p.h / 2 + 1, 0, 6.28); x.fill(); } else { x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); }
        x.restore();
      }
      if (alpha > 0) requestAnimationFrame(f); else c.remove();
    })(t0);
  };
})();
