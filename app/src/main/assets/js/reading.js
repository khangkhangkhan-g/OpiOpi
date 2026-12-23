// ---------- Chapter 4 engine: listen, read, tap a word, find, dictate, say, write ----------
for (const r of READ) r.ch = 'r';
CH.r = READ;
const rdById = id => READ.find(r => r.id === id);
// word lookup: this episode, then common words, then the vocabulary chapter
const VOCW = {}; for (const u of V) for (const [fi, en, vi] of u.w) VOCW[fi.toLowerCase()] = fi + '|' + en + '|' + vi;
const lookup = (ep, w) => { const k = w.toLowerCase(); return (ep && ep.g[k]) || GLB[k] || VOCW[k] || ''; };
const TOK = /([A-Za-zÅÄÖåäö-]+)/;
const sentHtml = (ep, s, i, cls) => '<p class="rs' + (cls ? ' ' + cls : '') + '" data-i="' + i + '"><button type="button" class="rsp" data-i="' + i + '" aria-label="Play">' + SPK + '</button><span class="rt2">' +
  s[0].split(TOK).map((p, j) => j % 2 && p.replace(/-/g, '').length > 1 ? '<span class="w" data-w="' + esc(p.replace(/^-+|-+$/g, '')) + '">' + paint(p) + '</span>' : esc(p)).join('') + '</span>' +
  (cls === 'tr' ? '<small>' + esc(s[isVi() ? 2 : 1]) + '</small>' : '') + '</p>';
// read the sentences one after another
let rdChain = 0;
const playFrom = (ep, i, one) => {
  const id = ++rdChain;
  const go = k => {
    if (id !== rdChain || k >= ep.s.length) return;
    const el = document.querySelector('.rs[data-i="' + k + '"]');
    for (const x of document.querySelectorAll('.rs.on')) x.classList.remove('on');
    if (el) el.classList.add('on');
    say(ep.s[k][0], null);
    if (!one) ttsNext = () => go(k + 1);
  };
  go(i);
};
const glPop = (ep, w, el) => {
  const g = lookup(ep, w), [lem, en, vi, unit] = g ? g.split('|') : ['', '', '', ''];
  const parts = lem.split('+');
  infoCard([['', '']]);
  $('th').innerHTML = paint(w);
  $('kv').innerHTML = g ? '<dt></dt><dd><div class="glw">' + paint(parts[0]) + (parts.length > 1 ? parts.slice(1).map(p => '<span class="vj">+</span>' + endHtml(p, harmOf(parts[0] + p))).join('') : '') + '</div>' +
    '<div class="gm">' + esc(isVi() ? vi : en) + '</div>' + (unit && byId(unit) ? '<button type="button" class="glu" data-u="' + unit + '">' + esc(t('grammar') + ': ' + uT(byId(unit))) + '</button>' : '') + '</dd>'
    : '<dt></dt><dd>' + esc(t('nogloss')) + '</dd>';
  const si = el && el.closest('.rs') ? +el.closest('.rs').dataset.i : 0;
  if (el) { document.querySelectorAll('.w.pick').forEach(x => x.classList.remove('pick')); el.classList.add('pick');
    const sm = el.closest('.rs') && el.closest('.rs').querySelector('small'); if (sm && ep.s[si]) sm.innerHTML = pairTr(ep.s[si][isVi() ? 2 : 1], [w], g ? (isVi() ? vi : en) : null); }
  $('kv').insertAdjacentHTML('beforeend', '<dt></dt><dd><button type="button" class="glsave' + (mySaved(w) ? ' on' : '') + '" data-w="' + esc(w) + '" data-si="' + si + '">' + esc(mySaved(w) ? L2('Saved for review', 'Đã lưu để ôn') : L2('Save this word', 'Lưu từ này')) + '</button></dd>');
  $('sets').hidden = true; Q.glEp = ep;
  say(w, null);
};
$('kv').addEventListener('click', e => { const sv = e.target.closest('.glsave'); if (sv && Q && Q.glEp) { const on = mySave(Q.glEp, sv.dataset.w, +sv.dataset.si); sv.classList.toggle('on', on); sv.textContent = on ? L2('Saved for review', 'Đã lưu để ôn') : L2('Save this word', 'Lưu từ này'); return; } const b = e.target.closest('.glu'); if (b) { endTour(); ruleCard(byId(b.dataset.u), false); } });

