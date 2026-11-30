// Paleidžia GitHub Actions kiekvieną rytą: išsiunčia pranešimą į vaikų telefonus.
import webpush from 'web-push';

const VAPID_PUBLIC = 'BMux_0VQKcDSxlwQ8TzLsGnlSAxRxxsm1yoFkDF0P7tkYWZDAuE_jAT59NwyMA1DaUhm4Ue8-YXaztDAKYG5JRs';
webpush.setVapidDetails('mailto:infoaiveikia@gmail.com', VAPID_PUBLIC, process.env.VAPID_PRIVATE_KEY.trim());

// SUBSCRIPTION gali būti vienas telefono adresas arba keli: [ {...}, {...} ]
let adresai = JSON.parse(process.env.SUBSCRIPTION);
if (!Array.isArray(adresai)) adresai = [adresai];

const dienuZodis = n => {
  const p = n % 10, a = n % 100;
  if (p === 1 && a !== 11) return 'diena';
  if (p >= 2 && p <= 9 && (a < 11 || a > 19)) return 'dienos';
  return 'dienų';
};

const dabar = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Vilnius' }));
const menuo = dabar.getMonth() + 1, diena = dabar.getDate();
const rankinis = process.env.GITHUB_EVENT_NAME === 'workflow_dispatch';

let zinute;
if (menuo === 12 && diena >= 1 && diena <= 24) {
  const liko = 25 - diena;
  zinute = { title: `Iki Kalėdų liko ${liko} ${dienuZodis(liko)}! 🎄`, body: 'Elfas atsiuntė naują laišką. Paliesk ir pažiūrėk!', liko };
} else if (rankinis) {
  zinute = { title: 'Bandymas ✨', body: 'Pranešimai veikia! Elfas jau pasiruošęs.', liko: 24 };
} else {
  console.log('Šiandien ne advento diena, nieko nesiunčiu.');
  process.exit(0);
}

let klaidos = 0;
for (const a of adresai) {
  try { await webpush.sendNotification(a, JSON.stringify(zinute), { TTL: 60 * 60 * 12 }); console.log('Išsiųsta:', zinute.title); }
  catch (e) { klaidos++; console.error('Nepavyko:', e.statusCode, e.body); }
}
if (klaidos) process.exit(1);
