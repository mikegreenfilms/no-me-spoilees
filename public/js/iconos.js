// Ilustraciones del juego: todas dibujadas por código, caja de 100x100, tinta gruesa y trama de puntos.
export const C = { tinta:'#14123a', azul:'#2a3fe5', tomate:'#f0432e', chicle:'#ff8fcb', mostaza:'#ffb81c', menta:'#12a66a', crema:'#fff6e3', noche:'#1d1a5e', piel:'#ffc9a3' };

function kit(c) {
  const T = C.tinta;
  const k = {
    c, G: 4.6,
    p(d, f, o = {}) { // path con relleno, trama y contorno
      const q = d instanceof Path2D ? d : new Path2D(d);
      if (f) { c.fillStyle = f; c.fill(q); }
      if (o.t) k.trama(q, o.t, o.dir ?? 0);
      if (o.s !== 0) { c.strokeStyle = o.sc || T; c.lineWidth = o.s || k.G; c.lineJoin = c.lineCap = 'round'; c.stroke(q); }
      return q;
    },
    circ(x, y, r, f, o) { const q = new Path2D(); q.arc(x, y, r, 0, 7); return k.p(q, f, o); },
    el(x, y, a, b, f, o = {}) { const q = new Path2D(); q.ellipse(x, y, a, b, o.r || 0, 0, 7); return k.p(q, f, o); },
    rr(x, y, w, h, r, f, o) { const q = new Path2D(); q.roundRect(x, y, w, h, r); return k.p(q, f, o); },
    trama(q, col, dir) { // puntos que crecen hacia un lado (0 der, 1 abajo, 2 izq, 3 arriba)
      c.save(); c.clip(q); c.fillStyle = col; const s = 4.4;
      for (let j = -2; j < 26; j++) for (let i = -2; i < 26; i++) {
        const x = i * s + (j % 2) * s / 2, y = j * s * .87;
        const t = [x, y, 100 - x, 100 - y][dir] / 100, r = Math.max(0, (t - .42) * 4.6);
        if (r > .15) { c.beginPath(); c.arc(x, y, Math.min(r, 2.5), 0, 7); c.fill(); }
      } c.restore();
    },
    l(d, w, col) { c.strokeStyle = col || T; c.lineWidth = w || k.G; c.lineCap = c.lineJoin = 'round'; c.stroke(new Path2D(d)); },
    ojo(x, y, r, dx = .25, dy = 0) { // ojo de caricatura con porción de pastel
      k.el(x, y, r * .82, r, '#fff', { s: 3.4 }); c.fillStyle = T; c.beginPath(); const px = x + dx * r, py = y + dy * r;
      c.moveTo(px, py); c.arc(px, py, r * .56, -.35, 5.2); c.closePath(); c.fill();
    },
    t(s, x, y, z, f, o = {}) { c.save(); c.translate(x, y); c.rotate(o.r || 0); c.font = `${z}px Bowlby One, Impact, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.lineJoin = 'round'; if (o.s !== 0) { c.strokeStyle = o.sc || T; c.lineWidth = o.s || 7; c.strokeText(s, 0, 0); } c.fillStyle = f; c.fillText(s, 0, 0); c.restore(); },
    boom(x, y, r, n, f, o) { let d = ''; for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n, R = i % 2 ? r * .66 : r; d += (i ? 'L' : 'M') + (x + R * Math.cos(a)) + ' ' + (y + R * Math.sin(a)); } return k.p(d + 'Z', f, o); },
    brillo(x, y, r = 5) { c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4, R = i % 2 ? r * .3 : r; c.lineTo(x + R * Math.cos(a), y + R * Math.sin(a)); } c.fill(); },
  };
  return k;
}

export const ICONOS = {
  salida: k => { k.p('M8 38H54V20L92 50L54 80V62H8Z', C.mostaza, { t: C.tomate }); k.ojo(40, 45, 7); k.ojo(54, 45, 7); k.l('M38 57Q48 64 57 56', 3.5); },
  foto: k => { k.rr(6, 22, 88, 56, 6, C.crema); for (let i = 0; i < 6; i++) { k.rr(12 + i * 13.5, 26, 7, 6, 1, C.tinta, { s: 0 }); k.rr(12 + i * 13.5, 68, 7, 6, 1, C.tinta, { s: 0 }); }
    k.circ(31, 50, 18, C.chicle, { t: '#fff', s: 6 }); k.circ(69, 50, 18, C.chicle, { t: '#fff', s: 6 }); k.l('M49 49Q50 45 51 49', 5);
    for (const x of [31, 69]) k.l(`M${x} 50m-2 0a3 3 0 1 1 5 2a6 6 0 1 1 -9 -5a9.500 9.500 0 1 1 5 14`, 3); },
  musica: k => { k.l('M22 34Q22 14 50 14T78 34', 6); k.rr(6, 32, 88, 50, 8, C.tomate, { t: '#a51d2c' }); k.rr(32, 38, 36, 18, 3, C.crema); k.circ(23, 60, 13, C.tinta); k.circ(77, 60, 13, C.tinta); k.circ(23, 60, 6, C.mostaza); k.circ(77, 60, 6, C.mostaza);
    k.l('M40 70Q50 78 60 70', 4); k.ojo(44, 47, 6); k.ojo(57, 47, 6); k.l('M84 22V8L95 5V18', 4); k.circ(81, 23, 4, C.tinta); k.circ(92, 19, 4, C.tinta); },
  doblaje: k => { k.p('M8 44Q24 16 40 28Q50 34 58 28Q74 16 88 44Q74 84 48 84T8 44Z', C.tomate, { t: '#a51d2c', dir: 1 }); k.p('M18 45Q48 32 78 45Q66 70 48 70T18 45Z', C.tinta); k.p('M24 43Q48 34 72 43L68 51Q48 44 28 51Z', '#fff', { s: 2.5 }); k.p('M34 65Q48 52 62 65Q48 72 34 65Z', C.chicle, { s: 2.5 });
    k.c.save(); k.c.translate(80, 70); k.c.rotate(-.7); k.rr(-6, 0, 12, 30, 4, C.azul); k.circ(0, -4, 13, C.crema, { t: C.tinta }); k.c.restore(); },
  oreja: k => { k.p('M34 88Q24 76 28 60Q12 40 26 22Q44 4 66 18Q84 34 68 56Q58 66 58 76Q54 94 34 88Z', C.chicle, { t: C.tomate }); k.l('M38 38Q40 24 54 28Q66 36 56 48Q46 52 48 62'); k.l('M40 50Q48 48 44 62', 4);
    k.l('M82 26Q92 40 84 56', 4.5, C.crema); k.l('M10 30Q2 44 10 60', 4.5, C.crema); k.circ(36, 84, 5, C.mostaza, { s: 3 }); },
  foley: k => { k.boom(64, 32, 30, 9, C.mostaza, { t: C.tomate }); k.t('¡TOC!', 64, 32, 15, '#fff', { r: -.15, s: 5 }); k.p('M10 52H76L70 84Q68 90 60 90H26Q18 90 16 84Z', C.azul, { t: C.tinta }); k.rr(4, 46, 78, 10, 4, C.crema); k.l('M80 60H96', 7); k.ojo(36, 68, 7); k.ojo(52, 68, 7); k.l('M38 79Q44 84 50 79', 3.5); k.l('M30 42L12 12', 6); k.el(10, 10, 7, 10, C.crema, { r: -.5 }); },
  cinco: k => { k.p('M28 92L24 62L8 44Q6 34 16 36L28 46L24 16Q26 6 34 14L42 40L44 8Q50 0 56 8L56 40L66 12Q74 6 78 16L70 46L82 34Q92 32 90 42L74 68L70 92Z', C.crema, { t: C.mostaza }); k.rr(24, 80, 52, 14, 5, C.tomate); k.t('5', 50, 63, 30, C.tomate, { s: 6 }); },
  tia: k => { k.circ(50, 52, 34, C.chicle, { t: '#d24f9a', dir: 1 }); for (const [x, y] of [[20, 26], [38, 13], [62, 13], [80, 26]]) k.rr(x - 11, y - 7, 22, 15, 6, C.menta, { t: C.tinta }); k.circ(36, 50, 12, '#fff', { s: 5 }); k.circ(64, 50, 12, '#fff', { s: 5 }); k.l('M48 50H52'); k.circ(39, 51, 4.5, C.tinta, { s: 0 }); k.circ(61, 51, 4.5, C.tinta, { s: 0 }); k.p('M38 69Q50 66 62 69Q56 82 50 82T38 69Z', C.tomate); k.l('M26 38L42 35M74 38L58 35', 4); },
  emoji: k => { k.circ(32, 36, 25, C.mostaza, { t: C.tomate }); k.l('M20 34Q25 28 30 34M36 34Q41 28 46 34', 4); k.p('M19 42H46Q42 56 32 56T19 42Z', C.tinta, { s: 3 }); k.p('M66 84Q40 66 48 50Q58 40 67 54Q76 40 87 50Q94 66 66 84Z', C.tomate, { t: '#8c1424' }); k.p('M8 90Q10 72 22 74Q32 64 40 76Q50 78 46 90Z', C.crema); k.boom(80, 20, 15, 5, '#fff', { t: C.azul }); },
  mimica: k => { k.circ(50, 46, 30, '#fff', { t: '#bcc4ff' }); k.el(50, 16, 30, 9, C.tinta); k.rr(46, 4, 8, 8, 3, C.tinta); k.l('M38 34V54M62 34V54', 3.5); k.ojo(38, 44, 8, 0, .3); k.ojo(62, 44, 8, 0, .3); k.p('M42 62Q50 70 58 62Q50 60 42 62Z', C.tomate, { s: 3 }); for (const x of [16, 84]) { k.c.save(); k.c.translate(x, 76); k.c.scale(x < 50 ? 1 : -1, 1); k.p('M-8 14L-10 -2L-8 -14Q-4 -18 -2 -12L0 -16Q4 -20 5 -12L8 -13Q12 -14 11 -6L10 14Z', C.crema, { s: 3.6 }); k.c.restore(); } },
  traductor: k => { k.p('M6 14H60V50H32L20 62V50H6Z', C.crema); k.t('HELLO', 33, 32, 12, C.azul, { s: 0 }); k.p('M40 46H94V84H82V96L68 84H40Z', C.tomate, { t: '#8c1424' }); k.t('¿JELOU?', 67, 65, 10.5, '#fff', { s: 0 }); k.p('M74 40L70 26V10H82V26L78 40Z', C.mostaza, { s: 3.6 }); k.circ(64, 14, 3, C.mostaza, { s: 2.5 }); k.circ(90, 20, 4, C.mostaza, { s: 2.5 }); },
  contala: k => { k.circ(50, 50, 42, C.crema, { t: C.mostaza, s: 15 }); k.circ(50, 50, 42, null, { s: 8, sc: C.tomate }); k.t('PELI', 50, 51.500, 26, C.tinta, { s: 0 }); k.l('M22 22L78 78', 10.500); k.l('M20.500 20.500L79.500 79.500', 5.500, C.tomate); },
  infiltrado: k => { k.rr(6, 14, 88, 72, 8, C.crema, { t: C.chicle }); for (const [x, y] of [[29, 36], [71, 36], [29, 66]]) { k.circ(x, y, 13, C.piel); k.l(`M${x - 5} ${y - 2}v1M${x + 5} ${y - 2}v1`, 4.4); k.l(`M${x - 5} ${y + 5}Q${x} ${y + 9} ${x + 5} ${y + 5}`, 3); }
    k.circ(71, 66, 21, C.tomate, { t: '#8c1424', s: 5.5 }); k.circ(64, 62, 6, '#fff', { s: 3.6 }); k.circ(78, 62, 6, '#fff', { s: 3.6 }); k.circ(65, 62, 1.6, C.tinta, { s: 1.5 }); k.circ(77, 62, 1.6, C.tinta, { s: 1.5 }); k.p('M71 70Q63 66 57 74Q65 79 71 74Q77 79 85 74Q79 66 71 70Z', C.tinta, { s: 2 }); },
  quien: k => { k.p('M16 8H84Q94 8 94 18V52Q94 62 84 62H44L26 78V62H16Q6 62 6 52V18Q6 8 16 8Z', C.tomate, { t: '#8c1424' }); k.t('“?”', 50, 36, 29, C.crema, { s: 7 });
    k.rr(40, 70, 56, 24, 4, C.crema); for (const x of [47, 61, 75]) k.rr(x, 76, 11, 12, 2, [C.azul, C.mostaza, C.menta][(x - 47) / 14], { s: 2.6 }); },
  barras: k => { const pila = (x, y, w, l) => { let h = y; for (const [a, f] of l) { k.rr(x, h, w, a, 1, f, { s: 0 }); h += a; } k.rr(x, y, w, h - y, 4, null, { s: 4.6 }); };
    pila(5, 44, 20, [[10, C.menta], [12, C.piel], [16, C.azul], [10, C.tinta]]); pila(75, 38, 20, [[9, C.tinta], [13, C.piel], [19, C.chicle], [13, C.mostaza]]); pila(31, 24, 38, [[34, C.piel], [18, C.tomate], [12, C.crema], [8, C.tinta]]);
    k.p('M24 48Q18 40 25 33Q21 22 32 20Q35 7 48 11Q58 3 67 14Q80 15 77 28Q85 36 77 46Q70 49 67 40Q68 31 58 32Q48 37 40 31Q32 34 34 43Q31 51 24 48Z', C.mostaza, { t: C.tomate }); k.circ(42, 45, 5.500, '#fff', { s: 3.4 }); k.circ(58, 45, 5.500, '#fff', { s: 3.4 }); k.circ(43, 45.500, 1.6, C.tinta, { s: 1.4 }); k.circ(57, 45.500, 1.6, C.tinta, { s: 1.4 }); },
  lavado: k => { k.rr(12, 10, 76, 84, 9, C.crema, { t: '#cfc8e8' }); k.l('M14 32H86', 4); k.rr(19, 16, 24, 9, 3, C.azul, { s: 3 }); k.circ(66, 21, 5, C.mostaza, { s: 3 }); k.circ(79, 21, 4, C.tomate, { s: 3 }); k.circ(50, 63, 27, '#8fd8ff', { s: 6 });
    k.c.save(); k.c.beginPath(); k.c.arc(50, 63, 24, 0, 7); k.c.clip(); k.p('M20 66Q28 58 36 66T52 66T68 66T84 66V100H20Z', '#b9b9c6', { s: 3 }); k.p('M50 66Q56 60 62 66T84 66V100H50Z', C.tomate, { t: C.chicle, s: 3 }); k.c.restore(); k.circ(50, 63, 27, null, { s: 6 }); k.ojo(41, 56, 8); k.ojo(59, 56, 8); k.p('M40 72Q50 69 60 72Q57 82 50 82T40 72Z', C.tinta, { s: 2.5 });
    k.circ(90, 44, 6, C.chicle, { s: 3.4 }); k.circ(95, 28, 4, C.mostaza, { s: 3 }); k.circ(8, 52, 5, '#8fd8ff', { s: 3.2 }); },
  duelo: k => { k.boom(50, 50, 46, 12, C.mostaza, { t: C.tomate }); for (const s of [1, -1]) { k.c.save(); k.c.translate(50, 50); k.c.scale(s, 1); k.c.rotate(-.25); k.p('M-44 8V-12Q-40 -26 -22 -24Q-4 -22 -5 -6Q-4 10 -18 12L-30 14Z', s > 0 ? C.tomate : C.azul, { s: 4 }); k.rr(-50, -10, 12, 24, 3, C.crema, { s: 3.6 }); k.l('M-24 -4Q-14 -6 -14 4', 3.5); k.c.restore(); } k.t('VS', 50, 84, 20, '#fff'); },
  orden: k => { [[14, 64, C.azul, '1999'], [22, 40, C.tomate, '1985'], [10, 16, C.menta, '2014']].forEach(([x, y, f, s]) => { k.rr(x, y, 70, 22, 3, f, { t: C.tinta }); k.rr(x + 10, y + 5, 50, 12, 2, C.crema, { s: 2.5 }); k.t(s, x + 35, y + 11.500, 10, C.tinta, { s: 0 }); }); k.p('M88 90V32H80L91 14L99 32H95V90Z', C.mostaza, { s: 3.5 }); },
  spoiler: k => { k.p('M22 66V46Q24 18 50 18T78 46V66Z', C.tomate, { t: '#8c1424' }); k.rr(12, 66, 76, 18, 6, C.tinta); k.t('!', 50, 44, 34, '#fff', { s: 6 }); k.l('M50 4V10M14 18L20 24M86 18L80 24M2 46H10M90 46H98', 5, C.mostaza); k.rr(24, 71, 52, 8, 3, C.mostaza, { s: 0 }); },
  tanda: k => { k.l('M36 24L24 6M62 24L76 6', 5); k.rr(8, 22, 84, 60, 10, C.menta, { t: C.tinta }); k.rr(16, 30, 54, 44, 8, C.crema); k.t('AVISO', 43, 45, 13, C.tomate, { s: 0 }); k.t('$$$', 43, 62, 14, C.menta, { s: 0 }); k.circ(81, 42, 5, C.mostaza, { s: 3 }); k.circ(81, 58, 5, C.mostaza, { s: 3 }); k.l('M26 82L20 94M74 82L80 94', 6); },
  reboot: k => { k.l('M80 30A36 36 0 1 0 86 58', 17); k.l('M80 30A36 36 0 1 0 86 58', 9, C.chicle); k.p('M66 38L94 40L90 12Z', C.chicle); k.p('M32 48Q32 32 50 32T68 48Q68 58 61 60V68H39V60Q32 58 32 48Z', C.crema, { s: 3.8 }); k.circ(43, 50, 5, C.tinta, { s: 0 }); k.circ(58, 50, 5, C.tinta, { s: 0 }); k.l('M46 62V67M53 62V67', 3); },
  sombrero: k => { k.p('M14 96Q16 70 50 70T86 96Z', C.azul, { t: C.tinta }); k.circ(50, 58, 20, C.piel, { t: C.tomate }); k.rr(26, 8, 48, 38, 5, C.tinta); k.rr(26, 34, 48, 8, 0, C.tomate, { s: 0 }); k.rr(8, 42, 84, 10, 5, C.tinta); k.brillo(36, 18, 6); },
  prenda: k => { k.p('M8 14Q30 24 54 12Q58 60 32 68Q6 60 8 14Z', C.crema, { t: C.chicle }); k.l('M18 32Q24 27 29 33M37 31Q42 26 47 30', 4); k.p('M18 44Q32 50 46 42Q42 58 32 58T18 44Z', C.tomate, { s: 3 }); k.p('M44 40Q68 50 92 38Q96 84 70 94Q46 86 44 40Z', C.azul, { t: C.tinta }); k.l('M54 60Q59 64 64 59M74 59Q79 63 84 58', 4, '#fff'); k.l('M58 80Q70 68 81 78', 5, '#fff'); },
  critico: k => { k.circ(46, 46, 32, C.piel, { t: C.tomate }); k.l('M24 32L40 38M68 30L54 38', 6); k.ojo(34, 46, 7, 0, .4); k.circ(60, 46, 12, '#fff', { s: 4.5 }); k.circ(60, 48, 4, C.tinta, { s: 0 }); k.l('M70 53Q76 66 72 78', 3); k.l('M34 68Q46 58 58 68', 5); k.p('M66 70H88V86H80L76 98Q68 98 70 86H62Q58 78 66 70Z', C.crema, { s: 4 }); },
  pop: k => { for (const [x, y, r] of [[24, 34, 13], [42, 24, 14], [62, 24, 14], [78, 34, 12], [52, 36, 14]]) k.circ(x, y, r, C.crema, { t: C.mostaza, s: 4 }); k.p('M14 40H86L76 92H24Z', '#fff'); for (const [a, b] of [[14, 28], [43, 57], [72, 86]]) k.p(`M${a} 40H${b}L${50 + (b - 50) * .72} 92H${50 + (a - 50) * .72}Z`, C.tomate, { s: 0 }); k.p('M14 40H86L76 92H24Z', null); k.ojo(42, 60, 8); k.ojo(59, 60, 8); k.p('M41 73Q50 78 59 73Q56 84 50 84T41 73Z', C.tinta, { s: 2.5 }); },
  alfombra: k => { k.p('M36 14H64L92 92H8Z', C.tomate, { t: '#8c1424' }); k.l('M42 18L22 88M58 18L78 88', 3, C.mostaza); for (const x of [14, 86]) { k.l(`M${x} 74V32`, 7); k.l(`M${x} 74V32`, 3, C.mostaza); k.circ(x, 28, 7, C.mostaza); } k.boom(50, 50, 17, 5, '#fff', { t: C.mostaza }); },
  doble: k => { for (const [r, f, y] of [[-.25, C.azul, 38], [.18, C.mostaza, 62]]) { k.c.save(); k.c.translate(50, y); k.c.rotate(r); k.p('M-42 -17H42V-6A6 6 0 0 0 42 6V17H-42V6A6 6 0 0 0 -42 -6Z', f, { s: 4.6 }); k.l('M22 -13V13', 3); k.t(f === C.azul ? 'SALA 1' : 'SALA 2', -9, 1, 14, f === C.azul ? '#fff' : C.tinta, { s: 0 }); k.c.restore(); } },
  riesgo: k => { k.p('M50 2Q58 20 72 26Q90 44 84 66Q80 92 50 94Q20 92 16 66Q14 48 28 34Q30 44 38 42Q36 20 50 2Z', C.tomate, { t: C.mostaza, dir: 1 }); k.rr(30, 42, 40, 40, 8, C.crema); for (const [x, y] of [[40, 52], [60, 52], [50, 62], [40, 72], [60, 72]]) k.circ(x, y, 3.6, C.tinta, { s: 0 }); },
  colado: k => { k.p('M20 96Q18 56 50 52Q82 56 80 96Z', C.mostaza, { t: '#a85c00' }); k.p('M50 56V96', null); k.circ(50, 38, 21, C.piel); k.p('M14 30Q50 40 86 30Q74 22 70 20Q68 4 50 4T30 20Q26 22 14 30Z', C.tinta); k.rr(28, 32, 44, 13, 6, C.tinta); k.circ(40, 38, 4.5, '#fff', { s: 0 }); k.circ(60, 38, 4.5, '#fff', { s: 0 }); k.l('M42 50Q50 46 58 50', 3.5); k.circ(38, 74, 3, C.tinta, { s: 0 }); k.circ(62, 74, 3, C.tinta, { s: 0 }); },
};

export function icono(ctx, id, x, y, tam, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(tam / 100, tam / 100); ctx.translate(-50, -50);
  ICONOS[id]?.(kit(ctx)); ctx.restore();
}
export function iconoCanvas(id, px = 256) { const c = document.createElement('canvas'); c.width = c.height = px; icono(c.getContext('2d'), id, px / 2, px / 2, px * .94); return c; }
export { kit };
