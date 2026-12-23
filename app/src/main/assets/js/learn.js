// ---------- OpiOpi learning engine: beats, quiz, Today, practice ----------
const norm = s => s.toLowerCase().replace(/[.!?,]/g, ' ').replace(/\s+/g, ' ').trim();
const fold = s => norm(s).replace(/ä/g, 'a').replace(/ö/g, 'o');
const shuf = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const P = it => { const [q, a, c, en, we, wv, vi] = it.split('|'); return { q, ans: a.split(';'), ch: c ? c.split(',') : null, en, we, wv, vi }; };
const bare = q => q.replace(/\s*\([^)]*\)\s*$/, '');
const fullOf = x => bare(x.q).replace('___', x.ans[0]);
const hintOf = x => (x.q.match(/\(([^)]*)\)\s*$/) || [])[1] || '';
const baseOf = x => { const h = hintOf(x).split(', ')[0]; if (h && !HV[h] && !/\s/.test(h)) return h; const w = bare(x.q).split(/\s+/).find(y => y.includes('___')) || ''; const st = w.replace('___', '').replace(/[.,!?]/g, ''); return st.length >= 3 ? st : ''; };
for (const u of G) { u.items = u.it.map(P); u.ch = 'g'; for (const x of u.items) { x.base = baseOf(x); x.tags = skillsOf(x, x.base); } }
for (const u of V) { u.ch = 'w'; u.lv = ''; u.items = u.w.map(([fi, en, vi]) => ({ q: '___', ans: [fi], en, vi, voc: true, tags: [] })); }
const ALL = [...G, ...V];
const CH = { g: G, w: V };
const XT = {}; // extra exercise types register render and submit here
const tr = x => isVi() ? (x.vi || x.en || '') : (x.en || '');
const uT = u => isVi() ? u.v : u.t;
const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
const GOAL = () => S.goal || 20;
const tick = () => { if (!S.day || S.day.d !== today()) S.day = { d: today(), n: 0 }; S.day.n++; S.hist = S.hist || {}; S.hist[today()] = S.day.n; };
const gBest = id => (S.g && S.g[id]) || 0;
const nextIn = list => list.find(u => gBest(u.id) < 80) || null;
const nextUnit = () => PATH.find(u => gBest(u.id) < 80) || null;
const byId = id => ALL.find(u => u.id === id);
const gDue = () => S.rev.filter(x => x.due <= Date.now() && typeof dueOk === 'function' && dueOk(x.k));
const SCR = ['home', 'chap', 'qzs'];
const showScr = id => { for (const x of SCR) $(x).hidden = x !== id; };
const doneOf = list => list.filter(x => gBest(x.id) >= 80).length + t('of') + list.length;
const chName = u => t(u.ch === 'w' ? 'vocab' : 'grammar') + ' ' + (CH[u.ch].indexOf(u) + 1);

// ---------- home ----------
const homeR = () => lobbyR();
const goHome = () => { openCh = null; showScr('home'); homeR(); scrollToCur(); };
const chapR = ch => {
  S.ch = ch; const list = CH[ch];
  $('chT').textContent = t(ch === 'w' ? 'vocab' : ch === 'r' ? 'reading' : 'grammar');
  let lv = '', h = '';
  const nx = nextIn(list);
  list.forEach((u, i) => {
    if (u.lv && u.lv !== lv) { lv = u.lv; h += '<h3 class="lvh">' + t('lv')[lv] + '</h3>'; }
    const b = gBest(u.id);
    h += '<button class="ub" ' + (u.ch === 'r' ? 'data-r="' + i : 'data-u="' + ALL.indexOf(u)) + '" aria-current="' + (u === nx) + '"><span class="n">' + (i + 1) + '</span><span><b>' + esc(uT(u)) +
      '</b>' + (u.ch === 'r' ? '<small>' + esc(u.kind[isVi() ? 1 : 0]) + '</small>' : '') + (u.ch === 'w' ? '<small>' + paint(u.w.slice(0, 3).map(w => w[0]).join(', ')) + '</small>' : '') + '</span><em class="' + (b >= 80 ? 'dn' : '') + '">' + (b ? b + '%' : '') + '</em></button>';
  });
  $('ulist').innerHTML = h;
};
const openChap = ch => { chapR(ch); showScr('chap'); $('chap').scrollTop = 0; };

