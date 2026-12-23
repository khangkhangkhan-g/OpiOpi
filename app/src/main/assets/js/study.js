// ---------- study tools: sound pairs, dictation, quick answers, saved words, checkpoints, mistakes ----------

// --- short and long sounds: the pairs a Vietnamese ear mixes up most
const MP = [
  ['tuli', 'tuuli', 'fire', 'lửa', 'wind', 'gió'], ['kuka', 'kukka', 'who', 'ai', 'flower', 'hoa'],
  ['muta', 'mutta', 'mud', 'bùn', 'but', 'nhưng'], ['mato', 'matto', 'worm', 'con giun', 'carpet', 'tấm thảm'],
  ['kato', 'katto', 'crop failure', 'mất mùa', 'roof', 'mái nhà'], ['kisa', 'kissa', 'contest', 'cuộc thi', 'cat', 'con mèo'],
  ['tili', 'tiili', 'bank account', 'tài khoản', 'brick', 'viên gạch'], ['palo', 'pallo', 'blaze', 'đám cháy', 'ball', 'quả bóng'],
  ['kylä', 'kyllä', 'village', 'làng', 'yes', 'có, vâng'], ['pala', 'palaa', 'piece', 'miếng', 'returns, burns', 'quay lại, cháy'],
  ['vara', 'vaara', 'spare', 'dự phòng', 'danger', 'nguy hiểm'], ['tuli', 'tulli', 'fire', 'lửa', 'customs', 'hải quan'],
  ['seka', 'sekä', 'mixed', 'lẫn lộn', 'and also', 'và cả'], ['kuu', 'kyy', 'moon', 'mặt trăng', 'viper', 'rắn độc'],
  ['suu', 'syy', 'mouth', 'cái miệng', 'reason', 'lý do'], ['pelata', 'pelätä', 'to play a game', 'chơi', 'to fear', 'sợ']
];
const mpItem = (i, side) => {
  const p = MP[i], s = side == null ? Math.random() < .5 ? 0 : 1 : side, w = p[s];
  return { q: '___', ans: [w], ch: shuf([p[0], p[1]]), en: p[2 + s * 2], vi: p[3 + s * 2], mp: true, mpi: i, key: { m: 'mp', i }, tags: [] };
};
const mpView = x => {
  const p = MP[x.mpi], k = isVi() ? 1 : 0;
  return '<div class="mpv">' + [0, 1].map(s => '<button type="button" class="exr ex mpr' + (p[s] === x.ans[0] ? ' heard' : '') + '" data-say="' + esc(p[s]) + '"><span><b>' + paint(p[s]) + '</b><small>' + esc(p[2 + s * 2 + k]) + '</small></span>' + SPK + '</button>').join('') + '</div>';
};
const MPU = { id: 'mp', ch: 'x', t: 'Short and long sounds', v: 'Âm ngắn và âm dài' };
MPU.open = () => run([{ t: 'xteach', html: () => mpTeach() }, ...shuf(MP.map((_, i) => i)).slice(0, 10).map(i => ({ t: 'gen', x: mpItem(i), beat: -1 }))], { unit: MPU, title: uT(MPU) });
const mpTeach = () => '<div class="tcard"><span class="tk">' + esc(L2('Listen to the length', 'Nghe độ dài')) + '</span><p class="vh">' + hl(L2('A double letter is said twice as long, and it changes the word.', 'Chữ đôi đọc dài gấp đôi, và làm đổi nghĩa của từ.')) + '</p>' +
  [0, 1, 2].map(i => mpView({ mpi: i, ans: [''] })).join('') + '</div>';

// --- generic hooks for exercise types that are not plain items
XT.xteach = {
  render: e => { qHead(Q.unit); $('qq').classList.add('teach'); $('qq').innerHTML = e.html(); setInputs('next'); qAct(); },
  submit: () => false
};

