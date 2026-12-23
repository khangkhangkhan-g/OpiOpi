// ---------- Chapter 1: numbers, speech, state ----------
const $ = id => document.getElementById(id);

const ONES = ['nolla','yksi','kaksi','kolme','neljä','viisi','kuusi','seitsemän','kahdeksan','yhdeksän'];
const C_ONES = ['nolla','yks','kaks','kolme','neljä','viis','kuus','seittemän','kaheksan','yheksän'];
const build = (O, tensWord) => {
  const f = n => {
    if (n < 10) return O[n];
    if (n === 10) return 'kymmenen';
    if (n < 20) return O[n - 10] + 'toista';
    if (n < 100) { const t = Math.floor(n / 10), r = n % 10; return O[t] + tensWord + (r ? O[r] : ''); }
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return (h === 1 ? 'sata' : O[h] + 'sataa') + (r ? f(r) : ''); }
    const k = Math.floor(n / 1000), r = n % 1000; return (k === 1 ? 'tuhat' : f(k) + 'tuhatta') + (r ? f(r) : '');
  };
  return f;
};
const fi = build(ONES, 'kymmentä');     // written form
const fiC = build(C_ONES, 'kyt');       // everyday spoken form
const ORD = ['', 'ensimmäinen', 'toinen', 'kolmas', 'neljäs', 'viides', 'kuudes', 'seitsemäs', 'kahdeksas', 'yhdeksäs', 'kymmenes'];
const ORD_T = ['', 'yhdes', 'kahdes', 'kolmas', 'neljäs', 'viides', 'kuudes', 'seitsemäs', 'kahdeksas', 'yhdeksäs'];
const ord = n => n <= 10 ? ORD[n] : n < 20 ? ORD_T[n - 10] + 'toista' : (n < 30 ? 'kahdes' : 'kolmas') + 'kymmenes' + (n % 10 ? ORD[n % 10] : '');
const MON = ['tammi', 'helmi', 'maalis', 'huhti', 'touko', 'kesä', 'heinä', 'elo', 'syys', 'loka', 'marras', 'joulu'];
const DIM = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pad = n => String(n).padStart(2, '0');
const group = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const flat = t => t.toLowerCase().replace(/[^a-zåäö0-9]/g, '');
const digits = t => t.replace(/\D/g, '');
const LEVELS = [20, 100, 1000, 10000];
const SPEEDS = [.7, 1, 1.25];
const IV = [60e3, 600e3, 864e5, 3 * 864e5, 7 * 864e5, 21 * 864e5, 60 * 864e5]; // 1 min, 10 min, 1 day, 3 days, 1 week, 3 weeks, 2 months

const TOPICS = [
  ['num', 'Numbers', 'Counting from 0 to 10 000', 'Số đếm', 'Đếm từ 0 đến 10 000'],
  ['time', 'Times', 'The 24-hour clock, like 14.30', 'Giờ', 'Đồng hồ 24 giờ, như 14.30'],
  ['price', 'Prices', 'Euros and cents', 'Giá tiền', 'Euro và cent'],
  ['pair', 'Pairs', 'Numbers that sound alike, listening only', 'Cặp số', 'Các số nghe giống nhau, chỉ luyện nghe'],
  ['phone', 'Phone', 'Numbers read digit by digit', 'Điện thoại', 'Đọc từng chữ số'],
  ['year', 'Years', 'vuonna 2027', 'Năm', 'vuonna 2027'],
  ['date', 'Dates', 'Ordinal days and months, like 22.12.', 'Ngày tháng', 'Ngày thứ tự và tháng, như 22.12.']
];
const TNAME = m => { const x = TOPICS.find(y => y[0] === m); return isVi() ? x[3] : x[1]; };
const TDESC = m => { const x = TOPICS.find(y => y[0] === m); return isVi() ? x[4] : x[2]; };

// a spoken answer matches if its digits or its words match
const hearBy = (digs, forms) => r => {
  const d = digits(r), w = flat(r);
  return (d && digs.includes(d)) || forms.some(f => f && w === flat(f));
};