// ---------- rule text: explanation first, examples on their own line ----------
const ruleHtml = text => String(text).split(/(?<=\.)\s+/).map(sn => {
  const c = sn.indexOf(': ');
  if (c < 0 || c > sn.length - 3) return '<p class="rh">' + glHtml(sn) + '</p>';
  return '<p class="rh">' + glHtml(sn.slice(0, c)) + '</p><p class="rx">' + hl(sn.slice(c + 2).replace(/\.$/, '')) + '</p>';
}).join('');
// ---------- full rule card, from (i) ----------
let gRule = null;
const exRow = x => {
  const f = fullOf(x);
  // the filled word is marked, and so are the words that mean it in the translation
  const br = bare(x.q).replace(/(\S*)___(\S*)/, (m, a, b) => '[' + a + x.ans[0] + b + ']').replace(/([.,!?:;]+)\]/, ']$1');
  const whole = /^\[[^\]]+\][.!?]*$/.test(br);
  if (whole) return '<button class="exr ex" data-say="' + esc(f) + '"><span><b>' + (/\s/.test(f.trim()) ? il(f) : paint(f)) + '</b><small>' + esc(tr(x)) + '</small></span>' + SPK + '</button>';
  const ok = typeof pairTr === 'function' && br.includes('[');
  const xm = ok && x.base && meanOf(x.base) ? meanOf(x.base)[isVi() ? 1 : 0] : null;
  return '<button class="exr ex" data-say="' + esc(f) + '"><span><b>' + (ok ? il(br) : typeof il === 'function' ? il(f) : paint(f)) + '</b><small>' + (ok ? pairTr(tr(x), bracketWords(br), xm) : esc(tr(x))) + '</small></span>' + SPK + '</button>';
};
const exBtn = x => { const f = fullOf(x); return '<button class="ex ex1" data-say="' + esc(f) + '"><span class="w">' + paint(f) + '<small>' + esc(tr(x)) + '</small></span>' + SPK + '</button>'; };
const ruleCard = (u, start) => {
  gRule = { u, start };
  $('lt').textContent = uT(u); $('ll').textContent = '';
  $('lb').innerHTML = u.ch === 'w' ? '<section class="sec">' + u.items.map(exBtn).join('') + '</section>'
    : '<section class="sec">' + u.r.map(([e, v]) => '<div class="rl">' + ruleHtml(isVi() ? v : e) + '</div>').join('') +
    (u.tb ? '<div class="scroll"><table class="rt">' + u.tb.map(r => '<tr>' + r.map(c => '<td>' + paint(c) + '</td>').join('') + '</tr>').join('') + '</table></div>' : '') +
    '</section><section class="sec"><h3>' + t('examples') + '</h3>' + u.items.slice(0, 3).map(exBtn).join('') + '</section>';
  $('lgo').textContent = start ? t('start') : t('backp');
  $('ls').hidden = false; $('ls').scrollTop = 0; $('lgo').focus({ preventScroll: true });
};

// ---------- building a session ----------
// a unit: teach one idea, check it, next idea; then a mixed round
const unitFlow = u => {
  const ui = ALL.indexOf(u), out = [], used = new Set(), mix = [];
  const it = (i, beat, mode) => ({ t: 'item', u: ui, i, beat, mode });
  if (u.ch === 'w') {
    const idx = u.items.map((_, i) => i);
    for (let g = 0; g * 4 < idx.length; g++) {
      const grp = idx.slice(g * 4, g * 4 + 4);
      out.push({ t: 'teach', u: ui, beat: g, nb: Math.ceil(idx.length / 4), words: grp });
      if (typeof vexOf === 'function' && grp.some(i => u.w[i] && vexOf(u.w[i][0]))) out.push({ t: 'vctx', u: ui, words: grp });
      out.push(...shuf(grp.slice()).map(i => it(i, g, 'pick')));
      // every word three times: choose, fill the missing letters, type it
      out.push(...shuf(grp.slice()).map(i => Object.assign(it(i, g, 'gap'), { gk: Math.random() < .5 ? 'v' : 'c' })));
      out.push(...shuf(grp.slice()).map(i => it(i, g, 'type')));
    }
    return out;
  }
  const B = BEATS[u.id] || [[u.r.map((_, i) => i), u.items.map((_, i) => i)]];
  B.forEach(([rules, items], b) => {
    out.push({ t: 'teach', u: ui, beat: b, nb: B.length, rules, ex: items[0] });
    const checks = items.length > 1 ? items.slice(1) : items;
    if (items.length > 1) mix.push(items[0]);
    const pickFirst = [...checks.filter(i => u.items[i].ch), ...checks.filter(i => !u.items[i].ch)];
    for (const i of pickFirst) { out.push(it(i, b)); used.add(i); }
  });
  u.items.forEach((_, i) => { if (!used.has(i) && !mix.includes(i)) mix.push(i); });
  if (CTX[u.id]) out.push({ t: 'ctx', u: ui });
  if (mix.length) out.push({ t: 'mixh', u: ui }, ...shuf(mix).map(i => it(i, -1)));
  if (GEN2[u.id]) for (let k = 0; k < 4; k++) { const x = GEN2[u.id](); if (x) out.push({ t: 'gen', x, beat: -1 }); }
  return out;
};
const warmFlow = (nDue, nGen) => {
  const due = gDue().sort((a, b) => a.due - b.due).slice(0, nDue).flatMap(x => revEntries(x.k));
  const gen = [];
  if (anyReady()) for (let k = 0; k < nGen; k++) { const x = genAny(); if (x) gen.push({ t: 'gen', x, beat: -1 }); }
  // keep a re-teach card right before its question
  const units = []; for (let i = 0; i < due.length; i++) { if (due[i].t === 'xteach') { units.push([due[i], due[i + 1]]); i++; } else units.push([due[i]]); }
  return shuf([...units, ...gen.map(g => [g])]).flat();
};