// --- dictation: listen, type, see exactly which letters went wrong
const startDict = () => {
  const pool = sentPool().filter(s => { const n = s.fi.split(' ').length; return n >= 3 && n <= 9; });
  const list = shuf(pool).slice(0, 8).map(s => ({ t: 'gen', x: { q: '___', ans: [s.fi], en: s.en, vi: s.vi, dict: true, tags: [] }, beat: -1 }));
  if (list.length) run(list, { unit: null, title: L2('Dictation', 'Nghe chép'), dictS: true });
};
const lcs = (a, b) => {
  const m = a.length, n = b.length, d = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = m - 1; i >= 0; i--) for (let j = n - 1; j >= 0; j--) d[i][j] = a[i] === b[j] ? d[i + 1][j + 1] + 1 : Math.max(d[i + 1][j], d[i][j + 1]);
  const pairs = []; let i = 0, j = 0;
  while (i < m && j < n) { if (a[i] === b[j]) { pairs.push([i, j]); i++; j++; } else if (d[i + 1][j] >= d[i][j + 1]) i++; else j++; }
  return pairs;
};
const dictDiff = (typed, target) => {
  const clean = s => s.toLowerCase().replace(/[.!?,:;]/g, '');
  const tw = target.split(/\s+/), yw = (typed || '').split(/\s+/).filter(Boolean);
  const pair = lcs(tw.map(clean), yw.map(clean)), got = new Map(pair.map(([a, b]) => [a, b]));
  const notes = new Set();
  let yi = 0;
  const html = tw.map((w, i) => {
    if (got.has(i)) { yi = got.get(i) + 1; return paint(w); }
    const y = yw[yi] && ![...got.values()].includes(yi) ? yw[yi++] : '';
    const c = clean(w), cy = clean(y);
    if (cy && c.replace(/ä/g, 'a').replace(/ö/g, 'o') === cy.replace(/ä/g, 'a').replace(/ö/g, 'o')) notes.add('dots');
    else if (cy && c.replace(/(.)\1/g, '$1') === cy.replace(/(.)\1/g, '$1')) notes.add('len');
    else if (!cy) notes.add('miss');
    else notes.add('spell');
    const keep = new Set(lcs([...c], [...cy]).map(p => p[0]));
    let k = 0;
    return '<span class="dw' + (cy ? '' : ' gone') + '">' + [...w].map(ch => /[.!?,:;]/.test(ch) ? esc(ch) : keep.has(k++) ? esc(ch) : '<mark>' + esc(ch) + '</mark>').join('') + '</span>';
  }).join(' ');
  const say = { dots: L2('Check the dots: a or ä, o or ö.', 'Xem lại dấu chấm: a hay ä, o hay ö.'),
    len: L2('Listen for length: a double letter is said longer.', 'Nghe độ dài: chữ đôi đọc dài hơn.'),
    miss: L2('A word is missing.', 'Thiếu một từ.'), spell: L2('Letters in orange are the ones to fix.', 'Chữ màu cam là chỗ cần sửa.') };
  return '<div class="ddf">' + html + '</div>' + (notes.size ? '<div class="why">' + [...notes].map(n => esc(say[n])).join(' ') + '</div>' : '');
};

