/* data.js – Instrumenten. 15 uppgifter i tre nivåer, Musik åk 1–3. */
window.INST = (function () {
  'use strict';

  const K = {
    trumma: { rit: 'trumma', ord: 'trumma' },
    piano: { rit: 'piano', ord: 'piano' },
    flojt: { rit: 'flojt', ord: 'flöjt' },
    gitarr: { rit: 'gitarr', ord: 'gitarr' },
    xylofon: { rit: 'xylofon', ord: 'xylofon' },
    violin: { rit: 'violin', ord: 'violin' },
    trumpet: { rit: 'trumpet', ord: 'trumpet' },
    harpa: { rit: 'harpa', ord: 'harpa' },
    saxofon: { rit: 'saxofon', ord: 'saxofon' },
    dragspel: { rit: 'dragspel', ord: 'dragspel' },
    fagel: { rit: 'fagel', ord: 'hög ton' },
    bjorn: { rit: 'bjorn', ord: 'låg ton' },
    hare: { rit: 'hare', ord: 'snabbt' },
    snigel: { rit: 'snigel', ord: 'långsamt' },
    lejon: { rit: 'lejon', ord: 'starkt' },
    mus: { rit: 'mus', ord: 'svagt' }
  };

  const nivaer = [
    { namn: 'Nivå 1', tala: 'Nivå ett. Lyssna på ljudet och tryck på instrumentet som låter.' },
    { namn: 'Nivå 2', tala: 'Nivå två. Lyssna. Är tonen hög eller låg, går det snabbt eller långsamt?' },
    { namn: 'Nivå 3', tala: 'Nivå tre. Nu är instrumenten svårare. Lyssna noga.' }
  ];

  const rundor = [
    /* ---------- nivå 1: tydliga instrument ---------- */
    {
      niva: 1, ljud: 'trumma', ratt: 'trumma',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Trumman! Den låter bom bom.',
      hint: 'Det är ett instrument du slår på. Det finns i ett trumset.',
      kort: [K.piano, K.trumma, K.flojt]
    },
    {
      niva: 1, ljud: 'piano', ratt: 'piano',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Pianot! Du trycker på tangenter och det låter.',
      hint: 'Det har svarta och vita tangenter.',
      kort: [K.gitarr, K.xylofon, K.piano]
    },
    {
      niva: 1, ljud: 'flojt', ratt: 'flojt',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Flöjten! Du blåser och det låter ljust.',
      hint: 'Du blåser i den. Den är lång och smal.',
      kort: [K.flojt, K.trumma, K.gitarr]
    },
    {
      niva: 1, ljud: 'gitarr', ratt: 'gitarr',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Gitarren! Den har sex strängar.',
      hint: 'Den har strängar som du knäpper på.',
      kort: [K.piano, K.xylofon, K.gitarr]
    },
    {
      niva: 1, ljud: 'xylofon', ratt: 'xylofon',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Xylofonen! Du slår på metallbitarna.',
      hint: 'Du slår på rader av korta bitar.',
      kort: [K.xylofon, K.flojt, K.trumma]
    },

    /* ---------- nivå 2: musikens byggstenar ---------- */
    {
      niva: 2, ljud: 'fagel', ratt: 'fagel',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Är tonen hög som en fågel, eller låg som en björn?',
      rattText: 'Hög ton! Som fågeln.',
      hint: 'Tonen är ljus och tunn, högt uppe.',
      kort: [K.fagel, K.bjorn]
    },
    {
      niva: 2, ljud: 'bjorn', ratt: 'bjorn',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Är tonen hög som en fågel, eller låg som en björn?',
      rattText: 'Låg ton! Som björnen.',
      hint: 'Tonen är mörk och tung, långt ner.',
      kort: [K.fagel, K.bjorn]
    },
    {
      niva: 2, ljud: 'hare', ratt: 'hare',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna på takten. Går det snabbt som haren, eller långsamt som snigeln?',
      rattText: 'Snabbt! Precis som haren.',
      hint: 'Slagen kommer tätt, tätt efter varandra.',
      kort: [K.snigel, K.hare]
    },
    {
      niva: 2, ljud: 'snigel', ratt: 'snigel',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna på takten. Går det snabbt som haren, eller långsamt som snigeln?',
      rattText: 'Långsamt! Precis som snigeln.',
      hint: 'Det är långt mellan slagen.',
      kort: [K.hare, K.snigel]
    },
    {
      niva: 2, ljud: 'lejon', ratt: 'lejon',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Är det starkt som lejonet, eller svagt som musen?',
      rattText: 'Starkt! Som lejonet ryter.',
      hint: 'Ljudet är stort och fyller hela rummet.',
      kort: [K.mus, K.lejon]
    },

    /* ---------- nivå 3: fler instrument ---------- */
    {
      niva: 3, ljud: 'violin', ratt: 'violin',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Violinen! Du drar stråken över strängarna.',
      hint: 'Man drar en stråke över strängarna. Den är liten och hålls under hakan.',
      kort: [K.harpa, K.violin, K.trumpet]
    },
    {
      niva: 3, ljud: 'trumpet', ratt: 'trumpet',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Trumpeten! Den är av mässing och har ventiler.',
      hint: 'Den är gjord av blank mässing och har tre ventiler.',
      kort: [K.saxofon, K.dragspel, K.trumpet]
    },
    {
      niva: 3, ljud: 'harpa', ratt: 'harpa',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Harpan! Många strängar i en stor ram.',
      hint: 'Många strängar i en stor triangel. Du knäpper med fingrarna.',
      kort: [K.harpa, K.gitarr, K.violin]
    },
    {
      niva: 3, ljud: 'saxofon', ratt: 'saxofon',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Saxofonen! Den är av mässing och böjd som ett rör.',
      hint: 'Den är böjd som ett stort rör och spelar jazz.',
      kort: [K.trumpet, K.saxofon, K.flojt]
    },
    {
      niva: 3, ljud: 'dragspel', ratt: 'dragspel',
      fraga: 'Lyssna!',
      talaFraga: 'Lyssna. Vilket instrument låter?',
      rattText: 'Dragspelet! Du drar det ut och in.',
      hint: 'Du drar instrumentet ut och in, och det har knappar.',
      kort: [K.dragspel, K.piano, K.saxofon]
    }
  ];

  return {
    nivaer: nivaer,
    rundor: rundor,
    FEL1: 'Nästan! Lyssna en gång till.',
    SLUT: 'Wow! Du hittade alla instrumenten. Vill du spela igen?'
  };
})();
