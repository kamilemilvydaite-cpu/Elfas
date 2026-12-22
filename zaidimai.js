// Žaidimai keliems žaidėjams iš eilės: „stiklines“ (po kuria stiklinaite dovanėlė) ir „atmintis“ (porų paieška).
// Nustatymai – dienos.js → zaidimas: { tipas, zaidejai: [{ eile, mygtukas, dovana, nuotraukos? }] }
(function () {
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; };
  const laukti = ms => new Promise(r => setTimeout(r, ms));
  const mesti = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  window.zaidimasPradeti = function (nust, diena, vieta) {
    const raktas = 'zaidimas-' + diena;
    let atlikta = 0; try { atlikta = +localStorage.getItem(raktas) || 0; } catch (e) {}
    vieta.innerHTML = '';
    if (nust.tipas === 'bombos') { bombos(nust, raktas, vieta); return; }
    if (nust.tipas === 'surask') { surask(nust, raktas, vieta); return; }
    if (nust.tipas === 'kurbuvau') { kurBuvau(nust, raktas, vieta); return; }
    if (nust.tipas === 'kortos') { kortos(nust, raktas, vieta); return; }
    const zaid = nust.zaidejai;

    // jau laimėtų žaidėjų dovanų užrašai
    for (let i = 0; i < Math.min(atlikta, zaid.length); i++) vieta.appendChild(el('div', 'zd-dovana senas', '🎁 ' + zaid[i].dovana));
    if (atlikta >= zaid.length) { rodytiPabaiga(); return; }

    const kortele = el('div', 'zd-kortele');
    vieta.appendChild(kortele);
    rodytiEile(atlikta);

    function rodytiEile(i) {
      const z = zaid[i];
      kortele.innerHTML = '';
      kortele.classList.remove('zd-nauja'); void kortele.offsetWidth; kortele.classList.add('zd-nauja');
      kortele.appendChild(el('h2', 'zd-eile', z.eile));
      const pradeti = el('button', 'mygtukas didelis', z.mygtukas || 'Žaidžiam!');
      kortele.appendChild(pradeti);
      pradeti.onclick = () => {
        pradeti.remove();
        const laukas = el('div', 'zd-laukas'); kortele.appendChild(laukas);
        const pabaiga = () => laimejo(i);
        if (nust.tipas === 'stiklines') stiklines(laukas, pabaiga);
        else atmintis(laukas, z.nuotraukos, pabaiga);
      };
    }

    function rodytiPabaiga() {
      if (!nust.pabaiga) return;
      const k = el('div', 'zd-kortele zd-nauja zd-pabaiga');
      k.appendChild(el('div', 'zd-dovana', nust.pabaiga.tekstas));
      if (nust.pabaiga.nuotraukos) {
        const g = el('div', 'zd-galerija');
        nust.pabaiga.nuotraukos.forEach(src => { const i = el('img'); i.src = src; i.alt = ''; g.appendChild(i); });
        k.appendChild(g);
      }
      vieta.appendChild(k);
      return k;
    }

    async function laimejo(i) {
      try { localStorage.setItem(raktas, i + 1); } catch (e) {}
      if (window.zvaigzdes) window.zvaigzdes();
      await laukti(900);
      const z = zaid[i];
      kortele.innerHTML = '';
      const d = el('div', 'zd-dovana', '🎁 ' + z.dovana);
      kortele.appendChild(d);
      if (i + 1 < zaid.length) {
        const kitas = el('button', 'mygtukas antras', zaid[i + 1].eile + ' ➜');
        kitas.style.marginTop = '18px';
        kitas.onclick = () => {
          vieta.insertBefore(el('div', 'zd-dovana senas', '🎁 ' + z.dovana), kortele);
          rodytiEile(i + 1);
          kortele.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        kortele.appendChild(kitas);
      } else if (nust.pabaiga) {
        const toliau = el('button', 'mygtukas antras', 'Toliau ➜');
        toliau.style.marginTop = '18px';
        toliau.onclick = () => {
          kortele.className = ''; kortele.innerHTML = '';
          kortele.appendChild(el('div', 'zd-dovana senas', '🎁 ' + z.dovana));
          const k = rodytiPabaiga(); if (window.zvaigzdes) window.zvaigzdes();
          k.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
        kortele.appendChild(toliau);
      }
      kortele.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  // ---------- 25 kortelės: kur elfas? (elfas atsiranda tik atvertus maždaug pusę) ----------
  const PIESINIAI = {
    elfas: `<svg viewBox="0 0 100 100">
  <path d="M27 40 C30 18 50 4 74 6 C80 7 84 12 82 15 C70 14 62 22 66 40 Z" fill="#d32f2f"/>
  <path d="M60 14 C66 10 76 9 82 15" stroke="#b71c1c" stroke-width="2" fill="none"/>
  <circle cx="83" cy="15" r="6.5" fill="#fff" stroke="#e0e0e0" stroke-width="1"/>
  <path d="M24 60 C14 56 10 48 9 44 C16 46 22 50 27 54 Z" fill="#f6c69b" stroke="#e0a878" stroke-width="1"/>
  <path d="M76 60 C86 56 90 48 91 44 C84 46 78 50 73 54 Z" fill="#f6c69b" stroke="#e0a878" stroke-width="1"/>
  <ellipse cx="50" cy="60" rx="25" ry="24" fill="#fcdcc2"/>
  <path d="M27 52 C30 42 40 40 46 44 C50 40 58 40 62 44 C68 41 74 46 73 52 C66 47 60 49 56 47 C50 50 44 48 40 47 C34 49 30 50 27 52 Z" fill="#8d5a3b"/>
  <rect x="24" y="36" width="52" height="11" rx="5.5" fill="#fff" stroke="#eee" stroke-width="1"/>
  <ellipse cx="41" cy="60" rx="5" ry="6" fill="#fff"/><ellipse cx="59" cy="60" rx="5" ry="6" fill="#fff"/>
  <circle cx="41.5" cy="61" r="3.6" fill="#1e88e5"/><circle cx="58.5" cy="61" r="3.6" fill="#1e88e5"/>
  <circle cx="41.5" cy="61.5" r="1.8" fill="#0d2f5a"/><circle cx="58.5" cy="61.5" r="1.8" fill="#0d2f5a"/>
  <circle cx="43" cy="59.5" r="1.2" fill="#fff"/><circle cx="60" cy="59.5" r="1.2" fill="#fff"/>
  <path d="M36 53 Q41 51 46 53 M54 53 Q59 51 64 53" stroke="#6d4c41" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <ellipse cx="34" cy="69" rx="5" ry="3.5" fill="#f48fb1" opacity=".55"/><ellipse cx="66" cy="69" rx="5" ry="3.5" fill="#f48fb1" opacity=".55"/>
  <ellipse cx="50" cy="67" rx="2.2" ry="1.8" fill="#f1a98a"/>
  <path d="M43 73 Q50 79 57 73 Q50 76 43 73 Z" fill="#e53935" stroke="#c62828" stroke-width="1.2" stroke-linejoin="round"/>
  <path d="M28 100 C28 90 36 84 50 84 C64 84 72 90 72 100 Z" fill="#d32f2f"/>
  <path d="M33 84 L39 92 L44 86 L50 93 L56 86 L61 92 L67 84 Q50 80 33 84 Z" fill="#fff" stroke="#eee" stroke-width="1"/>
</svg>`,
    kiskis: `<svg viewBox="0 0 100 100"><ellipse cx="36" cy="26" rx="9" ry="24" fill="#1e88e5" transform="rotate(-12 36 26)"/><ellipse cx="36" cy="28" rx="4.5" ry="17" fill="#fff" transform="rotate(-12 36 28)"/>
      <ellipse cx="66" cy="26" rx="9" ry="24" fill="#1e88e5" transform="rotate(14 66 26)"/><ellipse cx="66" cy="28" rx="4.5" ry="17" fill="#fff" transform="rotate(14 66 28)"/>
      <circle cx="50" cy="62" r="28" fill="#1e88e5"/><ellipse cx="50" cy="72" rx="18" ry="15" fill="#fff"/>
      <circle cx="40" cy="57" r="6" fill="#43a047"/><circle cx="60" cy="57" r="6" fill="#43a047"/><circle cx="40" cy="57" r="3" fill="#111"/><circle cx="60" cy="57" r="3" fill="#111"/><circle cx="41.5" cy="55.5" r="1.3" fill="#fff"/><circle cx="61.5" cy="55.5" r="1.3" fill="#fff"/>
      <path d="M46 66 Q50 63 54 66 Q50 71 46 66Z" fill="#d81b60"/><path d="M50 69 V73 M42 74 Q50 82 58 74" stroke="#111" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
    avyte: `<svg viewBox="0 0 100 100"><g fill="#fffaf0" stroke="#e8dcc4" stroke-width="2"><circle cx="30" cy="40" r="13"/><circle cx="50" cy="32" r="14"/><circle cx="70" cy="40" r="13"/><circle cx="24" cy="60" r="12"/><circle cx="76" cy="60" r="12"/><circle cx="34" cy="78" r="12"/><circle cx="66" cy="78" r="12"/><circle cx="50" cy="82" r="12"/></g>
      <ellipse cx="22" cy="54" rx="10" ry="5" fill="#e9d8bd" transform="rotate(-25 22 54)"/><ellipse cx="78" cy="54" rx="10" ry="5" fill="#e9d8bd" transform="rotate(25 78 54)"/>
      <ellipse cx="50" cy="60" rx="20" ry="22" fill="#ecd9bb"/><circle cx="42" cy="54" r="3" fill="#3e2723"/><circle cx="58" cy="54" r="3" fill="#3e2723"/>
      <path d="M46 64 Q50 61 54 64" stroke="#5d4037" stroke-width="2" fill="none"/><path d="M40 70 Q50 78 60 70" stroke="#5d4037" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`
  };
  function kortos(nust, raktas, vieta) {
    const N = nust.kiek || 25, Z = nust.zaidejai;
    let b = { rado: false };
    try { b = Object.assign(b, JSON.parse(localStorage.getItem(raktas + '-kortos') || '{}')); } catch (e) {}
    const saug = () => { try { localStorage.setItem(raktas + '-kortos', JSON.stringify(b)); } catch (e) {} };
    const k = el('div', 'zd-kortele zd-nauja'); vieta.appendChild(k);
    let kaKaRado = false;
    if (b.rado) { videoRodyti(); return; }
    const tikslas = Math.floor(N / 2) + Math.floor(Math.random() * 2); // 12 arba 13 – elfas po tiek atverstų kortelių
    let atversta = 0, kas = 0, uzimta = false;
    const ant = el('div', 'kb-ant kb-z0'); const zin = el('p', 'zd-zinute', 'Suraskite elfą! Spauskite korteles paeiliui!');
    const tink = el('div', 'kt-tinklas');
    const eile = () => { ant.className = 'kb-ant kb-z' + kas; ant.textContent = (Z[kas].kreipinys || Z[kas].vardas) + ', spausk kortelę!'; };
    for (let i = 0; i < N; i++) {
      const c = el('button', 'kt-korta'); c.innerHTML = '<div class="kt-vid"><div class="kt-nugara">?</div><div class="kt-veidas"></div></div>';
      c.onclick = () => {
        if (uzimta || c.classList.contains('atversta')) return;
        atversta++;
        const elfas = atversta >= tikslas;
        const kas2 = elfas ? 'elfas' : (Z[kas].korta || (kas === 0 ? 'avyte' : 'kiskis'));
        c.querySelector('.kt-veidas').innerHTML = PIESINIAI[kas2];
        c.classList.add('atversta');
        if (elfas) {
          uzimta = true; c.classList.add('elfas');
          ant.textContent = '🎉 ' + Z[kas].vardas + ' rado elfą!'; zin.textContent = 'Štai jis! 🧝';
          dzin(true); setTimeout(() => dzin(true), 250); if (window.zvaigzdes) window.zvaigzdes(); if (navigator.vibrate) navigator.vibrate(200);
          b.rado = true; saug();
          setTimeout(() => { kaKaRado = true; videoRodyti(); }, 2600);
        } else {
          zin.textContent = kas2 === 'kiskis' ? 'Čia tik kiškis! 🐰' : 'Čia tik avytė! 🐑';
          uzimta = true; setTimeout(() => { uzimta = false; kas = 1 - kas; eile(); zin.textContent = 'Suraskite elfą!'; }, 900);
        }
      };
      tink.appendChild(c);
    }
    eile(); k.append(ant, zin, tink);
    function videoRodyti() {
      k.innerHTML = '';
      k.appendChild(el('div', 'zd-dovana', '🎉 Radote elfą!'));
      const v = el('video', 'zd-uzuomina'); v.playsInline = true; v.controls = true; v.preload = 'auto';
      const nera = el('p', 'zd-zinute', 'Elfo žinutė netrukus… ✉️'); nera.hidden = true;
      v.onerror = () => { v.hidden = true; nera.hidden = false; };
      v.src = nust.video + '?v=' + Date.now().toString().slice(0, 7);
      if (kaKaRado) v.addEventListener('loadeddata', () => v.play().catch(() => {}), { once: true });
      k.append(v, nera);
      const vel = el('button', 'mygtukas antras', 'Žaisti dar kartą 🔁'); vel.style.marginTop = '14px';
      vel.onclick = () => { b = { rado: false }; saug(); vieta.innerHTML = ''; kortos(nust, raktas, vieta); };
      k.appendChild(vel);
      k.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ---------- Kur elfas buvo? Priartintas kadras pamažu tolsta ----------
  function kurBuvau(nust, raktas, vieta) {
    const R = nust.raundai, Z = nust.zaidejai;
    let b = { i: 0, atv: false };
    try { b = Object.assign(b, JSON.parse(localStorage.getItem(raktas + '-kb') || '{}')); } catch (e) {}
    const saug = () => { try { localStorage.setItem(raktas + '-kb', JSON.stringify(b)); } catch (e) {} };
    const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ');
    const k = el('div', 'zd-kortele zd-nauja'); vieta.appendChild(k);
    rodyti();
    function rodyti() {
      k.innerHTML = '';
      if (b.i >= R.length) { pabaiga(); return; }
      const r = R[b.i], pask = b.i === R.length - 1, z = b.i % 2;
      let lyg = 0, klaidos = 0;
      const ant = el('div', 'kb-ant kb-z' + z, pask ? '🕵️ Paskutinė vieta!' : `${b.i + 1}/${R.length - 1} · ${(Z[z].vardas)} spėja!`);
      const zin = el('p', 'zd-zinute', pask ? 'Čia aš esu dabar! Surask mane!' : 'Kur aš buvau naktį? Atspėk!');
      const rem = el('div', 'kb-remas'); const sc = el('div', 'kb-sc');
      const img = el('img', 'kb-img'); img.src = nust.aplankas + r.f; img.alt = ''; img.draggable = false; sc.appendChild(img);
      let dang = null;
      if (r.slepti) { dang = el('div', 'kb-klaust', '❓'); const [x1, y1, x2, y2] = r.slepti;
        Object.assign(dang.style, { left: x1 * 100 + '%', top: y1 * 100 + '%', width: (x2 - x1) * 100 + '%', height: (y2 - y1) * 100 + '%' }); sc.appendChild(dang); }
      sc.style.transformOrigin = `${r.c[0] * 100}% ${r.c[1] * 100}%`;
      const mast = () => { sc.style.transform = `scale(${b.atv ? 1 : r.l[lyg]})`; if (dang) dang.classList.toggle('dingo', b.atv); };
      mast(); rem.appendChild(sc);
      const daug = el('button', 'mygtukas antras', '🔍 Parodyk daugiau');
      daug.onclick = () => { if (lyg < r.l.length - 1) { lyg++; mast(); } daug.disabled = lyg >= r.l.length - 1; };
      const myg = el('div', 'kb-myg');
      function atverti() {
        b.atv = true; saug(); mast(); dzin(true); if (window.zvaigzdes) window.zvaigzdes();
        myg.innerHTML = ''; zin.textContent = r.v;
        const tol = el('button', 'mygtukas didelis', pask ? 'Baigti 🎄' : 'Toliau ➜');
        tol.onclick = () => { b.i++; b.atv = false; saug(); rodyti(); k.scrollIntoView({ behavior: 'smooth', block: 'start' }); };
        setTimeout(() => myg.appendChild(tol), 700);
      }
      if (pask) {
        const rad = el('button', 'mygtukas didelis', '🎉 Radome!'); rad.onclick = atverti;
        myg.append(daug, rad);
      } else {
        const ats = el('button', 'mygtukas didelis', '✅ Atspėjome!'); ats.onclick = atverti;
        myg.append(daug, ats);
      }
      k.append(ant, zin, rem, myg);
      if (b.atv) atverti();
    }
    function pabaiga() {
      k.appendChild(el('div', 'zd-dovana', '🎉 Radote elfą!'));
      k.appendChild(el('p', 'zd-zinute', 'Visos elfo naktinės kelionės atspėtos! 🌙'));
      const vel = el('button', 'mygtukas antras', 'Žaisti dar kartą 🔁'); vel.style.marginTop = '10px';
      vel.onclick = () => { b = { i: 0, atv: false }; saug(); rodyti(); };
      k.appendChild(vel);
    }
  }

  // ---------- Surask daiktus paveikslėlyje, paskui – pasislėpusį elfą ----------
  function dzin(auksciau) {
    try {
      const C = window.AudioContext || window.webkitAudioContext; const a = new C();
      [0, 0.09].forEach((t, i) => {
        const o = a.createOscillator(), g = a.createGain(); o.type = 'sine';
        o.frequency.value = (auksciau ? 990 : 784) * (i ? 1.5 : 1);
        g.gain.setValueAtTime(0.0001, a.currentTime + t); g.gain.exponentialRampToValueAtTime(0.3, a.currentTime + t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t + 0.35);
        o.connect(g); g.connect(a.destination); o.start(a.currentTime + t); o.stop(a.currentTime + t + 0.4);
      });
    } catch (e) {}
  }
  function surask(nust, raktas, vieta) {
    const D = nust.daiktai, A = nust.aplankas, W = nust.w, H = nust.h, E = nust.elfas, K = nust.krepsys, Z = nust.zaidejai;
    const pagalK = {}; D.forEach(d => pagalK[d.k] = d);
    let bus = { rasti: [], elfas: false, eile: null };
    try { bus = Object.assign(bus, JSON.parse(localStorage.getItem(raktas + '-surask2') || '{}')); } catch (e) {}
    const saugoti = () => { try { localStorage.setItem(raktas + '-surask2', JSON.stringify(bus)); } catch (e) {} };
    // Eilė: Z[1] (mažesnis) gauna didesnius daiktus, Z[0] – mažesnius; žaidžia paeiliui, pradeda Z[0]
    function naujaEile() {
      const plotas = d => (d.b[2] - d.b[0]) * (d.b[3] - d.b[1]);
      const pg = [...D].sort((x, y) => plotas(y) - plotas(x)), pus = Math.floor(D.length / 2);
      const did = mesti(pg.slice(0, pus).map(d => d.k)), maz = mesti(pg.slice(pus).map(d => d.k));
      const e = []; for (let i = 0; i < Math.max(did.length, maz.length); i++) { if (maz[i]) e.push([0, maz[i]]); if (did[i]) e.push([1, did[i]]); }
      return e;
    }
    if (!bus.eile) { bus.eile = naujaEile(); saugoti(); }

    const k = el('div', 'zd-kortele zd-nauja'); vieta.appendChild(k);
    let kaKaRado = false;
    korteleRodyti();
    if (nust.iskart && !bus.elfas) setTimeout(atidaryti, 300);

    function korteleRodyti() {
      k.innerHTML = '';
      if (bus.elfas) {
        k.appendChild(el('div', 'zd-dovana', '🎉 Radote elfą!'));
        k.appendChild(el('p', 'zd-zinute', 'Elfo žinutė jums:'));
        const v = el('video', 'zd-uzuomina'); v.playsInline = true; v.controls = true; v.preload = 'auto'; v.hidden = true;
        const myg = el('button', 'mygtukas didelis', '▶ Elfo žinutė');
        const nera = el('p', 'zd-zinute', 'Elfas savo žinutę dar rašo… Užsukite šiek tiek vėliau! ✉️'); nera.hidden = true;
        v.onerror = () => { myg.hidden = true; v.hidden = true; nera.hidden = false; };
        v.src = nust.video + '?v=' + Date.now().toString().slice(0, 7);
        myg.onclick = () => { myg.remove(); v.hidden = false; v.play().catch(() => {}); };
        if (kaKaRado) { myg.hidden = true; v.hidden = false; v.addEventListener('loadeddata', () => v.play().catch(() => {}), { once: true }); }
        kaKaRado = false;
        k.append(myg, v, nera);
        const vel = el('button', 'mygtukas antras', 'Žaisti dar kartą 🔁'); vel.style.marginTop = '14px';
        vel.onclick = () => { bus = { rasti: [], elfas: false, eile: naujaEile() }; saugoti(); atidaryti(); };
        k.appendChild(vel);
        return;
      }
      k.appendChild(el('h2', 'zd-eile', 'Surask daiktus!'));
      k.appendChild(el('p', 'zd-zinute', `${Z[0].vardas} ir ${Z[1].vardas} ieško paeiliui – po ${D.length / 2} daiktų. Kai viską surasite, kažkas dar pasirodys… 🤫`));
      if (bus.rasti.length) k.appendChild(el('p', 'zd-zinute', `Jau rasta: ${bus.rasti.length}/${D.length}`));
      const p = el('button', 'mygtukas didelis', bus.rasti.length ? '🔎 Tęsti paiešką' : '🔎 Pradėti paiešką');
      p.onclick = atidaryti; k.appendChild(p);
    }

    function atidaryti() {
      const ov = el('div', 'sk-ov'); document.body.appendChild(ov);
      document.documentElement.style.overflow = 'hidden';
      const virsus = el('div', 'sk-virsus');
      const skaic = el('div', 'sk-skaic');
      const pag = el('button', 'sk-btn', '🔍'); const uzd = el('button', 'sk-btn', '✕');
      virsus.append(skaic, el('div', 'sk-tarpas'), pag, uzd);
      const vp = el('div', 'sk-vp'); const wr = el('div', 'sk-wr');
      const img = el('img', 'sk-img'); img.src = A + 'tuscia.jpg'; img.draggable = false; img.alt = '';
      wr.appendChild(img); vp.appendChild(wr);
      const proc = (v, m) => v / m * 100 + '%';
      const deti = (e, x, y, w, h) => Object.assign(e.style, { left: proc(x, W), top: proc(y, H), width: proc(w, W), height: proc(h, H) });
      // daiktai – atskiri sluoksniai ant tuščio kambario; radus sluoksnis išnyksta
      const sluoks = {};
      [...D].sort((a, b) => a.p[3] - b.p[3]).forEach(d => {
        const l = el('img', 'sk-sluoksnis'); l.src = A + 'sl-' + d.k + '.png'; l.alt = ''; l.draggable = false;
        deti(l, d.p[0], d.p[1], d.p[2] - d.p[0], d.p[3] - d.p[1]);
        if (bus.rasti.includes(d.k)) l.classList.add('dingo');
        wr.appendChild(l); sluoks[d.k] = l;
      });
      // elfas už krepšio priekio
      const elfImg = el('img', 'sk-elfas'); elfImg.src = A + 'elfas.png'; elfImg.alt = ''; elfImg.draggable = false;
      deti(elfImg, E.x, E.y, E.w, E.h); elfImg.hidden = true; wr.appendChild(elfImg);
      const kreps = el('img', 'sk-elfas'); kreps.src = A + 'krepsys.png'; kreps.alt = ''; kreps.draggable = false;
      deti(kreps, K[0], K[1], K[2] - K[0], K[3] - K[1]); wr.appendChild(kreps);
      const juosta = el('div', 'sk-juosta');
      ov.append(virsus, vp, juosta);

      const viskas = () => bus.rasti.length >= bus.eile.length;
      const dabar = () => bus.eile[bus.rasti.length];
      function juostaRodyti() {
        juosta.innerHTML = '';
        if (viskas()) {
          juosta.appendChild(el('div', 'sk-elfo-uzr', '🧝 Elfas pasislėpė paveikslėlyje! Surask jį!'));
          elfImg.hidden = false; skaic.textContent = '🧝 ?'; return;
        }
        const [z, kk] = dabar(), d = pagalK[kk];
        const kiek = i => bus.eile.slice(0, bus.rasti.length).filter(e => e[0] === i).length;
        const vis = i => bus.eile.filter(e => e[0] === i).length;
        skaic.textContent = `${Z[0].vardas} ${kiek(0)}/${vis(0)} · ${Z[1].vardas} ${kiek(1)}/${vis(1)}`;
        const eil = el('div', 'sk-eile sk-z' + z);
        const ik = el('div', 'sk-ik didelis'); const i = el('img'); i.src = A + 'ik-' + d.k + '.png'; i.alt = d.v;
        i.onerror = () => { i.onerror = null; i.src = A + d.k + '.jpg'; };
        ik.appendChild(i); ik.onclick = () => rodytiVieta(d);
        const t = el('div', 'sk-eile-t'); t.append(el('div', 'sk-vardas', (Z[z].kreipinys || Z[z].vardas) + ', surask!'), el('div', 'sk-daiktas', d.v));
        eil.append(ik, t); juosta.appendChild(eil);
        eil.classList.add('naujas');
      }
      juostaRodyti();
      if (viskas() && !bus.elfas) elfImg.classList.add('pasirodo');

      // ---- mastelis ir tempimas ----
      let s = 1, tx = 0, ty = 0, baze = 1;
      function pritaikyti() {
        const r = vp.getBoundingClientRect();
        baze = Math.min(r.width / W, r.height / H);
        wr.style.width = W * baze + 'px'; wr.style.height = H * baze + 'px';
        riba(); taikyti();
      }
      function riba() {
        const r = vp.getBoundingClientRect(), w = W * baze * s, h = H * baze * s;
        const cx = (r.width - w) / 2, cy = (r.height - h) / 2;
        tx = w <= r.width ? cx : Math.min(0, Math.max(r.width - w, tx));
        ty = h <= r.height ? cy : Math.min(0, Math.max(r.height - h, ty));
      }
      const taikyti = () => { wr.style.transform = `translate(${tx}px,${ty}px) scale(${s})`; };
      img.onload = pritaikyti; window.addEventListener('resize', pritaikyti); setTimeout(pritaikyti, 50);

      const ptr = new Map(); let judejo = false, pradz = null, pinch = null;
      vp.addEventListener('pointerdown', e => { vp.setPointerCapture(e.pointerId); ptr.set(e.pointerId, { x: e.clientX, y: e.clientY }); judejo = false; pradz = { x: e.clientX, y: e.clientY, tx, ty };
        if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2, tx, ty }; judejo = true; } });
      vp.addEventListener('pointermove', e => {
        if (!ptr.has(e.pointerId)) return; ptr.set(e.pointerId, { x: e.clientX, y: e.clientY });
        const r = vp.getBoundingClientRect();
        if (ptr.size === 2 && pinch) {
          const [a, b] = [...ptr.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
          const ns = Math.min(5, Math.max(1, pinch.s * d / pinch.d));
          const mx = pinch.mx - r.left, my = pinch.my - r.top;
          tx = mx - (mx - pinch.tx) * ns / pinch.s + ((a.x + b.x) / 2 - pinch.mx); ty = my - (my - pinch.ty) * ns / pinch.s + ((a.y + b.y) / 2 - pinch.my);
          s = ns; riba(); taikyti(); return;
        }
        if (ptr.size === 1 && pradz) {
          const dx = e.clientX - pradz.x, dy = e.clientY - pradz.y;
          if (Math.hypot(dx, dy) > 8) judejo = true;
          if (judejo && s > 1) { tx = pradz.tx + dx; ty = pradz.ty + dy; riba(); taikyti(); }
        }
      });
      const baigti = e => {
        const buvo = ptr.size; ptr.delete(e.pointerId);
        if (ptr.size < 2) pinch = null;
        if (buvo === 1 && !judejo && e.type === 'pointerup') spustelejo(e.clientX, e.clientY);
        if (ptr.size === 1) { const [a] = [...ptr.values()]; pradz = { x: a.x, y: a.y, tx, ty }; }
      };
      vp.addEventListener('pointerup', baigti); vp.addEventListener('pointercancel', baigti);
      vp.addEventListener('wheel', e => { e.preventDefault(); const r = vp.getBoundingClientRect(); const ns = Math.min(5, Math.max(1, s * (e.deltaY < 0 ? 1.15 : 1 / 1.15)));
        const mx = e.clientX - r.left, my = e.clientY - r.top; tx = mx - (mx - tx) * ns / s; ty = my - (my - ty) * ns / s; s = ns; riba(); taikyti(); }, { passive: false });
      let paskutinis = 0, uzimta = false;

      function spustelejo(cx, cy) {
        const r = img.getBoundingClientRect();
        const x = (cx - r.left) / r.width * W, y = (cy - r.top) / r.height * H;
        const now = Date.now();
        let pataike = false;
        if (viskas()) {
          const p = 30;
          if (!bus.elfas && x > E.x - p && x < E.x + E.w + p && y > E.y - p && y < E.y + E.h * 0.65 + p) { radoElfa(); return; }
        } else if (!uzimta) {
          const d = pagalK[dabar()[1]], pad = 22 / (baze * s);
          if (x > d.b[0] - pad && x < d.b[2] + pad && y > d.b[1] - pad && y < d.b[3] + pad) { rado(d); return; }
        }
        // ne tas daiktas – jokios reakcijos; dvigubas bakstelėjimas priartina
        if (now - paskutinis < 320) {
          const rv = vp.getBoundingClientRect(), mx = cx - rv.left, my = cy - rv.top, ns = s > 1.5 ? 1 : 2.5;
          tx = mx - (mx - tx) * ns / s; ty = my - (my - ty) * ns / s; s = ns; riba(); wr.style.transition = 'transform .25s'; taikyti(); setTimeout(() => wr.style.transition = '', 260);
          paskutinis = 0; return;
        }
        paskutinis = now;
      }
      function rado(d) {
        uzimta = true;
        bus.rasti.push(d.k); saugoti(); dzin(false); if (navigator.vibrate) navigator.vibrate(40);
        sluoks[d.k].classList.add('dingo');
        const kib = el('div', 'sk-kibirk'); const c = [(d.b[0] + d.b[2]) / 2, (d.b[1] + d.b[3]) / 2];
        deti(kib, c[0] - 60, c[1] - 60, 120, 120); kib.textContent = '✨'; wr.appendChild(kib); setTimeout(() => kib.remove(), 900);
        setTimeout(() => { uzimta = false; if (viskas()) visiRasti(); else juostaRodyti(); }, 700);
      }
      function visiRasti() {
        if (window.zvaigzdes) window.zvaigzdes();
        dzin(true); setTimeout(() => dzin(true), 250);
        juostaRodyti(); elfImg.classList.add('pasirodo');
      }
      function rodytiVieta(d) {
        const zz = el('div', 'sk-pagalba');
        const b = d ? d.b : [E.x, E.y, E.x + E.w, E.y + E.h * 0.6];
        const cx = (b[0] + b[2]) / 2, cy = (b[1] + b[3]) / 2, rad = Math.max(b[2] - b[0], b[3] - b[1]) * 0.7 + 40;
        deti(zz, cx - rad, cy - rad, 2 * rad, 2 * rad);
        wr.appendChild(zz); setTimeout(() => zz.remove(), 1800);
      }
      pag.onclick = () => { if (viskas()) rodytiVieta(null); else rodytiVieta(pagalK[dabar()[1]]); };
      function radoElfa() {
        bus.elfas = true; saugoti(); dzin(true);
        elfImg.classList.remove('pasirodo'); elfImg.classList.add('rastas'); if (window.zvaigzdes) window.zvaigzdes();
        juosta.innerHTML = ''; juosta.appendChild(el('div', 'sk-elfo-uzr', '🎉 Radote elfą! 🎉'));
        setTimeout(() => { kaKaRado = true; uzdaryti(); }, 2600);
      }
      function uzdaryti() {
        window.removeEventListener('resize', pritaikyti);
        ov.remove(); document.documentElement.style.overflow = '';
        korteleRodyti(); k.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      uzd.onclick = uzdaryti;
    }
  }

  // ---------- Bombos stiklainiuose: abu slepia po 3 bombas, paskui spėlioja tame pačiame lauke ----------
  function sprogimoGarsas() {
    try {
      const C = window.AudioContext || window.webkitAudioContext; const a = new C();
      const n = a.sampleRate * 1.2, b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
      const s = a.createBufferSource(); s.buffer = b;
      const f = a.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900;
      const g = a.createGain(); g.gain.value = 1.4;
      s.connect(f); f.connect(g); g.connect(a.destination); s.start();
    } catch (e) {}
  }
  // Įgarsinimas: garsai/<raktas>.mp3; jei failo nėra – tyliai praleidžiama
  let balsas = null;
  function sakyti(raktas) {
    if (!raktas) return;
    try { if (balsas) balsas.pause(); balsas = new Audio('garsai/' + raktas + '.mp3'); balsas.play().catch(() => {}); } catch (e) {}
  }
  function bombos(nust, raktas, vieta) {
    const N = 25, KIEK = nust.kiek || 3, Z = nust.zaidejai; // Z[0] slepia ir spėja pirmas
    const k = el('div', 'zd-kortele zd-nauja'); vieta.appendChild(k);
    let laimetojas = null; try { laimetojas = localStorage.getItem(raktas + '-laimejo'); } catch (e) {}
    if (laimetojas !== null) { pabaiga(+laimetojas, true); return; }

    const bomb = [new Set(), new Set()], sprogo = [0, 0];
    let fazė = 'laukti', kas = 0, dabBalsas = null;
    const antr = el('h2', 'zd-eile'), zin = el('p', 'zd-zinute'), tinklas = el('div', 'zd-bombos');
    const kartoti = el('button', 'zd-kartoti', '🔊'); kartoti.setAttribute('aria-label', 'Pakartoti');
    kartoti.onclick = () => sakyti(dabBalsas);
    const eilute = el('div', 'zd-zinute-eil'); eilute.append(zin, kartoti);
    const taskai = el('div', 'zd-taskai');
    const mygt = el('button', 'mygtukas didelis');
    const st = [];
    const uzdengti = el('button', 'mygtukas didelis', '🙈 Uždengti'); uzdengti.style.marginTop = '6px';
    uzdengti.onclick = () => {
      fazė = 'laukti'; atnaujinti(); tinklas.remove(); uzdengti.remove();
      if (kas === 0) pradziaSlepti(1); else pradetiZaidima();
    };
    for (let i = 0; i < N; i++) {
      const b = el('button', 'zd-st'); b.innerHTML = '🫙<span class="zd-zenkl"></span>';
      b.onclick = () => spausti(i); st.push(b); tinklas.appendChild(b);
    }
    const kalba = (txt, garsas) => { zin.textContent = txt; dabBalsas = garsas; sakyti(garsas); };
    const zr = z => z === 0 ? 'm' : 'e';
    pradziaSlepti(0);

    function pradziaSlepti(z) {
      kas = z; fazė = 'laukti';
      k.innerHTML = ''; antr.textContent = Z[z].vardas + ' slepia bombas';
      k.append(antr, eilute, mygt);
      kalba(`${Z[1 - z].vardas}, užsimerk ir nežiūrėk! 🙈 ${Z[z].kreipinys}, spausk mygtuką.`, 'slepia-' + zr(z));
      mygt.textContent = '💣 ' + Z[z].kreipinys + ', slepiam!'; mygt.hidden = false;
      mygt.onclick = () => {
        fazė = 'slepti'; mygt.hidden = true; uzdengti.hidden = true; k.append(tinklas, uzdengti);
        kalba(`${Z[z].kreipinys}, paliesk ${KIEK} stiklainius ir paslėpk juose bombas 💣`, 'paliesk-' + zr(z));
        atnaujinti();
      };
    }
    function atnaujinti() {
      st.forEach((b, i) => {
        const p = fazė === 'slepti' && bomb[kas].has(i);
        b.classList.toggle('pazym', p);
        b.querySelector('.zd-zenkl').textContent = p ? '💣' : '';
      });
    }
    function rodytiTaskus() {
      taskai.innerHTML = '';
      Z.forEach((z, i) => {
        const r = el('div', 'zd-taskas' + (i === kas && fazė === 'speti' ? ' dabar' : ''));
        r.textContent = z.vardas + ' ' + '💥'.repeat(sprogo[i]) + '⚪'.repeat(KIEK - sprogo[i]);
        taskai.appendChild(r);
      });
    }
    function spausti(i) {
      const b = st[i];
      if (fazė === 'slepti') {
        const m = bomb[kas], buvo = m.size;
        if (m.has(i)) m.delete(i); else if (m.size < KIEK) m.add(i);
        atnaujinti();
        uzdengti.hidden = m.size !== KIEK;
        if (m.size === KIEK && buvo !== KIEK) kalba('Paslėpta! 🤫 Spausk mygtuką „Uždengti“.', 'paslepta');
        else if (m.size !== KIEK) zin.textContent = `${Z[kas].kreipinys}, paliesk ${KIEK} stiklainius ir paslėpk juose bombas 💣`;
        return;
      }
      if (fazė !== 'speti' || b.classList.contains('atidarytas') || b.classList.contains('savas') || b.classList.contains('sprogo')) return;
      const priesas = 1 - kas;
      fazė = 'laukti';
      if (bomb[priesas].has(i)) {
        b.classList.add('sprogo'); b.firstChild.textContent = '💥';
        sprogimoGarsas(); k.classList.remove('zd-drebeti'); void k.offsetWidth; k.classList.add('zd-drebeti');
        if (navigator.vibrate) navigator.vibrate(400);
        sprogo[kas]++; rodytiTaskus();
        if (sprogo[kas] >= KIEK) {
          fazė = 'baigta';
          antr.textContent = '💥 BUM! 💥';
          zin.textContent = `${Z[kas].vardas} susprogdino visas ${KIEK} bombas!`; dabBalsas = null;
          setTimeout(() => {
            st.forEach(x => { if (!x.classList.contains('sprogo') && [...bomb[0], ...bomb[1]].includes(st.indexOf(x))) { x.firstChild.textContent = '💣'; x.classList.add('pazym'); } });
          }, 700);
          setTimeout(() => { try { localStorage.setItem(raktas + '-laimejo', priesas); } catch (e) {} pabaiga(priesas, false); }, 2600);
          return;
        }
        antr.textContent = '💥 BUM! 💥';
        setTimeout(() => kalba(`${Z[kas].vardas} susprogdino bombą! Liko ${KIEK - sprogo[kas]}.`, 'bum'), 700);
        setTimeout(() => { kas = priesas; toliau(); }, 3600);
        return;
      }
      if (bomb[kas].has(i)) {
        b.classList.add('savas'); b.firstChild.textContent = '💣';
        kalba('Ups! Tai tavo paties bomba – tau ji nepavojinga 😅', 'savo');
      } else {
        b.classList.add('atidarytas'); b.firstChild.textContent = '✨';
        kalba('Tuščia, uff! 😮‍💨', 'tuscia');
      }
      setTimeout(() => { kas = priesas; toliau(); }, bomb[kas].has(i) ? 3800 : 1800);
    }
    // Jei abu paslėpė bombą tame pačiame stiklainyje, gali nebelikti ko atidaryti – tada laimi mažiau susprogdinęs
    function toliau() {
      const liko = st.some(x => !x.classList.contains('atidarytas') && !x.classList.contains('savas') && !x.classList.contains('sprogo'));
      if (liko) { eile(); return; }
      fazė = 'baigta';
      const w = sprogo[0] === sprogo[1] ? -1 : (sprogo[0] < sprogo[1] ? 0 : 1);
      try { localStorage.setItem(raktas + '-laimejo', w); } catch (e) {}
      pabaiga(w, false);
    }
    function pradetiZaidima() {
      k.innerHTML = '';
      antr.textContent = 'Ieškom bombų!';
      kalba(`Atidarinėkite stiklainius paeiliui. Kas susprogdins visas ${KIEK} kito bombas – pralaimės! 💣`, 'pradedam');
      const p = el('button', 'mygtukas didelis', '▶ Pradedam!');
      p.onclick = () => { p.remove(); k.insertBefore(taskai, eilute); k.appendChild(tinklas); kas = 0; eile(); };
      k.append(antr, eilute, p);
    }
    function eile() {
      fazė = 'speti';
      k.classList.remove('zd-drebeti');
      antr.textContent = Z[kas].vardas + ' renkasi';
      rodytiTaskus();
      kalba(`${Z[kas].kreipinys}, tavo eilė! Kurį stiklainį atidarysi?`, 'eile-' + zr(kas));
    }
    function pabaiga(w, senas) {
      if (!senas && window.zvaigzdes) window.zvaigzdes();
      if (!senas && w >= 0) sakyti('laimejo-' + zr(w));
      const blokas = el('div', 'zd-kortele zd-nauja');
      if (w >= 0) {
        blokas.appendChild(el('div', 'zd-dovana', `🏆 Laimėjo ${Z[w].vardas}!`));
        blokas.appendChild(el('p', 'zd-zinute', `${Z[w].kreipinys}, spausk ir pažiūrėk elfo užuominą!`));
      } else {
        blokas.appendChild(el('div', 'zd-dovana', '🤝 Lygiosios! Laimėjote abu!'));
        blokas.appendChild(el('p', 'zd-zinute', 'Spauskite ir pažiūrėkite elfo užuominą!'));
      }
      const v = el('video', 'zd-uzuomina'); v.src = nust.video; v.playsInline = true; v.controls = true; v.preload = 'auto'; v.hidden = true;
      const myg = el('button', 'mygtukas didelis', '▶ Elfo užuomina');
      myg.onclick = () => { if (balsas) balsas.pause(); myg.remove(); v.hidden = false; v.play().catch(() => {}); };
      blokas.append(myg, v);
      const vel = el('button', 'mygtukas antras', 'Žaisti dar kartą 🔁'); vel.style.marginTop = '14px';
      vel.onclick = () => { try { localStorage.removeItem(raktas + '-laimejo'); } catch (e) {} bombos(nust, raktas, (vieta.innerHTML = '', vieta)); };
      blokas.appendChild(vel);
      if (senas) { k.replaceWith(blokas); }
      else { k.after(blokas); }
      blokas.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // ---------- Po kuria stiklinaite dovanėlė ----------
  function stiklines(laukas, pabaiga) {
    const N = 3;
    const zinute = el('p', 'zd-zinute', 'Žiūrėk, kur dovanėlė…');
    const stalas = el('div', 'zd-stalas');
    laukas.append(zinute, stalas);
    const vietos = [0, 1, 2]; // puodelis i stovi vietoje vietos[i]
    let dovanosPuodelis = 0, galimaSpausti = false;
    const dovana = el('div', 'zd-dovanele', '🎁');
    stalas.appendChild(dovana);
    const puodeliai = [];
    for (let i = 0; i < N; i++) {
      const p = el('button', 'zd-puodelis'); p.setAttribute('aria-label', 'Stiklinaitė');
      p.onclick = () => spausti(i);
      stalas.appendChild(p); puodeliai.push(p);
    }
    const x = v => `calc(${v} * (100% / 3) + (100% / 6))`;
    function padeti(i, kilsta, aukstyn = 0) {
      const p = puodeliai[i];
      p.style.left = x(vietos[i]);
      p.style.transform = `translate(-50%, ${kilsta ? -62 : aukstyn}%)`;
    }
    function padetiDovana() { dovana.style.left = x(vietos[dovanosPuodelis]); }

    async function raundas() {
      galimaSpausti = false;
      dovanosPuodelis = Math.floor(Math.random() * N);
      zinute.textContent = 'Žiūrėk, kur dovanėlė…';
      stalas.classList.remove('greitai');
      padetiDovana(); dovana.style.opacity = 1;
      puodeliai.forEach((p, i) => padeti(i, true));
      await laukti(1600);
      puodeliai.forEach((p, i) => padeti(i, false));
      await laukti(600);
      dovana.style.opacity = 0;
      zinute.textContent = 'Maišom! 🔀';
      stalas.classList.add('maisoma');
      for (let k = 0; k < 7; k++) {
        const a = Math.floor(Math.random() * N); let b = Math.floor(Math.random() * (N - 1)); if (b >= a) b++;
        const ia = vietos.indexOf(a), ib = vietos.indexOf(b);
        vietos[ia] = b; vietos[ib] = a;
        padeti(ia, false, -18); padeti(ib, false, 10);
        await laukti(480);
        padeti(ia, false); padeti(ib, false);
        await laukti(80);
      }
      stalas.classList.remove('maisoma');
      padetiDovana();
      zinute.textContent = 'Po kuria stiklinaite dovanėlė? Paliesk!';
      galimaSpausti = true;
    }

    async function spausti(i) {
      if (!galimaSpausti) return;
      galimaSpausti = false;
      dovana.style.opacity = 1;
      padeti(i, true);
      if (i === dovanosPuodelis) {
        zinute.textContent = 'Radai! 🎉';
        await laukti(900);
        pabaiga();
      } else {
        zinute.textContent = 'Čia tuščia… Bandom dar kartą!';
        puodeliai[i].classList.add('tuscias');
        await laukti(900);
        padeti(dovanosPuodelis, true);
        await laukti(1300);
        puodeliai[i].classList.remove('tuscias');
        raundas();
      }
    }
    raundas();
  }

  // ---------- Atminties žaidimas (porų paieška) ----------
  function atmintis(laukas, nuotraukos, pabaiga) {
    const zinute = el('p', 'zd-zinute', 'Rask poras! Apversk po dvi korteles.');
    const tinklas = el('div', 'zd-atmintis');
    laukas.append(zinute, tinklas);
    const kortos = mesti([...nuotraukos, ...nuotraukos]);
    let atverstos = [], rasta = 0, uzimta = false;
    kortos.forEach(src => {
      const k = el('button', 'zd-korta');
      k.innerHTML = '<span class="zd-nugara">🎄</span><span class="zd-veidas"></span>';
      k.querySelector('.zd-veidas').style.backgroundImage = `url("${src}")`;
      k.dataset.src = src;
      k.onclick = async () => {
        if (uzimta || k.classList.contains('atversta')) return;
        k.classList.add('atversta'); atverstos.push(k);
        if (atverstos.length < 2) return;
        uzimta = true;
        const [a, b] = atverstos; atverstos = [];
        if (a.dataset.src === b.dataset.src) {
          await laukti(350);
          a.classList.add('rasta'); b.classList.add('rasta');
          rasta++;
          zinute.textContent = rasta < nuotraukos.length ? `Pora! Liko ${nuotraukos.length - rasta}` : 'Visos poros rastos! 🎉';
          uzimta = false;
          if (rasta === nuotraukos.length) { await laukti(800); pabaiga(); }
        } else {
          await laukti(950);
          a.classList.remove('atversta'); b.classList.remove('atversta');
          uzimta = false;
        }
      };
      tinklas.appendChild(k);
    });
  }
})();