// --- quick spoken answers, added to the end of each dialogue
const QA = [
  ['Mistä olet kotoisin?', 'Where are you from?', 'Bạn từ đâu đến?', 'Olen kotoisin Vietnamista.', /(sta|stä)\b/, ['Use -sta: Olen kotoisin Vietnamista.', 'Dùng -sta: Olen kotoisin Vietnamista.']],
  ['Missä asut?', 'Where do you live?', 'Bạn sống ở đâu?', 'Asun Kokkolassa.', /\basun\b|(ssa|ssä|lla|llä)\b/, ['Start with asun and add -ssa: Asun Kokkolassa.', 'Bắt đầu bằng asun và thêm -ssa: Asun Kokkolassa.']],
  ['Mitä opiskelet?', 'What do you study?', 'Bạn học gì?', 'Opiskelen liiketaloutta.', /\bopiskelen\b/, ['Start with opiskelen.', 'Bắt đầu bằng opiskelen.']],
  ['Puhutko suomea?', 'Do you speak Finnish?', 'Bạn nói tiếng Phần không?', 'Puhun vähän suomea.', /\b(puhun|en puhu)\b/, ['Answer with the verb: Puhun or En puhu.', 'Trả lời bằng động từ: Puhun hoặc En puhu.']],
  ['Mitä kuuluu?', 'How are you?', 'Bạn khoẻ không?', 'Hyvää, kiitos. Entä sinulle?', /\b(hyvää|hyvin|kiitos|ihan|ok)\b/, ['Say Hyvää, kiitos.', 'Nói Hyvää, kiitos.']],
  ['Mikä sinun nimesi on?', 'What is your name?', 'Tên bạn là gì?', 'Nimeni on Minh.', /\b(nimeni on|olen|minä olen|mun nimi on)\b/, ['Say Nimeni on and your name.', 'Nói Nimeni on rồi tên bạn.']],
  ['Paljonko kello on?', 'What time is it?', 'Mấy giờ rồi?', 'Kello on kolme.', /\bkello on\b|\d/, ['Start with Kello on.', 'Bắt đầu bằng Kello on.']],
  ['Millä tulet kouluun?', 'How do you get to school?', 'Bạn đến trường bằng gì?', 'Tulen bussilla.', /(lla|llä)\b|\bkävellen\b/, ['Use -lla for the vehicle: bussilla, pyörällä.', 'Dùng -lla cho phương tiện: bussilla, pyörällä.']],
  ['Mitä söit aamulla?', 'What did you eat this morning?', 'Sáng nay bạn ăn gì?', 'Söin puuroa ja leipää.', /\b(söin|en syönyt|join)\b/, ['Use the past: Söin.', 'Dùng quá khứ: Söin.']],
  ['Kauanko olet asunut Suomessa?', 'How long have you lived in Finland?', 'Bạn sống ở Phần Lan bao lâu rồi?', 'Olen asunut Suomessa vuoden.', /\bolen asunut\b|(vuo|kuukau|viiko|päivä)/, ['Say Olen asunut and the time.', 'Nói Olen asunut rồi khoảng thời gian.']],
  ['Mitä teet viikonloppuna?', 'What are you doing at the weekend?', 'Cuối tuần bạn làm gì?', 'Viikonloppuna käyn kuntosalilla.', /\b\w+n\b/, ['Use a verb with -n: menen, käyn, siivoan.', 'Dùng động từ có -n: menen, käyn, siivoan.']],
  ['Onko sinulla sisaruksia?', 'Do you have brothers or sisters?', 'Bạn có anh chị em không?', 'On, minulla on yksi veli.', /\b(on|ei ole|ei oo)\b/, ['Answer On or Ei ole.', 'Trả lời On hoặc Ei ole.']]
];
const qaEntries = n => shuf(QA.map((_, i) => i)).slice(0, n).map(i => ({ t: 'qa', i }));
XT.qa = {
  render: e => {
    const a = QA[e.i], k = isVi() ? 1 : 0; Q.qa = { e, done: false };
    qHead(null); $('qtitle').textContent = L2('Quick answer', 'Trả lời nhanh');
    $('qq').innerHTML = paint(a[0]) + '<small>' + esc(a[1 + k]) + '</small>' + (STT ? '<button type="button" class="dmic qam" id="qamic">' + MIC + esc(L2('Answer aloud', 'Trả lời bằng giọng')) + '</button>' : '');
    $('qen').textContent = L2('Answer in Finnish', 'Trả lời bằng tiếng Phần');
    setInputs('type'); $('qans').value = ''; $('qans').placeholder = L2('or type it', 'hoặc gõ vào đây'); qAct();
    say(a[0], null);
  },
  label: () => Q.qa && Q.qa.done ? t('next') : t('check'),
  submit: () => {
    if (Q.qa.done) return false;
    const v = $('qans').value.trim(); if (!v) { say(QA[Q.qa.e.i][0], null); return true; }
    qaCheck(v); return true;
  }
};
const qaCheck = (v, heard) => {
  const a = QA[Q.qa.e.i], k = isVi() ? 1 : 0, low = v.toLowerCase();
  const good = a[4].test(low) && low.split(/\s+/).length >= 1;
  Q.qa.done = true; qDone = true; Q.n++; if (good) Q.right++; tick();
  const fb = $('qfb'); fb.className = 'fb ' + (good ? 'good' : 'bad');
  fb.innerHTML = '<div class="big"><span>' + paint(a[3]) + '</span><span class="tag">' + esc(good ? t('correct') : L2('Try it like this', 'Thử nói thế này')) + '</span></div>' +
    (good ? '' : '<div class="why">' + hl(a[5][k]) + '</div><div class="you">' + esc((heard ? t('heard') : t('you')) + v) + '</div>');
  setInputs('next'); $('qform').hidden = false; say(a[3], null); save(); qAct();
  if (good) autoNext(1600);
};
$('qq').addEventListener('click', e => {
  if (!e.target.closest('#qamic') || !Q || !Q.qa || Q.qa.done) return;
  const m = $('qamic');
  window.__sttHook = (type, v) => {
    if (type === 'start') { m.classList.add('on'); return; }
    window.__sttHook = null; m.classList.remove('on');
    if (type === 'error' || !(v || []).length) { $('qen').textContent = t('notcaught'); return; }
    const a = QA[Q.qa.e.i], best = v.map(String).find(s => a[4].test(s.toLowerCase())) || String(v[0]);
    qaCheck(best, true);
  };
  try { window.AndroidSTT.listen(); } catch (err) { window.__sttHook = null; }
});

