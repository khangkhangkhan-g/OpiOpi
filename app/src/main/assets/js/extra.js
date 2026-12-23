// ---------- YKI practice (level 3): reading, listening, writing, speaking ----------
const YKI = {
  read: [
    { t: 'Taloyhtiön tiedote\n\nHyvät asukkaat! Pihalla tehdään korjaustöitä 10.3. alkaen 14.3. asti Autoja ei saa pysäköidä talon edessä näinä päivinä. Pesutupa on suljettu tiistaina 11.3. Roskakatos siirretään väliaikaisesti talon taakse. Lisätietoja antaa huoltoyhtiö, puhelin 040 123 4567.\n\nHallitus',
      q: [['Mitä pihalla tehdään?', 'What is being done in the yard?', 'Ngoài sân đang làm gì?', 'korjaustöitä', 'juhlia;siivousta'],
          ['Milloin pesutupa on kiinni?', 'When is the laundry room closed?', 'Khi nào phòng giặt đóng cửa?', 'tiistaina', 'maanantaina;koko viikon'],
          ['Missä roskakatos on korjausten aikana?', 'Where is the bin shelter during the repairs?', 'Trong lúc sửa chữa, chỗ đổ rác ở đâu?', 'talon takana', 'talon edessä;kadulla']] },
    { t: 'Hei Minh!\n\nKiitos hakemuksestasi. Haluaisimme kutsua sinut työhaastatteluun torstaina 20.3. kello 10. Haastattelu on toimistollamme osoitteessa Isokatu 8. Ota mukaan henkilökortti ja todistukset. Jos aika ei sovi, soita minulle numeroon 044 555 1234.\n\nYstävällisin terveisin\nLaura Niemi, Kahvila Aurinko',
      q: [['Miksi Laura kirjoittaa?', 'Why is Laura writing?', 'Vì sao Laura viết thư?', 'Hän kutsuu Minhin haastatteluun.', 'Hän tilaa kahvia.;Hän peruu työvuoron.'],
          ['Mitä Minhin pitää ottaa mukaan?', 'What must Minh bring?', 'Minh phải mang theo gì?', 'henkilökortti ja todistukset', 'passi ja kuvat;tietokone'],
          ['Mitä Minh tekee, jos aika ei sovi?', 'What does Minh do if the time doesn\'t suit?', 'Minh làm gì nếu giờ hẹn không tiện?', 'Hän soittaa Lauralle.', 'Hän lähettää viestin.;Hän menee toimistolle.']] },
    { t: 'Kokkolan kaupunginkirjasto\n\nKirjasto on avoinna maanantaista torstaihin kello 10 ja 19 välillä ja perjantaisin kello 10 ja 17 välillä. Lauantaisin kirjasto on auki kello 10 ja 15 välillä. Sunnuntaisin kirjasto on suljettu. Kirjastokortin saat ilmaiseksi, kun näytät henkilökortin. Lainat voi uusia netissä.',
      q: [['Milloin kirjasto on suljettu?', 'When is the library closed?', 'Khi nào thư viện đóng cửa?', 'sunnuntaisin', 'lauantaisin;perjantaisin'],
          ['Mitä kirjastokortti maksaa?', 'What does the library card cost?', 'Thẻ thư viện giá bao nhiêu?', 'Se on ilmainen.', 'Se maksaa 5 euroa.;Se maksaa 10 euroa.'],
          ['Miten lainat voi uusia?', 'How can loans be renewed?', 'Gia hạn sách mượn bằng cách nào?', 'netissä', 'vain kirjastossa;puhelimella']] }
  ],
  listen: [
    { t: 'Hyvät matkustajat. Juna Helsinkiin lähtee tänään raiteelta kolme, ei raiteelta yksi. Juna on noin kymmenen minuuttia myöhässä. Ravintolavaunu on junan keskellä. Kiitos.',
      q: [['Mihin juna menee?', 'Where is the train going?', 'Tàu đi đâu?', 'Helsinkiin', 'Ouluun;Vaasaan'],
          ['Miltä raiteelta juna lähtee?', 'From which track does the train leave?', 'Tàu khởi hành từ đường ray nào?', 'raiteelta kolme', 'raiteelta yksi;raiteelta kaksi'],
          ['Paljonko juna on myöhässä?', 'How late is the train?', 'Tàu trễ bao lâu?', 'noin kymmenen minuuttia', 'noin viisi minuuttia;tunnin']] },
    { t: 'Hei, täällä on Tiina terveysasemalta. Soitan, koska huomisen aikasi pitää siirtää. Lääkäri on sairas. Uusi aika on perjantaina kello yksitoista. Jos aika ei sovi, soita meille aamulla kahdeksan ja kymmenen välillä. Kiitos, hei.',
      q: [['Miksi Tiina soittaa?', 'Why does Tiina call?', 'Vì sao Tiina gọi?', 'Aika pitää siirtää.', 'Lääkäri haluaa lisää tietoja.;Lasku on maksamatta.'],
          ['Milloin on uusi aika?', 'When is the new time?', 'Giờ hẹn mới là khi nào?', 'perjantaina kello 11', 'torstaina kello 11;perjantaina kello 8'],
          ['Milloin voi soittaa?', 'When can you call?', 'Có thể gọi lại khi nào?', 'aamulla kello 8 ja 10 välillä', 'illalla;koko päivän']] },
    { t: 'Tervetuloa Kokkolan uimahalliin! Uimahalli suljetaan tänään jo kello 18, koska altaassa tehdään huoltotöitä. Huomenna uimahalli on taas auki normaalisti kello 6 ja 21 välillä. Kuntosali on auki koko illan.',
      q: [['Milloin uimahalli suljetaan tänään?', 'When does the pool close today?', 'Hôm nay bể bơi đóng cửa lúc mấy giờ?', 'kello 18', 'kello 21;kello 6'],
          ['Miksi uimahalli suljetaan aikaisin?', 'Why does the pool close early?', 'Vì sao bể bơi đóng cửa sớm?', 'Altaassa tehdään huoltotöitä.', 'Henkilökunta on sairas.;On juhlapäivä.'],
          ['Mikä on auki koko illan?', 'What is open all evening?', 'Cái gì mở cửa cả buổi tối?', 'kuntosali', 'allas;kahvila']] }
  ],
  write: [
    { p: ['Your friend invited you to a birthday party on Saturday, but you can\'t come. Write a message of 30 to 50 words: thank them, say why, suggest another time.', 'Bạn được mời dự sinh nhật vào thứ Bảy nhưng không đến được. Viết tin nhắn 30 đến 50 từ: cảm ơn, nói lý do, đề nghị lúc khác.'],
      m: 'Hei Anna! Kiitos kutsusta! Valitettavasti en pääse lauantaina, koska olen töissä koko päivän. Voisimmeko tavata ensi viikolla? Voisin tarjota kahvit. Hyvää syntymäpäivää jo etukäteen! Terveisin Minh',
      r: [['30 words or more', '30 từ trở lên', s => s.w.length >= 30], ['thanks', 'lời cảm ơn', s => /\bkiitos/.test(s.t)], ['a reason', 'lý do', s => /\b(koska|sillä)\b/.test(s.t)], ['another time', 'đề nghị lúc khác', s => /\b(voisimme|voisimmeko|entä|ensi|toisena|myöhemmin)\b/.test(s.t)]] },
    { p: ['The washing machine in your flat is broken. Write an email of 40 to 60 words to the maintenance company: what is wrong, since when, when you are at home.', 'Máy giặt trong căn hộ bị hỏng. Viết email 40 đến 60 từ cho công ty bảo trì: hỏng thế nào, từ khi nào, khi nào bạn ở nhà.'],
      m: 'Hyvä vastaanottaja, asuntoni pesukone ei toimi. Se on ollut rikki maanantaista lähtien. Kone ei ota vettä, ja näytössä on virheilmoitus. Olen kotona arkisin kello 16 jälkeen. Voisiko huoltomies tulla tällä viikolla? Osoitteeni on Rantakatu 5 B 12. Ystävällisin terveisin, Minh Nguyen',
      r: [['40 words or more', '40 từ trở lên', s => s.w.length >= 40], ['a greeting', 'lời chào', s => /\b(hyvä|hei|moi)\b/.test(s.t)], ['since when', 'từ khi nào', s => /\b(lähtien|alkaen|asti|eilen|viikko|viikolla|maanantaista|tiistaista)\b/.test(s.t)], ['when at home', 'khi nào ở nhà', s => /\bkotona\b/.test(s.t)], ['a closing', 'lời kết', s => /\b(terveisin|kiitos)\b/.test(s.t)]] },
    { p: ['Is it better to live in a small town or in a big city? Write your opinion in 50 to 70 words.', 'Sống ở thị trấn nhỏ hay thành phố lớn thì tốt hơn? Viết ý kiến của bạn trong 50 đến 70 từ.'],
      m: 'Minun mielestäni pienessä kaupungissa on hyvä asua. Kokkolassa kaikki on lähellä, ja voin pyöräillä kouluun. Asuminen on myös halvempaa kuin Helsingissä. Toisaalta isossa kaupungissa on enemmän työpaikkoja ja harrastuksia. Nyt opiskelen, joten pieni kaupunki sopii minulle hyvin, mutta tulevaisuudessa haluaisin ehkä muuttaa isompaan kaupunkiin.',
      r: [['50 words or more', '50 từ trở lên', s => s.w.length >= 50], ['your opinion', 'ý kiến của bạn', s => /\b(mielestäni|minusta|ajattelen)\b/.test(s.t)], ['a reason', 'lý do', s => /\b(koska|sillä|joten)\b/.test(s.t)], ['the other side', 'mặt khác', s => /\b(toisaalta|mutta|kuitenkin)\b/.test(s.t)]] }
  ],
  speak: [
    { p: ['Kerro itsestäsi: nimi, kotimaa, asuinpaikka, opiskelu ja vapaa-aika.', 'Introduce yourself: name, home country, where you live, studies, free time.', 'Giới thiệu bản thân: tên, quê, nơi ở, việc học, thời gian rảnh.'],
      m: 'Hei, olen Minh. Olen kotoisin Vietnamista. Asun nyt Kokkolassa ja opiskelen Centriassa liiketaloutta. Vapaa-ajalla tykkään soittaa kitaraa ja käydä kuntosalilla.' },
    { p: ['Olet kaupassa. Ostit eilen takin, mutta se on liian pieni. Mitä sanot myyjälle?', 'You bought a coat yesterday, but it is too small. What do you say to the shop assistant?', 'Hôm qua bạn mua áo khoác nhưng nó quá nhỏ. Bạn nói gì với người bán?'],
      m: 'Hei! Ostin tämän takin eilen, mutta se on liian pieni. Voinko vaihtaa sen isompaan? Kuitti on tässä.' },
    { p: ['Kerro, mitä teet mieluiten viikonloppuna ja miksi.', 'Tell what you like to do most at the weekend and why.', 'Kể bạn thích làm gì nhất vào cuối tuần và vì sao.'],
      m: 'Viikonloppuna teen mieluiten jotain ulkona. Kävelen meren rannalla tai pyöräilen. Se on rentouttavaa, koska viikolla istun paljon koulussa. Illalla tapaan usein ystäviä ja laitamme ruokaa yhdessä.' }
  ]
};
const startYki = () => {
  run([{ t: 'yk', k: 'read', s: pick(YKI.read) }, { t: 'yk', k: 'listen', s: pick(YKI.listen) }, { t: 'yw', s: pick(YKI.write) }, { t: 'ys', s: pick(YKI.speak) }], { unit: null, title: 'YKI', ykiS: true });
};
const ykRender = e => {
  qHead(null); $('qtitle').textContent = 'YKI';
  const s = e.s, k = isVi() ? 1 : 0, q = $('qq');
  q.classList.add('teach'); document.querySelector('.qband').classList.add('rdb');
  Q.yk = { e, ans: {}, plays: 0, checked: false };
  const head = e.k === 'read' ? '<span class="tk">' + esc(L2('Reading', 'Đọc hiểu')) + '</span><div class="ytxt">' + esc(s.t).replace(/\n/g, '<br>') + '</div>'
    : '<span class="tk">' + esc(L2('Listening: twice at most', 'Nghe hiểu: tối đa 2 lần')) + '</span><button type="button" class="bigp" id="ykplay">' + SPK + '</button><p class="rdh" id="ykpc"></p>';
  q.innerHTML = '<div class="tcard">' + head + s.q.map((a, i) => '<div class="yq"><b>' + (i + 1) + '. ' + paint(a[0]) + '</b><small>' + esc(a[1 + k]) + '</small>' +
    shuf([a[3], ...a[4].split(';')]).map(o => '<button type="button" class="yo" data-q="' + i + '" data-v="' + esc(o) + '">' + paint(o) + '</button>').join('') + '</div>').join('') + '</div>';
  setInputs('next'); $('qgo').textContent = t('check');
  if (e.k === 'listen') ykPlay();
};
const ykPlay = () => { const y = Q.yk; if (y.plays >= 2) return; y.plays++; say(y.e.s.t, null, .9); $('ykpc').textContent = L2('Played ', 'Đã nghe ') + y.plays + t('of') + '2'; if (y.plays >= 2) $('ykplay').disabled = true; };
const ykCheck = () => {
  const y = Q.yk; if (y.checked) return false;
  y.checked = true;
  y.e.s.q.forEach((a, i) => { Q.n++; const pickd = y.ans[i]; if (pickd === a[3]) Q.right++; if (Q.mock) mockAdd(y.e.k, pickd === a[3] ? 1 : 0, 1);
    for (const b of $('qq').querySelectorAll('.yo[data-q="' + i + '"]')) { b.disabled = true; if (b.dataset.v === a[3]) b.classList.add('ok'); else if (b.dataset.v === pickd) b.classList.add('bad'); } });
  if (y.e.k === 'listen') $('qq').querySelector('.tcard').insertAdjacentHTML('beforeend', '<p class="rdh">' + esc(L2('Transcript', 'Lời thoại')) + '</p><div class="ytxt">' + paint(y.e.s.t) + '</div>');
  $('qgo').textContent = t('next'); return true;
};
const ywRender = e => {
  qHead(null); $('qtitle').textContent = 'YKI'; const s = e.s, k = isVi() ? 1 : 0;
  $('qq').classList.add('teach'); document.querySelector('.qband').classList.add('rdb'); Q.wr = false;
  $('qq').innerHTML = '<div class="tcard"><span class="tk">' + esc(L2('Writing', 'Viết')) + '</span><p class="vh">' + esc(s.p[k]) + '</p><textarea id="wrt" rows="6" spellcheck="false" autocapitalize="sentences"></textarea><p class="rdh" id="wcount">0 ' + esc(L2('words', 'từ')) + '</p><ul class="wreq">' +
    s.r.map(r => '<li>' + esc(r[k]) + '</li>').join('') + '</ul><div id="wrm"></div></div>';
  $('wrt').addEventListener('input', () => { $('wcount').textContent = $('wrt').value.trim().split(/\s+/).filter(Boolean).length + ' ' + L2('words', 'từ'); });
  setInputs('next'); $('qgo').textContent = t('check');
};
const ywCheck = () => {
  const e = cur2(); if (Q.wr) return false; Q.wr = true;
  const s = e.s, k = isVi() ? 1 : 0, raw = $('wrt').value, txt = raw.toLowerCase();
  const st = { raw, t: txt, w: txt.split(/[^\p{L}0-9]+/u).filter(Boolean), n: raw.split(/[.!?]+/).filter(x => x.trim()).length };
  const res = s.r.map(r => r[2](st)); Q.n++; if (res.every(Boolean)) Q.right++; if (Q.mock) mockAdd('write', res.filter(Boolean).length, res.length);
  $('qq').querySelector('.wreq').innerHTML = s.r.map((r, i) => '<li class="' + (res[i] ? 'ok' : 'no') + '">' + esc(r[k]) + '</li>').join('');
  $('wrm').innerHTML = '<p class="rdh">' + esc(t('model')) + '</p><p class="rh">' + paint(s.m) + '</p>';
  $('qgo').textContent = t('next'); return true;
};
// speaking: 30 seconds to think, 60 seconds to speak, then an example
const ysRender = e => {
  qHead(null); $('qtitle').textContent = 'YKI'; const s = e.s, k = isVi() ? 1 : 0;
  $('qq').classList.add('teach'); document.querySelector('.qband').classList.add('rdb');
  Q.ys = { phase: 0, timer: null };
  $('qq').innerHTML = '<div class="tcard"><span class="tk">' + esc(L2('Speaking', 'Nói')) + '</span><p class="vh">' + paint(s.p[0]) + '</p><p class="rdh">' + esc(s.p[1 + k]) + '</p><div class="ytime"><i id="ybar"></i></div><p class="rdh" id="ylab">' + esc(L2('Think for 30 seconds', 'Suy nghĩ 30 giây')) + '</p><div id="wrm"></div></div>';
  say(s.p[0], null); ysTimer(30, () => { Q.ys.phase = 1; $('ylab').textContent = L2('Speak now, 60 seconds', 'Nói đi, 60 giây'); $('qgo').textContent = L2('Done', 'Xong'); ysTimer(60, ysEnd); });
  setInputs('next'); $('qgo').textContent = L2('Start speaking', 'Bắt đầu nói');
};
const ysTimer = (sec, done) => {
  clearInterval(Q.ys.timer); const t0 = Date.now(), bar = $('ybar');
  Q.ys.timer = setInterval(() => { const p = (Date.now() - t0) / (sec * 1000); if (bar) bar.style.width = Math.min(100, p * 100) + '%'; if (p >= 1) { clearInterval(Q.ys.timer); done(); } }, 200);
};
const ysEnd = () => {
  clearInterval(Q.ys.timer); Q.ys.phase = 2; Q.n++; Q.right++;
  const s = cur2().s; $('ylab').textContent = '';
  $('wrm').innerHTML = '<p class="rdh">' + esc(t('model')) + '</p><button type="button" class="exr ex" data-say="' + esc(s.m) + '"><span><b>' + paint(s.m) + '</b></span>' + SPK + '</button>';
  say(s.m, null); $('qgo').textContent = Q.mock ? t('next') : t('finish');
  if (Q.mock) $('wrm').insertAdjacentHTML('beforeend', ysRate());
};
const ysNext = () => {
  const y = Q.ys; if (!y) return false;
  if (y.phase === 0) { y.phase = 1; $('ylab').textContent = L2('Speak now, 60 seconds', 'Nói đi, 60 giây'); $('qgo').textContent = L2('Done', 'Xong'); ysTimer(60, ysEnd); return true; }
  if (y.phase === 1) { ysEnd(); return true; }
  clearInterval(y.timer); Q.ys = null; return false;
};
$('qq').addEventListener('click', e => {
  if (!Q || !Q.yk) return;
  if (e.target.closest('#ykplay')) return ykPlay();
  const b = e.target.closest('.yo'); if (!b || Q.yk.checked) return;
  Q.yk.ans[b.dataset.q] = b.dataset.v;
  for (const o of $('qq').querySelectorAll('.yo[data-q="' + b.dataset.q + '"]')) o.classList.toggle('sel', o === b);
  say(b.dataset.v, null);
});

