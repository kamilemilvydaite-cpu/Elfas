// Dienų nustatymai. Čia keičiamas mygtuko užrašas ir paieškos žaidimas (užuominos su atsakymais).
// atsakymai: žodžių pradžios be lietuviškų raidžių – tinka „mėlyna“, „mėlynas“, „melyna“, „Mėlyną“.
window.DIENOS = {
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