// ---------- quiz ----------
let Q = null, qDone = false, qTiles = null, autoT = 0;
// a right answer moves on by itself once the word has been spoken; a tap on Next skips the wait
const autoNext = ms => {
  clearTimeout(autoT); if (S.auto === false) return; const k0 = Q.k, l0 = Q.list, t0 = Date.now(), g = $('qgo');
  g.style.setProperty('--auto', ms + 'ms'); g.classList.remove('auto'); void g.offsetWidth; g.classList.add('auto');
  const go = () => {
    if (!Q || Q.list !== l0 || Q.k !== k0 || !qDone || Q.end || $('qzs').hidden) return g.classList.remove('auto');
    if (window.__talking && Date.now() - t0 < ms + 2500) { autoT = setTimeout(go, 150); return; }
    g.classList.remove('auto'); $('qform').requestSubmit();
  };
  autoT = setTimeout(go, ms);
};
const run = (list, o) => { Q = Object.assign({ list, k: 0, right: 0, n: 0, end: false, miss: {} }, o); showScr('qzs'); qItem(); };
const startUnit = u => { S.ch = u.ch; run(unitFlow(u), { unit: u }); };
const startToday = () => {
  if (gDue().length > REVFIRST) return startPractice();
  const u = nextUnit(), warm = warmFlow(6, 2);
  if (!u) return startPractice();
  if (!warm.length) return openNode(u);
  run(warm, { unit: null, then: u, title: t('warm') });
};
const startPractice = () => {
  const list = warmFlow(12, 6).slice(0, 15);
  if (list.length) run(list, { unit: null, title: t('rev') });
};
const cur2 = () => Q.list[Q.k];
const itemOf = e => e.t === 'gen' ? { u: null, x: e.x } : { u: ALL[e.u], x: ALL[e.u].items[e.i] };
const choicesOf = (u, x, mode) => {
  if (x.voc) return mode === 'type' ? null : [x.ans[0], ...shuf(u.items.filter(y => y !== x).map(y => y.ans[0])).slice(0, 2)];
  return x.ch ? x.ch.slice() : null;
};
const qAct = () => {
  const e = Q.end ? null : cur2();
  $('qgo').textContent = Q.end ? (Q.next ? t('nextu') : Q.unit || Q.conjS || Q.writeS || Q.ykiS ? t('again') : Q.dlgS ? L2('Next dialogue', 'Hội thoại tiếp') : t('home'))
    : XT[e.t] && XT[e.t].label ? XT[e.t].label()
    : e.t !== 'item' && e.t !== 'gen' ? t('gotit')
    : qDone ? (Q.k + 1 >= Q.list.length ? t('finish') : t('next')) : ($('qans').value.trim() ? t('check') : t('showans'));
};
const setInputs = mode => {
  // mode: 'next' (one button), 'type', 'choose'
  $('qch').hidden = mode !== 'choose';
  $('keys').hidden = mode !== 'type'; $('qans').hidden = mode !== 'type'; $('qans').disabled = false;
  $('qform').hidden = mode === 'choose'; $('qform').classList.toggle('pair', mode !== 'type');
};
const qHead = u => {
  $('qtitle').textContent = Q.title || (u ? uT(u) : '');
  $('qbar').style.width = Math.round(100 * Q.k / Q.list.length) + '%';
  $('qfb').innerHTML = ''; $('qfb').className = 'fb';
  $('qq').className = 'qq'; $('qen').className = 'qen'; $('qen').textContent = ''; $('qans').placeholder = ''; document.querySelector('.qband').classList.remove('rdb');
};
const teachR = e => {
  const u = ALL[e.u]; qHead(u);
  const q = $('qq'); q.classList.add('teach');
  const lab = e.t === 'mixh' ? t('mixl') : t('idea')(e.beat + 1, e.nb);
  let body;
  if (e.words) body = e.words.map(i => exRow(u.items[i])).join('');
  else if (e.t === 'mixh') body = '<p class="rh">' + esc(t('mixed')) + '</p>';
  else {
    const x = u.items[e.ex], vb = (VIS[u.id] || [])[e.beat];
    body = vb ? '<p class="vh">' + glHtml(vb.h[isVi() ? 1 : 0]) + '</p>' + visHtml(vb.v) + exRow(x)
      : e.rules.map(r => ruleHtml(u.r[r][isVi() ? 1 : 0])).join('') + exRow(x);
    say(fullOf(x), null);
  }
  const tk = e.t === 'mixh' || !(e.nb > 1) ? '<span class="tk">' + esc(lab) + '</span>' : '<span class="tk tdots" aria-label="' + esc(lab) + '">' + Array.from({ length: e.nb }, (_, i) => '<i' + (i === e.beat ? ' class="on"' : i < e.beat ? ' class="was"' : '') + '></i>').join('') + '</span>';
  q.innerHTML = '<div class="tcard">' + tk + body + '</div>';
  setInputs('next'); qAct(); $('qgo').focus({ preventScroll: true });
};
const blankHtml = s => '<u class="' + (s ? 'f' : '') + '">' + (s ? paint(s) : '&nbsp;') + '</u>';
const qItem = () => {
  const e = cur2(); qDone = false; qTiles = null; clearTimeout(autoT); $('qgo').classList.remove('auto');
  if (XT[e.t]) return XT[e.t].render(e);
  if (e.t === 'teach' || e.t === 'mixh') return teachR(e);
  if (e.t === 'wfree') return wFree(e);
  if (e.t === 'dlg') return dlgRender(e);
  if (e.t === 'ctx') return ctxRender(e);
  if (e.t === 'yk') return ykRender(e);
  if (e.t === 'yw') return ywRender(e);
  if (e.t === 'ys') return ysRender(e);
  if (e.t === 'hf') return hfRender(e);
  if (RDT.includes(e.t)) return rdRender(e);
  const { u, x } = itemOf(e); qHead(u || ALL[0]);
  if (!Q.title && u) $('qtitle').textContent = uT(u);
  if (x.sent) { wRender(x); qAct(); if ($('qch').hidden) $('qans').focus({ preventScroll: true }); return; }
  const [pre, post] = bare(x.q).split('___'), hint = hintL(hintOf(x)), mean = tr(x);
  if (x.voc && e.mode === 'gap') { gapRender(x, e); qAct(); return; }
  if (x.voc && e.mode === 'listen') {
    $('qq').innerHTML = '<button type="button" class="bigp" id="dplay">' + SPK + '</button>'; say(x.ans[0], null);
    $('qen').textContent = L2('Type the word you hear', 'Gõ từ bạn nghe'); $('qch').innerHTML = ''; setInputs('type'); $('qans').value = ''; qAct(); $('qans').focus({ preventScroll: true }); return;
  }
  if (x.voc) { $('qq').classList.add('voc'); $('qen').classList.add('big'); $('qq').innerHTML = ''; }
  else if (x.cq) $('qq').innerHTML = paint(x.cq);
  else if (x.dict || x.mp) { $('qq').innerHTML = '<button type="button" class="bigp" id="dplay">' + SPK + '</button>'; say(x.ans[0], null); }
  else $('qq').innerHTML = paint(pre) + blankHtml('') + paint(post || '') + (hint && hint !== mean ? '<small>' + hl(hint) + '</small>' : '');
  $('qen').textContent = x.dict ? t('dictq') : x.mp ? L2('Which word do you hear?', 'Bạn nghe thấy từ nào?') : mean;
  $('qen').classList.toggle('mean', !x.dict && !x.mp && !x.voc);
  const ch = $('qch');
  if (x.build) {
    qTiles = { stem: x.build.stems.length === 1 ? x.build.stems[0] : '', end: '' };
    const row = (k, arr) => '<div class="brow">' + shuf(arr.slice()).map(s => '<button type="button" class="tile t' + k + '" data-' + k + '="' + esc(s) + '">' + (k === 'e' ? '-' : '') + paint(s) + (k === 's' ? '-' : '') + '</button>').join('') + '</div>';
    ch.style.gridTemplateColumns = '1fr';
    ch.innerHTML = (x.build.stems.length > 1 ? row('s', x.build.stems) : '') + row('e', x.build.ends);
    if (qTiles.stem) $('qq').querySelector('u').outerHTML = blankHtml(qTiles.stem);
    setInputs('choose');
  } else {
    const opts = choicesOf(u, x, e.mode);
    if (opts) {
      { const mx = Math.max(...opts.map(o => o.length)), n = Math.min(opts.length, 3); ch.style.gridTemplateColumns = (n >= 3 ? mx > 7 : mx > 12) ? '1fr' : 'repeat(' + n + ',minmax(0,1fr))'; }
      ch.innerHTML = shuf(opts).map(c => '<button type="button" class="gc" data-v="' + esc(c) + '">' + paint(c) + '</button>').join('');
      setInputs('choose');
    } else { ch.innerHTML = ''; setInputs('type'); $('qans').value = ''; }
  }
  qAct();
  if ($('qch').hidden) $('qans').focus({ preventScroll: true });
};
// re-teach: a miss comes back later in the same beat; a second miss shows the idea again first
const requeue = e => {
  if (e.retry || e.t === 'gen' || e.beat == null || e.beat < 0) return;
  const b = e.beat; Q.miss[b] = (Q.miss[b] || 0) + 1;
  let at = Q.k + 1;
  for (let j = Q.k + 1; j < Q.list.length; j++) if (Q.list[j].beat === b && Q.list[j].t === 'item') at = j + 1;
  const add = [Object.assign({}, e, { retry: true, mode: e.mode === 'type' ? 'pick' : e.mode })];
  if (Q.miss[b] === 2) { const tc = Q.list.find(y => y.t === 'teach' && y.beat === b); if (tc) add.unshift(Object.assign({}, tc, { again: true })); }
  Q.list.splice(at, 0, ...add);
};
// a reason for every wrong answer: the subject and its ending, or the rule this question practises
const PRN = { 'minä': ['I', 'tôi', '-n', '-n'], 'sinä': ['you', 'bạn', '-t', '-t'], 'hän': ['he or she', 'anh ấy hoặc cô ấy', 'the last vowel doubled, or nothing added', 'nhân đôi nguyên âm cuối, hoặc không thêm gì'],
  'me': ['we', 'chúng tôi', '-mme', '-mme'], 'te': ['you all', 'các bạn', '-tte', '-tte'], 'he': ['they', 'họ', '-vat or -vät', '-vat hoặc -vät'] };
