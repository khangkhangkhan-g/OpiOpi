// ---------- morphology: vowel colours, KPT, endings, wrong-answer diagnosis, generated practice ----------
const BACK = /[aouAOU]/, FRONT = /[äöyÄÖY]/;
const harmOf = w => { for (let i = w.length - 1; i >= 0; i--) { if (BACK.test(w[i])) return 'b'; if (FRONT.test(w[i])) return 'f'; } return 'f'; };
const hv = (e, h) => h === 'f' ? e.replace(/a/g, 'ä').replace(/o/g, 'ö').replace(/u/g, 'y') : e;
// colour every a o u blue and ä ö y orange in Finnish text
const paint = s => esc(s).replace(/[aouAOU]+/g, m => '<span class="vb">' + m + '</span>').replace(/[äöyÄÖY]+/g, m => '<span class="vf">' + m + '</span>');
const endHtml = (e, h) => '<em class="end ' + (!/[aouäöy]/i.test(e) ? 'e0' : h === 'b' ? 'eb' : 'ef') + '">' + esc(e) + '</em>';

// strong → weak consonant pairs, longest first
const KP = [['nk', 'ng'], ['mp', 'mm'], ['lt', 'll'], ['nt', 'nn'], ['rt', 'rr'], ['ht', 'hd'], ['kk', 'k'], ['pp', 'p'], ['tt', 't'], ['t', 'd'], ['p', 'v'], ['k', '']];
const lcp = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
// does form come from base through weakening? returns where it happened
const kptOf = (base, form) => {
  const b = base.toLowerCase(), f = form.toLowerCase();
  if (b.length < 3 || f.startsWith(b.slice(0, -1))) return null;
  for (const [s, w] of KP) {
    for (let i = b.lastIndexOf(s); i >= 1; i = b.lastIndexOf(s, i - 1)) {
      const stem = (b.slice(0, i) + w + b.slice(i + s.length)).slice(0, -1);
      if (stem.length >= 2 && f.startsWith(stem)) return { i, s, w, stem: stem.length };
      if (i === 0) break;
    }
  }
  return null;
};
// base → form, with the changed consonants marked and the ending coloured by vowel harmony
const morphView = (base, form) => {
  if (!base || !form || base.toLowerCase() === form.toLowerCase()) return '';
  const k = kptOf(base, form), h = harmOf(base);
  if (k) {
    const b = esc(base.slice(0, k.i)) + '<mark class="ks">' + esc(base.slice(k.i, k.i + k.s.length)) + '</mark>' + esc(base.slice(k.i + k.s.length));
    const f = esc(form.slice(0, k.i)) + (k.w ? '<mark class="kw">' + esc(form.slice(k.i, k.i + k.w.length)) + '</mark>' : '<mark class="kw kz"></mark>') +
      esc(form.slice(k.i + k.w.length, k.stem)) + endHtml(form.slice(k.stem), h);
    return '<div class="mv">' + b + '<span class="ar">→</span>' + f + '</div>';
  }
  // reverse KPT: weak in the basic form, strong in the new form (tavata → tapaan)
  const bl = base.toLowerCase(), fl = form.toLowerCase();
  for (const [s, w] of KP) {
    if (!w) { for (let i = 1; i < bl.length; i++) if (bl.slice(0, i) === fl.slice(0, i) && fl.slice(i, i + s.length) === s && bl.slice(i, i + 1) === fl.slice(i + s.length, i + s.length + 1) && i <= bl.length - 2) {
      const n2 = i + s.length + lcp(bl.slice(i), fl.slice(i + s.length));
      return '<div class="mv">' + esc(base) + '<span class="ar">→</span>' + esc(form.slice(0, i)) + '<mark class="kw">' + esc(form.slice(i, i + s.length)) + '</mark>' + esc(form.slice(i + s.length, n2)) + endHtml(form.slice(n2), h) + '</div>';
    } continue; }
    for (let i = bl.indexOf(w); i >= 1; i = bl.indexOf(w, i + 1)) {
      if (bl.slice(0, i) !== fl.slice(0, i) || fl.slice(i, i + s.length) !== s || bl[i + w.length] !== fl[i + s.length]) continue;
      const n2 = i + s.length + lcp(bl.slice(i + w.length), fl.slice(i + s.length));
      return '<div class="mv">' + esc(base.slice(0, i)) + '<mark class="ks">' + esc(base.slice(i, i + w.length)) + '</mark>' + esc(base.slice(i + w.length)) + '<span class="ar">→</span>' +
        esc(form.slice(0, i)) + '<mark class="kw">' + esc(form.slice(i, i + s.length)) + '</mark>' + esc(form.slice(i + s.length, n2)) + endHtml(form.slice(n2), h) + '</div>';
    }
  }
  const n = lcp(bl, fl);
  if (n < 2) return '';
  return '<div class="mv">' + esc(base) + '<span class="ar">→</span>' + esc(form.slice(0, n)) + endHtml(form.slice(n), h) + '</div>';
};