// item makers: the same key always rebuilds the same question, so missed items can come back
const MK = {
  num: (n, c) => {
    const w = c ? fiC(n) : fi(n);
    return { key: { m: 'num', a: [n], c: !!c }, say: w, show: group(n), words: w, alt: c ? fi(n) : '',
      cat: n <= 10 ? '0 to 10' : n < 20 ? '11 to 19' : n < 100 ? 'Tens' : n < 1000 ? 'Hundreds' : 'Thousands',
      ok: v => /\d/.test(v) && digits(v) === String(n), hear: hearBy([String(n)], [fi(n), fiC(n)]) };
  },
  time: (h, m) => {
    const t = m === 0 ? 'tasan ' + fi(h) : fi(h) + ' ' + (m < 10 ? 'nolla ' : '') + fi(m);
    const digs = [String(h) + pad(m)]; if (m === 0) digs.push(String(h));
    return { key: { m: 'time', a: [h, m] }, say: 'kello on ' + t, show: h + '.' + pad(m), words: 'kello on ' + t, alt: '',
      cat: m === 0 ? 'Full hours' : m < 10 ? 'Minutes under 10' : 'Hour and minutes',
      ok: v => { const d = digits(v); return d.length >= 3 && +d.slice(0, -2) === h && +d.slice(-2) === m; },
      hear: r => hearBy(digs, [t, 'kello on ' + t, fi(h) + ' ' + fi(m)])(r) };
  },
  price: (e, c) => {
    const pe = e ? (e === 1 ? 'yksi euro' : fi(e) + ' euroa') : '';
    const pc = c ? (c === 1 ? 'yksi sentti' : fi(c) + ' senttiä') : '';
    const w = [pe, pc].filter(Boolean).join(' ');
    const digs = [String(e) + pad(c)]; if (!c) digs.push(String(e)); if (!e) digs.push(String(c));
    return { key: { m: 'price', a: [e, c] }, say: w, show: e + ',' + pad(c) + ' €', words: w, alt: '',
      cat: !e ? 'Cents only' : !c ? 'Whole euros' : 'Euros and cents',
      ok: v => { const x = parseFloat(v.replace(/[^\d,.]/g, '').replace(',', '.')); return Number.isFinite(x) && Math.round(x * 100) === e * 100 + c; },
      hear: hearBy(digs, [w, e && c ? fi(e) + ' ' + fi(c) : '']) };
  },
  pair: (set, i, c) => {
    const n = set[i], w = c ? fiC(n) : fi(n);
    return { key: { m: 'pair', a: set.slice(), i, c: !!c }, say: w, show: group(n), words: w, alt: c ? fi(n) : '',
      cat: set[1] >= 1000 ? 'sataa or tuhatta' : 'toista or kymmentä',
      choices: set.slice(), ok: v => +v === n };
  },
  phone: (s, c) => {
    const O = c ? C_ONES : ONES;
    const parts = [s.slice(0, 3), s.slice(3, 6), s.slice(6)];
    const w = parts.map(p => [...p].map(d => O[+d]).join(' ')).join(', ');
    return { key: { m: 'phone', a: [s], c: !!c }, say: w, show: parts.join(' '), words: w, alt: c ? parts.map(p => [...p].map(d => ONES[+d]).join(' ')).join(', ') : '',
      cat: 'Phone numbers', ok: v => digits(v) === s, hear: r => digits(r) === s || flat(r) === flat(w) };
  },
  year: y => {
    const w = 'vuonna ' + fi(y);
    return { key: { m: 'year', a: [y] }, say: w, show: String(y), words: w, alt: '',
      cat: y < 2000 ? '1900s' : '2000s', ok: v => digits(v) === String(y), hear: hearBy([String(y)], [fi(y), w]) };
  },
  date: (d, m) => {
    const w = ord(d) + ' ' + MON[m - 1] + 'kuuta';
    return { key: { m: 'date', a: [d, m] }, say: w, show: d + '.' + m + '.', words: w, alt: '',
      cat: d <= 10 ? '1st to 10th' : d < 20 ? '11th to 19th' : '20th to 31st',
      ok: v => { const n = v.match(/\d+/g) || []; return +n[0] === d && +n[1] === m; },
      hear: r => {
        const n = r.match(/\d+/g) || [], low = r.toLowerCase();
        return (+n[0] === d && (low.includes(MON[m - 1]) || +n[1] === m)) || flat(r) === flat(w);
      } };
  }
};
const fromKey = k => {
  const a = k.a;
  const it = k.m === 'num' ? MK.num(a[0], k.c) : k.m === 'time' ? MK.time(a[0], a[1]) : k.m === 'price' ? MK.price(a[0], a[1])
    : k.m === 'pair' ? MK.pair(a, k.i, k.c) : k.m === 'phone' ? MK.phone(a[0], k.c) : k.m === 'year' ? MK.year(a[0]) : MK.date(a[0], a[1]);
  it.key.d = k.d; return it;
};

