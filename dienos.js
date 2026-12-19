// Dienų nustatymai. Čia keičiamas mygtuko užrašas ir paieškos žaidimas (užuominos su atsakymais).
// atsakymai: žodžių pradžios be lietuviškų raidžių – tinka „mėlyna“, „mėlynas“, „melyna“, „Mėlyną“.
window.DIENOS = {
  20: {
    mygtukas: 'Ieškom! 🔎',
    zaidimas: {
      tipas: 'surask', aplankas: 'surask/', w: 1449, h: 2576,
      elfas: { x: 850, y: 1572, w: 105, h: 200 },
      video: 'diena-20-uzuomina.mp4',
      daiktai: [
        { k: 'kojine', v: 'Kojinė', b: [45, 250, 190, 505] },
        { k: 'meduolis', v: 'Meduolis', b: [1255, 575, 1425, 722] },
        { k: 'lazdele', v: 'Saldainių lazdelė', b: [718, 1092, 832, 1292] },
        { k: 'meskiukas', v: 'Meškiukas', b: [440, 1805, 680, 2145] },
        { k: 'bugnelis', v: 'Būgnelis', b: [975, 855, 1145, 1015] },
        { k: 'burbulas', v: 'Mėlynas žaisliukas', b: [248, 1200, 332, 1280] },
        { k: 'varpelis', v: 'Varpelis', b: [615, 255, 738, 452] },
        { k: 'roges', v: 'Rogės', b: [1172, 1635, 1425, 2185] },
        { k: 'senis', v: 'Sniego senis', b: [470, 1022, 662, 1262] },
        { k: 'traukinukas', v: 'Traukinukas', b: [825, 2210, 1395, 2515] },
        { k: 'kakava', v: 'Kakava', b: [38, 1585, 172, 1695] },
        { k: 'dovana', v: 'Dovana', b: [52, 1855, 332, 2125] },
        { k: 'vainikas', v: 'Vainikas', b: [872, 218, 1190, 558] },
        { k: 'zvake', v: 'Žvakė', b: [1285, 795, 1425, 1020] },
        { k: 'zvaigzde', v: 'Žvaigždė', b: [62, 535, 208, 675] },
        { k: 'antyte', v: 'Antytė', b: [972, 1755, 1135, 1915] },
        { k: 'pirstine', v: 'Pirštinė', b: [522, 1555, 688, 1725] },
        { k: 'arkliukas', v: 'Arkliukas', b: [82, 2155, 502, 2465] },
        { k: 'kankorezis', v: 'Kankorėžis', b: [878, 1530, 982, 1635] },
        { k: 'kate', v: 'Katė', b: [678, 1925, 1142, 2165] }
      ]
    }
  },
  19: {
    mygtukas: 'Žaidžiam! 💣',
    zaidimas: {
      tipas: 'bombos', kiek: 3, video: 'diena-19-uzuomina.mp4',
      zaidejai: [ { vardas: 'Majus', kreipinys: 'Majau' }, { vardas: 'Emilija', kreipinys: 'Emilija' } ]
    }
  },
  12: {
    mygtukas: 'Žaidžiam! 🎁',
    zaidimas: {
      tipas: 'stiklines',
      zaidejai: [
        { eile: 'Majaus eilė', mygtukas: 'Majau, žaidžiam!', dovana: 'Majau, tavo dovanėlė slepiasi po tavo pagalve!' },
        { eile: 'Emilijos eilė', mygtukas: 'Emilija, žaidžiam!', dovana: 'Emilija, tavo dovanėlė slepiasi tarp tavo kojinių!' },
        { eile: 'Mamos eilė', mygtukas: 'Mamyte, žaidžiam!', dovana: 'Mamyte, tavo dovanėlė laukia orkaitėje!' }
      ]
    }
  },
  13: {
    mygtukas: 'Žaidžiam! 🎁',
    zaidimas: {
      tipas: 'atmintis',
      zaidejai: [
        { eile: 'Majaus eilė', mygtukas: 'Majau, žaidžiam!', dovana: 'Majau, tavo dovanėlė slepiasi prie batų!',
          nuotraukos: ['m1','m2','m3','m4','m5','m6','m7','m8','m9','m10'].map(x => `atmintis-${x}.jpg`) },
        { eile: 'Emilijos eilė', mygtukas: 'Emilija, žaidžiam!', dovana: 'Emilija, tavo dovanėlė slepiasi džiovyklėje!',
          nuotraukos: ['e1','e2','e3','e4','e5','e6','e7','e8','e9','e10'].map(x => `atmintis-${x}.jpg`) }
      ],
      pabaiga: {
        tekstas: 'O dabar suraskite mane! Vienoje iš šių nuotraukų vietų aš iš tiesų esu. Bet kurioje? 🕵️',
        nuotraukos: ['m1','m2','m3','m4','m5','m6','m7','m8','m9','m10','e1','e2','e3','e4','e5','e6','e7','e8','e9','e10'].map(x => `atmintis-${x}.jpg`)
      }
    }
  },
  6: {
    mygtukas: 'Jau!',
    paieska: {
      ivadas: 'Paslėpiau varlytes iš 5 dienos, suraskite jas!',
      klausimas: 'Čia įrašykite, kokios spalvos varlytę radote:',
      zingsniai: [
        { uzuomina: 'Jeigu norėtumėte paplaukioti po vandeniu ir viską matyti – ką reikia užsidėti ant veido?', atsakymai: ['melyn'] },
        { uzuomina: 'Mano … buvo du, vienas dingo – nerandu!', atsakymai: ['zal'] },
        { uzuomina: 'Lietuvių, matematika, istorija… Kur visa tai rasti galima?', atsakymai: ['violet', 'violt', 'vijolet'] },
        { uzuomina: 'Reikia morką sutarkuoti. Su kuo?', atsakymai: ['raudon'] },
        { uzuomina: 'Brum brum! Einame lenktyniauti!', atsakymai: ['gelton'] },
        { uzuomina: 'Tuos rūbus laikas skalbti. O gal ten rasite ir daugiau?', pabaiga: true }
      ]
    }
  }
};
