// ---------- Lobby: one path through grammar, words and stories ----------
// The first word units are spread through A1 and A2, the newer ones through their own level; each story follows its grammar unit.
const CEFR = ['A1', 'A2', 'B1', 'B2'];
const PATH = (() => {
  const out = [], old = V.filter(v => !v.lvl), a1 = G.filter(u => u.lv === 'A1' || u.lv === 'A2'), at = {};
  const put = (g, v) => (at[g.id] = at[g.id] || []).push(v);
  old.forEach((v, i) => put(a1[Math.min(a1.length - 1, Math.floor((i + 1) * a1.length / (old.length + 1)))], v));
  for (const L of CEFR) {
    const gs = G.filter(u => u.lv === L), vs = V.filter(v => v.lvl === L);
    if (gs.length) vs.forEach((v, i) => put(gs[Math.min(gs.length - 1, Math.floor((i + .5) * gs.length / vs.length))], v));
  }
  let lv = 'A1';
  for (const g of G) {
    lv = g.lv; out.push(g);
    for (const v of at[g.id] || []) { v.stage = lv; out.push(v); }
    for (const r of READ.filter(r => r.u === g.id)) { r.stage = lv; out.push(r); }
  }
  for (const g of G) g.stage = g.lv;
  return out;
})();
const openNode = u => u.ch === 'r' ? startEpisode(u) : u.ch === 'x' ? u.open() : startUnit(u);
const KIND = { g: ['Grammar', 'Ngữ pháp'], w: ['Words', 'Từ vựng'], r: ['Listen and read', 'Nghe và đọc'], x: ['Practice', 'Luyện tập'] };
// the path in chapters: each chapter ends with its checkpoint; only one is open at a time
// chapter names follow the first grammar lesson in the chapter, so they stay right when lessons are added
const CHN = { base: ['First steps', 'Làm quen'], q: ['Questions and verb types', 'Câu hỏi và các loại động từ'], gen: ['Having and places', 'Sở hữu và nơi chốn'],
  on: ['On, at and word stems', 'Trên, tại và thân từ'], when: ['Time and describing', 'Thời gian và miêu tả'], part: ['Partitive and plural', 'Partitive và số nhiều'],
  obj: ['Objects and the past', 'Tân ngữ và quá khứ'], imp: ['Commands and pronouns', 'Mệnh lệnh và đại từ'], cond: ['Would, can and must', 'Điều kiện, có thể và phải'],
  comp: ['Comparing and spoken Finnish', 'So sánh và văn nói'], ess: ['Passive and would have', 'Bị động và lẽ ra'], inf3: ['Advanced patterns', 'Cấu trúc nâng cao'], b2agt: ['Written Finnish', 'Văn viết']};