const PREFIX = ['040', '041', '044', '045', '046', '050'];
const MODES = {
  num: { ph: '', im: 'numeric', idle: 'Type the digits you hear, for example 253.',
    gen() { const max = LEVELS[S.level | 0] || 20, min = S.level && Math.random() < .75 ? LEVELS[S.level - 1] + 1 : 0; return MK.num(rnd(min, max), colOn()); } },
  time: { ph: '14.30', im: 'numeric', idle: 'Type the time in 24-hour form, for example 14.30.',
    gen() { return MK.time(rnd(0, 23), Math.random() < .6 ? rnd(0, 11) * 5 : rnd(0, 59)); } },
  price: { ph: '3,50', im: 'decimal', idle: 'Type the price with a comma, for example 3,50.',
    gen() { let e = rnd(0, 49), c = Math.random() < .7 ? rnd(0, 19) * 5 : rnd(0, 99); if (!e && !c) e = 1; return MK.price(e, c); } },
  pair: { ph: '', im: 'numeric', idle: 'Listen, then tap the number you heard.',
    gen() {
      const d = rnd(2, 9), t = rnd(0, 2);
      const set = t === 0 ? [10 + d, d * 10] : t === 1 ? [d * 100, d * 1000] : [10 + d, d * 10, d * 11];
      return MK.pair(set, rnd(0, set.length - 1), colOn());
    } },
  phone: { ph: '040 123 4567', im: 'numeric', idle: 'Type all ten digits you hear. Spaces are fine.',
    gen() { let s = PREFIX[rnd(0, PREFIX.length - 1)]; for (let i = 0; i < 7; i++) s += rnd(0, 9); return MK.phone(s, colOn()); } },
  year: { ph: '', im: 'numeric', idle: 'Type the year you hear, for example 2027.',
    gen() { return MK.year(Math.random() < .6 ? rnd(2000, 2035) : rnd(1950, 1999)); } },
  date: { ph: '22.12', im: 'decimal', idle: 'Type the day, then the month, for example 22.12.',
    gen() { const m = rnd(1, 12); return MK.date(rnd(1, DIM[m - 1]), m); } }
};
const COLLOQ = { num: 1, pair: 1, phone: 1 };
const colOn = () => S.speed === 2; // Real life voice: fast plus everyday forms

let S = { g: {}, day: null, mode: 'num', dir: 'listen', level: 1, speed: 1, col: false, score: 0, total: 0, streak: 0, best: 0, toured: false, learned: {}, rev: [], stats: {}, lang: 'en' };
try {
  const L = JSON.parse(localStorage.getItem('kuuntele-v1') || '{}');
  if (L.slow === true && L.speed == null) L.speed = 0;
  delete L.slow; Object.assign(S, L);
} catch (e) {}
const keep = () => ({ g: S.g, day: S.day, mode: S.mode, dir: S.dir, level: S.level, speed: S.speed, col: S.col, best: S.best, toured: S.toured, learned: S.learned, rev: S.rev, stats: S.stats, lang: S.lang, ch: S.ch, err: S.err, rdTr: S.rdTr, hist: S.hist, remind: S.remind, snd: S.snd, my: S.my, miss: S.miss, goal: S.goal, auto: S.auto, big: S.big, hideTr: S.hideTr, theme: S.theme , mis: S.mis, placed: S.placed, novx: S.novx, ymk: S.ymk, fc: S.fc});
const save = () => { try { localStorage.setItem('kuuntele-v1', JSON.stringify(keep())); } catch (e) {} };

let cur = null, done = false, voice = null, selfCheck = false;
const synth = window.speechSynthesis;
const A = window.AndroidTTS;
const STT = (() => { try { return !!(window.AndroidSTT && window.AndroidSTT.isAvailable()); } catch (e) { return false; } })();

window.__ttsReady = ok => { $('novoice').hidden = !!ok; };
const pickVoice = () => {
  if (A) { try { if (A.isReady()) $('novoice').hidden = A.hasFinnish(); } catch (e) {} return; }
  if (!synth) return;
  const vs = synth.getVoices();
  voice = vs.find(v => /^fi(-|_|$)/i.test(v.lang)) || null;
  if (vs.length) $('novoice').hidden = !!voice;
};
if (A) pickVoice();
else if (synth) { synth.onvoiceschanged = pickVoice; pickVoice(); setTimeout(pickVoice, 1200); }
else $('novoice').hidden = false;

let tgt = null;
const speakMode = () => S.dir === 'speak' && S.mode !== 'pair';
const restHint = () => !done && cur && cur.rev ? t('revh') : '';
const onStart = () => { window.__talking = true; if (tgt) tgt.classList.add('on'); else { $('play').classList.add('on'); $('hint').textContent = t('listening'); } };
let ttsNext = null, ttsId = 0;
const onEnd = () => { window.__talking = false; ttsReset(); if (ttsNext) { const f = ttsNext; ttsNext = null; setTimeout(f, 300); } };
const ttsReset = () => {
  $('play').classList.remove('on');
  for (const e of document.querySelectorAll('.ex.on')) e.classList.remove('on');
  if (!tgt && $('hint').textContent === t('listening')) $('hint').textContent = restHint();
};
window.__ttsStart = onStart; window.__ttsEnd = onEnd;
const say = (text, el, rate) => {
  ttsNext = null; ttsReset(); tgt = el || null; const my = ++ttsId;
  const r = rate || (SPEEDS[S.speed] ?? 1);
  if (A) { A.speak(text, r); return; }
  if (!synth) return;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'fi-FI'; if (voice) u.voice = voice;
  u.rate = r * .95;
  u.onstart = onStart;
  u.onend = u.onerror = () => { if (my === ttsId) onEnd(); };
  synth.speak(u);
};
const speak = () => {
  if (!cur) return;
  say(cur.say, null);
  if (!done && !cur.choices) $('ans').focus({ preventScroll: true });
};