const PFT = { 'minä': a => /n$/.test(a), 'sinä': a => /t$/.test(a) && !/tte$/.test(a), 'me': a => /mme$/.test(a), 'te': a => /tte$/.test(a), 'he': a => /v[aä]t$/.test(a), 'hän': a => !/(n|t|mme|tte|v[aä]t)$/.test(a) };
const autoWhy = (u, e, x) => {
  const vi = isVi(), q = bare(x.q).replace(/\s*\([^)]*\)\s*$/, ''), a = String(x.ans[0]).toLowerCase();
  const m = q.match(/(^|[\s,])(minä|sinä|hän|me|te|he)(?=[\s,.?!]|$)/i);
  if (m && x.base && /[aä]$/.test(x.base) && PFT[m[2].toLowerCase()](a)) {
    const p = m[2].toLowerCase(), P = PRN[p];
    return vi ? 'Chủ ngữ là ' + p + ', nghĩa là ' + P[1] + '. Với ' + p + ', động từ ' + x.base + ' có đuôi ' + P[3] + ': ' + x.ans[0] + '.'
      : 'The subject is ' + p + ', ' + P[0] + '. With ' + p + ' the verb ' + x.base + ' takes ' + P[2] + ': ' + x.ans[0] + '.';
  }
  const who = m ? (vi ? 'Chủ ngữ là ' + m[2].toLowerCase() + ', nghĩa là ' + PRN[m[2].toLowerCase()][1] + '. ' : 'The subject is ' + m[2].toLowerCase() + ', ' + PRN[m[2].toLowerCase()][0] + '. ') : '';
  if (!u || !u.r || !u.r.length) return who;
  const B = typeof BEATS !== 'undefined' && BEATS[u.id];
  const beat = B && e.i != null ? B.find(b => b[1].includes(e.i)) : null, ri = beat ? beat[0][0] : 0;
  return who + (u.r[ri] ? u.r[ri][vi ? 1 : 0] : '');
};
const qCheck = (v, typed) => {
  const e = cur2(), { u, x } = itemOf(e); qDone = true;
  if (x.sent) {
    const w = wCheck(x, v); if (!e.retry) { Q.n++; if (w.good) Q.right++; } tick();
    const fb = $('qfb'); fb.className = 'fb' + (w.good ? ' good' : ' bad'); fb.innerHTML = w.h;
    $('qch').hidden = true; setInputs('next'); $('qch').hidden = true; $('qform').hidden = false;
    say(x.ans[0], null); save(); qAct(); $('qgo').focus({ preventScroll: true }); if (w.good) autoNext(1800); return;
  }
  const exact = !!v && x.ans.some(a => norm(a) === norm(v));
  const loose = typed && !exact && !x.dict && e.mode !== 'listen' && !!v && x.ans.some(a => fold(a) === fold(v));
  const good = exact || loose;
  if (!e.retry) { Q.n++; if (good) Q.right++; }
  tick();
  if (e.t === 'item') schedule({ m: 'g', u: u.id, i: e.i }, good); else if (x.key) schedule(x.key, good);
  const d = good ? null : diagnose(v, x.ans[0], x.base);
  errBump(x.tags || [], !good);
  if (d && SKILL[d.tag] && !(x.tags || []).includes(d.tag)) errBump([d.tag], true);
  if (!good) requeue(e);
  noteResult(e, x, v, good, d); $('qen').classList.add('shown');
  const fb = $('qfb'); fb.className = 'fb' + (good ? ' good' : ' bad');
  const form = x.base && !x.ans[0].toLowerCase().startsWith(x.base.slice(0, 2).toLowerCase()) && /^___/.test(bare(x.q).split(/\s+/).find(y => y.includes('___')).replace(/^[^_]*/, '')) && bare(x.q).includes(x.base + '___') ? x.base + x.ans[0] : x.ans[0];
  let h = '<div class="big"><span>' + paint(form.length > x.ans[0].length && !x.dict ? form : x.ans[0]) + '</span><span class="tag">' + esc(good ? (loose ? t('loose') : t('correct')) : (v ? t('notq') : t('answer'))) + '</span></div>';
  h += x.dict ? (good ? '' : dictDiff(v, x.ans[0])) : x.mp ? mpView(x) : x.conj ? conjTable(x.conj.v, x.conj.tn) : morphView(x.base, form);
  const why = !good && !x.dict && !x.mp ? (d && d.text) || (isVi() ? x.wv : x.we) || (u && u.ch !== 'w' ? autoWhy(u, e, x) : '') : '';
  if (why) h += '<div class="why">' + hl(why) + '</div>';
  if (!good && v) h += '<div class="you">' + esc(t('you') + v) + '</div>';
  fb.innerHTML = h;
  const blank = $('qq').querySelector('u'); if (blank) blank.outerHTML = blankHtml(x.ans[0]);
  for (const b of $('qch').querySelectorAll('button')) {
    b.disabled = true;
    if (b.dataset.g != null) continue;
    const val = b.dataset.v ?? b.dataset.s ?? b.dataset.e;
    const ok = b.dataset.v != null ? x.ans.includes(val) : b.dataset.s != null ? x.build.ends.some(en => val + en === x.ans[0]) : x.build.stems.some(s => s + val === x.ans[0]);
    if (ok) b.classList.add('ok'); else if (b.classList.contains('sel') || (b.dataset.v != null && val === v)) b.classList.add('bad');
  }
  setInputs('next'); $('qch').hidden = !$('qch').innerHTML; $('qform').hidden = false;
  say(fullOf(x), null);
  save(); qAct(); $('qgo').focus({ preventScroll: true }); if (good) autoNext(1200);
};
const qFinish = () => {
  if (Q.then) { const u = Q.then; return openNode(u); }
  const n = Math.max(Q.n, 1), pct = Math.round(100 * Q.right / n);
  if (Q.unit) { S.g = S.g || {}; S.g[Q.unit.id] = Math.max(gBest(Q.unit.id), pct); }
  if (Q.dlgS) { S.g = S.g || {}; S.g[Q.dlgS.id] = Math.max(gBest(Q.dlgS.id), pct); }
  save();
  Q.end = true; Q.next = Q.unit && pct >= 80 ? nextUnit() : null;
  qHead(Q.unit);
  $('qbar').style.width = '100%';
  if (window.finishFx) finishFx(pct); else $('qq').textContent = pct + '%';
  $('qen').textContent = t('rightof')(Q.right, Q.n) + (Q.unit && pct < 80 ? t('pass') : '');
  $('qch').innerHTML = ''; setInputs('next');
  qAct(); if (Q.mock && typeof mockFinish === 'function') mockFinish(); $('qgo').focus({ preventScroll: true });
};
const qBack = () => { rdChain++; ttsNext = null; hfStop(); if (Q && Q.ys) clearInterval(Q.ys.timer); window.__sttHook = null;
  return qBack2(); };
