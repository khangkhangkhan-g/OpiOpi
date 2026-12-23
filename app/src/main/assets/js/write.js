// ---------- Sentence writing: order, rewrite, translate, join, free writing ----------
// join two sentences: [first, second, linking word, joined, English, Vietnamese]
const JOIN = [
  ['Asun Kokkolassa.', 'Opiskelen Centriassa.', 'ja', 'Asun Kokkolassa ja opiskelen Centriassa.', 'I live in Kokkola and study at Centria.', 'Tôi sống ở Kokkola và học ở Centria.', ["Asun Kokkolassa ja opiskelen Centriassa.", "Minä asun Kokkolassa ja minä opiskelen Centriassa."]],
  ['Menen kauppaan.', 'Ostan maitoa.', 'ja', 'Menen kauppaan ja ostan maitoa.', 'I go to the shop and buy milk.', 'Tôi đi đến cửa hàng và mua sữa.', ["Menen kauppaan ostamaan maitoa."]],
  ['Puhun englantia.', 'En puhu ruotsia.', 'mutta', 'Puhun englantia, mutta en puhu ruotsia.', 'I speak English, but I don\'t speak Swedish.', 'Tôi nói tiếng Anh, nhưng không nói tiếng Thụy Điển.'],
  ['Haluan tulla.', 'Minulla ei ole aikaa.', 'mutta', 'Haluan tulla, mutta minulla ei ole aikaa.', 'I want to come, but I don\'t have time.', 'Tôi muốn đến, nhưng tôi không có thời gian.', ["Haluaisin tulla, mutta minulla ei ole aikaa."]],
  ['En osta kahvia.', 'Säästän rahaa.', 'koska', 'En osta kahvia, koska säästän rahaa.', 'I don\'t buy coffee because I am saving money.', 'Tôi không mua cà phê vì tôi đang tiết kiệm tiền.', ["Koska säästän rahaa, en osta kahvia."]],
  ['Olen väsynyt.', 'Nukuin huonosti.', 'koska', 'Olen väsynyt, koska nukuin huonosti.', 'I am tired because I slept badly.', 'Tôi mệt vì tôi ngủ không ngon.', ["Koska nukuin huonosti, olen väsynyt.", "Olen väsynyt, koska nukuin huonosti yöllä."]],
  ['En mene ulos.', 'On liian kylmä.', 'koska', 'En mene ulos, koska on liian kylmä.', 'I am not going out because it is too cold.', 'Tôi không ra ngoài vì trời quá lạnh.', ["En mene ulos, koska ulkona on liian kylmä.", "Koska on liian kylmä, en mene ulos."]],
  ['Opiskelen suomea.', 'Haluan tehdä töitä Suomessa.', 'koska', 'Opiskelen suomea, koska haluan tehdä töitä Suomessa.', 'I study Finnish because I want to work in Finland.', 'Tôi học tiếng Phần Lan vì tôi muốn làm việc ở Phần Lan.', ["Opiskelen suomea, koska haluan työskennellä Suomessa.", "Opiskelen suomea, koska haluan olla töissä Suomessa."]],
  ['Tiedän.', 'Hän asuu täällä.', 'että', 'Tiedän, että hän asuu täällä.', 'I know that he lives here.', 'Tôi biết rằng anh ấy sống ở đây.'],
  ['Hän sanoo.', 'Kurssi on vaikea.', 'että', 'Hän sanoo, että kurssi on vaikea.', 'She says that the course is difficult.', 'Cô ấy nói rằng khóa học khó.', ["Hän sanoo, että kurssi on vaikea."]],
  ['Olen kotona.', 'Soitan sinulle.', 'kun', 'Soitan sinulle, kun olen kotona.', 'I will call you when I am at home.', 'Tôi sẽ gọi cho bạn khi tôi ở nhà.', ["Kun olen kotona, soitan sinulle.", "Soitan sinulle, kun olen kotona."]],
  ['Herään aamulla.', 'Juon kahvia.', 'kun', 'Juon kahvia, kun herään aamulla.', 'I drink coffee when I wake up in the morning.', 'Tôi uống cà phê khi thức dậy buổi sáng.', ["Aamulla kun herään, juon kahvia.", "Kun herään aamulla, juon kahvia."]],
  ['Sataa.', 'Otan bussin.', 'jos', 'Jos sataa, otan bussin.', 'If it rains, I take the bus.', 'Nếu trời mưa, tôi đi xe buýt.'],
  ['Minulla on aikaa.', 'Tulen mukaan.', 'jos', 'Jos minulla on aikaa, tulen mukaan.', 'If I have time, I will come along.', 'Nếu có thời gian, tôi sẽ đi cùng.', ["Tulen mukaan, jos minulla on aikaa.", "Jos minulla on aikaa, tulen myös."]],
  ['Minulla on ystävä.', 'Ystävä asuu Turussa.', 'joka', 'Minulla on ystävä, joka asuu Turussa.', 'I have a friend who lives in Turku.', 'Tôi có một người bạn sống ở Turku.', ["Minulla on kaveri, joka asuu Turussa.", "Minulla on ystävä, joka asuu Turussa."]],
  ['Asun talossa.', 'Talo on vanha.', 'joka', 'Asun talossa, joka on vanha.', 'I live in a house that is old.', 'Tôi sống trong một ngôi nhà cũ.', ["Asun vanhassa talossa.", "Asun talossa, joka on vanha."]]
];
// free writing with things the app can check
const FREE = [
  { p: ['Write 3 sentences about yourself.', 'Viết 3 câu về bản thân.'], m: 'Olen Minh. Olen vietnamilainen. Asun Kokkolassa.',
    r: [['3 sentences', '3 câu', s => s.n >= 3], ['olen', 'olen', s => /\bolen\b/.test(s.t)], ['-ssa or -ssä', '-ssa hoặc -ssä', s => /\p{L}(ssa|ssä)\b/u.test(s.t)]] },
  { p: ['Write about yesterday in the past tense.', 'Viết về hôm qua bằng thì quá khứ.'], m: 'Eilen heräsin aikaisin. Kävin kaupassa. Illalla luin kirjaa.',
    r: [['3 sentences', '3 câu', s => s.n >= 3], ['eilen', 'eilen', s => /\beilen\b/.test(s.t)], ['a past verb', 'một động từ quá khứ', s => s.w.some(w => PASTW.has(w))]] },
  { p: ['Write what you like and why.', 'Viết bạn thích gì và vì sao.'], m: 'Pidän kahvista, koska se on hyvää. Tykkään myös musiikista.',
    r: [['pidän or tykkään', 'pidän hoặc tykkään', s => /\b(pidän|tykkään)\b/.test(s.t)], ['-sta or -stä', '-sta hoặc -stä', s => /\p{L}(sta|stä)\b/u.test(s.t)], ['koska', 'koska', s => /\bkoska\b/.test(s.t)]] },
  { p: ['Invite a friend somewhere.', 'Mời một người bạn đi đâu đó.'], m: 'Hei! Menen elokuviin illalla. Tuletko mukaan?',
    r: [['a question', 'một câu hỏi', s => /\?/.test(s.raw)], ['-ko or -kö', '-ko hoặc -kö', s => /\p{L}(ko|kö)\b/u.test(s.t)], ['when', 'thời gian', s => /\b(tänään|huomenna|illalla|aamulla|kello|lauantaina|sunnuntaina)\b/.test(s.t)]] },
  { p: ['Describe your home.', 'Tả nhà của bạn.'], m: 'Asun pienessä asunnossa. Asunto on valoisa ja uusi. Siellä on iso ikkuna.',
    r: [['3 sentences', '3 câu', s => s.n >= 3], ['2 adjectives', '2 tính từ', s => s.w.filter(w => ADJW.has(w)).length >= 2], ['on', 'on', s => /\bon\b/.test(s.t)]] },
  { p: ['Write about your weekend plans.', 'Viết kế hoạch cuối tuần.'], m: 'Lauantaina haluan mennä uimaan. Sunnuntaina tapaan ystäviä.',
    r: [['2 sentences', '2 câu', s => s.n >= 2], ['a day', 'một ngày', s => /\b(lauantaina|sunnuntaina|viikonloppuna|perjantaina)\b/.test(s.t)], ['haluan or aion', 'haluan hoặc aion', s => /\b(haluan|aion)\b/.test(s.t)]] }
];
const PASTW = new Set(['olin', 'oli', 'kävin', 'menin', 'tulin', 'söin', 'join', 'luin', 'heräsin', 'nukuin', 'ostin', 'puhuin', 'tein', 'näin', 'soitin', 'opiskelin', 'katsoin', 'pelasin', 'siivosin', 'kävelin', 'tapasin', 'olimme', 'menimme', 'kävimme', 'sain', 'kirjoitin']);
const ADJW = new Set(['iso', 'pieni', 'uusi', 'vanha', 'kaunis', 'hyvä', 'kallis', 'halpa', 'valoisa', 'pimeä', 'lämmin', 'kylmä', 'mukava', 'siisti', 'puhdas', 'tilava', 'ruma', 'kodikas', 'hiljainen', 'isossa', 'pienessä', 'uudessa', 'vanhassa', 'valoisa', 'tyhjä', 'punainen', 'valkoinen']);