const chapName = ci => {
  const gs = (chapters()[ci] || []).map(i => PATH[i]).filter(u => u.ch === 'g'), k = isVi() ? 1 : 0, hit = gs.find(u => CHN[u.id]);
  return hit ? CHN[hit.id][k] : gs.length ? uT(gs[0]) : L2('Chapter ', 'Chặng ') + (ci + 1);
};
const chapters = () => { const out = []; let c = []; PATH.forEach((u, i) => { c.push(i); if (u.cp) { out.push(c); c = []; } }); if (c.length) out.push(c); return out; };
const chapOf = i => chapters().findIndex(c => c.includes(i));
let openCh = null; // null: the chapter with the next lesson
const kindOf = u => u.cp ? L2('Checkpoint', 'Kiểm tra') : u.id === 'mp' ? L2('Sounds', 'Phát âm') : (KIND[u.ch] || KIND.g)[isVi() ? 1 : 0];
const lobbyR = () => {
  if (!S.day || S.day.d !== today()) S.day = { d: today(), n: 0 };
  $('tdy').textContent = S.day.n; $('tdl').textContent = S.day.n >= GOAL() ? t('goal') : t('ofday')(GOAL());
  const nx = nextUnit(), nxi = nx ? PATH.indexOf(nx) : PATH.length, due = gDue().length, first = due > REVFIRST;
  const lab = document.querySelector('#cont small'); lab.dataset.i = first ? 'revfirst' : 'cont'; lab.textContent = t(lab.dataset.i);
  $('ct').textContent = first ? t('ndue')(due) : nx ? uT(nx) : t('alldone');
  const CH = chapters(), op = openCh == null ? CH.findIndex(c => c.includes(nxi)) : openCh;
  let h = typeof homeTop === 'function' ? homeTop() : '', lv = '';
  CH.forEach((c, ci) => {
    const st = PATH[c[c.length - 1]].stage;
    if (st !== lv) {
      lv = st; const all = PATH.filter(x => x.stage === st), dn = all.filter(x => gBest(x.id) >= 80).length;
      h += '<div class="mlv"><b>' + esc(t('lv')[st]) + '</b><em>' + dn + t('of') + all.length + '</em></div>';
    }
    const dn = c.filter(i => gBest(PATH[i].id) >= 80).length, all = dn === c.length, now = c.includes(nxi), open = ci === op;
    const seg = c.map(i => { const b = gBest(PATH[i].id); return '<i class="' + (b >= 80 ? 'd' : i === nxi ? 'n' : b ? 'p' : '') + '"></i>'; }).join('');
    h += '<button class="mch' + (all ? ' done' : '') + (now ? ' now' : '') + (open ? ' open' : '') + '" data-c="' + ci + '" aria-expanded="' + open + '">' +
      '<span class="mci">' + (all ? '<i>✓</i>' : ci + 1) + '</span><span class="mct"><b>' + esc(chapName(ci)) + '</b><em>' + dn + t('of') + c.length + '</em></span>' +
      '<span class="mseg">' + seg + '</span></button>';
    if (!open) return;
    h += '<div class="mlist">' + c.map(i => {
      const u = PATH[i], b = gBest(u.id), cls = (b >= 80 ? 'dn' : i === nxi ? 'cur' : b ? 'pt' : '') + (i < nxi ? ' ln' : i === nxi ? ' at' : '');
      return '<button class="mn ' + cls + ' k' + u.ch + '" data-p="' + i + '"><span class="md">' + (b >= 80 ? '<i>✓</i>' : '') + '</span><span class="mt2"><b>' + esc(uT(u)) + '</b><small>' + esc(kindOf(u)) + '</small></span>' + (b && b < 80 ? '<em class="mpct">' + b + '%</em>' : '') + '</button>';
    }).join('') + (typeof misHtml === 'function' ? misHtml(ci) : '') + '</div>';
  });
  $('map').innerHTML = h;
  if (typeof remWord === 'function') remWord();
  $('pracn').textContent = due || ''; $('pracn').hidden = !due;
};
$('map').addEventListener('click', e => {
  const c = e.target.closest('[data-c]');
  if (c) {
    const ci = +c.dataset.c, CH = chapters(), nxi = nextUnit() ? PATH.indexOf(nextUnit()) : PATH.length, cur = openCh == null ? CH.findIndex(x => x.includes(nxi)) : openCh;
    openCh = cur === ci ? -1 : ci; lobbyR();
    const l = $('map').querySelector('.mlist'); if (l) { l.classList.add('grow'); const hd = $('map').querySelector('.mch.open'); if (hd) hd.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    return;
  }
  const b = e.target.closest('[data-p]'); if (b) openNode(PATH[+b.dataset.p]);
});
const scrollToCur = () => { const c = $('map').querySelector('.mn.cur') || $('map').querySelector('.mch.open'); if (c) c.scrollIntoView({ block: 'center' }); };

// ---------- one Practice button: review, conjugation, numbers ----------
const pracOpen = () => {
  const due = gDue().length, w = weakest(), k = isVi() ? 1 : 0;
  const G = [
    [L2('Review', 'Ôn tập'), [
      ['rev', t('rev'), w ? t('weak') + SKILL[w][k] : due ? due + ' ' + t('due') : '', anyReady() || due],
      ['fc', L2('Flashcards', 'Thẻ từ'), L2('Pick the topics, then flip', 'Chọn chủ đề rồi lật thẻ'), true],
      ['spk', L2('Review aloud', 'Ôn bằng giọng nói'), '', STT && speakList().length > 0]]],
    [L2('Skills', 'Kỹ năng'), [
      ['dict', L2('Dictation', 'Nghe chép'), '', true],
      ['write', t('wtitle'), '', true],
      ['dlg', L2('Dialogues', 'Hội thoại'), '', true],
      ['hf', L2('Hands-free', 'Nghe rảnh tay'), '', sentPool().length > 0],
      ['conj', t('conj'), '', true],
      ['num', t('numbers'), '', true]]],
    ['YKI', [
      ['yki', L2('Practise one part each', 'Luyện từng phần'), '', true],
      ['ykm', L2('Mock exam', 'Thi thử'), L2('All four parts, 30 minutes', 'Đủ bốn phần, 30 phút'), true]]],
    [L2('Look things up', 'Tra cứu'), [
      ['ref', L2('Grammar tables', 'Bảng ngữ pháp'), '', true],
      ['phr', L2('Phrases for everyday places', 'Câu dùng ở các nơi'), L2('Doctor, Kela, bank, shop, bus, housing', 'Bác sĩ, Kela, ngân hàng, cửa hàng, xe buýt, nhà ở'), true]]]
  ];
  $('pvl').innerHTML = G.map(([h, rows]) => { const r2 = rows.filter(r => r[3]); return r2.length ? '<p class="pvh">' + esc(h) + '</p>' + r2.map(([id, a, b]) => '<button class="pvb" data-pv="' + id + '"><i class="pvi pv-' + id + '">' + PVI_ICO(id) + '</i><span><b>' + esc(a) + '</b>' + (b ? '<small>' + esc(b) + '</small>' : '') + '</span></button>').join('') : ''; }).join('');
  $('pvs').value = ''; $('pvs').placeholder = L2('Look up a word, like kotona', 'Tra từ, ví dụ kotona'); $('pvr').hidden = true; $('pvl').hidden = false;
  $('pv').hidden = false;
};
const pracClose = () => { $('pv').hidden = true; };
$('prac').addEventListener('click', pracOpen);
$('pv').addEventListener('click', e => {
  if (e.target === $('pv')) return pracClose();
  const b = e.target.closest('[data-pv]'); if (!b) return;
  pracClose();
  if (b.dataset.pv === 'rev') startPractice(); else if (b.dataset.pv === 'conj') startConj(); else if (b.dataset.pv === 'write') startWrite(); else if (b.dataset.pv === 'dlg') startDialog(); else if (b.dataset.pv === 'yki') startYki(); else if (b.dataset.pv === 'hf') startHands(); else if (b.dataset.pv === 'dict') startDict(); else if (b.dataset.pv === 'spk') startSpeak(); else if (b.dataset.pv === 'ykm') startMock(); else if (b.dataset.pv === 'ref') refOpen('g'); else if (b.dataset.pv === 'phr') refOpen('p'); else if (b.dataset.pv === 'fc') fcOpen(); else openNumbers();
});

// ---------- verb conjugation: tables and endless practice ----------
// [infinitive, minä present, hän present, minä past, hän past, minä conditional, -nut, passive, passive past, English, Vietnamese, he present if irregular]
const CV = [
  ['puhua', 'puhun', 'puhuu', 'puhuin', 'puhui', 'puhuisin', 'puhunut', 'puhutaan', 'puhuttiin', 'speak', 'nói'],
  ['asua', 'asun', 'asuu', 'asuin', 'asui', 'asuisin', 'asunut', 'asutaan', 'asuttiin', 'live', 'sống'],
  ['ostaa', 'ostan', 'ostaa', 'ostin', 'osti', 'ostaisin', 'ostanut', 'ostetaan', 'ostettiin', 'buy', 'mua'],
  ['kysyä', 'kysyn', 'kysyy', 'kysyin', 'kysyi', 'kysyisin', 'kysynyt', 'kysytään', 'kysyttiin', 'ask', 'hỏi'],
  ['lukea', 'luen', 'lukee', 'luin', 'luki', 'lukisin', 'lukenut', 'luetaan', 'luettiin', 'read', 'đọc'],
  ['nukkua', 'nukun', 'nukkuu', 'nukuin', 'nukkui', 'nukkuisin', 'nukkunut', 'nukutaan', 'nukuttiin', 'sleep', 'ngủ'],
  ['ottaa', 'otan', 'ottaa', 'otin', 'otti', 'ottaisin', 'ottanut', 'otetaan', 'otettiin', 'take', 'lấy'],
  ['kirjoittaa', 'kirjoitan', 'kirjoittaa', 'kirjoitin', 'kirjoitti', 'kirjoittaisin', 'kirjoittanut', 'kirjoitetaan', 'kirjoitettiin', 'write', 'viết'],
  ['ymmärtää', 'ymmärrän', 'ymmärtää', 'ymmärsin', 'ymmärsi', 'ymmärtäisin', 'ymmärtänyt', 'ymmärretään', 'ymmärrettiin', 'understand', 'hiểu'],
  ['tietää', 'tiedän', 'tietää', 'tiesin', 'tiesi', 'tietäisin', 'tiennyt', 'tiedetään', 'tiedettiin', 'know', 'biết'],
  ['antaa', 'annan', 'antaa', 'annoin', 'antoi', 'antaisin', 'antanut', 'annetaan', 'annettiin', 'give', 'cho'],
  ['lähteä', 'lähden', 'lähtee', 'lähdin', 'lähti', 'lähtisin', 'lähtenyt', 'lähdetään', 'lähdettiin', 'leave', 'rời đi'],
  ['syödä', 'syön', 'syö', 'söin', 'söi', 'söisin', 'syönyt', 'syödään', 'syötiin', 'eat', 'ăn'],
  ['juoda', 'juon', 'juo', 'join', 'joi', 'joisin', 'juonut', 'juodaan', 'juotiin', 'drink', 'uống'],
  ['käydä', 'käyn', 'käy', 'kävin', 'kävi', 'kävisin', 'käynyt', 'käydään', 'käytiin', 'visit', 'ghé, đi'],
  ['tehdä', 'teen', 'tekee', 'tein', 'teki', 'tekisin', 'tehnyt', 'tehdään', 'tehtiin', 'do', 'làm'],
  ['nähdä', 'näen', 'näkee', 'näin', 'näki', 'näkisin', 'nähnyt', 'nähdään', 'nähtiin', 'see', 'thấy'],
  ['tulla', 'tulen', 'tulee', 'tulin', 'tuli', 'tulisin', 'tullut', 'tullaan', 'tultiin', 'come', 'đến'],
  ['mennä', 'menen', 'menee', 'menin', 'meni', 'menisin', 'mennyt', 'mennään', 'mentiin', 'go', 'đi'],
  ['opiskella', 'opiskelen', 'opiskelee', 'opiskelin', 'opiskeli', 'opiskelisin', 'opiskellut', 'opiskellaan', 'opiskeltiin', 'study', 'học'],
  ['kuunnella', 'kuuntelen', 'kuuntelee', 'kuuntelin', 'kuunteli', 'kuuntelisin', 'kuunnellut', 'kuunnellaan', 'kuunneltiin', 'listen', 'nghe'],
  ['olla', 'olen', 'on', 'olin', 'oli', 'olisin', 'ollut', 'ollaan', 'oltiin', 'be', 'là, ở', 'ovat'],
  ['haluta', 'haluan', 'haluaa', 'halusin', 'halusi', 'haluaisin', 'halunnut', 'halutaan', 'haluttiin', 'want', 'muốn'],
  ['tavata', 'tapaan', 'tapaa', 'tapasin', 'tapasi', 'tapaisin', 'tavannut', 'tavataan', 'tavattiin', 'meet', 'gặp', 'tapaavat'],
  ['osata', 'osaan', 'osaa', 'osasin', 'osasi', 'osaisin', 'osannut', 'osataan', 'osattiin', 'know how', 'biết làm', 'osaavat'],
  ['vastata', 'vastaan', 'vastaa', 'vastasin', 'vastasi', 'vastaisin', 'vastannut', 'vastataan', 'vastattiin', 'answer', 'trả lời', 'vastaavat'],
  ['tarvita', 'tarvitsen', 'tarvitsee', 'tarvitsin', 'tarvitsi', 'tarvitsisin', 'tarvinnut', 'tarvitaan', 'tarvittiin', 'need', 'cần']
];
const PRON = ['minä', 'sinä', 'hän', 'me', 'te', 'he'];
const PEN = ['I', 'you', 'she', 'we', 'you all', 'they'], PVI = ['tôi', 'bạn', 'cô ấy', 'chúng tôi', 'các bạn', 'họ'];
const NEG = ['en', 'et', 'ei', 'emme', 'ette', 'eivät'];
const OLLA = ['olen', 'olet', 'on', 'olemme', 'olette', 'ovat'];
const conj = v => {
  const [inf, mp, hp, mpa, hpa, mc, nut, pas, pasp] = v, h = harmOf(inf), wk = mp.slice(0, -1);
  const st = v[11] ? null : (/([aeiouyäö])\1$/.test(hp) && hp.length > 3 ? hp.slice(0, -1) : hp);
  const heP = v[11] || st + hv('vat', h), pw = mpa.slice(0, -1), cs = mc.slice(0, -1), nutP = nut.replace(/([nlrs])[uy]t$/, '$1eet');
  const pres = inf === 'olla' ? OLLA : [wk + 'n', wk + 't', hp, wk + 'mme', wk + 'tte', heP];
  return {
    pres, neg: NEG.map(n => n + ' ' + wk),
    past: [pw + 'n', pw + 't', hpa, pw + 'mme', pw + 'tte', hpa + hv('vat', h)],
    pneg: NEG.map((n, i) => n + ' ' + (i < 3 ? nut : nutP)),
    cond: [cs + 'n', cs + 't', cs, cs + 'mme', cs + 'tte', cs + hv('vat', h)],
    perf: OLLA.map((o, i) => o + ' ' + (i < 3 ? nut : nutP)),
    pass: [pas, pasp], imp: [wk]
  };
};
const TENSE = { pres: ['present', 'hiện tại'], neg: ['negative', 'phủ định'], past: ['past', 'quá khứ'], pneg: ['past negative', 'quá khứ phủ định'],
  cond: ['conditional', 'điều kiện'], perf: ['perfect', 'hoàn thành'] };
const tensesOpen = () => {
  const ok = id => gBest(id) > 0, out = ['pres'];
  if (ok('neg')) out.push('neg');
  if (ok('past')) out.push('past', 'pneg');
  if (ok('cond')) out.push('cond');
  if (ok('perf')) out.push('perf');
  return out;
};
const conjTable = (v, tn) => { const f = conj(v)[tn]; return '<div class="ctab">' + PRON.map((p, i) => '<span>' + esc(p) + '</span><b>' + paint(f[i]) + '</b>').join('') + '</div>'; };
const conjItem = () => {
  const v = pick(CV), ts = tensesOpen(), tn = pick(ts), p = Math.floor(Math.random() * 6), f = conj(v), ans = f[tn][p], k = isVi() ? 1 : 0;
  const others = [...new Set([...f[tn].filter((_, i) => i !== p), ...ts.filter(x => x !== tn).map(x => f[x][p])])].filter(x => x !== ans);
  return { q: (p === 2 ? 'Hän' : PRON[p][0].toUpperCase() + PRON[p].slice(1)) + ' ___. (' + v[0] + ', ' + TENSE[tn][0] + ')', ans: [ans], ch: [ans, ...shuf(others).slice(0, 2)],
    en: PEN[p] + ' + ' + v[9], vi: PVI[p] + ' + ' + v[10], tags: ['pers'], conj: { v, tn }, base: v[0] };
};
const startConj = () => {
  const list = []; for (let i = 0; i < 12; i++) { const x = conjItem(); if (i >= 6) delete x.ch; list.push({ t: 'gen', x, beat: -1 }); }
  run(list, { unit: null, title: t('conj'), conjS: true });
};
// a full table of one verb, opened from (i) during practice
const conjCard = v => {
  gRule = { u: null, start: false };
  $('lt').textContent = v[0]; $('ll').textContent = v[isVi() ? 10 : 9];
  const f = conj(v), k = isVi() ? 1 : 0;
  $('lb').innerHTML = Object.keys(TENSE).map(tn => '<section class="sec"><h3>' + esc(TENSE[tn][k]) + '</h3>' + conjTable(v, tn) + '</section>').join('') +
    '<section class="sec"><h3>' + esc(t('passimp')) + '</h3><div class="ctab"><span>' + esc(isVi() ? 'bị động' : 'passive') + '</span><b>' + paint(f.pass[0]) + ', ' + paint(f.pass[1]) + '</b><span>' + esc(isVi() ? 'mệnh lệnh' : 'command') + '</span><b>' + paint(f.imp[0]) + '!</b></div></section>';
  $('lgo').textContent = t('backp');
  $('ls').hidden = false; $('ls').scrollTop = 0;
};

// small line icons for the Practice sheet
const PVI_ICO = id => '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + ({
  ykm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/>',
  ref: '<path d="M4 5h16M4 12h16M4 19h16M9 5v14"/>',
  phr: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M8 9h7M8 13h5"/>',
  fc: '<rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3H18.5A2.5 2.5 0 0 1 21 5.5V14a2.5 2.5 0 0 1-2.5 2.5H16"/>',
  spk: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  rev: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>',
  write: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>',
  dict: '<path d="M4 9v6h3l4 3V6L7 9H4z"/><path d="M15 9.5a3.5 3.5 0 0 1 0 5"/><path d="M14 20h7M17.5 16.5v7" transform="translate(0 -3)"/>',
  dlg: '<path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v2.5L16 18h-3"/>',
  yki: '<path d="M12 3l9 4.5-9 4.5-9-4.5z"/><path d="M7 10v5c0 1.7 2.2 3 5 3s5-1.3 5-3v-5"/><path d="M21 7.5V13"/>',
  hf: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4.5" height="6" rx="1.6"/><rect x="16.5" y="14" width="4.5" height="6" rx="1.6"/>',
  conj: '<rect x="3.5" y="4" width="17" height="16" rx="2.5"/><path d="M3.5 10h17M10 4v16"/>',
  num: '<path d="M9 4L7 20M17 4l-2 16M4.5 9h15M3.5 15h15"/>'
}[id] || '') + '</svg>';