// speech recognition (Android app only)
window.__sttStart = () => { if (window.__sttHook) return window.__sttHook('start'); $('mic').classList.add('on'); $('hint').textContent = t('speaknow'); };
window.__sttResult = list => {
  if (window.__sttHook) return window.__sttHook('result', list);
  $('mic').classList.remove('on');
  if (done || !cur) return;
  const arr = Array.isArray(list) ? list : [];
  if (!arr.length) { $('hint').textContent = t('notcaught'); return; }
  const good = arr.some(r => cur.hear(String(r)));
  show(good, String(arr[0]), 'heard');
  say(cur.say, null);
};
window.__sttError = code => {
  if (window.__sttHook) return window.__sttHook('error', code);
  $('mic').classList.remove('on');
  $('hint').textContent = code === 'permission' ? L2('Allow the microphone', 'Hãy cho phép micro') : t('notcaught');
};

// spaced repetition of missed items
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const DAY = 864e5;
const fuzz = ms => Math.round(ms * (0.95 + Math.random() * 0.1));
// older saves only kept a step number; give them an interval and an ease
const revFix = it => { if (it.ivl == null) { it.ivl = IV[Math.min(it.st || 0, IV.length - 1)]; it.ease = 2.5; it.ok = Math.max(0, (it.st || 0) - 1); it.lapses = 0; it.fails = 0; } return it; };
// lessons, words and sound pairs get their own interval: right answers stretch it by the item's ease,
// a miss sends it back to 1 minute and 10 minutes, then picks up at 40% of where it was
const schedule = (k, good) => {
  let it = S.rev.find(x => same(x.k, k));
  const long = ['g', 'mp', 'w'].includes(k.m), now = Date.now();
  if (!long) {
    if (good) {
      if (!it) return;
      it.st++;
      if (it.st >= IV.length) { S.rev = S.rev.filter(x => x !== it); return; }
      it.due = now + IV[it.st];
    } else {
      if (!it) { it = { k, st: 0, due: 0 }; S.rev.push(it); }
      it.st = 0; it.due = now + IV[0];
    }
    return revTrim();
  }
  if (good) {
    if (!it) { S.rev.push({ k, st: 2, ivl: DAY, ease: 2.5, ok: 1, lapses: 0, fails: 0, due: now + fuzz(DAY) }); return revTrim(); }
    revFix(it);
    if (now < it.due - 60e3) return; // seen again before it was due: keep the plan
    it.ok = (it.ok || 0) + 1;
    if (it.ivl < IV[1]) it.ivl = IV[1];
    else if (it.ivl < DAY) it.ivl = it.lapses && it.pre ? Math.max(DAY, it.pre * 0.4) : DAY;
    else { it.ease = Math.min(3, it.ease + 0.05); it.ivl = Math.min(180 * DAY, it.ivl * it.ease * (it.ok >= 4 ? 1.15 : 1)); }
    it.st = Math.min(IV.length - 1, (it.st || 0) + 1); it.due = now + fuzz(it.ivl);
  } else {
    if (!it) { it = { k, st: 0, ivl: 0, ease: 2.5, ok: 0, lapses: 0, fails: 0, due: 0 }; S.rev.push(it); }
    revFix(it);
    if (it.ivl >= DAY) { it.lapses = (it.lapses || 0) + 1; it.pre = it.ivl; it.ease = Math.max(1.3, it.ease - 0.2); }
    it.fails = (it.fails || 0) + 1; it.ok = 0; it.st = 0; it.ivl = IV[0]; it.due = now + IV[0];
  }
  revTrim();
};
const revTrim = () => { if (S.rev.length > 2000) S.rev.splice(0, S.rev.length - 2000); };

const spdText = () => String(SPEEDS[S.speed] ?? 1).replace('.', ',') + '×';
const hud = () => {
  $('sc').textContent = S.score + t('of') + S.total;
  const pair = S.mode === 'pair';
  $('tpn').textContent = TNAME(S.mode);
  $('tps').textContent = [speakMode() ? t('speak') : t('listen'),
    S.mode === 'num' ? t('upto').toLowerCase() + ' ' + group(LEVELS[S.level | 0] || 20) : '',
    S.speed === 0 ? t('slowv') : S.speed === 2 ? t('realv') : ''].filter(Boolean).join(', ');
  $('d-speak').disabled = pair;
  for (const b of document.querySelectorAll('[data-d]')) b.setAttribute('aria-pressed', (pair ? 'listen' : S.dir) === b.dataset.d);
  for (const b of document.querySelectorAll('[data-l]')) b.setAttribute('aria-pressed', +b.dataset.l === S.level);
  for (const b of document.querySelectorAll('[data-s]')) b.setAttribute('aria-pressed', +b.dataset.s === S.speed);
  $('lv').hidden = S.mode !== 'num';
  $('vnote').textContent = COLLOQ[S.mode] ? t('vnote2') : t('vnote1');
  for (const b of document.querySelectorAll('.tsel')) b.setAttribute('aria-current', b.dataset.t === S.mode);
};
// the one action button: Show answer when empty, Check when typed, Hear answer in Speak, Next when done
const action = () => {
  const g = $('go');
  if (done) g.textContent = t('next');
  else if (speakMode()) g.textContent = t('hear');
  else g.textContent = $('ans').value.trim() ? t('check') : t('showans');
};

