// Role wardrobe: every profession gets its real outfit + gear + tool (not armour in another colour)
(function () {
  var S = ST, ctx = S.ctx, dk = S.dk, lt = S.lt, tint = S.tint, K = CH.KIND, SU = CH.SUITS, GE = CH.GEAR, AC = CH.ACC, IT = CH.ITEMS, ball = CH.ball;
  var R = CH.HEAD_R;
  function rr(x, y, w, h, r) { S.rrect(x, y, w, h, r); }
  function longCoat(k, tun, w, wh, len) { var gr = ctx.createLinearGradient(-w, -100, w, 40); gr.addColorStop(0, lt(tun, 0.15)); gr.addColorStop(1, dk(tun, 0.15)); ctx.fillStyle = gr; ctx.beginPath(); ctx.moveTo(-w, -100); ctx.quadraticCurveTo(-w - 4, -30, -wh - 10, len); ctx.lineTo(wh + 10, len); ctx.quadraticCurveTo(w + 4, -30, w, -100); ctx.quadraticCurveTo(0, -108, -w, -100); ctx.fill(); ctx.strokeStyle = dk(tun, 0.38); ctx.lineWidth = 2.4; ctx.stroke(); }
  function lapels(k, w, col) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-10, -100); ctx.lineTo(0, -66); ctx.lineTo(-w + 6, -88); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(10, -100); ctx.lineTo(0, -66); ctx.lineTo(w - 6, -88); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = 1.6; ctx.stroke(); }
  function buttons(n, y0, y1, col) { for (var i = 0; i < n; i++) ball(0, y0 + (y1 - y0) * i / (n - 1), 2.6, col || "#e8e8e8"); }
  function stripe(x0, x1, y, h, col) { ctx.fillStyle = col; ctx.fillRect(x0, y, x1 - x0, h); }

  // ---- suits (torso overlays; base shape already filled) ----
  SU.scrubs = function (k, tun, w, wh) { ctx.strokeStyle = dk(tun, 0.35); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-14, -100); ctx.lineTo(0, -76); ctx.lineTo(14, -100); ctx.stroke(); rr(-w + 4, -32, 18, 16, 3); ctx.stroke(); };
  SU.firecoat = function (k, tun, w, wh) { longCoat(k, tun, w, wh, 30); stripe(-wh - 10, wh + 10, -34, 9, "#d8dde2"); stripe(-wh - 10, wh + 10, -12, 9, "#d8dde2"); ctx.fillStyle = "#c9ccd0"; ctx.fillRect(-w + 2, -92, 7, 56); ctx.fillRect(w - 9, -92, 7, 56); ctx.strokeStyle = dk(tun, 0.4); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(0, 30); ctx.stroke(); [-70, -52].forEach(function (y) { ctx.fillStyle = "#555"; ctx.fillRect(-8, y, 16, 5); }); };
  SU.racer = function (k, tun, w, wh) { ctx.fillStyle = tint(k.trim || "#f2f2f2"); ctx.beginPath(); ctx.moveTo(-6, -100); ctx.lineTo(-w + 2, -20); ctx.lineTo(-w + 14, -20); ctx.lineTo(4, -100); ctx.fill(); ctx.beginPath(); ctx.moveTo(6, -100); ctx.lineTo(w - 2, -20); ctx.lineTo(w - 14, -20); ctx.lineTo(16, -100); ctx.fill(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-w + 12, -64, 9, 0, 6.283); ctx.fill(); ctx.fillStyle = tint(k.tunic); ctx.font = "bold 13px sans-serif"; ctx.textAlign = "center"; ctx.fillText("7", -w + 12, -59); ctx.fillStyle = "#222"; rr(w - 28, -78, 24, 11, 3); ctx.fill(); ctx.fillStyle = "#ffd23a"; ctx.fillRect(w - 24, -75, 16, 5); ctx.fillStyle = "#222"; ctx.fillRect(-wh - 3, -14, wh * 2 + 6, 8); ctx.fillStyle = "#e8c14a"; ctx.fillRect(-5, -14, 10, 8); ctx.strokeStyle = dk(tun, 0.3); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(0, 8); ctx.stroke(); };
  SU.jumpsuit = function (k, tun, w, wh) { ctx.fillStyle = tint(k.trim || "#ffd23a"); ctx.beginPath(); ctx.moveTo(-w, -90); ctx.lineTo(-w + 12, -90); ctx.lineTo(-wh + 6, 10); ctx.lineTo(-wh - 3, 10); ctx.fill(); ctx.beginPath(); ctx.moveTo(w, -90); ctx.lineTo(w - 12, -90); ctx.lineTo(wh - 6, 10); ctx.lineTo(wh + 3, 10); ctx.fill(); ctx.strokeStyle = "#1c1c1c"; ctx.lineWidth = 5.5; ctx.beginPath(); ctx.moveTo(-w + 14, -98); ctx.lineTo(-wh + 4, 6); ctx.moveTo(w - 14, -98); ctx.lineTo(wh - 4, 6); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w + 8, -64); ctx.lineTo(w - 8, -64); ctx.stroke(); ctx.fillStyle = "#c9ccd0"; rr(-6, -68, 12, 9, 2); ctx.fill(); ctx.strokeStyle = "#1c1c1c"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-wh - 2, 0); ctx.lineTo(wh + 2, 0); ctx.stroke(); };
  SU.wetsuit = function (k, tun, w, wh) { ctx.strokeStyle = tint(k.trim || "#27c4e8"); ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-w + 8, -92); ctx.quadraticCurveTo(-wh + 2, -40, -wh + 6, 8); ctx.moveTo(w - 8, -92); ctx.quadraticCurveTo(wh - 2, -40, wh - 6, 8); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -98); ctx.lineTo(4, -20); ctx.stroke(); ctx.fillStyle = "#e0b020"; ctx.fillRect(-wh - 3, -14, wh * 2 + 6, 7); rr(w - 20, -50, 12, 20, 3); ctx.fillStyle = "#222"; ctx.fill(); ctx.fillStyle = "#4fd0ff"; ctx.fillRect(w - 18, -47, 8, 6); };
  SU.cop = function (k, tun, w, wh) { ctx.fillStyle = "#1a2a4a"; ctx.fillRect(-wh - 3, -18, wh * 2 + 6, 9); ctx.fillStyle = "#d8b24a"; ctx.fillRect(-4, -18, 8, 9); ctx.fillStyle = "#d8d8d8"; ctx.beginPath(); ctx.moveTo(-6, -100); ctx.lineTo(0, -80); ctx.lineTo(6, -100); ctx.fill(); ctx.fillStyle = "#e8c14a"; ctx.beginPath(); ctx.moveTo(w - 16, -76); ctx.lineTo(w - 8, -70); ctx.lineTo(w - 10, -60); ctx.lineTo(w - 22, -60); ctx.lineTo(w - 24, -70); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#7a6320"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.fillStyle = "#1c1c1c"; ctx.fillRect(-w + 4, -84, 18, 6); ctx.fillStyle = "#c9ccd0"; ball(-w + 10, -81, 2, "#c9ccd0"); ctx.fillStyle = "#2a2a2a"; rr(w - 22, -18, 14, 22, 3); ctx.fill(); };
  SU.pilot = function (k, tun, w, wh) { ctx.fillStyle = "#f4f6f9"; ctx.beginPath(); ctx.moveTo(-9, -100); ctx.lineTo(0, -70); ctx.lineTo(9, -100); ctx.fill(); ctx.fillStyle = "#14203a"; ctx.fillRect(-2, -92, 4, 32); ctx.fillStyle = "#e8c14a"; [-1, 1].forEach(function (s) { ctx.fillRect(s * (w - 10) - 9, -102, 18, 5); ctx.fillRect(s * (w - 10) - 9, -96, 18, 3); }); lapels(k, w, dk(tun, 0.12)); buttons(3, -56, -22, "#e8c14a"); ctx.fillStyle = "#e8c14a"; ctx.beginPath(); ctx.moveTo(-w + 6, -66); ctx.lineTo(-w + 24, -66); ctx.lineTo(-w + 22, -60); ctx.lineTo(-w + 8, -60); ctx.fill(); ctx.fillStyle = "#c9ccd0"; ctx.beginPath(); ctx.moveTo(-w + 10, -62); ctx.lineTo(-w + 20, -62); ctx.lineTo(-w + 15, -52); ctx.fill(); };
  SU.apron = function (k, tun, w, wh) { longCoat(k, tun, w, wh, 40); ctx.strokeStyle = dk(tun, 0.25); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-8, -98); ctx.lineTo(-8, 40); ctx.moveTo(8, -98); ctx.lineTo(8, 40); ctx.stroke(); buttons(6, -84, 10, "#cfd6de"); ctx.fillStyle = "#c9302c"; ctx.beginPath(); ctx.moveTo(-14, -100); ctx.lineTo(0, -92); ctx.lineTo(14, -100); ctx.lineTo(10, -86); ctx.lineTo(-10, -86); ctx.fill(); };
  SU.overalls = function (k, tun, w, wh) { var bc = tint(k.bib || "#2a5aa0"); ctx.fillStyle = bc; ctx.beginPath(); ctx.moveTo(-w + 12, -62); ctx.lineTo(w - 12, -62); ctx.lineTo(wh + 3, 10); ctx.lineTo(-wh - 3, 10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk(bc, 0.4); ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = bc; ctx.fillRect(-w + 12, -98, 8, 38); ctx.fillRect(w - 20, -98, 8, 38); ball(-w + 16, -64, 3.4, "#e8c14a"); ball(w - 16, -64, 3.4, "#e8c14a"); rr(-12, -50, 24, 18, 3); ctx.strokeStyle = dk(bc, 0.45); ctx.stroke(); };
  SU.vest = function (k, tun, w, wh) { var vc = tint(k.vest || "#ff7a1a"); ctx.fillStyle = vc; ctx.beginPath(); ctx.moveTo(-w + 6, -98); ctx.lineTo(-12, -98); ctx.lineTo(-wh + 2, 10); ctx.lineTo(-wh - 3, 10); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(w - 6, -98); ctx.lineTo(12, -98); ctx.lineTo(wh - 2, 10); ctx.lineTo(wh + 3, 10); ctx.closePath(); ctx.fill(); stripe(-wh - 3, wh + 3, -30, 8, "#e8ecef"); stripe(-wh - 3, wh + 3, -50, 8, "#e8ecef"); };
  SU.jersey = function (k, tun, w, wh) { ctx.fillStyle = tint(k.trim || "#fff"); ctx.fillRect(-w, -100, 2 * w, 6); ctx.fillStyle = "#fff"; ctx.font = "bold 34px sans-serif"; ctx.textAlign = "center"; ctx.fillText("10", 0, -48); ctx.strokeStyle = tint(k.trim || "#fff"); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-wh - 2, 6); ctx.lineTo(wh + 2, 6); ctx.stroke(); };
  SU.pirate = function (k, tun, w, wh) { ctx.fillStyle = "rgba(255,255,255,.85)"; for (var i = 0; i < 5; i++) ctx.fillRect(-w, -90 + i * 20, 2 * w, 8); ctx.fillStyle = "#5a2a1a"; ctx.beginPath(); ctx.moveTo(-w + 4, -98); ctx.lineTo(-14, -98); ctx.lineTo(-wh, 4); ctx.lineTo(-wh - 4, 4); ctx.fill(); ctx.beginPath(); ctx.moveTo(w - 4, -98); ctx.lineTo(14, -98); ctx.lineTo(wh, 4); ctx.lineTo(wh + 4, 4); ctx.fill(); ctx.fillStyle = "#222"; ctx.fillRect(-wh - 6, -16, wh * 2 + 12, 11); ctx.fillStyle = "#e8c14a"; ctx.fillRect(-6, -16, 12, 11); };
  SU.robe = function (k, tun, w, wh) { longCoat(k, tun, w, wh, 70); ctx.fillStyle = tint(k.trim || "#d8a73a"); ctx.fillRect(-w - 2, -20, 2 * w + 4, 6); ctx.strokeStyle = dk(tun, 0.3); ctx.beginPath(); ctx.moveTo(0, -96); ctx.lineTo(0, 70); ctx.stroke(); };
  SU.royal = function (k, tun, w, wh) {
    longCoat(k, tun, w, wh, 50);
    ctx.fillStyle = "#f8f9fa"; ctx.beginPath(); ctx.moveTo(-w - 4, -98); ctx.quadraticCurveTo(0, -74, w + 4, -98); ctx.quadraticCurveTo(0, -84, -w - 4, -98); ctx.fill(); ctx.strokeStyle = "#222"; ctx.lineWidth = 1.5; ctx.stroke();
    [-18, -6, 6, 18].forEach(function(x) { ball(x, -90, 2, "#111"); });
    ctx.fillStyle = "#e8c14a"; ctx.fillRect(-wh - 4, -18, wh * 2 + 8, 10);
    ctx.fillStyle = "#fff1b8"; ctx.fillRect(-6, -18, 12, 10); ctx.strokeStyle = "#7a6320"; ctx.lineWidth = 1.5; ctx.strokeRect(-6, -18, 12, 10);
    ctx.fillStyle = tint(k.sash || "#8c1c22"); ctx.beginPath(); ctx.moveTo(-16, -100); ctx.lineTo(-wh - 4, 30); ctx.lineTo(-wh + 6, 30); ctx.lineTo(-6, -100); ctx.fill();
    buttons(5, -74, -30, "#e8c14a");
  };
  SU.royaldress = function (k, tun, w, wh) {
    ctx.fillStyle = tint(k.dress || "#2f5fb5");
    ctx.beginPath(); ctx.moveTo(-w, -100); ctx.quadraticCurveTo(-w + 4, -40, -wh - 16, 80); ctx.lineTo(wh + 16, 80); ctx.quadraticCurveTo(w - 4, -40, w, -100); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = dk(tint(k.dress), 0.35); ctx.lineWidth = 2.2; ctx.stroke();
    ctx.fillStyle = tint(k.trim || "#e8c14a"); ctx.beginPath(); ctx.moveTo(-w + 2, -98); ctx.quadraticCurveTo(0, -60, w - 2, -98); ctx.lineTo(0, -90); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e8c14a"; ctx.fillRect(-wh - 6, -16, wh * 2 + 12, 8); ball(0, -12, 5, "#d9232e");
  };
  SU.merchant = function (k, tun, w, wh) {
    lapels(k, w, dk(tun, 0.2));
    buttons(4, -80, -30, "#e8c14a");
    ctx.fillStyle = "#5a3a20"; ctx.fillRect(-wh - 4, -16, wh * 2 + 8, 9);
    ctx.fillStyle = "#7a4e28"; ctx.beginPath(); ctx.arc(w - 14, -8, 8, 0, 6.283); ctx.fill();
    ctx.strokeStyle = "#3a2210"; ctx.lineWidth = 2; ctx.stroke();
  };
  SU.teacher = function (k, tun, w, wh) {
    lapels(k, w, "#4a3a5c");
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-12, -98); ctx.lineTo(0, -78); ctx.lineTo(12, -98); ctx.fill();
    ctx.fillStyle = "#2f5fb5"; ctx.beginPath(); ctx.moveTo(-3, -94); ctx.lineTo(3, -94); ctx.lineTo(2, -50); ctx.lineTo(-2, -50); ctx.fill();
    buttons(3, -54, -26, "#c9d2dc");
    ctx.fillStyle = "#c9d2dc"; ctx.fillRect(w - 18, -80, 10, 8);
  };
  SU.student = function (k, tun, w, wh) {
    ctx.fillStyle = "#fff"; ctx.fillRect(-w + 4, -98, 2 * w - 8, 20);
    ctx.fillStyle = tint(k.tunic);
    ctx.beginPath(); ctx.moveTo(-w + 4, -98); ctx.lineTo(0, -68); ctx.lineTo(w - 4, -98); ctx.lineTo(w - 4, 10); ctx.lineTo(-w + 4, 10); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#b3262d"; ctx.beginPath(); ctx.moveTo(-4, -92); ctx.lineTo(4, -92); ctx.lineTo(2, -58); ctx.lineTo(-2, -58); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#e8c14a"; ctx.beginPath(); ctx.moveTo(-w + 14, -76); ctx.lineTo(-w + 22, -70); ctx.lineTo(-w + 18, -60); ctx.lineTo(-w + 10, -60); ctx.lineTo(-w + 6, -70); ctx.closePath(); ctx.fill();
  };
  SU.sailor = function (k, tun, w, wh) {
    ctx.fillStyle = "#f4f6f9";
    ctx.beginPath(); ctx.moveTo(-w - 6, -100); ctx.lineTo(-w + 4, -70); ctx.lineTo(w - 4, -70); ctx.lineTo(w + 6, -100); ctx.lineTo(0, -90); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#14203a"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.strokeStyle = "#24366b"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-w - 2, -94); ctx.lineTo(-w + 6, -74); ctx.moveTo(w + 2, -94); ctx.lineTo(w - 6, -74); ctx.stroke();
    ctx.fillStyle = "#b3262d"; ctx.beginPath(); ctx.moveTo(-5, -84); ctx.lineTo(5, -84); ctx.lineTo(0, -56); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#14203a";
    for (var i = 0; i < 4; i++) ctx.fillRect(-wh - 2, -44 + i * 16, wh * 2 + 4, 7);
  };

  // ---- headgear (origin = head centre, R = 44) ----
  function dome(col, y0, hh) { var g = ctx.createLinearGradient(-R, -R, R, 0); g.addColorStop(0, lt(col, 0.25)); g.addColorStop(1, dk(col, 0.25)); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-R - 4, y0); ctx.quadraticCurveTo(-R - 6, -R - hh, 0, -R - hh); ctx.quadraticCurveTo(R + 6, -R - hh, R + 4, y0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk(col, 0.45); ctx.lineWidth = 3; ctx.stroke(); }
  GE.hardhat = function (k) { var c = tint(k.helm || "#ffcf24"); dome(c, -14, 18); ctx.fillStyle = c; rr(-R - 16, -22, 2 * R + 32, 11, 5); ctx.fill(); ctx.strokeStyle = dk(c, 0.45); ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = dk(c, 0.15); ctx.fillRect(-6, -R - 16, 12, 34); ball(0, -R - 6, 11, "#fff6c8"); ball(0, -R - 6, 6, "#ffe066"); };
  GE.fire = function (k) { var c = tint(k.helm || "#c9302c"); dome(c, -10, 16); ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-R - 18, -4); ctx.lineTo(R + 18, -4); ctx.lineTo(R + 36, 40); ctx.lineTo(-R - 36, 40); ctx.closePath(); ctx.globalAlpha = 0; ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-R - 10, -16); ctx.lineTo(R + 10, -16); ctx.lineTo(R + 20, -4); ctx.lineTo(-R - 20, -4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk(c, 0.45); ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#e8c14a"; ctx.beginPath(); ctx.moveTo(0, -R - 6); ctx.lineTo(16, -R + 16); ctx.lineTo(0, -R + 36); ctx.lineTo(-16, -R + 16); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#7a6320"; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = "#d8dde2"; ctx.fillRect(-R - 4, -26, 2 * R + 8, 6); };
  GE.racehelm = function (k) { var c = tint(k.helm || "#e63b2e"); var g = ctx.createLinearGradient(-60, -60, 60, 40); g.addColorStop(0, lt(c, 0.3)); g.addColorStop(1, dk(c, 0.25)); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(0, 4, R + 12, R + 12, 0, 0, 6.283); ctx.fill(); ctx.strokeStyle = dk(c, 0.5); ctx.lineWidth = 3.4; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-8, -R - 8); ctx.lineTo(8, -R - 8); ctx.lineTo(14, 20); ctx.lineTo(-14, 20); ctx.closePath(); ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1; var vg = ctx.createLinearGradient(0, -18, 0, 20); vg.addColorStop(0, "#0b1a2a"); vg.addColorStop(1, "#27506f"); ctx.fillStyle = vg; ctx.beginPath(); ctx.moveTo(-R - 4, -12); ctx.quadraticCurveTo(0, -26, R + 4, -12); ctx.lineTo(R, 22); ctx.quadraticCurveTo(0, 30, -R, 22); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#111"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-26, -8); ctx.lineTo(-8, -14); ctx.stroke(); ctx.fillStyle = "#222"; rr(-14, 28, 28, 12, 4); ctx.fill(); };
  GE.skyhelm = function (k) { var c = tint(k.helm || "#e8782c"); dome(c, -4, 6); ctx.strokeStyle = "#222"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-R - 4, -10); ctx.lineTo(R + 4, -10); ctx.stroke(); var gg = ctx.createLinearGradient(0, -28, 0, 4); gg.addColorStop(0, "#ffb347"); gg.addColorStop(1, "#c9701a"); ctx.fillStyle = gg; rr(-R + 4, -26, 2 * R - 8, 26, 10); ctx.fill(); ctx.strokeStyle = "#1c1c1c"; ctx.lineWidth = 3.4; ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(-R + 10, -20, 22, 5); };
  GE.mask = function (k) { ctx.strokeStyle = "#111"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-R - 2, -8); ctx.lineTo(R + 2, -8); ctx.stroke(); var gg = ctx.createLinearGradient(0, -26, 0, 8); gg.addColorStop(0, "rgba(120,220,255,.75)"); gg.addColorStop(1, "rgba(40,130,200,.65)"); ctx.fillStyle = gg; rr(-R + 4, -26, 2 * R - 8, 30, 12); ctx.fill(); ctx.strokeStyle = tint(k.trim || "#27c4e8"); ctx.lineWidth = 5; ctx.stroke(); ctx.strokeStyle = "#111"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(0, 2); ctx.stroke(); ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(-R + 12, -20, 18, 4); ctx.strokeStyle = "#e0b020"; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(R + 2, -6); ctx.quadraticCurveTo(R + 26, -20, R + 20, -60); ctx.stroke(); };
  GE.toque = function () { ctx.fillStyle = "#fff"; ctx.strokeStyle = "#b9c0c8"; ctx.lineWidth = 2.5; rr(-R + 6, -34, 2 * R - 12, 18, 4); ctx.fill(); ctx.stroke(); [-26, 0, 26].forEach(function (x) { ball(x, -R - 18, 22, "#fff"); }); ctx.beginPath(); ctx.arc(0, -R - 26, 28, 0, 6.283); ctx.fill(); ctx.fillStyle = "#fff"; ctx.fillRect(-R + 8, -R - 14, 2 * R - 16, 32); ctx.strokeStyle = "#b9c0c8"; ctx.strokeRect(-R + 8, -R - 14, 2 * R - 16, 32); };
  GE.policecap = function () { ctx.fillStyle = "#1a2a4a"; rr(-R - 2, -R - 10, 2 * R + 4, 34, 12); ctx.fill(); ctx.strokeStyle = "#0b1426"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#0b1426"; ctx.beginPath(); ctx.moveTo(-R - 4, -14); ctx.lineTo(R + 4, -14); ctx.lineTo(R + 30, -6); ctx.lineTo(-R - 30, -6); ctx.closePath(); ctx.globalAlpha = 0; ctx.fill(); ctx.globalAlpha = 1; ctx.fillStyle = "#0b1426"; ctx.fillRect(-R - 2, -14, 2 * R + 4, 8); ctx.fillStyle = "#e8c14a"; ctx.beginPath(); ctx.moveTo(0, -R + 2); ctx.lineTo(8, -R + 12); ctx.lineTo(0, -R + 22); ctx.lineTo(-8, -R + 12); ctx.closePath(); ctx.fill(); };
  GE.pilotcap = function () { ctx.fillStyle = "#14203a"; ctx.beginPath(); ctx.ellipse(0, -R + 4, R + 10, 22, 0, Math.PI, 0); ctx.lineTo(R + 4, -16); ctx.lineTo(-R - 4, -16); ctx.fill(); ctx.strokeStyle = "#080e1c"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#0b1426"; ctx.fillRect(-R - 4, -22, 2 * R + 8, 9); ball(0, -R + 6, 8, "#e8c14a"); ctx.fillStyle = "#222"; ctx.beginPath(); ctx.ellipse(0, -12, R + 10, 8, 0, 0, 3.1416); ctx.fill(); };
  GE.straw = function () { ctx.fillStyle = "#e0bf6a"; ctx.strokeStyle = "#a07f2c"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(0, -18, R + 38, 13, 0, 0, 6.283); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-R + 4, -18); ctx.quadraticCurveTo(-R + 2, -R - 22, 0, -R - 22); ctx.quadraticCurveTo(R - 2, -R - 22, R - 4, -18); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#b5242c"; ctx.fillRect(-R + 4, -32, 2 * R - 8, 7); };
  GE.cap = function (k) { var c = tint(k.helm || "#2a5aa0"); dome(c, -14, 10); ctx.fillStyle = dk(c, 0.1); ctx.beginPath(); ctx.ellipse(R - 6, -14, 34, 7, 0, 0, 6.283); ctx.fill(); ctx.strokeStyle = dk(c, 0.5); ctx.lineWidth = 2; ctx.stroke(); };
  GE.tricorn = function () { ctx.fillStyle = "#1c1c24"; ctx.strokeStyle = "#0a0a10"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(-R - 40, -14); ctx.quadraticCurveTo(-R - 10, -R - 50, 0, -R - 28); ctx.quadraticCurveTo(R + 10, -R - 50, R + 40, -14); ctx.quadraticCurveTo(0, -30, -R - 40, -14); ctx.fill(); ctx.stroke(); ctx.fillStyle = "#e8e8e8"; ctx.beginPath(); ctx.arc(0, -R - 8, 8, 0, 6.283); ctx.fill(); ctx.fillStyle = "#1c1c24"; ball(-3, -R - 8, 2.4, "#1c1c24"); ball(3, -R - 8, 2.4, "#1c1c24"); ctx.fillStyle = "#e8e8e8"; ctx.fillRect(-9, -R + 2, 18, 3); ctx.fillStyle = "#222"; ctx.beginPath(); ctx.ellipse(R - 10, -2, 8, 10, 0, 0, 6.283); ctx.fill(); ctx.strokeStyle = "#222"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-R, -26); ctx.lineTo(R, 6); ctx.stroke(); };
  GE.surgcap = function (k) { var c = tint(k.helm || "#2aa6a0"); dome(c, -6, 8); ctx.fillStyle = "#e8f4f4"; ctx.beginPath(); ctx.moveTo(-R + 2, 6); ctx.quadraticCurveTo(0, 38, R - 2, 6); ctx.lineTo(R - 4, 28); ctx.quadraticCurveTo(0, 52, -R + 4, 28); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#9ab"; ctx.lineWidth = 2; ctx.stroke(); ctx.strokeStyle = "#9ab"; ctx.beginPath(); ctx.moveTo(-R, 12); ctx.lineTo(-R - 10, 4); ctx.moveTo(R, 12); ctx.lineTo(R + 10, 4); ctx.stroke(); };
  GE.headband = function () { ctx.fillStyle = "#e63b2e"; ctx.fillRect(-R - 1, -24, 2 * R + 2, 9); ctx.beginPath(); ctx.moveTo(-R, -20); ctx.lineTo(-R - 22, -10); ctx.lineTo(-R - 18, -26); ctx.fill(); };
  GE.headlamp = function (k) { GE.hardhat(k); ball(0, -22, 9, "#fff"); ball(0, -22, 5, "#fff6a8"); };
  GE.crown = function (k) {
    var g = tint(k.helm || "#f2c64a"), y0 = -R - 6;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-R - 2, y0 + 12);
    ctx.lineTo(-R - 8, y0 - 24);
    ctx.lineTo(-R + 4, y0 - 8);
    ctx.lineTo(-18, y0 - 32);
    ctx.lineTo(0, y0 - 12);
    ctx.lineTo(18, y0 - 32);
    ctx.lineTo(R - 4, y0 - 8);
    ctx.lineTo(R + 8, y0 - 24);
    ctx.lineTo(R + 2, y0 + 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = dk(g, 0.4); ctx.lineWidth = 2.5; ctx.stroke();
    ball(0, y0 - 4, 4.5, "#d9232e");
    ball(-20, y0 + 2, 3.2, "#2b78d8");
    ball(20, y0 + 2, 3.2, "#2b78d8");
  };
  GE.sailorcap = function () {
    ctx.fillStyle = "#f4f6f9";
    ctx.beginPath();
    ctx.ellipse(0, -R - 10, R + 6, 12, 0, Math.PI, 0);
    ctx.lineTo(R + 10, -R + 2);
    ctx.lineTo(-R - 10, -R + 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#14203a"; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = "#14203a";
    ctx.fillRect(-R - 8, -R - 4, 2 * R + 16, 8);
  };
  GE.mortarboard = function () {
    ctx.fillStyle = "#1a1a24";
    ctx.beginPath();
    ctx.moveTo(-R - 26, -R - 22);
    ctx.lineTo(0, -R - 36);
    ctx.lineTo(R + 26, -R - 22);
    ctx.lineTo(0, -R - 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#0a0a10"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#1a1a24";
    ctx.beginPath();
    ctx.arc(0, -R + 4, R - 4, Math.PI, 6.283);
    ctx.fill();
    ctx.strokeStyle = "#e8c14a"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, -R - 24);
    ctx.lineTo(R + 18, -R - 10);
    ctx.lineTo(R + 16, -R + 8);
    ctx.stroke();
    ball(R + 16, -R + 8, 4, "#e8c14a");
  };

  // ---- accessories ----
  AC.steth = { front: function () { ctx.strokeStyle = "#2a2f36"; ctx.lineWidth = 4.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(-16, -104); ctx.quadraticCurveTo(-26, -60, 0, -44); ctx.quadraticCurveTo(26, -60, 16, -104); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -44); ctx.lineTo(0, -34); ctx.stroke(); ball(0, -30, 7, "#c9d2dc"); ctx.strokeStyle = "#5a6878"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -30, 7, 0, 6.283); ctx.stroke(); ball(0, -30, 3, "#8a97a6"); }, rear: function () { ctx.strokeStyle = "#2a2f36"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-16, -104); ctx.quadraticCurveTo(0, -96, 16, -104); ctx.stroke(); } };
  AC.tank = { back: function (k) { var c = "#9aa5b3"; ctx.fillStyle = tint(c); rr(-26, -96, 24, 96, 12); ctx.fill(); rr(2, -96, 24, 96, 12); ctx.fill(); ctx.strokeStyle = "#4b5663"; ctx.lineWidth = 2.2; rr(-26, -96, 24, 96, 12); ctx.stroke(); rr(2, -96, 24, 96, 12); ctx.stroke(); ctx.fillStyle = "#e0b020"; ctx.fillRect(-26, -56, 52, 6); ctx.fillStyle = "#222"; ctx.fillRect(-6, -108, 12, 14); }, front: function (k) { ctx.strokeStyle = "#e0b020"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-18, -96); ctx.lineTo(-14, -20); ctx.moveTo(18, -96); ctx.lineTo(14, -20); ctx.stroke(); ctx.strokeStyle = "#222"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-20, -90); ctx.quadraticCurveTo(0, -50, 20, -90); ctx.stroke(); }, rear: function () { var c = "#9aa5b3"; ctx.fillStyle = tint(c); rr(-26, -98, 24, 96, 12); ctx.fill(); rr(2, -98, 24, 96, 12); ctx.fill(); ctx.strokeStyle = "#4b5663"; ctx.lineWidth = 2.2; rr(-26, -98, 24, 96, 12); ctx.stroke(); rr(2, -98, 24, 96, 12); ctx.stroke(); ctx.fillStyle = "#e0b020"; ctx.fillRect(-26, -56, 52, 6); } };
  AC.chute = { back: function () { ctx.fillStyle = "#e8782c"; rr(-34, -100, 68, 80, 10); ctx.fill(); ctx.strokeStyle = "#8a3f10"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#222"; ctx.fillRect(-34, -64, 68, 6); }, rear: function () { ctx.fillStyle = "#e8782c"; rr(-34, -100, 68, 82, 10); ctx.fill(); ctx.strokeStyle = "#8a3f10"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#222"; ctx.fillRect(-34, -64, 68, 6); ctx.fillStyle = "#c9ccd0"; ball(0, -80, 4, "#c9ccd0"); } };
  AC.belt = { front: function () { ctx.fillStyle = "#2a2f36"; ctx.fillRect(-26, -20, 52, 8); ctx.fillStyle = "#c9ccd0"; ctx.fillRect(-5, -20, 10, 8); } };
  AC.tie = { front: function (k) { ctx.fillStyle = tint(k.tie || "#b3262d"); ctx.beginPath(); ctx.moveTo(-5, -96); ctx.lineTo(5, -96); ctx.lineTo(4, -80); ctx.lineTo(8, -50); ctx.lineTo(0, -42); ctx.lineTo(-8, -50); ctx.lineTo(-4, -80); ctx.closePath(); ctx.fill(); } };
  AC.eyepatch = { front: function () {} };

  // ---- hand items ----
  function wood() { return tint("#7a5230"); }
  IT.clipboard = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.2); ctx.fillStyle = "#8a5a2b"; rr(-6, -16, 40, 54, 4); ctx.fill(); ctx.fillStyle = "#fff"; rr(-2, -10, 32, 46, 2); ctx.fill(); ctx.strokeStyle = "#9ab"; ctx.lineWidth = 1.6; for (var i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(2, -2 + i * 7); ctx.lineTo(26, -2 + i * 7); ctx.stroke(); } ctx.fillStyle = "#c9ccd0"; rr(6, -18, 16, 8, 2); ctx.fill(); ctx.restore(); };
  IT.wrench = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.3); ctx.fillStyle = "#9aa5b3"; ctx.strokeStyle = "#4b5663"; ctx.lineWidth = 2; rr(-5, -6, 80, 12, 5); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(80, 0, 15, 0.7, 5.6); ctx.lineTo(90, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
  IT.axe = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.4); ctx.fillStyle = wood(); ctx.fillRect(-30, -4, 130, 8); ctx.fillStyle = "#c9302c"; ctx.beginPath(); ctx.moveTo(78, -6); ctx.lineTo(112, -30); ctx.lineTo(112, 30); ctx.lineTo(78, 6); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#7a1a16"; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); };
  IT.pickaxe = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.4); ctx.fillStyle = wood(); ctx.fillRect(-30, -4, 130, 8); ctx.strokeStyle = "#5a6470"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(78, -42); ctx.quadraticCurveTo(100, 0, 78, 42); ctx.stroke(); ctx.restore(); };
  IT.pan = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.3); ctx.fillStyle = "#3a3a3a"; ctx.fillRect(-14, -5, 54, 10); ctx.beginPath(); ctx.ellipse(66, 0, 32, 26, 0, 0, 6.283); ctx.fill(); ctx.fillStyle = "#555"; ctx.beginPath(); ctx.ellipse(66, 0, 24, 18, 0, 0, 6.283); ctx.fill(); ctx.restore(); };
  IT.briefcase = function (x, y, a) { ctx.save(); ctx.translate(x, y + 24); ctx.rotate(0.05); ctx.fillStyle = "#5a3a20"; rr(-30, 0, 60, 44, 6); ctx.fill(); ctx.strokeStyle = "#2a1a0e"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.strokeStyle = "#2a1a0e"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 11, Math.PI, 0); ctx.stroke(); ctx.fillStyle = "#e8c14a"; ctx.fillRect(-4, 14, 8, 6); ctx.restore(); };
  IT.pitchfork = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.2); ctx.fillStyle = wood(); ctx.fillRect(-50, -3.5, 190, 7); ctx.strokeStyle = "#7d8794"; ctx.lineWidth = 5; ctx.lineCap = "round"; [-16, 0, 16].forEach(function (d) { ctx.beginPath(); ctx.moveTo(140, d); ctx.lineTo(178, d); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(140, -16); ctx.lineTo(140, 16); ctx.stroke(); ctx.restore(); };
  IT.baton = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.3); ctx.fillStyle = "#1c1c1c"; rr(-10, -4.5, 66, 9, 4); ctx.fill(); ctx.restore(); };
  IT.cutlass = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.35); ctx.fillStyle = "#4a2a14"; ctx.fillRect(-12, -4, 22, 8); ctx.fillStyle = "#e2b23d"; ctx.fillRect(8, -12, 6, 24); ctx.fillStyle = "#e6ebf1"; ctx.strokeStyle = "#7d8794"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(14, -5); ctx.quadraticCurveTo(80, -14, 118, 14); ctx.lineTo(112, 2); ctx.quadraticCurveTo(76, 2, 14, 5); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); };
  IT.mic = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2); ctx.fillStyle = "#2a2f36"; rr(-4, -3, 30, 7, 3); ctx.fill(); ball(32, 0, 9, "#555"); ctx.restore(); };
  IT.ball = function (x, y, a) { ctx.save(); ctx.translate(x, y + 10); ball(0, 0, 20, "#fff"); ctx.strokeStyle = "#222"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 20, 0, 6.283); ctx.moveTo(-18, -6); ctx.quadraticCurveTo(0, 6, 18, -6); ctx.stroke(); ctx.restore(); };
  IT.flagpole = function (x, y, a) { ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.1); ctx.fillStyle = "#c9ccd0"; ctx.fillRect(-60, -2.5, 190, 5); ctx.fillStyle = "#e8e8e8"; ctx.fillRect(70, -6, 0, 0); ctx.restore(); };
  IT.sceptre = function (x, y, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.2);
    ctx.fillStyle = "#e8c14a"; ctx.fillRect(-50, -3, 130, 6);
    ball(80, 0, 12, "#e8c14a");
    ball(80, 0, 6, "#d9232e");
    ctx.restore();
  };
  IT.pointer = function (x, y, a) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(a - Math.PI / 2 - 0.2);
    ctx.fillStyle = wood(); ctx.fillRect(-30, -2.5, 150, 5);
    ctx.fillStyle = "#fff"; ctx.fillRect(116, -4, 14, 8);
    ctx.restore();
  };

  // ---- role kinds (variant 2 = alternate skin/hair/colour) ----
  var SK = ["#e3b68e", "#8a5a3a", "#c8946a", "#f2c7a3"], HR = ["#3a2a1c", "#16100d", "#6a4a2a", "#9a9a9a"];
  function R2(name, base) { K[name] = Object.assign({ skin: SK[0], hair: HR[0], style: base.female ? "long" : "short", eye: "#3a2a1a", shoe: "#222", boots: "#222", w: 1 }, base); var b2 = Object.assign({}, K[name], { skin: SK[1], hair: HR[1] }, base.alt || {}); K[name + "2"] = b2; }
  R2("doctor", { suit: "coat", tunic: "#f7f9fb", sleeve: "#f7f9fb", pants: "#3a4a68", acc: ["steth"], item: "clipboard" });
  R2("surgeon", { suit: "scrubs", tunic: "#2aa6a0", sleeve: "#2aa6a0", pants: "#2aa6a0", helmet: "surgcap", helm: "#2aa6a0", glove: "#e8f4f4", shoe: "#e8f4f4", boots: "#e8f4f4", style: "none" });
  R2("nurse", { suit: "scrubs", tunic: "#5aa8e0", sleeve: "#5aa8e0", pants: "#5aa8e0", acc: ["steth"], style: "bob", female: true, w: 0.9, shoe: "#fff", boots: "#fff" });
  R2("scientist", { suit: "coat", tunic: "#f7f9fb", sleeve: "#f7f9fb", pants: "#2a3446", glove: "#9ad0e8", item: "clipboard", hair: "#9a9a9a" });
  R2("firefighter", { suit: "firecoat", tunic: "#d8a420", sleeve: "#d8a420", pants: "#c89a1a", glove: "#3a3a3a", boots: "#222", shoe: "#222", helmet: "fire", helm: "#c9302c", style: "none", item: "axe", w: 1.08 });
  R2("racer", { suit: "racer", tunic: "#e63b2e", sleeve: "#e63b2e", pants: "#e63b2e", trim: "#f2f2f2", glove: "#222", boots: "#f2f2f2", shoe: "#fff", helmet: "racehelm", helm: "#2f7fd0", style: "none" });
  R2("skydiver", { suit: "jumpsuit", tunic: "#2a6ad0", sleeve: "#2a6ad0", pants: "#2a6ad0", trim: "#ffd23a", glove: "#222", boots: "#1c1c1c", shoe: "#1c1c1c", helmet: "skyhelm", helm: "#e8782c", style: "none", acc: ["chute"] });
  R2("scuba", { suit: "wetsuit", tunic: "#1c2430", sleeve: "#1c2430", pants: "#1c2430", trim: "#27c4e8", glove: "#111", boots: "#111", shoe: "#111", fins: "#e0b020", helmet: "mask", acc: ["tank"], style: "short" });
  R2("police", { suit: "cop", tunic: "#2a4a80", sleeve: "#2a4a80", pants: "#1a2a4a", glove: "#222", boots: "#111", shoe: "#111", helmet: "policecap", style: "none", item: "baton", w: 1.04 });
  R2("pilot", { suit: "pilot", tunic: "#1d2b4a", sleeve: "#1d2b4a", pants: "#1d2b4a", helmet: "pilotcap", style: "none", boots: "#111", shoe: "#111" });
  R2("chef", { suit: "apron", tunic: "#ffffff", sleeve: "#ffffff", pants: "#4a4f58", helmet: "toque", style: "none", item: "pan", boots: "#222" });
  R2("mechanic", { suit: "overalls", bib: "#2a5aa0", tunic: "#c0392b", sleeve: "#c0392b", pants: "#2a5aa0", glove: "#444", helmet: "cap", helm: "#2a5aa0", style: "none", item: "wrench" });
  R2("miner", { suit: "vest", vest: "#ff7a1a", tunic: "#5a6a7a", sleeve: "#5a6a7a", pants: "#4a5560", glove: "#4a3a2a", boots: "#3a2a1a", shoe: "#2a1e12", helmet: "headlamp", helm: "#ffcf24", style: "none", item: "pickaxe", w: 1.08 });
  R2("farmer", { suit: "overalls", bib: "#3a6a8a", tunic: "#c8402c", sleeve: "#c8402c", pants: "#3a6a8a", boots: "#4a3a2a", shoe: "#3a2a1a", helmet: "straw", style: "none", item: "pitchfork" });
  R2("athlete", { suit: "jersey", tunic: "#2a6ad0", sleeve: "#2a6ad0", shorts: "#f2f2f2", boots: "#fff", shoe: "#fff", trim: "#fff", helmet: "headband", item: "ball" });
  R2("pirate", { suit: "pirate", tunic: "#e8e0d0", sleeve: "#e8e0d0", pants: "#3a2a2a", boots: "#2a1a10", shoe: "#2a1a10", helmet: "tricorn", style: "none", beard: "#2a1a10", item: "cutlass", w: 1.06 });
  R2("builder", { suit: "vest", vest: "#ffd23a", tunic: "#6a7a8a", sleeve: "#6a7a8a", pants: "#3a4a68", glove: "#c8a050", boots: "#5a4630", helmet: "hardhat", helm: "#ffcf24", style: "none", item: "wrench" });
  R2("tycoon", { suit: "jacket", tunic: "#222a38", sleeve: "#222a38", pants: "#222a38", tie: "#b3262d", boots: "#111", shoe: "#111", item: "briefcase" });
  R2("monk", { suit: "robe", tunic: "#8a5a2c", sleeve: "#8a5a2c", pants: "#8a5a2c", trim: "#d8a73a", style: "none", boots: "#5a3a20" });
  R2("king", { suit: "royal", tunic: "#7a2438", sleeve: "#7a2438", pants: "#3b2f4a", helmet: "crown", helm: "#e8c45a", cape: "#8c1c22", item: "sceptre", w: 1.08 });
  R2("queen", { suit: "royaldress", dress: "#2f5fb5", tunic: "#2f5fb5", sleeve: "#2f5fb5", pants: "#2f5fb5", trim: "#e8c45a", trim2: "#f2e8d8", helmet: "crown", helm: "#e8c45a", cape: "#2f5fb5", female: true, item: "sceptre", w: 0.88 });
  R2("merchant", { suit: "merchant", tunic: "#b5653f", sleeve: "#b5653f", pants: "#3b3f52", helmet: "straw", style: "turban", item: "briefcase", w: 1.02 });
  R2("teacher", { suit: "teacher", tunic: "#7a5a8c", sleeve: "#7a5a8c", pants: "#3a3a44", helmet: "mortarboard", style: "short", item: "pointer", w: 1 });
  R2("student", { suit: "student", tunic: "#3a8f6a", sleeve: "#3a8f6a", pants: "#3a4a6a", helmet: "cap", style: "short", item: "clipboard", w: 0.95 });
  R2("sailor", { suit: "sailor", tunic: "#e8e8f0", sleeve: "#e8e8f0", pants: "#24366b", helmet: "sailorcap", style: "short", item: "flagpole", w: 1 });
  window.ROLES = ["doctor", "surgeon", "nurse", "scientist", "firefighter", "racer", "skydiver", "scuba", "police", "pilot", "chef", "mechanic", "miner", "farmer", "athlete", "pirate", "builder", "tycoon", "monk", "astro", "diver", "soldier", "suit", "knight", "viking", "king", "queen", "merchant", "teacher", "student", "sailor"];
})();
window.ERAS = window.ERAS || {}; window.ERAS.ocean = ["scuba", "scuba2"];