const qBack2 = () => goHome();
$('qform').addEventListener('submit', e => {
  e.preventDefault();
  if (Q.end) { if (Q.next) openNode(Q.next); else if (Q.unit) openNode(Q.unit); else if (Q.conjS) startConj(); else if (Q.writeS) startWrite(); else if (Q.dlgS) startDialog(); else if (Q.ykiS) startYki(); else goHome(); return; }
  const c = cur2();
  if (RDT.includes(c.t) && rdNext()) return;
  if (c.t === 'wfree' && wFreeNext()) return;
  if (c.t === 'yk' && ykCheck()) return;
  if (c.t === 'yw' && ywCheck()) return;
  if (c.t === 'ys' && ysNext()) return;
  if (c.t === 'hf') return hfToggle();
  if (c.t === 'dlg' && !(Q.dg && Q.dg.done)) return;
  if (XT[c.t]) { if (XT[c.t].submit()) return; Q.k++; if (Q.k >= Q.list.length) qFinish(); else qItem(); return; }
  if (['teach', 'mixh', 'ctx', 'wfree', 'dlg', 'yk', 'yw', 'ys'].includes(c.t) || RDT.includes(c.t) || qDone) { Q.k++; if (Q.k >= Q.list.length) qFinish(); else qItem(); return; }
  qCheck($('qans').value.trim(), true);
});
$('qans').addEventListener('input', qAct);
$('qen').addEventListener('click', () => $('qen').classList.add('shown'));
$('qch').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || qDone) return;
  if (b.dataset.v != null) return qCheck(b.dataset.v, false);
  if (!qTiles) return;
  const k = b.dataset.s != null ? 'stem' : 'end';
  qTiles[k] = b.dataset.s ?? b.dataset.e;
  for (const o of $('qch').querySelectorAll(k === 'stem' ? '[data-s]' : '[data-e]')) o.classList.toggle('sel', o === b);
  const u = $('qq').querySelector('u'); if (u) u.outerHTML = blankHtml(qTiles.stem + qTiles.end);
  if (qTiles.stem && qTiles.end) setTimeout(() => qCheck(qTiles.stem + qTiles.end, false), 260);
});
$('qq').addEventListener('click', e => { const g = e.target.closest('.gl'); if (g) return glShow(g.dataset.g); const b = e.target.closest('.ex'); if (b) say(b.dataset.say, b); });
$('lb').addEventListener('click', e => { const g = e.target.closest('.gl'); if (g) glShow(g.dataset.g); });
$('keys').addEventListener('pointerdown', e => { if (e.target.closest('[data-k]')) e.preventDefault(); });
$('keys').addEventListener('click', e => {
  const b = e.target.closest('[data-k]'); if (!b) return;
  const a = $('qans'), p = a.selectionStart ?? a.value.length, q = a.selectionEnd ?? p;
  a.value = a.value.slice(0, p) + b.dataset.k + a.value.slice(q); a.focus(); a.setSelectionRange(p + 1, p + 1); qAct();
});
$('qback').addEventListener('click', qBack);
$('qrule').addEventListener('click', () => { if (!Q || Q.end) return; if (Q.ep) return byId(Q.ep.u) ? ruleCard(byId(Q.ep.u), false) : null; const ce = Q.list[Q.k]; if (ce.x && ce.x.conj) return conjCard(ce.x.conj.v); const e = cur2(); const u = e.t === 'gen' ? null : ALL[e.u]; if (u) ruleCard(u, false); else infoCard(COLOURINFO); });