const round = (andSpeak) => {
  const M = MODES[S.mode], now = Date.now(), sp = speakMode(), d = sp ? 'speak' : 'listen';
  const due = S.rev.filter(x => x.k.m === S.mode && (x.k.d || 'listen') === d && x.due <= now).sort((a, b) => a.due - b.due)[0];
  cur = due ? Object.assign(fromKey(due.k), { rev: true }) : M.gen();
  cur.key.d = d;
  done = false; selfCheck = false;
  const a = $('ans'), pair = !!cur.choices;
  a.value = ''; a.placeholder = M.ph; a.inputMode = M.im; a.disabled = false;
  $('f').hidden = pair; $('f').classList.toggle('pair', pair || sp);
  a.hidden = pair || sp; $('go').hidden = false; action();
  const ch = $('ch');
  ch.hidden = !pair;
  ch.style.gridTemplateColumns = pair ? 'repeat(' + cur.choices.length + ',minmax(0,1fr))' : '';
  ch.innerHTML = pair ? cur.choices.map(n => '<button type="button" data-v="' + n + '">' + group(n) + '</button>').join('') : '';
  $('play').hidden = sp; $('mic').hidden = !sp || !STT;
  $('pr').hidden = !sp; $('pr').textContent = sp ? cur.show : '';
  const fb = $('fb'); fb.className = 'fb'; fb.innerHTML = '';
  $('hint').textContent = restHint();
  if (andSpeak && !sp) speak();
};

const answerBlock = (fb, tagText) => {
  fb.innerHTML = '';
  const big = document.createElement('div'); big.className = 'big';
  const v = document.createElement('span'); v.textContent = cur.show;
  const t = document.createElement('span'); t.className = 'tag'; t.textContent = tagText;
  big.append(v, t); fb.append(big);
  const w = document.createElement('div'); w.className = 'fi'; w.textContent = cur.words; fb.append(w);
  if (cur.alt) { const x = document.createElement('div'); x.className = 'you'; x.textContent = t('written') + cur.alt; fb.append(x); }
};

const show = (good, typed, how) => {
  done = true; S.total++; tick();
  if (good) { S.score++; S.streak++; S.best = Math.max(S.best, S.streak); } else S.streak = 0;
  schedule(cur.key, good);
  const st = S.stats[cur.key.m] || (S.stats[cur.key.m] = {});
  const c = st[cur.cat] || (st[cur.cat] = [0, 0]); c[1]++; if (good) c[0]++;
  const fb = $('fb'); fb.className = 'fb' + (good ? '' : ' bad');
  answerBlock(fb, good ? (S.streak >= 3 ? S.streak + t('inrow') : t('correct')) : (typed || how === 'self' ? t('notq') : t('answer')));
  const note = how === 'heard' ? t('heard') + typed + '.' : (!good && typed ? t('you') + typed + '.' : '');
  if (note || !good) { const y = document.createElement('div'); y.className = 'you'; y.textContent = (note + (good ? '' : ' ' + t('backmin'))).trim(); fb.append(y); }
  for (const b of $('ch').querySelectorAll('button[data-v]')) {
    b.disabled = true;
    if (cur.ok(b.dataset.v)) b.className = 'ok'; else if (b.dataset.v === typed) b.className = 'bad';
  }
  if (selfCheck) { $('ch').hidden = true; $('ch').innerHTML = ''; }
  $('f').hidden = false; $('ans').hidden = true; $('f').classList.add('pair');
  if (!cur.choices && !speakMode()) { $('ans').hidden = false; $('f').classList.remove('pair'); }
  $('ans').disabled = true; $('go').hidden = false; action();
  $('hint').textContent = restHint();
  save(); hud(); $('go').focus({ preventScroll: true });
};

