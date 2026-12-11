// Dienų nustatymai. Čia keičiamas mygtuko užrašas ir paieškos žaidimas (užuominos su atsakymais).
// atsakymai: žodžių pradžios be lietuviškų raidžių – tinka „mėlyna“, „mėlynas“, „melyna“, „Mėlyną“.
window.DIENOS = {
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
          nuotraukos: ['atmintis-1.jpg', 'atmintis-2.jpg', 'atmintis-3.jpg', 'atmintis-4.jpg'] },
        { eile: 'Emilijos eilė', mygtukas: 'Emilija, žaidžiam!', dovana: 'Emilija, tavo dovanėlė slepiasi džiovyklėje!',
          nuotraukos: ['atmintis-5.jpg', 'atmintis-6.jpg', 'atmintis-7.jpg', 'atmintis-8.jpg'] }
      ]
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