// ---------- home actions ----------
$('cont').addEventListener('click', startToday);
const openNumbers = () => { showScr(null); hud(); round(false); if (!S.learned[S.mode]) lesson(S.mode); };
$('ulist').addEventListener('click', e => { const r = e.target.closest('[data-r]'); if (r) return startEpisode(READ[+r.dataset.r]); const b = e.target.closest('[data-u]'); if (b) startUnit(ALL[+b.dataset.u]); });
for (const b of document.querySelectorAll('[data-home]')) b.addEventListener('click', goHome);
const COLOURINFO = () => isVi() ? [
  ['Màu', 'a o u màu xanh, ä ö y màu cam. Đuôi từ cùng màu với từ.'],
  ['KPT', 'Phụ âm gạch đỏ là chỗ biến đổi: kauppa → kaupassa.'],
  ['Ghép', 'Chọn thân từ, rồi chọn đuôi.']
] : [
  ['Colours', 'a o u blue, ä ö y orange. The ending takes the word\'s colour.'],
  ['KPT', 'Marked consonants are the ones that change: kauppa → kaupassa.'],
  ['Build', 'Tap a stem, then an ending.']
];
const HOMEINFO = () => {
  const v = isVi(), g = GOAL();
  return [
    { ic: 'go', h: v ? 'Học tiếp' : 'Continue', s: v ? 'Bài kế tiếp. Khi tồn hơn 40 câu cần ôn, nút này đưa bạn đi ôn trước' : 'Your next lesson. With more than 40 reviews waiting, it takes you to review first' },
    { ic: 'pr', h: v ? 'Luyện tập' : 'Practice', s: v ? 'Ôn điểm yếu, nghe, viết, nói' : 'Weak spots, listening, writing, speaking' },
    { ic: 'pa', h: v ? 'Lộ trình' : 'Path', s: v ? 'Chạm tên chặng để mở, chạm bài để học' : 'Tap a chapter to open it, a lesson to start' },
    { ic: 'ri', h: v ? 'Vòng hôm nay' : 'Today ring', s: v ? 'Đủ ' + g + ' câu là đầy. Chạm để xem tiến độ' : 'Full at ' + g + ' answers. Tap for progress' },
    { ic: 'co', h: v ? 'Màu nguyên âm' : 'Vowel colours', html: '<span class="vchip b">a o u</span><span class="vchip f">ä ö y</span><small>' + (v ? 'Đuôi theo màu của từ' : 'The ending follows the word') + '</small>' }
  ];
};
$('hinfo').addEventListener('click', () => infoCard(HOMEINFO));
let lastInfo = null;
$('sets').addEventListener('click', e => {
  const b = e.target.closest('[data-sp],[data-g],[data-b],[data-th],#autob,#hideb'); if (!b) return;
  if (b.id === 'autob') S.auto = S.auto === false;
  else if (b.id === 'hideb') S.hideTr = !S.hideTr;
  else if (b.dataset.th) S.theme = b.dataset.th;
  else if (b.dataset.sp != null) { S.speed = +b.dataset.sp; say(L2('Hei, mitä kuuluu?', 'Hei, mitä kuuluu?'), null); }
  else if (b.dataset.g != null) S.goal = +b.dataset.g;
  else S.big = b.dataset.b === '1';
  const c = document.querySelector('#ov .card'), y = c.scrollTop;
  save(); applyLang(); homeR(); if (typeof hud === 'function') try { hud(); } catch (x) {}
  if (!$('kv').classList.contains('st') && lastInfo) infoCard(lastInfo); c.scrollTop = y;
});
$('sndb').addEventListener('click', () => { S.snd = S.snd === false; save(); applyLang(); if (S.snd) chime('ok'); });
$('langseg').addEventListener('click', e => {
  const b = e.target.closest('[data-l]'); if (!b || S.lang === b.dataset.l) return;
  S.lang = b.dataset.l; save(); applyLang(); homeR();
  if (!$('ov').hidden && !$('kv').classList.contains('st')) { const c = document.querySelector('#ov .card'), y = c.scrollTop; infoCard(lastInfo); c.scrollTop = y; }
});