// what an ending means, for feedback
const ENDM = {
  ssa: ['in', 'ở trong'], sta: ['out of, from', 'từ trong ra'], lla: ['on, at, by', 'trên, tại, bằng'], lta: ['off, from', 'từ trên, từ chỗ'], lle: ['onto, to', 'lên, đến, cho'],
  na: ['as, on a day', 'với tư cách, vào ngày'], ksi: ['becoming', 'trở thành'], ta: ['partitive', 'partitive'], a: ['partitive', 'partitive']
};
const PERS = { n: ['minä', 'minä'], t: ['sinä', 'sinä'], mme: ['me', 'me'], tte: ['te', 'te'], vat: ['he', 'he'] };
const tailKey = s => s.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/y/g, 'u');
const isIll = s => /([aeiouyäö])\1n$|h[aeiouyäö]n$|seen$/.test(s);
const L2 = (en, vi) => isVi() ? vi : en;
// why was this answer wrong? returns a skill tag and a short explanation
const diagnose = (v, right, base) => {
  if (!v || !right) return null;
  addFi(right); if (base) addFi(base);
  const a = v.toLowerCase(), r = right.toLowerCase();
  if (a === r) return null;
  if (fold(a) === fold(r)) {
    const h = harmOf(base || r), w = base || right;
    return { tag: 'harm', text: h === 'b' ? L2(w + ' has a, o or u, so the ending uses a: -' + right.slice(-3), w + ' có a, o hoặc u nên đuôi dùng a: -' + right.slice(-3)) : L2(w + ' has no a, o, u, so the ending uses ä: -' + right.slice(-3), w + ' không có a, o, u nên đuôi dùng ä: -' + right.slice(-3)) };
  }
  for (const [s, w] of KP) {
    if (!w) continue;
    for (const [x, y] of [[s, w], [w, s]]) {
      for (let i = a.indexOf(x); i >= 0; i = a.indexOf(x, i + 1)) if (a.slice(0, i) + y + a.slice(i + x.length) === r) {
        return { tag: 'kpt', text: y === w ? L2('The syllable is closed here, so ' + s + ' gets weak: ' + s + ' → ' + w, 'Âm tiết ở đây đóng nên ' + s + ' yếu đi: ' + s + ' → ' + w) : L2('The syllable is open here, so ' + s + ' stays strong', 'Âm tiết ở đây mở nên ' + s + ' giữ dạng mạnh') };
      }
    }
  }
  if (a.startsWith(r) && r.length >= 2 && PERS[tailKey(a.slice(r.length))])
    return { tag: 'neg', text: L2('After ei the verb has no person ending: ', 'Sau ei, động từ không có đuôi ngôi: ') + right };
  const EN = ['ssa', 'ssä', 'sta', 'stä', 'lla', 'llä', 'lta', 'ltä', 'lle', 'ksi', 'mme', 'tte', 'vat', 'vät', 'na', 'nä', 'n', 't'];
  const endOf = w => EN.find(e => w.endsWith(e) && w.length > e.length + 1) || '';
  const re = endOf(r), ae = endOf(a);
  if (re && ae && re !== ae && r.slice(0, -re.length) === a.slice(0, -ae.length)) {
    const k = tailKey(re);
    if (PERS[k] && PERS[tailKey(ae)]) return { tag: 'pers', text: L2('With ' + PERS[k][0] + ' the verb ends in -' + re, 'Với ' + PERS[k][0] + ', động từ tận cùng bằng -' + re) };
    const m = ENDM[k];
    if (m) return { tag: 'case', text: L2('Here it needs -' + re + ', meaning ' + m[0], 'Ở đây cần -' + re + ', nghĩa là ' + m[1]) };
  }
  if (isIll(r) && endOf(a) && lcp(a, r) >= 3) return { tag: 'case', text: L2('Going into a place: -' + r.match(/([aeiouyäö])\1n$|h[aeiouyäö]n$|seen$/)[0], 'Đi vào một nơi: -' + r.match(/([aeiouyäö])\1n$|h[aeiouyäö]n$|seen$/)[0]) };
  return { tag: 'other', text: '' };
};
const SKILL = { harm: ['Vowel harmony', 'Hài hoà nguyên âm'], kpt: ['KPT', 'KPT'], case: ['Endings', 'Đuôi cách'], pers: ['Person endings', 'Đuôi ngôi'], neg: ['Negative', 'Phủ định'] };
// which skills does an authored item test? read from its wrong choices, or from its base word
const skillsOf = (x, base) => {
  const s = new Set();
  if (x.ch) for (const c of x.ch) { const d = diagnose(c, x.ans[0], base); if (d && SKILL[d.tag]) s.add(d.tag); }
  else if (base) { if (kptOf(base, x.ans[0])) s.add('kpt'); const n = lcp(base.toLowerCase(), x.ans[0].toLowerCase()); const tl = tailKey(x.ans[0].slice(n).toLowerCase()); if (ENDM[tl] && tl.length > 1) { s.add('case'); s.add('harm'); } }
  return [...s];
};
const errBump = (tags, miss) => { S.err = S.err || {}; for (const t2 of tags) { const e = S.err[t2] || (S.err[t2] = [0, 0]); e[1]++; if (miss) e[0]++; } };
const weakness = tag => { const e = (S.err || {})[tag] || [0, 0]; return (e[0] + 1) / (e[1] + 3); };
const weakest = () => Object.keys(SKILL).filter(k => (S.err || {})[k] && S.err[k][1] >= 3).sort((a, b) => weakness(b) - weakness(a))[0] || null;

