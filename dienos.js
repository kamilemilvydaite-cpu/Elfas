// Dienų nustatymai. Čia keičiamas mygtuko užrašas ir paieškos žaidimas (užuominos su atsakymais).
// atsakymai: žodžių pradžios be lietuviškų raidžių – tinka „mėlyna“, „mėlynas“, „melyna“, „Mėlyną“.
window.DIENOS = {
  20: {
    mygtukas: 'Ieškom! 🔎',
    zaidimas: {
      tipas: 'surask', aplankas: 'surask/', w: 1449, h: 2576,
      elfas: { x: 850, y: 1572, w: 105, h: 200 }, krepsys: [725, 1730, 965, 1900],
      zaidejai: [ { vardas: 'Emilija' }, { vardas: 'Majus', kreipinys: 'Majau' } ],
      video: 'diena-20-uzuomina.mp4',
      daiktai: [
        { k: 'kojine', v: 'Kojinė', b: [45, 250, 190, 505], p: [31, 199, 238, 517] },
        { k: 'meduolis', v: 'Meduolis', b: [1255, 575, 1425, 722], p: [1246, 508, 1437, 731] },
        { k: 'lazdele', v: 'Saldainių lazdelė', b: [718, 1092, 832, 1292], p: [709, 1064, 907, 1301] },
        { k: 'meskiukas', v: 'Meškiukas', b: [440, 1805, 680, 2145], p: [417, 1796, 689, 2154] },
        { k: 'bugnelis', v: 'Būgnelis', b: [975, 855, 1145, 1015], p: [897, 846, 1214, 1117] },
        { k: 'burbulas', v: 'Mėlynas žaisliukas', b: [248, 1200, 332, 1280], p: [168, 1123, 392, 1372] },
        { k: 'varpelis', v: 'Varpelis', b: [615, 255, 738, 452], p: [606, 246, 775, 494] },
        { k: 'roges', v: 'Rogės', b: [1172, 1635, 1425, 2185], p: [1163, 1549, 1434, 2194] },
        { k: 'senis', v: 'Sniego senis', b: [470, 1022, 662, 1262], p: [461, 1013, 671, 1280] },
        { k: 'traukinukas', v: 'Traukinukas', b: [825, 2210, 1395, 2515], p: [812, 2201, 1404, 2529] },
        { k: 'kakava', v: 'Kakava', b: [38, 1585, 172, 1695], p: [24, 1482, 181, 1734] },
        { k: 'dovana', v: 'Dovana', b: [52, 1855, 332, 2125], p: [17, 1782, 347, 2169] },
        { k: 'vainikas', v: 'Vainikas', b: [872, 218, 1190, 558], p: [863, 208, 1206, 573] },
        { k: 'zvake', v: 'Žvakė', b: [1285, 795, 1425, 1020], p: [1257, 740, 1440, 1123] },
        { k: 'zvaigzde', v: 'Žvaigždė', b: [62, 535, 208, 675], p: [39, 526, 256, 777] },
        { k: 'antyte', v: 'Antytė', b: [972, 1755, 1135, 1915], p: [963, 1746, 1145, 1964] },
        { k: 'pirstine', v: 'Pirštinė', b: [522, 1555, 688, 1725], p: [510, 1452, 697, 1751] },
        { k: 'arkliukas', v: 'Arkliukas', b: [82, 2155, 502, 2465], p: [4, 2076, 511, 2539] },
        { k: 'kankorezis', v: 'Kankorėžis', b: [878, 1530, 982, 1635], p: [856, 1499, 991, 1644] },
        { k: 'kate', v: 'Katė', b: [678, 1925, 1142, 2208], p: [669, 1916, 1153, 2280] }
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