// --- words saved from stories come back in their own sentence
const myKey = w => w.toLowerCase();
const mySaved = w => (S.my || []).some(m => m.w === myKey(w));
const mySave = (ep, w, si) => {
  S.my = S.my || [];
  if (mySaved(w)) { S.my = S.my.filter(m => m.w !== myKey(w)); S.rev = S.rev.filter(r => !(r.k.m === 'w' && r.k.w === myKey(w))); save(); return false; }
  const g = lookup(ep, w), [lem, en, vi] = g ? g.split('|') : [w, '', ''], s = ep.s[si] || ep.s[0];
  S.my.push({ w: myKey(w), f: w, b: (lem || w).split('+')[0], en, vi, s: s[0].replace(/^[A-ZÄÖ][a-zäö]+: /, ''), se: s[1], sv: s[2] });
  S.rev.push({ k: { m: 'w', w: myKey(w) }, st: 1, due: Date.now() + IV[1] });
  save(); return true;
};
const myItem = m => {
  const re = new RegExp('(^|[^A-Za-zÅÄÖåäö])(' + m.f.replace(/[-]/g, '\\-') + ')(?=[^A-Za-zÅÄÖåäö]|$)', 'i');
  const q = m.s.replace(re, (all, a) => a + '___');
  const same = m.b.toLowerCase() === m.w;
  const others = shuf((S.my || []).filter(o => o.w !== m.w).map(o => o.f)).slice(0, 2);
  while (others.length < 2) others.push(pick(pick(V).w)[0]);
  return { q: q + (same ? '' : ' (' + m.b + ')'), ans: [m.f], ch: same ? shuf([m.f, ...others]) : null, en: m.se, vi: m.sv, key: { m: 'w', w: m.w }, tags: [] };
};

// --- what is due today, from every kind of review
const dueOk = k => k.m === 'g' ? !!(byId(k.u) && byId(k.u).items[k.i]) : k.m === 'mp' ? !!MP[k.i] : k.m === 'w' ? (S.my || []).some(m => m.w === k.w) : false;
const dueEntry = k => revEntry(k); // review.js picks the kind of question

// --- the mistake notebook
const noteResult = (e, x, v, good, d) => {
  S.miss = S.miss || [];
  const id = x.ans[0] + '|' + x.q;
  if (good) { if (Q && Q.missS) S.miss = S.miss.filter(m => m.id !== id); return; }
  if (x.dict || x.mp) return;
  S.miss = S.miss.filter(m => m.id !== id);
  S.miss.push({ id, at: Date.now(), v: v || '', a: fullOf(x), why: (d && d.text) || (isVi() ? x.wv : x.we) || '',
    k: e.t === 'item' ? { u: ALL[e.u].id, i: e.i } : null, x: e.t === 'gen' ? { q: x.q, ans: x.ans, ch: x.ch, en: x.en, vi: x.vi, base: x.base, tags: x.tags || [] } : null });
  if (S.miss.length > 40) S.miss.splice(0, S.miss.length - 40);
};
const startMisses = () => {
  const list = (S.miss || []).slice(-12).reverse().map(m => m.k && byId(m.k.u) ? { t: 'item', u: ALL.indexOf(byId(m.k.u)), i: m.k.i, beat: -1 } : m.x ? { t: 'gen', x: m.x, beat: -1 } : null).filter(Boolean);
  if (list.length) { $('ov').hidden = true; run(list, { unit: null, title: L2('My mistakes', 'Lỗi của tôi'), missS: true }); }
};