// ---------- generated practice ----------
// places: [base, weak stem, illative, outer place (-lla), English, Vietnamese]
const PLACES = [
  ['kauppa', 'kaupa', 'kauppaan', 0, 'the shop', 'cửa hàng'], ['koulu', 'koulu', 'kouluun', 0, 'school', 'trường'], ['pankki', 'panki', 'pankkiin', 0, 'the bank', 'ngân hàng'],
  ['kirjasto', 'kirjasto', 'kirjastoon', 0, 'the library', 'thư viện'], ['apteekki', 'apteeki', 'apteekkiin', 0, 'the pharmacy', 'hiệu thuốc'], ['puisto', 'puisto', 'puistoon', 0, 'the park', 'công viên'],
  ['kahvila', 'kahvila', 'kahvilaan', 0, 'the café', 'quán cà phê'], ['ravintola', 'ravintola', 'ravintolaan', 0, 'the restaurant', 'nhà hàng'], ['sairaala', 'sairaala', 'sairaalaan', 0, 'the hospital', 'bệnh viện'],
  ['yliopisto', 'yliopisto', 'yliopistoon', 0, 'the university', 'trường đại học'], ['sauna', 'sauna', 'saunaan', 0, 'the sauna', 'phòng xông hơi'], ['keittiö', 'keittiö', 'keittiöön', 0, 'the kitchen', 'bếp'],
  ['metsä', 'metsä', 'metsään', 0, 'the forest', 'rừng'], ['kylä', 'kylä', 'kylään', 0, 'the village', 'làng'], ['kaupunki', 'kaupungi', 'kaupunkiin', 0, 'the city', 'thành phố'],
  ['Kokkola', 'Kokkola', 'Kokkolaan', 0, 'Kokkola', 'Kokkola'], ['Helsinki', 'Helsingi', 'Helsinkiin', 0, 'Helsinki', 'Helsinki'], ['Turku', 'Turu', 'Turkuun', 0, 'Turku', 'Turku'],
  ['Suomi', 'Suome', 'Suomeen', 0, 'Finland', 'Phần Lan'], ['Vietnam', 'Vietnami', 'Vietnamiin', 0, 'Vietnam', 'Việt Nam'], ['Ruotsi', 'Ruotsi', 'Ruotsiin', 0, 'Sweden', 'Thụy Điển'],
  ['järvi', 'järve', 'järveen', 0, 'the lake', 'hồ'], ['juna', 'juna', 'junaan', 0, 'the train', 'tàu hỏa'], ['bussi', 'bussi', 'bussiin', 0, 'the bus', 'xe buýt'],
  ['tori', 'tori', '', 1, 'the market square', 'quảng trường chợ'], ['asema', 'asema', '', 1, 'the station', 'nhà ga'], ['ranta', 'ranna', '', 1, 'the beach', 'bãi biển'],
  ['katu', 'kadu', '', 1, 'the street', 'đường phố'], ['kurssi', 'kurssi', '', 1, 'the course', 'khóa học'], ['posti', 'posti', '', 1, 'the post office', 'bưu điện']
];
// type 1 verbs: [infinitive, strong stem, weak stem, English, English he-form, Vietnamese]
const VERBS = [
  ['puhua', 'puhu', 'puhu', 'speak', 'speaks', 'nói'], ['asua', 'asu', 'asu', 'live here', 'lives here', 'sống ở đây'], ['ostaa', 'osta', 'osta', 'buy it', 'buys it', 'mua nó'],
  ['kysyä', 'kysy', 'kysy', 'ask', 'asks', 'hỏi'], ['katsoa', 'katso', 'katso', 'watch', 'watches', 'xem'], ['istua', 'istu', 'istu', 'sit', 'sits', 'ngồi'],
  ['laulaa', 'laula', 'laula', 'sing', 'sings', 'hát'], ['nauraa', 'naura', 'naura', 'laugh', 'laughs', 'cười'], ['maksaa', 'maksa', 'maksa', 'pay', 'pays', 'trả tiền'],
  ['lukea', 'luke', 'lue', 'read', 'reads', 'đọc'], ['nukkua', 'nukku', 'nuku', 'sleep', 'sleeps', 'ngủ'], ['ymmärtää', 'ymmärtä', 'ymmärrä', 'understand', 'understands', 'hiểu'],
  ['kirjoittaa', 'kirjoitta', 'kirjoita', 'write', 'writes', 'viết'], ['odottaa', 'odotta', 'odota', 'wait', 'waits', 'chờ'], ['soittaa', 'soitta', 'soita', 'call', 'calls', 'gọi điện'],
  ['oppia', 'oppi', 'opi', 'learn', 'learns', 'học'], ['lähteä', 'lähte', 'lähde', 'leave', 'leaves', 'rời đi'], ['leipoa', 'leipo', 'leivo', 'bake', 'bakes', 'nướng bánh'],
  ['tietää', 'tietä', 'tiedä', 'know', 'knows', 'biết'], ['auttaa', 'autta', 'auta', 'help', 'helps', 'giúp'], ['matkustaa', 'matkusta', 'matkusta', 'travel', 'travels', 'du lịch']
];
// persons: Finnish, English, Vietnamese, negative verb
const PN = [['Minä', 'I', 'Tôi', 'en'], ['Sinä', 'You', 'Bạn', 'et'], ['Hän', 'She', 'Cô ấy', 'ei'], ['Me', 'We', 'Chúng tôi', 'emme'], ['Te', 'You all', 'Các bạn', 'ette'], ['He', 'They', 'Họ', 'eivät']];
const pick = a => a[Math.floor(Math.random() * a.length)];
const persEnd = (p, strong, h) => [ 'n', 't', strong.slice(-1), 'mme', 'tte', hv('vat', h)][p];
const CASES = {
  in: { f: 'Olen ___.', en: p => 'I am ' + (p[3] ? 'at ' : 'in ') + p[4] + '.', vi: p => 'Tôi đang ở ' + p[5] + '.' },
  from: { f: 'Tulen ___.', en: p => 'I am coming from ' + p[4] + '.', vi: p => 'Tôi từ ' + p[5] + ' về.' },
  to: { f: 'Menen ___.', en: p => 'I am going to ' + p[4] + '.', vi: p => 'Tôi đi đến ' + p[5] + '.' }
};
const caseEnd = (c, outer) => outer ? { in: 'lla', from: 'lta', to: 'lle' }[c] : { in: 'ssa', from: 'sta', to: '' }[c];
const genPlace = (focus, can, force) => {
  const pool = PLACES.filter(p => p[3] ? can.outer : can.inner);
  const kp = pool.filter(p => kptOf(p[0], p[1] + 'ssa'));
  const p = focus === 'kpt' && kp.length ? pick(kp) : pick(pool), h = harmOf(p[0]);
  const cs = Object.keys(CASES).filter(c => c !== 'to' || p[3] || (can.ill && p[2]));
  const c = force && cs.includes(force) ? force : pick(cs), C = CASES[c];
  let stem, end, other;
  if (c === 'to' && !p[3]) { stem = [p[0], p[1]].filter(s => p[2].startsWith(s)).sort((a, b) => b.length - a.length)[0]; end = p[2].slice(stem.length); }
  else { stem = p[1]; end = hv(caseEnd(c, p[3]), h); }
  other = stem === p[1] ? p[0] : p[1];
  const ans = stem + end, alt = [hv(caseEnd(c === 'in' ? 'from' : 'in', p[3]), h), h === 'b' ? hv(end, 'f') : end.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/y/g, 'u')];
  const ends = [...new Set([end, ...alt])].filter(Boolean).slice(0, 3);
  const stems = other !== stem && kptOf(p[0], p[1] + 'ssa') ? [stem, other] : [stem];
  const tags = ['case', 'harm', ...(kptOf(p[0], ans) ? ['kpt'] : [])];
  return { q: C.f + ' (' + p[0] + ')', ans: [ans], en: C.en(p), vi: C.vi(p), gen: true, base: p[0], tags, build: { stems, ends } };
};
const genVerb = (focus, can) => {
  const kv = VERBS.filter(v => v[1] !== v[2]);
  const pool = focus === 'kpt' && can.kpt ? kv : VERBS.filter(v => can.kpt || v[1] === v[2]);
  const v = pick(pool), h = harmOf(v[0]), p = Math.floor(Math.random() * 6), P2 = PN[p];
  const strongP = p === 2 || p === 5, neg = can.neg && (focus === 'neg' || (focus !== 'pers' && Math.random() < .3));
  const enV = p === 2 ? v[4] : v[3];
  if (neg) {
    const ans = v[2], ch = [...new Set([ans, v[2] + persEnd(p, v[1], h), v[1]])];
    const enN = (p === 2 ? 'doesn\'t ' : 'don\'t ') + v[3];
    return { q: P2[0] + ' ' + P2[3] + ' ___. (' + v[0] + ')', ans: [ans], ch, en: P2[1] + ' ' + enN + '.', vi: P2[2] + ' không ' + v[5] + '.', gen: true, base: v[0], tags: ['neg', ...(v[1] !== v[2] ? ['kpt'] : [])] };
  }
  const stem = strongP ? v[1] : v[2], end = persEnd(p, v[1], h);
  const ends = [...new Set([end, ...shuf([0, 1, 2, 3, 4, 5].filter(i => i !== p)).slice(0, 3).map(i => persEnd(i, v[1], h))])].slice(0, 3);
  const stems = v[1] !== v[2] ? [v[1], v[2]] : [stem];
  return { q: P2[0] + ' ___. (' + v[0] + ')', ans: [stem + end], en: P2[1] + ' ' + enV + '.', vi: P2[2] + ' ' + v[5] + '.', gen: true, base: v[0], tags: ['pers', ...(v[1] !== v[2] ? ['kpt'] : [])], build: { stems, ends } };
};
// what has the learner unlocked so far?
const canGen = () => {
  const ok = id => gBest(id) > 0;
  return { inner: ok('in') || ok('vh'), outer: ok('on'), ill: ok('ill'), verb: ok('v1'), kpt: ok('kpt') || ok('kpt1'), neg: ok('neg') };
};
const genReady = () => { const c = canGen(); return c.inner || c.verb; };
const genItem = () => {
  const can = canGen(), w = weakest();
  const kinds = [];
  if (can.inner) kinds.push('place');
  if (can.verb) kinds.push('verb');
  if (!kinds.length) return null;
  let kind = pick(kinds);
  if (w === 'pers' || w === 'neg') kind = can.verb ? 'verb' : kind;
  if (w === 'harm' || w === 'case') kind = can.inner ? 'place' : kind;
  return kind === 'place' ? genPlace(w, can) : genVerb(w, can);
};

