// Dienų nustatymai. Čia keičiamas mygtuko užrašas ir paieškos žaidimas (užuominos su atsakymais).
// atsakymai: žodžių pradžios be lietuviškų raidžių – tinka „mėlyna“, „mėlynas“, „melyna“, „Mėlyną“.
window.DIENOS = {
  24: {
    mygtukas: 'Žaidžiam! 🔍',
    zaidimas: {
      tipas: 'kurbuvau', aplankas: 'kurbuvau/',
      zaidejai: [ { vardas: 'Emilija' }, { vardas: 'Majus' } ],
      raundai: [
        { f: '1.jpg', c: [0.72, 0.86], l: [6, 4, 2.5, 1.6], ats: ['lauk', 'tet', 'miegam'], v: 'Lauko kambaryje! Saugojau tėčio sapnus 😴' },
        { f: '2.jpg', c: [0.07, 0.62], l: [6, 4, 2.5, 1.6], ats: ['tualet', 'wc', 'unitaz', 'vonia', 'vonio'], v: 'Tualete! 🚽 Chi chi!' },
        { f: '3.jpg', c: [0.27, 0.52], l: [6, 4, 2.5, 1.6], ats: ['pirt', 'saun'], v: 'Pirtyje! Bet nesipėriau 🧖' },
        { f: '4.jpg', c: [0.42, 0.40], l: [6, 4, 2.5, 1.6], ats: ['maj'], v: 'Ant Majaus pagalvės su zuikiu! 🐰' },
        { f: '5.jpg', c: [0.66, 0.37], l: [6, 4, 2.5, 1.6], ats: ['emil'], v: 'Ant Emilijos pagalvės su avinėliu! 🐑' },
        { f: '6.jpg', c: [0.95, 0.4], l: [1.8, 1.4, 1.15, 1], slepti: [0.3, 0.12, 0.73, 1.0], v: 'Štai kur aš! Prie paveikslo! 🎨' }
      ]
    }
  },
  23: {
    iskart: true,
    zaidimas: {
      tipas: 'kortos', iskart: true, kiek: 25, video: 'diena-23-pabaiga.mp4',
      zaidejai: [ { vardas: 'Emilija' }, { vardas: 'Majus', kreipinys: 'Majau' } ]
    }
  },
  20: {
    mygtukas: 'Ieškom! 🔎',
    iskart: true,
    zaidimas: {
      tipas: 'surask', iskart: true, aplankas: 'surask/', w: 1449, h: 2576,
      elfas: { x: 850, y: 1572, w: 105, h: 200 }, krepsys: [725, 1730, 965, 1900],
      zaidejai: [ { vardas: 'Emilija' }, { vardas: 'Majus', kreipinys: 'Majau' } ],
      video: 'diena-20-uzuomina.mp4',
      daiktai: [
        { k: 'kojine', v: 'Kojinė', b: [45, 250, 190, 505], p: [31, 189, 252, 517] },
        { k: 'meduolis', v: 'Meduolis', b: [1255, 575, 1425, 722], p: [1254, 511, 1434, 724] },
        { k: 'lazdele', v: 'Saldainių lazdelė', b: [718, 1092, 832, 1292], p: [712, 1066, 905, 1298] },
        { k: 'meskiukas', v: 'Meškiukas', b: [440, 1805, 680, 2145], p: [419, 1805, 684, 2169] },
        { k: 'bugnelis', v: 'Būgnelis', b: [975, 855, 1145, 1015], p: [900, 852, 1211, 1114] },
        { k: 'burbulas', v: 'Mėlynas žaisliukas', b: [248, 1200, 332, 1280], p: [158, 1100, 390, 1370] },
        { k: 'varpelis', v: 'Varpelis', b: [615, 255, 738, 452], p: [538, 229, 774, 491] },
        { k: 'roges', v: 'Rogės', b: [1172, 1635, 1425, 2185], p: [1145, 1547, 1423, 2182] },
        { k: 'senis', v: 'Sniego senis', b: [470, 1022, 662, 1262], p: [434, 955, 665, 1278] },
        { k: 'traukinukas', v: 'Traukinukas', b: [825, 2210, 1395, 2515], p: [746, 2206, 1396, 2528] },
        { k: 'kakava', v: 'Kakava', b: [38, 1585, 172, 1695], p: [27, 1485, 272, 1731] },
        { k: 'dovana', v: 'Dovana', b: [52, 1855, 332, 2125], p: [7, 1755, 374, 2167] },
        { k: 'vainikas', v: 'Vainikas', b: [872, 218, 1190, 558], p: [811, 211, 1204, 633] },
        { k: 'zvake', v: 'Žvakė', b: [1285, 795, 1425, 1020], p: [1213, 742, 1449, 1120] },
        { k: 'zvaigzde', v: 'Žvaigždė', b: [62, 535, 208, 675], p: [41, 523, 253, 775] },
        { k: 'antyte', v: 'Antytė', b: [972, 1755, 1135, 1915], p: [897, 1726, 1142, 1964] },
        { k: 'pirstine', v: 'Pirštinė', b: [522, 1555, 688, 1725], p: [512, 1455, 699, 1749] },
        { k: 'arkliukas', v: 'Arkliukas', b: [82, 2155, 502, 2465], p: [1, 2079, 573, 2553] },
        { k: 'kankorezis', v: 'Kankorėžis', b: [878, 1530, 982, 1635], p: [810, 1469, 986, 1717] },
        { k: 'kate', v: 'Katė', b: [678, 1925, 1142, 2208], p: [665, 1872, 1163, 2288] }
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