// ---------- hands-free: listen slowly, repeat aloud, listen at normal speed ----------
const startHands = () => {
  const pool = shuf(sentPool()).slice(0, 40);
  if (!pool.length) return;
  run([{ t: 'hf', pool }], { unit: null, title: L2('Hands-free', 'Nghe rảnh tay'), hfS: true });
};
let hfTok = 0;
const hfRender = e => {
  qHead(null); $('qtitle').textContent = L2('Hands-free', 'Nghe rảnh tay');
  $('qq').classList.add('teach'); Q.hf = { i: 0, on: true, pool: e.pool };
  setInputs('next'); $('qgo').textContent = L2('Pause', 'Tạm dừng');
  hfStep();
};
const hfShow = (s, lab) => { $('qq').innerHTML = '<div class="tcard"><span class="tk">' + esc(lab) + '</span><p class="hfw">' + (typeof il === 'function' ? il(s.fi) : paint(s.fi)) + '</p><p class="rdh">' + esc(isVi() ? s.vi : s.en) + '</p><p class="rdh">' + (Q.hf.i + 1) + t('of') + Q.hf.pool.length + '</p></div>'; };
const hfStep = () => {
  const h = Q && Q.hf; if (!h || !h.on) return;
  const my = ++hfTok, s = h.pool[h.i % h.pool.length], wait = (ms, f) => setTimeout(() => { if (my === hfTok && Q && Q.hf && Q.hf.on) f(); }, ms);
  hfShow(s, L2('Listen slowly', 'Nghe chậm'));
  say(s.fi, null, .7);
  const again = () => { hfShow(s, L2('Listen again', 'Nghe lại')); say(s.fi, null, 1); ttsNext = () => wait(1500, () => { h.i++; tick(); hfStep(); }); };
  ttsNext = () => wait(400, () => {
    hfShow(s, L2('Say it aloud', 'Đọc to theo'));
    if (!STT) return wait(Math.max(2500, s.fi.length * 90), again);
    // on the phone: listen, then show which words came through
    let done = false; const fin = () => { if (done) return; done = true; window.__sttHook = null; const m = $('hfmic'); if (m) m.remove(); wait(1400, again); };
    window.__sttHook = (type, v) => {
      if (type === 'start') { const m = $('hfmic'); if (m) m.classList.add('on'); return; }
      if (my !== hfTok) { window.__sttHook = null; return; }
      if (type === 'result' && (v || []).length) {
        const best = v.map(String).sort((a, b2) => heardScore(b2, s.fi) - heardScore(a, s.fi))[0], heard = toks(best).map(fold), words = s.fi.split(' ');
        const hit = words.map(w => heard.includes(fold(norm(w)))), sc = hit.filter(Boolean).length / words.length;
        $('qq').querySelector('.tcard').insertAdjacentHTML('beforeend', '<p class="shres">' + words.map((w, i) => '<span class="ph ' + (hit[i] ? 'ok' : 'no') + '">' + esc(w) + '</span>').join(' ') + '</p>');
        if (typeof chime === 'function') chime(sc >= .6 ? 'ok' : 'no'); Q.n++; if (sc >= .6) Q.right++;
      }
      fin();
    };
    $('qq').querySelector('.tcard').insertAdjacentHTML('beforeend', '<span class="dmic on hfm" id="hfmic">' + MIC + esc(L2('Listening', 'Đang nghe')) + '</span>');
    try { window.AndroidSTT.listen(); } catch (x) { fin(); }
    setTimeout(() => { if (!done && my === hfTok) fin(); }, 9000);
  });
};
const hfToggle = () => { const h = Q.hf; h.on = !h.on; hfTok++; ttsNext = null; if (!h.on) { try { if (A) A.stop(); else if (synth) synth.cancel(); } catch (e) {} } $('qgo').textContent = h.on ? L2('Pause', 'Tạm dừng') : L2('Continue', 'Tiếp tục'); if (h.on) hfStep(); };
const hfStop = () => { if (Q && Q.hf) { Q.hf.on = false; hfTok++; ttsNext = null; window.__sttHook = null; } };