// --- checkpoints: one mixed test after every ten lessons
const CPS = [];
(() => {
  const nodes = PATH.slice(); let seg = [], n = 0; const out = [];
  // each level is cut into chapters of about ten stops; a chapter never crosses a level
  const ends = new Set(); let s0 = 0;
  nodes.forEach((u, i) => {
    if (i < nodes.length - 1 && nodes[i + 1].stage === u.stage) return;
    const len = i - s0 + 1, k = Math.max(1, Math.round(len / 10));
    for (let j = 1; j <= k; j++) ends.add(s0 + Math.round(j * len / k) - 1);
    s0 = i + 1;
  });
  nodes.forEach((u, i) => {
    out.push(u); seg.push(u);
    if (u.id === 'base') out.push(MPU);
    if (ends.has(i) && i < nodes.length - 1) {
      n++; const cp = { id: 'cp' + n, ch: 'x', cp: true, t: 'Checkpoint ' + n, v: 'Kiểm tra mốc ' + n, stage: u.stage, src: seg.filter(s => s.ch === 'g' || s.ch === 'w').map(s => s.id) };
      cp.open = () => startCheckpoint(cp); CPS.push(cp); out.push(cp); seg = [];
    }
  });
  MPU.stage = 'A1';
  PATH.splice(0, PATH.length, ...out);
})();
const startCheckpoint = cp => {
  const items = [];
  for (const id of cp.src) {
    const u = byId(id); if (!u) continue;
    const ui = ALL.indexOf(u), take = shuf(u.items.map((_, i) => i)).slice(0, u.ch === 'w' ? 1 : 2);
    for (const i of take) items.push({ t: 'item', u: ui, i, beat: -1, mode: u.ch === 'w' ? 'type' : undefined });
  }
  run(shuf(items).slice(0, 12), { unit: cp, title: uT(cp) });
};
const levelNow = () => { const done = CPS.filter(c => gBest(c.id) >= 80); return done.length ? done[done.length - 1].stage : 'A1'; };

// --- the Progress sheet gets the level, saved words and the mistake notebook
window.statsExtra = () => {
  const k = isVi() ? 1 : 0, my = S.my || [], ms = (S.miss || []).slice(-5).reverse();
  $('kv').insertAdjacentHTML('afterbegin', '<div class="lvl"><b>' + esc(levelNow()) + '</b><span>' + esc(L2('Your level', 'Cấp độ hiện tại')) + '</span></div>');
  $('kv').insertAdjacentHTML('beforeend',
    (my.length ? '<div class="sec2"><h3>' + esc(L2('Saved words', 'Từ đã lưu')) + ' <em>' + my.length + '</em></h3><p class="myw">' + my.slice(-12).map(m => '<span>' + paint(m.f) + '</span>').join('') + '</p></div>' : '') +
    (ms.length ? '<div class="sec2"><h3>' + esc(L2('My mistakes', 'Lỗi của tôi')) + '</h3>' + ms.map(m => '<div class="msr">' + (m.v ? '<s>' + esc(m.v) + '</s>' : '') + '<b>' + paint(m.a) + '</b>' + (m.why ? '<small>' + hl(m.why) + '</small>' : '') + '</div>').join('') +
      '<button type="button" class="msgo" id="msgo">' + esc(L2('Practise these again', 'Ôn lại các lỗi này')) + '</button></div>' : ''));
};
$('kv').addEventListener('click', e => { if (e.target.closest('#msgo')) startMisses(); });