// ---------- highlight Finnish inside English or Vietnamese text ----------
// known Finnish words come from the course data; short words that are also English or Vietnamese stay plain
const FI = new Set();
const STOP = new Set(['the', 'and', 'can', 'tai', 'con', 'mai', 'nam', 'hai', 'ban', 'tin', 'one', 'ten', 'are', 'not', 'for', 'too', 'the', 'him', 'her', 'his', 'man', 'sun', 'joka', 'ole']);
const addFi = s => { for (const w of String(s).toLowerCase().split(/[^a-zäöå]+/)) if (w.length >= 3 && !STOP.has(w)) FI.add(w); };
const buildFi = () => {
  for (const u of G) { for (const s of u.it) { const f = s.split('|'); addFi(f[0].replace(/\([^)]*\)/g, '')); addFi(f[1]); if (f[2]) addFi(f[2]); } if (u.tb) u.tb.forEach(r => r.forEach(addFi)); }
  for (const u of V) for (const w of u.w) addFi(w[0]);
  for (const p of PLACES) { addFi(p[0]); addFi(p[1]); addFi(p[2]); }
  for (const v of VERBS) addFi(v[0]);
  ['minä', 'sinä', 'hän', 'olla', 'olen', 'olet', 'kello', 'kuin', 'kanssa'].forEach(addFi);
};
const fiAdd = w => addFi(w);
const fiTok = w => '<b class="fi">' + paint(w) + '</b>';
const hl = text => {
  if (!FI.size) buildFi();
  for (const m of String(text).matchAll(/([A-Za-zÄÖäö]{2,}) → ([A-Za-zÄÖäö]{2,})/g)) { addFi(m[1]); addFi(m[2]); }
  let s = esc(text);
  // vowel sets like "a o u", "a, o or u", "ä, ö, y"
  s = s.replace(/(^|[\s(:])([aouäöy])((?:,?\s(?:or\s|and\s|hoặc\s|và\s)?[aouäöy]){1,2})(?=[\s.,:;)]|$)/g, (m, a, b, c) => a + (b + c).replace(/(^|[\s,])([aouäöy])(?=$|[\s,])/g, (q, sp, v) => sp + '<span class="' + (/[aou]/.test(v) ? 'vb' : 'vf') + ' vx">' + v + '</span>'));
  // endings like -ssa, -lla, -kö
  s = s.replace(/(^|[\s(,])-([a-zäö]{1,5})(?=[\s.,:;)]|$)/g, (m, a, e) => a + endHtml('-' + e, harmOf(e)));
  // consonant changes like pp → p, nk → ng
  s = s.replace(/(^|[\s(:,])([kptnmlrhgdv]{1,2}) → ([kptnmlrhgdv]{0,2}|none)(?=[\s.,:;)]|$)/g, (m, a, x, y) => a + '<b class="kx">' + x + ' → ' + y + '</b>');
  // Finnish words
  return s.replace(/(^|[^\wäöåÄÖÅ&#;-])([A-Za-zÄÖÅäöå]{3,})(?![\wäöå])/g, (m, a, w) => FI.has(w.toLowerCase()) ? a + fiTok(w) : m);
};