// ---------- progress: tap the day counter ----------
const dayKey = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
const statsOpen = () => {
  const H = S.hist || {}, k = isVi() ? 1 : 0;
  let streak = 0; const d0 = new Date(); if (!(H[dayKey(d0)] > 0)) d0.setDate(d0.getDate() - 1);
  while (H[dayKey(d0)] > 0 && streak < 3650) { streak++; d0.setDate(d0.getDate() - 1); }
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [d, H[dayKey(d)] || 0]; }), mx = Math.max(GOAL(), ...days.map(x => x[1]));
  const done = PATH.filter(u => gBest(u.id) >= 80), words = V.filter(u => gBest(u.id) >= 80).reduce((a, u) => a + u.w.length, 0);
  const total = Object.values(H).reduce((a, b) => a + b, 0);
  const wd = isVi() ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] : ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
  $('th').textContent = L2('Progress', 'Tiến độ'); $('sets').hidden = true;
  $('kv').className = 'st'; $('kv').innerHTML = '' +
    '<div class="sn"><div><b>' + streak + '</b><small>' + esc(L2('days in a row', 'ngày liên tiếp')) + '</small></div><div><b>' + done.length + '</b><small>' + esc(L2('lessons done', 'bài đã xong')) + '</small></div><div><b>' + words + '</b><small>' + esc(L2('words learned', 'từ đã học')) + '</small></div><div><b>' + total + '</b><small>' + esc(L2('answers', 'câu đã làm')) + '</small></div></div>' +
    calHtml() +
    '<div class="ss">' + Object.keys(SKILL).map(s2 => { const e2 = (S.err || {})[s2]; if (!e2 || e2[1] < 3) return ''; const p = Math.round(100 * (1 - e2[0] / e2[1])); return '<div><span>' + esc(SKILL[s2][k]) + '</span><span class="mbar"><i style="width:' + p + '%"></i></span><em>' + p + '%</em></div>'; }).join('') + '</div>' +
    (() => { const f = revForecast(); return '<div class="sfc"><div><b>' + f.today + '</b><small>' + esc(L2('to review today', 'cần ôn hôm nay')) + '</small></div><div><b>' + f.tomorrow + '</b><small>' + esc(L2('tomorrow', 'ngày mai')) + '</small></div></div>'; })();
  if (window.statsExtra) statsExtra();
  $('ov').hidden = false; document.querySelector('#ov .card').scrollTop = 0;
};
$('ov').addEventListener('click', e => {
  if (e.target === $('ov')) return endTour();
});
$('stat').addEventListener('click', statsOpen);