// ---------- letter gaps: fill the missing vowels or consonants ----------
const VOW = 'aeiouyäö', CON = 'bcdfghjklmnprstv';
const NEAR = { a: 'ä', ä: 'a', o: 'ö', ö: 'o', u: 'y', y: 'u', e: 'i', i: 'e', k: 'g', t: 'd', p: 'b', s: 'h', l: 'r', r: 'l', n: 'm', m: 'n', h: 's', v: 'f', j: 'i', d: 't', g: 'k' };
const gapRender = (x, e) => {
  const w = x.ans[0], low = w.toLowerCase();
  let set = e.gk === 'v' ? VOW : CON;
  let pos = [...low].map((c, i) => set.includes(c) ? i : -1).filter(i => i >= 0);
  if (!pos.length) { set = set === VOW ? CON : VOW; pos = [...low].map((c, i) => set.includes(c) ? i : -1).filter(i => i >= 0); }
  pos = shuf(pos).slice(0, Math.min(pos.length, low.length > 8 ? 4 : 3)).sort((a, b) => a - b);
  const miss = pos.map(i => low[i]), extra = shuf([...new Set(miss.map(c => NEAR[c]).filter(c => c && !miss.includes(c)))]).slice(0, 2);
  Q.gap = { w, pos, fill: [], tiles: shuf([...miss, ...extra]) };
  $('qq').classList.add('gapq'); $('qen').textContent = tr(x);
  gapDraw();
  const ch = $('qch'); ch.style.gridTemplateColumns = '1fr';
  ch.innerHTML = '<div class="brow">' + Q.gap.tiles.map((c, i) => '<button type="button" class="tile gt" data-g="' + i + '">' + paint(c) + '</button>').join('') + '</div>';
  setInputs('choose');
};
const gapDraw = () => {
  const g = Q.gap; let k = 0;
  $('qq').innerHTML = [...g.w].map((c, i) => g.pos.includes(i) ? (g.fill[k] != null ? '<button type="button" class="gs f" data-k="' + (k++) + '">' + paint(g.tiles[g.fill[k - 1]]) + '</button>' : '<span class="gs">' + (k++, '&nbsp;') + '</span>') : paint(c)).join('');
};
$('qch').addEventListener('click', e => {
  const b = e.target.closest('[data-g]'); if (!b || qDone || !Q || !Q.gap) return;
  const g = Q.gap; if (g.fill.length >= g.pos.length) return;
  g.fill.push(+b.dataset.g); b.disabled = true; gapDraw();
  if (g.fill.length === g.pos.length) {
    const a = [...g.w]; g.pos.forEach((p, j) => { const c = g.tiles[g.fill[j]]; a[p] = g.w[p] === g.w[p].toUpperCase() && g.w[p] !== g.w[p].toLowerCase() ? c.toUpperCase() : c; });
    setTimeout(() => { Q.gap = null; qCheck(a.join(''), false); }, 250);
  }
});
$('qq').addEventListener('click', e => {
  const b = e.target.closest('.gs.f'); if (!b || qDone || !Q || !Q.gap) return;
  const g = Q.gap, k = +b.dataset.k; if (k !== g.fill.length - 1) return;
  const t2 = g.fill.pop(); const tile = $('qch').querySelector('[data-g="' + t2 + '"]'); if (tile) tile.disabled = false; gapDraw();
});