// sentences the learner has met: grammar items of opened units and story lines
const sentPool = () => {
  const open = G.filter(u => gBest(u.id) > 0), units = open.length ? open : G.slice(0, 4), out = [];
  for (const u of units) for (const x of u.items) {
    const fi = fullOf(x); if (fi.split(' ').length < 3 || !/^[A-ZÄÖ]/.test(fi)) continue;
    out.push({ fi, en: x.en, vi: x.vi, base: x.base && !bare(x.q).includes(x.base + '___') ? x.base : '', blank: x.ans[0], q: x.q });
  }
  for (const r of READ) if (gBest(r.id) > 0 || gBest(r.u) > 0) for (const s of r.s) {
    const fi = s[0].replace(/^[A-ZÄÖ][a-zäö]+: /, ''); if (fi.split(' ').length >= 3) out.push({ fi, en: s[1].replace(/^[A-Z][a-z]+: /, ''), vi: s[2].replace(/^[A-ZÀ-Ỹ][^\s:]+: /, '') });
  }
  return out;
};
const wc = s => s.fi.split(' ').length;
const toks = s => norm(s).split(' ').filter(Boolean);
const PRO = ['minä', 'sinä', 'me', 'te'];
const dropPro = a => a.length && ['mina', 'sina', 'me', 'te'].includes(fold(a[0])) ? a.slice(1) : a;
// compare a written sentence with the model: exact, ä ö slip, other word order, or a word diff
// accepted variants: digits for numbers, ystävä or kaveri, pidän or tykkään (with -sta), minun pitää or täytyy, optional kotoisin, minun before -ni
const NUMW = { yksi: '1', kaksi: '2', kolme: '3', neljä: '4', viisi: '5', kuusi: '6', seitsemän: '7', kahdeksan: '8', yhdeksän: '9', kymmenen: '10', yksitoista: '11', kaksitoista: '12', kaksikymmentä: '20' };
const LIKE = { tykkään: 'pidän', tykkäät: 'pidät', tykkää: 'pitää', tykkäämme: 'pidämme', tykkäätte: 'pidätte', tykkäävät: 'pitävät', tykännyt: 'pitänyt', tykkäsin: 'pidin', tykkäsi: 'piti' };
const SYNS = [['kaveri', 'ystävä'], ['kavere', 'ystäv'], ['kaupungi', 'kaupungi'], ['ostoskeskukse', 'kauppakeskukse']];
const canon = arr => {
  const likeOK = arr.some(w => /(sta|stä)$/.test(w));
  let a = arr.map(w => NUMW[w] || w).map(w => likeOK && LIKE[w] ? LIKE[w] : w).map(w => { for (const [x, y] of SYNS) if (w.startsWith(x)) return y + w.slice(x.length); return w; });
  a = a.map((w, i) => w === 'pitää' && ['minun', 'sinun', 'hänen', 'meidän', 'teidän', 'heidän'].includes(a[i - 1]) ? 'täytyy' : w);
  a = a.filter(w => w !== 'kotoisin');
  return a.filter((w, i) => !(['minun', 'sinun', 'meidän', 'teidän'].includes(w) && a[i + 1] && /(ni|si|mme|nne)$/.test(a[i + 1])));
};
const sentCompare = (v, model) => {
  const U = dropPro(toks(v)), A = dropPro(toks(model));
  if (U.join(' ') === A.join(' ')) return { ok: 'exact' };
  const cU = canon(U), cA = canon(A);
  if (cU.join(' ') === cA.join(' ')) return { ok: 'exact' };
  if (cU.map(fold).join(' ') === cA.map(fold).join(' ')) return { ok: 'loose' };
  if (cU.length === cA.length && cU.map(fold).sort().join(' ') === cA.map(fold).sort().join(' ')) return { ok: 'order' };
  const n = U.length, m = A.length, L = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = fold(U[i]) === fold(A[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const ops = []; let i = 0, j = 0;
  while (i < n || j < m) {
    if (i < n && j < m && fold(U[i]) === fold(A[j])) { ops.push(['=', U[i], A[j]]); i++; j++; }
    else if (i < n && j < m && L[i + 1][j + 1] === L[i][j]) { ops.push(['~', U[i], A[j]]); i++; j++; }
    else if (j < m && (i >= n || L[i][j + 1] >= L[i + 1][j])) { ops.push(['+', '', A[j]]); j++; }
    else { ops.push(['-', U[i], '']); i++; }
  }
  return { ok: '', ops };
};
const diffHtml = ops => ops.map(([o, u, a]) => o === '=' ? paint(a) : o === '~' ? '<s class="wx">' + esc(u) + '</s> <b class="wf">' + paint(a) + '</b>' : o === '+' ? '<b class="wf">' + paint(a) + '</b>' : '<s class="wx">' + esc(u) + '</s>').join(' ');

// one writing session: short to long, then free writing
const wItem = (kind, s) => {
  if (kind === 'order') { const w = s.fi.replace(/[.!?]$/, '').split(' '); const tiles = w.map((x, i) => i === 0 && !PROPER.has(x) ? x.toLowerCase() : x);
    return { q: '___', ans: [s.fi], en: s.en, vi: s.vi, sent: true, tiles: shuf(tiles.slice()), tags: [], wk: 'order' }; }
  if (kind === 'rewrite') return { q: '___', ans: [s.fi], en: s.en, vi: s.vi, sent: true, show: bare(s.q).replace('___', '[' + s.base + ']'), tags: [], base: s.base, blank: s.blank, wk: 'rewrite' };
  if (kind === 'trans') return { q: '___', ans: [s.fi], en: s.en, vi: s.vi, sent: true, tags: [], wk: 'trans' };
  const j = pick(JOIN);
  return { q: '___', ans: [j[3], ...(j[6] || [])], en: j[4], vi: j[5], sent: true, join: j, tags: [], wk: 'join' };
};
const PROPER = new Set(['Minh', 'Aino', 'Kokkola', 'Kokkolassa', 'Helsinki', 'Helsingissä', 'Suomi', 'Suomessa', 'Vietnam', 'Vietnamissa', 'Centria', 'Centriassa', 'Turussa', 'Turku', 'Anna', 'Pekka', 'Pekan', 'Olga', 'Pedro', 'Hanoista', 'Kela', 'Kelalta', 'Ruotsi', 'Lapissa', 'Vaasassa']);
const startWrite = () => {
  const pool = sentPool(), sh = shuf(pool.filter(s => wc(s) <= 5)), lo = shuf(pool.filter(s => wc(s) >= 6)), rw = shuf(pool.filter(s => s.base && wc(s) <= 7));
  const take = (a, k) => a.splice(0, k);
  const list = [
    ...take(sh, 2).map(s => wItem('order', s)), ...take(rw, 2).map(s => wItem('rewrite', s)), ...take(sh, 2).map(s => wItem('trans', s)),
    ...take(lo, 1).map(s => wItem('order', s)), wItem('join'), ...take(lo, 1).map(s => wItem('trans', s)), wItem('join')
  ].map(x => ({ t: 'gen', x, beat: -1 }));
  list.push({ t: 'wfree', f: pick(FREE) });
  run(list, { unit: null, title: t('wtitle'), writeS: true });
};
// render the writing items inside the shared quiz screen
const wRender = x => {
  const q = $('qq'); q.classList.add('wq');
  const lab = { order: t('w_order'), rewrite: t('w_rewrite'), trans: t('w_trans'), join: t('w_join') }[x.wk];
  if (x.wk === 'order') { Q.ord = []; q.innerHTML = '<span class="wl">' + esc(lab) + '</span><div class="wbuilt" id="wbuilt"></div>'; }
  else if (x.wk === 'rewrite') q.innerHTML = '<span class="wl">' + esc(lab) + '</span><div class="wsrc">' + paint(x.show) + '</div>';
  else if (x.wk === 'join') q.innerHTML = '<span class="wl">' + esc(lab) + '</span><div class="wsrc">' + paint(x.join[0]) + ' ' + paint(x.join[1]) + '</div><div class="wjoin">' + paint(x.join[2]) + '</div>';
  else q.innerHTML = '<span class="wl">' + esc(lab) + '</span>';
  $('qen').textContent = tr(x); if (x.wk === 'trans') $('qen').classList.add('big');
  const ch = $('qch');
  if (x.wk === 'order') {
    ch.style.gridTemplateColumns = '1fr';
    ch.innerHTML = '<div class="brow">' + x.tiles.map((w, i) => '<button type="button" class="tile wt" data-o="' + i + '">' + paint(w) + '</button>').join('') + '</div>';
    setInputs('choose');
  } else { ch.innerHTML = ''; setInputs('type'); $('qans').value = ''; $('qans').placeholder = t('wtype'); }
};
const wBuilt = x => { $('wbuilt').innerHTML = Q.ord.map((k, j) => '<button type="button" class="wb" data-b="' + j + '">' + paint(x.tiles[k]) + '</button>').join(' ') || '<span class="wph">' + esc(t('wtap')) + '</span>'; };
$('qch').addEventListener('click', e => {
  const b = e.target.closest('[data-o]'); if (!b || qDone || !Q) return;
  const x = cur2().x; Q.ord.push(+b.dataset.o); b.disabled = true; wBuilt(x);
  if (Q.ord.length === x.tiles.length) setTimeout(() => qCheck(Q.ord.map(k => x.tiles[k]).join(' '), false), 250);
});
$('qq').addEventListener('click', e => {
  const b = e.target.closest('[data-b]'); if (!b || qDone || !Q) return;
  const x = cur2().x, k = Q.ord.splice(+b.dataset.b, 1)[0];
  const tile = $('qch').querySelector('[data-o="' + k + '"]'); if (tile) tile.disabled = false; wBuilt(x);
});
// check a written sentence and show what to fix
const wCheck = (x, v) => {
  const all = x.ans.map(a => sentCompare(v, a)), best = all.find(r => r.ok) || all.sort((a, b) => a.ops.filter(o => o[0] !== '=').length - b.ops.filter(o => o[0] !== '=').length)[0];
  const r = best, good = !!r.ok;
  let h = '<div class="big"><span>' + paint(x.ans[0]) + '</span><span class="tag">' + esc(good ? (r.ok === 'loose' ? t('loose') : r.ok === 'order' ? t('worder') : t('correct')) : (v ? t('notq') : t('answer'))) + '</span></div>';
  if (!good && v) {
    h += '<div class="wdiff">' + diffHtml(r.ops) + '</div>';
    const p = r.ops.find(o => o[0] === '~'); const d = p ? diagnose(p[1], p[2], x.base) : null;
    if (d && d.text) h += '<div class="why">' + hl(d.text) + '</div>';
  }
  return { good, loose: r.ok === 'loose', h };
};
// free writing: check the list, then show an example
const wFree = e => {
  qHead(null); $('qtitle').textContent = t('wtitle');
  const f = e.f, k = isVi() ? 1 : 0; Q.wr = false;
  $('qq').classList.add('teach'); document.querySelector('.qband').classList.add('rdb');
  $('qq').innerHTML = '<div class="tcard"><span class="tk">' + esc(t('w_free')) + '</span><p class="vh">' + esc(f.p[k]) + '</p><ul class="wreq">' + f.r.map(r => '<li>' + hl(r[k]) + '</li>').join('') + '</ul><textarea id="wrt" rows="4" spellcheck="false" autocapitalize="sentences"></textarea><div id="wrm"></div></div>';
  setInputs('next'); $('qgo').textContent = t('check');
};
const wFreeNext = () => {
  const e = cur2(); if (e.t !== 'wfree') return false;
  if (Q.wr) return false;
  Q.wr = true; const f = e.f, k = isVi() ? 1 : 0, raw = $('wrt').value, txt = raw.toLowerCase();
  const s = { raw, t: txt, w: txt.split(/[^\p{L}]+/u).filter(Boolean), n: raw.split(/[.!?]+/).filter(x => x.trim().split(/\s+/).length >= 2).length };
  const res = f.r.map(r => r[2](s));
  $('qq').querySelector('.wreq').innerHTML = f.r.map((r, i) => '<li class="' + (res[i] ? 'ok' : 'no') + '">' + hl(r[k]) + '</li>').join('');
  $('wrm').innerHTML = '<p class="rdh">' + esc(t('model')) + '</p><p class="rh">' + paint(f.m) + '</p>';
  if (res.every(Boolean)) { Q.n++; Q.right++; } else Q.n++;
  say(f.m, null); $('qgo').textContent = t('finish'); return true;
};