// an episode becomes one session in the shared quiz screen
const cq = (ep, a) => ({ q: '___', cq: a[0], en: a[1], vi: a[2], ans: [a[3]], ch: [a[3], ...a[4].split(';')], tags: [] });
const epFlow = ep => [
  { t: 'listen', ep }, { t: 'gen', x: cq(ep, ep.gist), beat: -1 },
  { t: 'read', ep },
  ...ep.q.map(a => ({ t: 'gen', x: cq(ep, a), beat: -1 })),
  { t: 'hunt', ep },
  ...ep.dict.map(i => ({ t: 'gen', x: { q: '___', ans: [ep.s[i][0].replace(/^[A-Za-zÄÖ]+: /, '')], en: ep.s[i][1], vi: ep.s[i][2], dict: true, tags: [] }, beat: -1 })),
  ...ep.shadow.map(i => ({ t: 'shadow', ep, i })),
  { t: 'write', ep }
];
const startEpisode = ep => { S.ch = 'r'; rdChain++; run(epFlow(ep), { unit: ep, title: uT(ep), ep }); };
const RDT = ['listen', 'read', 'hunt', 'shadow', 'write'];
const rdRender = e => {
  const ep = e.ep; qHead(null); $('qtitle').textContent = uT(ep);
  const q = $('qq'); q.classList.add('teach'); document.querySelector('.qband').classList.add('rdb');
  const card = (lab, body) => '<div class="tcard"><span class="tk">' + esc(lab) + '</span>' + body + '</div>';
  if (e.t === 'listen') {
    q.innerHTML = '<div class="tcard lone"><p class="vh">' + esc(t('listenq')) + '</p><button type="button" class="bigp" id="rdall">' + SPK + '</button></div>';
    playFrom(ep, 0);
  } else if (e.t === 'read') {
    q.innerHTML = card(t('st_read'), '<div class="rdbar"><button type="button" class="chip" id="rdall">' + SPK + esc(t('playall')) + '</button><button type="button" class="chip" id="rdtr">' + esc(S.rdTr ? t('hidetr') : t('showtr')) + '</button></div>' +
      '<p class="rdh">' + esc(t('tapword')) + '</p>' + ep.s.map((s, i) => sentHtml(ep, s, i, S.rdTr ? 'tr' : '')).join(''));
  } else if (e.t === 'hunt') {
    Q.found = new Set();
    q.innerHTML = card(t('st_hunt'), '<p class="vh">' + hl(t('huntq') + (isVi() ? ep.hunt[0][1] : ep.hunt[0][0])) + '</p><p class="rdh" id="hcnt">' + esc(t('found')(0, ep.hunt[1].length)) + '</p>' +
      ep.s.map((s, i) => sentHtml(ep, s, i, 'hunt')).join(''));
  } else if (e.t === 'shadow') {
    const s = ep.s[e.i];
    q.innerHTML = card(t('st_say'), '<p class="vh">' + esc(t('shadowq')) + '</p>' + sentHtml(ep, s, e.i, 'tr big') +
      (STT ? '<button type="button" class="dmic" id="shmic">' + MIC + esc(L2('Check my pronunciation', 'Kiểm tra phát âm')) + '</button><p class="shres" id="shres"></p>' : ''));
    playFrom(ep, e.i, true);
  } else if (e.t === 'write') {
    Q.wr = false;
    q.innerHTML = card(t('st_write'), '<p class="vh">' + esc(ep.write[isVi() ? 1 : 0]) + '</p><textarea id="wrt" rows="3" spellcheck="false" autocapitalize="sentences"></textarea><div id="wrm"></div>');
  }
  setInputs('next'); $('qgo').textContent = e.t === 'shadow' ? t('said') : e.t === 'write' ? t('showmodel') : t('next');
};
// clicks inside the reading card
$('qq').addEventListener('click', e => {
  if (!Q || !Q.ep) return;
  const c = Q.list[Q.k], ep = Q.ep;
  if (e.target.closest('#rdall')) return playFrom(ep, 0);
  if (e.target.closest('#shmic')) {
    const target = ep.s[c.i][0].replace(/^[A-ZÄÖ][a-zäö]+: /, '');
    window.__sttHook = (type, v) => {
      if (type === 'start') { $('shmic').classList.add('on'); return; }
      window.__sttHook = null; const m = $('shmic'); if (m) m.classList.remove('on');
      if (type === 'error' || !(v || []).length) { $('shres').textContent = t('notcaught'); return; }
      const best = v.map(String).sort((a, b) => heardScore(b, target) - heardScore(a, target))[0], heard = toks(best).map(fold);
      const words = target.split(' '), hit = words.map(w => heard.includes(fold(norm(w))));
      $('shres').innerHTML = words.map((w, i) => '<span class="' + (hit[i] ? 'ph ok' : 'ph no') + '">' + esc(w) + '</span>').join(' ') + '<br><small>' + Math.round(100 * hit.filter(Boolean).length / words.length) + '% ' + esc(L2('of the words recognised', 'số từ được nhận ra')) + '</small>';
    };
    try { window.AndroidSTT.listen(); } catch (err) { window.__sttHook = null; }
    return;
  }
  if (e.target.closest('#rdtr')) { S.rdTr = !S.rdTr; save(); return rdRender(c); }
  const p = e.target.closest('.rsp'); if (p) return p.dataset.i === '99' ? say(ep.write[2], null) : playFrom(ep, +p.dataset.i, true);
  const dp = e.target.closest('#dplay'); if (dp) { dp.dataset.n = (+dp.dataset.n || 0) + 1; return say(itemOf(Q.list[Q.k]).x.ans[0], null, dp.dataset.n % 2 ? .7 : undefined); }
  const w = e.target.closest('.w'); if (!w) return;
  if (c.t === 'hunt') {
    const k = w.dataset.w.toLowerCase(), target = ep.hunt[1];
    if (target.includes(k)) { Q.found.add(k); for (const x of document.querySelectorAll('.w')) if (x.dataset.w.toLowerCase() === k) x.classList.add('hit'); say(w.dataset.w, null); }
    else { w.classList.remove('miss'); void w.offsetWidth; w.classList.add('miss'); }
    $('hcnt').textContent = t('found')(Q.found.size, target.length);
    if (Q.found.size === target.length) $('hcnt').classList.add('ok');
    return;
  }
  glPop(ep, w.dataset.w, w);
});
// the one button on reading steps
const rdNext = () => {
  const c = Q.list[Q.k];
  if (c.t === 'write' && !Q.wr) {
    Q.wr = true; const ep = Q.ep;
    $('wrm').innerHTML = '<p class="rdh">' + esc(t('model')) + '</p>' + sentHtml(ep, [ep.write[2], '', ''], 99, '');
    say(ep.write[2], null); $('qgo').textContent = t('next'); return true;
  }
  rdChain++; return false;
};
