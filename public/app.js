/* app.js – Instrumenten. Lyssna och hitta instrument, musik åk 1–3. */
(function () {
  'use strict';

  const D = window.INST;
  const $ = function (s) { return document.querySelector(s); };

  const S = { niva: 1, i: 0, ljud: true, fas: 'start', klara: {}, stjarnor: {}, forsok: 0, maxNiva: 1, uppg: null, ordning: [] };
  let timer = null;

  /* ---------- Kotten ---------- */
  function kotten(uttryck) {
    const mun = {
      glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
      hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
      nyfiken: 'M46 64 a10 10 0 0 0 20 0'
    }[uttryck] || 'M40 62 q20 16 40 0';
    const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
    return '<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">' +
      '<ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>' +
      '<ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>' +
      '<path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>' +
      '<path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>' +
      '<circle cx="60" cy="86" r="20" fill="#8A5A33"/>' +
      '<circle cx="60" cy="84" r="16" fill="#A97245"/>' +
      '<g transform="' + blick + '">' +
      '<circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>' +
      '<circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>' +
      '</g>' +
      '<circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>' +
      '<path d="' + mun + '" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '</svg>';
  }

  /* ---------- bilder, allt ritat i kod ---------- */
  const MORK = '#3A3630', TRÄ = '#C08A4E', LJUS = '#E4C08A', MÄSSING = '#D9A94A', VIT = '#FBF7EF';
  const BLÅ = '#3D5A80', RÖD = '#C0574A', GRÖN = '#4A7C59', GUL = '#E8B94A', LILA = '#7A5C9E';

  function svg(inre) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + inre + '</svg>';
  }
  function skugga(y) { return '<rect x="8" y="' + y + '" width="84" height="6" rx="3" fill="#D8CDB4"/>'; }

  const BILD = {
    trumma: function () {
      return svg(skugga(88) +
        '<rect x="22" y="40" width="56" height="42" rx="6" fill="' + RÖD + '"/>' +
        '<ellipse cx="50" cy="40" rx="28" ry="9" fill="#E8A08F"/>' +
        '<ellipse cx="50" cy="40" rx="28" ry="9" fill="none" stroke="' + MORK + '" stroke-width="2"/>' +
        '<path d="M28 58 l10 14 M72 58 l-10 14" stroke="' + VIT + '" stroke-width="3"/>' +
        '<path d="M34 20 l26 34" stroke="' + TRÄ + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M66 20 l-26 34" stroke="' + TRÄ + '" stroke-width="5" stroke-linecap="round"/>' +
        '<circle cx="33" cy="18" r="5" fill="' + MORK + '"/><circle cx="67" cy="18" r="5" fill="' + MORK + '"/>');
    },
    piano: function () {
      let svart = '';
      [18, 30, 54, 66, 78].forEach(function (x) {
        svart += '<rect x="' + x + '" y="52" width="7" height="18" rx="1.5" fill="' + MORK + '"/>';
      });
      return svg(skugga(88) +
        '<rect x="10" y="34" width="80" height="50" rx="6" fill="' + BLÅ + '"/>' +
        '<rect x="10" y="34" width="80" height="10" rx="4" fill="#2C4463"/>' +
        '<rect x="16" y="50" width="68" height="28" rx="3" fill="' + VIT + '"/>' +
        svart +
        '<path d="M24 52 v26 M42 52 v26 M60 52 v26 M78 52 v26" stroke="#C9C3B4" stroke-width="1.5"/>' +
        '<rect x="20" y="24" width="60" height="8" rx="3" fill="#2C4463"/>');
    },
    flojt: function () {
      let hal = '';
      [34, 44, 54, 64, 72].forEach(function (x) {
        hal += '<circle cx="' + x + '" cy="50" r="3.4" fill="#8C6A3C"/>';
      });
      return svg(
        '<rect x="8" y="42" width="84" height="16" rx="8" fill="' + LJUS + '" stroke="#B08A54" stroke-width="2"/>' +
        '<rect x="8" y="42" width="18" height="16" rx="8" fill="' + TRÄ + '"/>' +
        hal +
        '<rect x="76" y="44" width="12" height="12" rx="6" fill="' + TRÄ + '" opacity=".55"/>' +
        '<path d="M22 34 q10 -8 22 -6" stroke="#D9CBB0" stroke-width="3" fill="none" stroke-linecap="round"/>');
    },
    gitarr: function () {
      return svg(
        '<path d="M62 30 l10 -10" stroke="' + MORK + '" stroke-width="4"/>' +
        '<rect x="64" y="12" width="12" height="14" rx="3" fill="#6B4A2F" transform="rotate(45 70 19)"/>' +
        '<path d="M58 36 L42 52" stroke="#6B4A2F" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M20 62 a18 18 0 1 0 36 0 a18 18 0 1 0 -36 0" fill="' + TRÄ + '" stroke="#8C6A3C" stroke-width="2"/>' +
        '<path d="M30 50 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0" fill="' + TRÄ + '" stroke="#8C6A3C" stroke-width="2"/>' +
        '<circle cx="40" cy="62" r="7" fill="#4A3728"/>' +
        '<path d="M40 55 v-16 M46 57 l4 -14 M34 57 l-4 -14" stroke="' + VIT + '" stroke-width="1.4" opacity=".8"/>' +
        '<rect x="24" y="76" width="34" height="7" rx="3" fill="#6B4A2F"/>');
    },
    xylofon: function () {
      const färger = [RÖD, '#E08A3C', GUL, GRÖN, BLÅ];
      let bar = '';
      färger.forEach(function (c, i) {
        const x = 14 + i * 15;
        bar += '<rect x="' + x + '" y="' + (38 + i * 2) + '" width="13" height="26" rx="3" fill="' + c + '" stroke="#2C2A26" stroke-width="1.2"/>';
      });
      return svg(skugga(88) +
        '<rect x="10" y="34" width="80" height="6" rx="3" fill="' + TRÄ + '"/>' +
        '<rect x="10" y="64" width="80" height="6" rx="3" fill="' + TRÄ + '"/>' +
        bar +
        '<path d="M70 20 l-22 26" stroke="' + MORK + '" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="71" cy="18" r="5" fill="' + RÖD + '"/>');
    },
    violin: function () {
      return svg(
        '<path d="M62 20 l12 -8" stroke="#6B4A2F" stroke-width="6" stroke-linecap="round"/>' +
        '<rect x="60" y="18" width="12" height="20" rx="3" fill="#6B4A2F" transform="rotate(28 66 28)"/>' +
        '<path d="M54 40 q-10 4 -14 14 q-4 10 4 14 q6 3 6 10 q0 8 -8 10 q-10 3 -14 -6 q-4 -9 2 -18 q5 -8 14 -10 q8 -2 10 -14z" fill="' + TRÄ + '" stroke="#8C6A3C" stroke-width="2"/>' +
        '<path d="M40 56 q4 8 0 14" stroke="' + MORK + '" stroke-width="2" fill="none"/>' +
        '<path d="M30 58 q4 8 0 14" stroke="' + MORK + '" stroke-width="2" fill="none"/>' +
        '<path d="M22 30 l52 56" stroke="' + MORK + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="60" cy="46" r="3" fill="' + MORK + '"/>');
    },
    trumpet: function () {
      return svg(
        '<path d="M18 40 h44 v20 h-44 z" fill="' + MÄSSING + '" stroke="#A87B22" stroke-width="2"/>' +
        '<path d="M62 34 q22 -6 26 16 q-4 22 -26 16 z" fill="' + MÄSSING + '" stroke="#A87B22" stroke-width="2"/>' +
        '<ellipse cx="88" cy="50" rx="6" ry="18" fill="#F0D48A" stroke="#A87B22" stroke-width="2"/>' +
        '<rect x="30" y="28" width="7" height="14" rx="2" fill="#B98C2E"/>' +
        '<rect x="42" y="28" width="7" height="14" rx="2" fill="#B98C2E"/>' +
        '<rect x="54" y="28" width="7" height="14" rx="2" fill="#B98C2E"/>' +
        '<circle cx="33.5" cy="26" r="4" fill="' + VIT + '"/><circle cx="45.5" cy="26" r="4" fill="' + VIT + '"/><circle cx="57.5" cy="26" r="4" fill="' + VIT + '"/>' +
        '<rect x="14" y="44" width="8" height="12" rx="3" fill="#A87B22"/>');
    },
    harpa: function () {
      let str = '';
      for (let i = 0; i < 8; i++) str += '<path d="M' + (26 + i * 6) + ' ' + (22 + i * 2) + ' v' + (52 - i * 5) + '" stroke="' + VIT + '" stroke-width="1.6"/>';
      return svg(skugga(88) +
        '<path d="M20 84 L20 20 q0 -8 8 -4 L82 80" fill="none" stroke="' + TRÄ + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M22 22 L80 80" stroke="' + TRÄ + '" stroke-width="4"/>' +
        str +
        '<rect x="14" y="76" width="18" height="12" rx="3" fill="#8C6A3C"/>');
    },
    saxofon: function () {
      return svg(
        '<path d="M58 16 q10 2 8 14 l-6 26 q-4 18 -22 18 q-14 0 -14 -12" fill="none" stroke="' + MÄSSING + '" stroke-width="11" stroke-linecap="round"/>' +
        '<path d="M24 62 q0 16 14 16 q10 0 14 -8" fill="none" stroke="' + MÄSSING + '" stroke-width="13" stroke-linecap="round"/>' +
        '<ellipse cx="26" cy="74" rx="13" ry="9" fill="#F0D48A" stroke="#A87B22" stroke-width="2" transform="rotate(-25 26 74)"/>' +
        '<circle cx="56" cy="30" r="4" fill="' + VIT + '"/><circle cx="53" cy="42" r="4" fill="' + VIT + '"/>' +
        '<circle cx="50" cy="54" r="4" fill="' + VIT + '"/><circle cx="44" cy="64" r="4" fill="' + VIT + '"/>' +
        '<rect x="56" y="12" width="12" height="8" rx="3" fill="' + MORK + '"/>');
    },
    dragspel: function () {
      let bälg = '';
      for (let i = 0; i < 6; i++) bälg += '<path d="M' + (36 + i * 5) + ' 26 l5 48" stroke="#B9A98C" stroke-width="2"/>';
      return svg(skugga(88) +
        '<rect x="12" y="24" width="26" height="52" rx="4" fill="' + RÖD + '" stroke="#8E3B31" stroke-width="2"/>' +
        '<rect x="62" y="24" width="26" height="52" rx="4" fill="' + RÖD + '" stroke="#8E3B31" stroke-width="2"/>' +
        '<rect x="36" y="24" width="28" height="52" fill="' + LJUS + '" stroke="#B08A54" stroke-width="2"/>' +
        bälg +
        '<circle cx="19" cy="36" r="3" fill="' + VIT + '"/><circle cx="29" cy="36" r="3" fill="' + VIT + '"/>' +
        '<circle cx="19" cy="48" r="3" fill="' + VIT + '"/><circle cx="29" cy="48" r="3" fill="' + VIT + '"/>' +
        '<circle cx="19" cy="60" r="3" fill="' + VIT + '"/><circle cx="29" cy="60" r="3" fill="' + VIT + '"/>' +
        '<rect x="66" y="36" width="18" height="7" rx="2" fill="' + VIT + '"/>' +
        '<rect x="66" y="48" width="18" height="7" rx="2" fill="' + VIT + '"/>' +
        '<rect x="66" y="60" width="18" height="7" rx="2" fill="' + VIT + '"/>');
    },
    fagel: function () {
      return svg(
        '<path d="M14 84 q18 -10 40 -6 q22 4 34 -4" stroke="' + TRÄ + '" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="46" cy="56" rx="24" ry="18" fill="' + BLÅ + '"/>' +
        '<circle cx="66" cy="38" r="13" fill="' + BLÅ + '"/>' +
        '<path d="M78 36 l12 4 l-12 4z" fill="' + GUL + '"/>' +
        '<circle cx="69" cy="35" r="3" fill="' + MORK + '"/>' +
        '<path d="M30 54 q14 -10 26 0 q-14 12 -26 0z" fill="#2C4463"/>' +
        '<path d="M42 74 l-4 10 M54 74 l4 10" stroke="' + GUL + '" stroke-width="3" stroke-linecap="round"/>');
    },
    bjorn: function () {
      return svg(
        '<circle cx="26" cy="30" r="11" fill="#6B4A2F"/><circle cx="74" cy="30" r="11" fill="#6B4A2F"/>' +
        '<circle cx="26" cy="30" r="5" fill="#A97245"/><circle cx="74" cy="30" r="5" fill="#A97245"/>' +
        '<circle cx="50" cy="56" r="30" fill="#6B4A2F"/>' +
        '<ellipse cx="50" cy="66" rx="18" ry="14" fill="#A97245"/>' +
        '<circle cx="41" cy="50" r="4" fill="' + MORK + '"/><circle cx="59" cy="50" r="4" fill="' + MORK + '"/>' +
        '<ellipse cx="50" cy="60" rx="6" ry="4.5" fill="' + MORK + '"/>' +
        '<path d="M50 64 v4 M44 70 q6 5 12 0" stroke="' + MORK + '" stroke-width="2" fill="none" stroke-linecap="round"/>');
    },
    hare: function () {
      return svg(
        '<ellipse cx="38" cy="26" rx="8" ry="20" fill="' + LJUS + '" stroke="#C9A16A" stroke-width="2" transform="rotate(-10 38 26)"/>' +
        '<ellipse cx="60" cy="26" rx="8" ry="20" fill="' + LJUS + '" stroke="#C9A16A" stroke-width="2" transform="rotate(10 60 26)"/>' +
        '<circle cx="50" cy="64" r="24" fill="' + LJUS + '" stroke="#C9A16A" stroke-width="2"/>' +
        '<circle cx="41" cy="60" r="4" fill="' + MORK + '"/><circle cx="59" cy="60" r="4" fill="' + MORK + '"/>' +
        '<ellipse cx="50" cy="70" rx="5" ry="4" fill="#E8A0A0"/>' +
        '<path d="M50 74 v3 M45 79 q5 4 10 0" stroke="' + MORK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M26 68 h-10 M26 74 h-10 M74 68 h10 M74 74 h10" stroke="#C9A16A" stroke-width="2"/>');
    },
    snigel: function () {
      return svg(
        '<path d="M12 80 q22 -14 46 -8 q22 6 30 -2" stroke="' + GRÖN + '" stroke-width="12" fill="none" stroke-linecap="round"/>' +
        '<circle cx="52" cy="50" r="26" fill="#C9A16A"/>' +
        '<path d="M52 50 m0 -20 a20 20 0 1 1 -14 34 a14 14 0 1 1 22 -20 a8 8 0 1 1 -10 8" fill="none" stroke="#8C6A3C" stroke-width="4"/>' +
        '<path d="M78 40 v-10 M84 42 v-10" stroke="' + GRÖN + '" stroke-width="3" stroke-linecap="round"/>' +
        '<circle cx="78" cy="28" r="3" fill="' + MORK + '"/><circle cx="84" cy="30" r="3" fill="' + MORK + '"/>');
    },
    lejon: function () {
      let man = '';
      for (let i = 0; i < 12; i++) {
        const a = i * Math.PI / 6;
        man += '<circle cx="' + (50 + Math.cos(a) * 28).toFixed(1) + '" cy="' + (50 + Math.sin(a) * 28).toFixed(1) + '" r="11" fill="#C9803A"/>';
      }
      return svg(man +
        '<circle cx="50" cy="50" r="26" fill="' + GUL + '"/>' +
        '<circle cx="41" cy="46" r="4" fill="' + MORK + '"/><circle cx="59" cy="46" r="4" fill="' + MORK + '"/>' +
        '<ellipse cx="50" cy="60" rx="10" ry="8" fill="#F0D48A"/>' +
        '<path d="M50 56 l-5 5 h10z" fill="' + MORK + '"/>' +
        '<path d="M50 61 v3 M44 66 q6 5 12 0" stroke="' + MORK + '" stroke-width="2" fill="none" stroke-linecap="round"/>');
    },
    mus: function () {
      return svg(
        '<circle cx="28" cy="34" r="14" fill="#B9A98C"/><circle cx="72" cy="34" r="14" fill="#B9A98C"/>' +
        '<circle cx="28" cy="34" r="8" fill="#E0C9B0"/><circle cx="72" cy="34" r="8" fill="#E0C9B0"/>' +
        '<ellipse cx="50" cy="58" rx="26" ry="22" fill="#B9A98C"/>' +
        '<circle cx="41" cy="54" r="3.5" fill="' + MORK + '"/><circle cx="59" cy="54" r="3.5" fill="' + MORK + '"/>' +
        '<circle cx="50" cy="64" r="4" fill="#8C6A3C"/>' +
        '<path d="M50 68 v3 M45 73 q5 3 10 0" stroke="' + MORK + '" stroke-width="2" fill="none" stroke-linecap="round"/>' +
        '<path d="M50 66 h-14 M50 66 h14" stroke="' + MORK + '" stroke-width="1.6"/>' +
        '<path d="M76 62 q16 6 6 18" stroke="#B9A98C" stroke-width="3" fill="none" stroke-linecap="round"/>');
    }
  };

  function ritaBild(nyckel) {
    const f = BILD[nyckel];
    return f ? f() : svg('<rect x="10" y="10" width="80" height="80" rx="10" fill="#eee"/>');
  }

  /* ---------- ljud: instrument gjorda med WebAudio ---------- */
  let AC = null, BRUS = null;
  function ac() {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume();
    return AC;
  }
  function brusBuffer(c) {
    if (BRUS) return BRUS;
    const n = Math.floor(c.sampleRate * 0.5);
    BRUS = c.createBuffer(1, n, c.sampleRate);
    const d = BRUS.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return BRUS;
  }
  function ton(t, frek, dur, typ, gain, glide, filt) {
    const c = ac();
    const o = c.createOscillator(), g = c.createGain();
    o.type = typ || 'sine';
    o.frequency.setValueAtTime(frek, t);
    if (glide) o.frequency.exponentialRampToValueAtTime(glide, t + dur);
    let nod = o;
    if (filt) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass'; f.frequency.value = filt;
      o.connect(f); nod = f;
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur / 3));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    nod.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function knäpp(t, frek, dur, typ, gain, filt) {
    const c = ac();
    const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = typ || 'triangle'; o.frequency.value = frek;
    f.type = 'lowpass'; f.frequency.value = filt || 2600;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.03);
  }
  function blås(t, frek, dur, typ, gain, vib, filt) {
    const c = ac();
    const o = c.createOscillator(), g = c.createGain(), f = c.createBiquadFilter();
    o.type = typ || 'sine'; o.frequency.value = frek;
    f.type = 'lowpass'; f.frequency.value = filt || 2400;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.06);
    g.gain.setValueAtTime(gain, t + dur * 0.8);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f); f.connect(g); g.connect(c.destination);
    if (vib) {
      const l = c.createOscillator(), lg = c.createGain();
      l.frequency.value = vib; lg.gain.value = frek * 0.012;
      l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur + 0.05);
    }
    o.start(t); o.stop(t + dur + 0.05);
  }
  function slag(t, dur, gain, cut) {
    const c = ac();
    const s = c.createBufferSource(), g = c.createGain(), f = c.createBiquadFilter();
    s.buffer = brusBuffer(c);
    f.type = 'lowpass'; f.frequency.value = cut || 900;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(c.destination);
    s.start(t); s.stop(t + dur + 0.02);
  }

  const LJUD = {
    trumma: function (t) {
      [0, 0.22, 0.44].forEach(function (d) {
        slag(t + d, 0.13, 0.5, 700); ton(t + d, 95, 0.24, 'sine', 0.35, 48);
      });
    },
    piano: function (t) {
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        knäpp(t + i * 0.2, f, 1.0, 'triangle', 0.22);
        knäpp(t + i * 0.2, f * 2, 0.55, 'sine', 0.06);
      });
    },
    flojt: function (t) {
      [783.99, 880, 987.77].forEach(function (f, i) {
        blås(t + i * 0.42, f, 0.38, 'sine', 0.2, 5.5, 3000);
        slag(t + i * 0.42, 0.06, 0.05, 2600);
      });
    },
    gitarr: function (t) {
      [196, 246.94, 293.66, 392, 493.88].forEach(function (f, i) {
        knäpp(t + i * 0.05, f, 1.1, 'sawtooth', 0.11, 1700);
      });
    },
    xylofon: function (t) {
      [1046.5, 1318.5, 1568, 2093].forEach(function (f, i) {
        knäpp(t + i * 0.16, f, 0.42, 'sine', 0.24, 6000);
        knäpp(t + i * 0.16, f * 2.9, 0.16, 'sine', 0.05);
      });
    },
    violin: function (t) {
      blås(t, 659.25, 1.3, 'sawtooth', 0.12, 5.8, 2200);
      blås(t + 0.7, 783.99, 0.7, 'sawtooth', 0.1, 5.8, 2200);
    },
    trumpet: function (t) {
      blås(t, 523.25, 0.42, 'sawtooth', 0.16, 0, 3000);
      blås(t + 0.46, 659.25, 0.7, 'sawtooth', 0.16, 0, 3000);
    },
    harpa: function (t) {
      [523.25, 659.25, 783.99, 987.77, 1174.7, 1318.5].forEach(function (f, i) {
        knäpp(t + i * 0.1, f, 0.8, 'sine', 0.2, 5000);
        knäpp(t + i * 0.1, f * 2, 0.4, 'triangle', 0.04);
      });
    },
    saxofon: function (t) {
      blås(t, 233.08, 1.2, 'sawtooth', 0.13, 5.2, 1500);
      blås(t + 0.6, 277.18, 0.6, 'sawtooth', 0.11, 5.2, 1500);
    },
    dragspel: function (t) {
      [261.63, 329.63, 392].forEach(function (f) {
        [-7, 7].forEach(function (cent) {
          const c = ac();
          const o = c.createOscillator(), g = c.createGain();
          o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cent;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.055, t + 0.05);
          g.gain.setValueAtTime(0.055, t + 1.0);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
          o.connect(g); g.connect(c.destination);
          o.start(t); o.stop(t + 1.35);
        });
      });
    },
    /* byggstenar */
    fagel: function (t) {
      [0, 0.16, 0.32].forEach(function (d) { ton(t + d, 1500, 0.1, 'sine', 0.16, 2100); });
    },
    bjorn: function (t) {
      ton(t, 110, 1.0, 'sine', 0.3);
      ton(t, 165, 0.9, 'sine', 0.1);
    },
    hare: function (t) {
      for (let i = 0; i < 8; i++) slag(t + i * 0.155, 0.05, 0.4, 2600);
    },
    snigel: function (t) {
      for (let i = 0; i < 3; i++) slag(t + i * 0.75, 0.09, 0.4, 1400);
    },
    lejon: function (t) {
      ton(t, 98, 1.1, 'sawtooth', 0.22, null, 700);
      ton(t, 147, 1.1, 'sawtooth', 0.14, null, 700);
      slag(t, 0.5, 0.16, 500);
    },
    mus: function (t) {
      [0, 0.13, 0.26].forEach(function (d) { ton(t + d, 1400, 0.08, 'sine', 0.045); });
    }
  };

  function spela(nyckel) {
    if (!S.ljud) return;
    try { LJUD[nyckel](ac().currentTime + 0.06); } catch (e) { console.warn('kunde inte spela', nyckel, e); }
  }
  function pip(frek, dur, typ) {
    if (!S.ljud) return;
    try { ton(ac().currentTime + 0.02, frek, dur, typ || 'sine', 0.12); } catch (e) {}
  }
  function speak(t) {
    if (!S.ljud || !t) return;
    if (window.__rost) { window.__rost(t); } else { console.warn('saknar mp3:', t); }
  }
  function rapp(h, v) {
    try { if (window.skolappar && window.skolappar.event) window.skolappar.event(h, v); } catch (e) {}
  }

  /* ---------- HUD ---------- */
  function uppdateraHud() {
    $('#nivaKnapp').textContent = 'Nivå ' + S.niva;
    $('#stjarnTal').textContent = Object.keys(S.stjarnor).length;
  }
  function setKotte(uttryck, text) {
    $('#kotteRuta').innerHTML = kotten(uttryck);
    if (text !== undefined) $('#fbText').textContent = text;
  }

  /* ---------- en uppgift ---------- */
  let varv = 0; /* räknas upp för varje ny uppgift, så att en gammal klocka inte går vidare */
  function visa() {
    const t = S.uppg;
    varv += 1;
    S.forsok = 0;
    S.fas = 'fraga';
    $('#fraga').textContent = t.fraga;
    const rad = $('#kortRad');
    rad.innerHTML = '';
    rad.dataset.antal = t.kort.length;
    t.kort.forEach(function (k) {
      const b = document.createElement('button');
      b.className = 'kort';
      b.dataset.rit = k.rit;
      b.setAttribute('aria-label', k.ord);
      b.innerHTML = '<span class="bild">' + ritaBild(k.rit) + '</span>';
      b.addEventListener('click', function () { svara(b, k.rit); });
      rad.appendChild(b);
    });
    setKotte('nyfiken', '');
    uppdateraHud();
    speak(t.talaFraga);
    setTimeout(function () { if (S.fas === 'fraga') spela(t.ljud); }, 1500);
  }

  function svara(knapp, rit) {
    if (S.fas !== 'fraga') return;
    if (rit === S.uppg.ratt) { knapp.classList.add('ratt'); ratt(); }
    else { knapp.classList.add('fel'); knapp.disabled = true; fel(); }
  }

  function ratt() {
    const nyckel = S.niva + ':' + S.i;
    S.klara[nyckel] = true;
    if (S.forsok === 0) S.stjarnor[nyckel] = true;
    S.fas = 'klar';
    pip(660, 0.12, 'sine');
    setTimeout(function () { pip(880, 0.16, 'sine'); }, 110);
    setKotte('firar', S.uppg.rattText);
    uppdateraHud();
    speak(S.uppg.rattText);
    /* vidare först när rösten har läst klart (minst 2,6 s) */
    const mitt = varv;
    timer = setTimeout(function () {
      window.__rostNar(function () { if (S.fas === 'klar' && varv === mitt) nasta(); });
    }, 2600);
  }

  function fel() {
    S.forsok += 1;
    const t = S.uppg;
    pip(240, 0.18, 'sawtooth');
    if (S.forsok === 1) {
      setKotte('nyfiken', D.FEL1);
      speak(D.FEL1);
      setTimeout(function () { if (S.fas === 'fraga') spela(t.ljud); }, 1200);
    } else {
      setKotte('tanker', t.hint);
      speak(t.hint);
      rapp('hint');
      const rattKort = Array.prototype.find.call($('#kortRad').children, function (b) { return b.dataset.rit === t.ratt; });
      if (rattKort) rattKort.classList.add('puls');
    }
  }

  function nasta() {
    clearTimeout(timer);
    S.i += 1;
    if (S.i >= 5) {
      if (S.niva >= 3) { slut(); return; }
      startaNiva(S.niva + 1);
      return;
    }
    S.uppg = D.rundor[S.ordning[S.i]];
    visa();
  }

  function startaNiva(n) {
    clearTimeout(timer);
    S.niva = n;
    if (n > S.maxNiva) S.maxNiva = n;
    S.ordning = D.rundor.map(function (r, idx) { return idx; }).filter(function (idx) { return D.rundor[idx].niva === n; });
    S.i = 0;
    S.uppg = D.rundor[S.ordning[0]];
    $('#spel').hidden = false;
    $('#startskarm').hidden = true;
    $('#ruta').hidden = true;
    rapp('level', n);
    rapp('round_start');
    setKotte('hejar', '');
    visa();
    setTimeout(function () { speak(D.nivaer[n - 1].tala); }, 700);
  }

  function slut() {
    S.fas = 'slut';
    const antal = Object.keys(S.stjarnor).length;
    $('#rutaKotte').innerHTML = kotten('firar');
    $('#rutaText').textContent = 'Du samlade ' + antal + ' av 15 stjärnor.';
    $('#ruta').hidden = false;
    pip(660, 0.12); setTimeout(function () { pip(880, 0.12); }, 120);
    setTimeout(function () { pip(1040, 0.2); }, 250);
    speak(D.SLUT);
    rapp('round_done', Math.round(antal / 15 * 100));
  }

  function start() {
    S.klara = {}; S.stjarnor = {}; S.maxNiva = 1;
    startaNiva(1);
  }

  $('#startkotte').innerHTML = kotten('glad');
  $('#spela').addEventListener('click', function () { ac(); start(); });
  $('#spelaIgen').addEventListener('click', function () { ac(); start(); });

  $('#horIgen').addEventListener('click', function () {
    if (S.fas === 'fraga' || S.fas === 'start') { if (S.uppg) spela(S.uppg.ljud); }
  });

  $('#ljudknapp').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) rapp('sound_off');
  });

  $('#nivaKnapp').addEventListener('click', function () {
    const n = S.niva >= S.maxNiva ? 1 : S.niva + 1;
    startaNiva(n);
  });

  /* testkrok */
  window.__INST_test = { S: S, visa: visa, nasta: nasta, svara: svara, startaNiva: startaNiva, slut: slut, spela: spela, BILD: Object.keys(BILD), D: D };
})();