$('f').addEventListener('submit', e => {
  e.preventDefault();
  if (done) { round(true); if (!cur.choices && !speakMode()) $('ans').focus({ preventScroll: true }); return; }
  if (speakMode()) return reveal();
  const v = $('ans').value.trim();
  show(v ? cur.ok(v) : false, v);
});
$('ans').addEventListener('input', action);
$('ch').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || done) return;
  if (b.dataset.self) show(b.dataset.self === '1', '', 'self');
  else show(cur.ok(b.dataset.v), b.dataset.v);
});
$('play').addEventListener('click', speak);
$('mic').addEventListener('click', () => { if (done) return; try { if (synth) synth.cancel(); window.AndroidSTT.listen(); } catch (e) { window.__sttError('x'); } });
const reveal = () => {
  say(cur.say, null);
  if (done || selfCheck) return;
  selfCheck = true; $('f').hidden = true;
  const fb = $('fb'); fb.className = 'fb'; answerBlock(fb, t('answer'));

  const ch = $('ch'); ch.hidden = false; ch.style.gridTemplateColumns = 'repeat(2,minmax(0,1fr))';
  ch.innerHTML = '<button type="button" class="self" data-self="1">' + t('said') + '</button><button type="button" class="self" data-self="0">' + t('missed') + '</button>';
};
for (const b of document.querySelectorAll('[data-s]')) b.addEventListener('click', () => { const was = colOn(); S.speed = +b.dataset.s; save(); hud(); if (was !== colOn() && COLLOQ[S.mode]) round(false); });
for (const b of document.querySelectorAll('[data-d]')) b.addEventListener('click', () => { if (b.disabled || S.dir === b.dataset.d) return; S.dir = b.dataset.d; save(); hud(); round(false); });
for (const b of document.querySelectorAll('[data-l]')) b.addEventListener('click', () => { S.level = +b.dataset.l; save(); hud(); round(false); });

// topic sheet: switch topic, see accuracy and the weakest kind of item, open lessons
const pct = ([r, t]) => t ? r / t : 0;
const tally = m => { const c = Object.values(S.stats[m] || {}); return { r: c.reduce((s, v) => s + v[0], 0), t: c.reduce((s, v) => s + v[1], 0) }; };
const info = () => {
  const m = S.mode, d = TDESC(m), { r, t: n } = tally(m);
  const weak = Object.entries(S.stats[m] || {}).filter(([, v]) => v[1] >= 3 && v[0] < v[1]).sort((a, b) => pct(a[1]) - pct(b[1]))[0];
  $('tdesc').textContent = d + '\n' + (n ? r + t('of') + n + t('right') + (weak ? t('weakest') + weak[0] + '.' : '.') : t('notyet'));
  $('tles').textContent = t('lessonof')(TNAME(m));
};
const topics = () => {
  $('tlist').innerHTML = TOPICS.map(([m]) => {
    const { r, t: n } = tally(m);
    return '<button class="tsel" data-t="' + m + '" aria-current="' + (m === S.mode) + '"><b>' + TNAME(m) + '</b>' +
      '<span class="acc">' + (n ? Math.round(100 * r / n) + '%' + t('right') : t('new')) + '</span>' +
      '<span class="meter"><i style="width:' + (n ? Math.round(100 * r / n) : 0) + '%"></i></span></button>';
  }).join('');
  info(); hud();
  $('tov').hidden = false;
};
const closeSheet = () => { $('tov').hidden = true; if (!S.learned[S.mode]) lesson(S.mode); };
$('topic').addEventListener('click', topics);
$('tvd').addEventListener('click', closeSheet);
$('tov').addEventListener('click', e => {
  if (e.target === $('tov')) return closeSheet();
  const s = e.target.closest('[data-t]');
  if (s) { if (s.dataset.t !== S.mode) { S.mode = s.dataset.t; save(); round(false); } info(); hud(); return; }
  if (e.target.closest('#tles')) { $('tov').hidden = true; lesson(S.mode); }
});

