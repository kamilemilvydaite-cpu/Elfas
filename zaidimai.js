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
