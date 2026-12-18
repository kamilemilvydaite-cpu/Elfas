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