const LESSONS = {
  num: { t: 'Numbers', lead: 'Small pieces glued into one word.',
    secs: [
      ['Sounds', 'Read as written. Stress the first syllable of each piece. Double letters are long.', []],
      ['0 to 10', 'Learn by heart.', [[0,'nolla'],[1,'yksi'],[2,'kaksi'],[3,'kolme'],[4,'neljä'],[5,'viisi'],[6,'kuusi'],[7,'seitsemän'],[8,'kahdeksan'],[9,'yhdeksän'],[10,'kymmenen']]],
      ['11 to 19', 'Number + toista.', [[11,'yksi|toista'],[12,'kaksi|toista'],[15,'viisi|toista'],[19,'yhdeksän|toista']]],
      ['Tens', 'Number + kymmentä. Only 10 is kymmenen.', [[20,'kaksi|kymmentä'],[30,'kolme|kymmentä'],[70,'seitsemän|kymmentä']]],
      ['Tens and ones', 'One word, no space.', [[21,'kaksi|kymmentä|yksi'],[47,'neljä|kymmentä|seitsemän'],[99,'yhdeksän|kymmentä|yhdeksän']]],
      ['Hundreds', '100 sata. From 200: number + sataa.', [[100,'sata'],[115,'sata|viisi|toista'],[300,'kolme|sataa'],[253,'kaksi|sataa|viisi|kymmentä|kolme']]],
      ['Thousands', '1 000 tuhat. From 2 000: number + tuhatta.', [[1000,'tuhat'],[1100,'tuhat|sata'],[2000,'kaksi|tuhatta'],[10000,'kymmenen|tuhatta']]],
      ['Why -a?', 'After any number but one, the next word is partitive: sataa, tuhatta, euroa.', []],
      ['Street forms', 'Spoken short forms, used by the Real life voice.', [[1,'yks'],[20,'kaks|kyt'],[35,'kolme|kyt|viis'],[12,'kaks|toista']]]
    ],
    tip: ['Trick', 'toista = 11 to 19, kymmentä or kyt = tens, sataa = hundreds, tuhatta = thousands.'] },
  time: { t: 'Times', lead: '24-hour clock, written with a dot: 14.30.',
    secs: [
      ['Kello on', 'The time is. Ask: Paljonko kello on?', [['Ask','Paljonko kello on?'],['Say','Kello on kolme.']]],
      ['Hour, minutes', 'Hour first, then minutes.', [['14.30','neljätoista kolmekymmentä'],['8.45','kahdeksan neljäkymmentäviisi'],['21.15','kaksikymmentäyksi viisitoista']]],
      ['Under 10 min', 'Add nolla.', [['9.05','yhdeksän nolla viisi'],['16.08','kuusitoista nolla kahdeksan']]],
      ['Full hour', 'tasan = exactly.', [['7.00','tasan seitsemän'],['18.00','tasan kahdeksantoista']]],
      ['Everyday clock', '12-hour talk. puoli kolme = 2.30, not 3.30.', [['2.30','puoli kolme'],['2.15','varttia yli kaksi'],['2.45','varttia vaille kolme'],['3.10','kymmentä yli kolme'],['3.55','viittä vaille neljä']]]
    ],
    tip: ['Signs', 'klo = kello: klo 14.30.'] },
  price: { t: 'Prices', lead: 'Euros, then cents. Comma for decimals: 3,50 €.',
    secs: [
      ['One or more', '1 euro, otherwise partitive: euroa, senttiä.', [['1,00 €','yksi euro'],['2,00 €','kaksi euroa'],['0,01 €','yksi sentti'],['0,50 €','viisikymmentä senttiä']]],
      ['Together', 'Euros first.', [['3,50 €','kolme euroa viisikymmentä senttiä'],['12,95 €','kaksitoista euroa yhdeksänkymmentäviisi senttiä']]],
      ['Checkout', 'Often just the two numbers.', [['Ask','Paljonko tämä maksaa?'],['3,50 €','kolme viisikymmentä']]]
    ],
    tip: ['Typing', '3,50 and 3.50 both count.'] },
  pair: { t: 'Pairs', lead: 'Same start, different ending. Wait for the end.',
    secs: [
      ['toista or kymmentä', 'toista = 11 to 19, kymmentä = a full ten.', [[13,'kolme|toista'],[30,'kolme|kymmentä'],[33,'kolme|kymmentä|kolme']]],
      ['sataa or tuhatta', 'Hundreds or thousands.', [[200,'kaksi|sataa'],[2000,'kaksi|tuhatta'],[700,'seitsemän|sataa'],[7000,'seitsemän|tuhatta']]]
    ],
    tip: ['How', 'Hear one, tap it. Listening only.'] },
  phone: { t: 'Phone', lead: 'Digit by digit, in groups with short pauses.',
    secs: [
      ['Digits', '040, then 123, then 4567.', [['040 123 4567','nolla neljä nolla, yksi kaksi kolme, neljä viisi kuusi seitsemän']]],
      ['Mobiles', 'Start with 04 or 050, so first you hear nolla.', [['044','nolla neljä neljä'],['050','nolla viisi nolla']]],
      ['Phrases', 'Ask for it, ask to repeat slowly.', [['Ask','Mikä sinun puhelinnumerosi on?'],['Repeat','Voitko toistaa hitaammin?']]]
    ],
    tip: ['Real life voice', 'Digits as yks, kaks, viis, kuus.'] },
  year: { t: 'Years', lead: 'One big number, same pieces.',
    secs: [
      ['Pieces', 'One word, heard in parts.', [[1987,'tuhat|yhdeksän|sataa|kahdeksan|kymmentä|seitsemän'],[2000,'kaksi|tuhatta'],[2027,'kaksi|tuhatta|kaksi|kymmentä|seitsemän']]],
      ['vuonna', 'vuonna 2027 = in 2027.', [['Say','vuonna kaksituhattakaksikymmentäseitsemän'],['Ask','Minä vuonna?']]]
    ],
    tip: ['Trick', 'After kaksituhatta come just the last two digits.'] },
  date: { t: 'Dates', lead: 'Day as an ordinal, month + kuuta. Day first: 22.12.',
    secs: [
      ['1st to 10th', 'Most end in s.', [[1,'ensimmäinen'],[2,'toinen'],[3,'kolmas'],[4,'neljäs'],[5,'viides'],[10,'kymmenes']]],
      ['11th to 19th', 'Stem + toista.', [[11,'yhdes|toista'],[12,'kahdes|toista'],[15,'viides|toista']]],
      ['20th to 31st', 'kahdeskymmenes or kolmaskymmenes + last digit.', [[20,'kahdes|kymmenes'],[22,'kahdes|kymmenes|toinen'],[31,'kolmas|kymmenes|ensimmäinen']]],
      ['Months', 'tammi, helmi, maalis, huhti, touko, kesä, heinä, elo, syys, loka, marras, joulu + kuuta. Lower case.', [['6.12.','kuudes joulukuuta'],['22.12.','kahdeskymmenestoinen joulukuuta'],['1.5.','ensimmäinen toukokuuta']]]
    ],
    tip: ['Typing', '22.12 or 22 12.'] }
};
const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
let lm = 'num';
const lesson = m => {
  lm = m; const E = LESSONS[m], W = isVi() ? LESSONS_VI[m] : null;
  const L = W ? { t: W.t, lead: W.lead, secs: E.secs.map((x, i) => [W.secs[i][0], W.secs[i][1], x[2]]), tip: W.tip } : E;
  $('lt').textContent = L.t; $('ll').textContent = L.lead;
  $('lb').innerHTML = L.secs.map(([h, p, ex]) =>
    '<section class="sec"><h3>' + esc(h) + '</h3><p>' + esc(p) + '</p><div class="' + (ex.length > 6 ? 'g2' : '') + '">' +
    ex.map(([k, w]) => '<button class="ex" data-say="' + esc(w.split('|').join('')) + '"><b>' + esc(typeof k === 'number' ? (m === 'year' ? k : group(k)) : (isVi() && KV[k]) || k) + '</b><span class="w">' +
      w.split('|').map(x => '<i>' + esc(x) + '</i>').join('') + '</span>' + SPK + '</button>').join('') +
    '</div></section>').join('') +
    '<div class="tip"><b>' + esc(L.tip[0]) + '</b>' + esc(L.tip[1]) + '</div>';
  $('lgo').textContent = t('startp');
  $('ls').hidden = false; $('ls').scrollTop = 0; $('lgo').focus({ preventScroll: true });
};
const closeLesson = go => {
  $('ls').hidden = true;
  if (gRule) { const g = gRule; gRule = null; if (go === true && g.start) startUnit(g.u); return; }
  S.learned[lm] = true; save();
};
$('lb').addEventListener('click', e => { const b = e.target.closest('.ex'); if (b) say(b.dataset.say, b); });
$('lgo').addEventListener('click', () => closeLesson(true));
$('lx').addEventListener('click', () => closeLesson(false));

const FMT = { num: '253', time: '14.30', price: '3,50', pair: '', phone: '040 123 4567', year: '2027', date: '22.12' };
const infoCard = custom => {
  if (typeof lastInfo !== 'undefined') lastInfo = custom || null;
  $('th').textContent = t('how'); $('kv').className = 'kv'; $('sets').hidden = false;
  // from home this sheet is just Settings, with one line on the vowel colours
  if (custom === HOMEINFO) {
    $('th').textContent = L2('Settings', 'Cài đặt'); $('kv').className = 'kv setk'; $('kv').innerHTML = '';
    $('tnext').textContent = L2('Done', 'Xong');
    $('ov').hidden = false; document.querySelector('#ov .card').scrollTop = 0; return;
  }
  const rows = typeof custom === 'function' ? custom() : custom || NUMINFO();
  $('tnext').textContent = t('gotit');
  const IC = { go: '<path d="M8 5l11 7-11 7z"/>', pr: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/><path d="M4 20v-5h5"/>',
    pa: '<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><path d="M6 8v8"/><path d="M11 6h9M11 18h9"/>', ri: '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 8 8"/>',
    co: '<circle cx="8.5" cy="12" r="4"/><circle cx="15.5" cy="12" r="4"/>' };
  const isRich = rows.length && !Array.isArray(rows[0]);
  $('kv').classList.toggle('irows', isRich);
  $('kv').innerHTML = isRich
    ? rows.map(r => '<div class="irow"><i class="ii"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + (IC[r.ic] || '') + '</svg></i><div><b>' + esc(r.h) + '</b>' + (r.html ? '<span class="irh">' + r.html + '</span>' : '<small>' + esc(r.s) + '</small>') + '</div></div>').join('')
    : rows.map(([k, v]) => '<dt>' + esc(k) + '</dt><dd>' + esc(v) + '</dd>').join('');
  $('ov').hidden = false; $('tnext').focus({ preventScroll: true }); document.querySelector('#ov .card').scrollTop = 0;
};
const endTour = () => { $('ov').hidden = true; if (!S.toured) { S.toured = true; save(); } };
$('tnext').addEventListener('click', endTour);
$('info').addEventListener('click', () => infoCard());
addEventListener('keydown', e => { if (e.key === 'Escape') window.__back(); });

