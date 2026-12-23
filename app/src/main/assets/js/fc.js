// ---------- flashcards: pick topics, then flip and sort cards ----------
// A card you know is scheduled forward, a card you miss comes back in a few cards and resets its review.
const FC = { q: [], n: 0, ok: 0, seen: new Set(), flip: false, sel: null };
const fcStarted = u => gBest(u.id) > 0 || (S.rev || []).some(r => r.k && r.k.m === 'g' && r.k.u === u.id);
const fcSel = () => { S.fc = S.fc || {}; if (!Array.isArray(S.fc.sel)) S.fc.sel = V.filter(fcStarted).map(u => u.id); return S.fc.sel; };
const fcWords = ids => {
  const out = [];
  for (const id of ids) {
    if (id === 'my') { for (const m of S.my || []) out.push({ fi: m.b, en: m.en, vi: m.vi, mk: m, k: { m: 'w', w: m.w } }); continue; }
    const u = V.find(v => v.id === id); if (!u) continue;
    u.w.forEach((w, i) => out.push({ fi: w[0], en: w[1], vi: w[2], k: { m: 'g', u: u.id, i } }));
  }
  return out;
};
const fcRow = (u, on) => {
  const b = gBest(u.id), st = b >= 80 ? L2('learned', 'đã học') : fcStarted(u) ? L2('in progress', 'đang học') : '';
  return '<button type="button" class="fcr' + (on ? ' on' : '') + '" data-u="' + u.id + '" aria-pressed="' + on + '"><span class="fck"></span><span class="fcn"><b>' + esc(uT(u)) + '</b><small>' +
    esc(u.w.length + L2(' words', ' từ') + (st ? ', ' + st : '')) + '</small></span></button>';
};
const fcR = () => {
  const sel = new Set(fcSel()), k = isVi(), go = V.filter(fcStarted), rest = V.filter(u => !fcStarted(u));
  const my = (S.my || []).length ? [{ id: 'my', v: 'Từ đã lưu', t: 'Saved words', w: S.my }] : [];
  let h = '<div class="fchd"><p class="pvh">' + esc(L2('Learning now', 'Đã và đang học')) + '</p>' + (go.length + my.length ? '<button type="button" class="fcall" id="fcall">' + esc([...go, ...my].every(u => sel.has(u.id)) ? L2('Clear', 'Bỏ chọn') : L2('All', 'Chọn hết')) + '</button>' : '') + '</div>';
  h += [...my, ...go].length ? [...my, ...go].map(u => u.id === 'my'
    ? '<button type="button" class="fcr' + (sel.has('my') ? ' on' : '') + '" data-u="my" aria-pressed="' + sel.has('my') + '"><span class="fck"></span><span class="fcn"><b>' + esc(k ? u.v : u.t) + '</b><small>' + esc(u.w.length + L2(' words', ' từ')) + '</small></span></button>'
    : fcRow(u, sel.has(u.id))).join('') : '<p class="fcnone">' + esc(L2('Topics you start show up here. Pick any below.', 'Chủ đề bạn bắt đầu học sẽ hiện ở đây. Chọn thử bên dưới nhé.')) + '</p>';
  if (rest.length) {
    h += '<details class="fco"' + (go.length ? '' : ' open') + '><summary><span>' + esc(L2('Other topics', 'Chủ đề khác')) + '</span><em>' + rest.length + '</em></summary>';
    let lv = '';
    for (const u of PATH.filter(x => x.ch === 'w' && !fcStarted(x))) { if (u.stage !== lv) { lv = u.stage; h += '<p class="pvh">' + esc(t('lv')[lv] || lv) + '</p>'; } h += fcRow(u, sel.has(u.id)); }
    h += '</details>';
  }
  $('fcl').innerHTML = h;
  const n = fcWords([...sel]).length;
  $('fcgo').textContent = n ? L2('Study ' + n + ' cards', 'Học ' + n + ' thẻ') : L2('Pick a topic', 'Chọn một chủ đề');
  $('fcgo').disabled = !n;
  const d = (S.fc && S.fc.dir) || 'f';
  $('fcdir').innerHTML = '<button type="button" data-d="f"' + (d === 'f' ? ' class="on"' : '') + '>' + esc(L2('Finnish first', 'Tiếng Phần trước')) + '</button><button type="button" data-d="m"' + (d === 'm' ? ' class="on"' : '') + '>' + esc(L2('Meaning first', 'Nghĩa trước')) + '</button>';
};
const fcOpen = () => { fcSel(); fcR(); $('fcp').scrollTop = 0; $('fcp').hidden = false; };
$('fcx').addEventListener('click', () => { $('fcp').hidden = true; });
$('fcdir').addEventListener('click', e => { const b = e.target.closest('[data-d]'); if (!b) return; S.fc.dir = b.dataset.d; save(); fcR(); });
$('fcl').addEventListener('click', e => {
  const all = e.target.closest('#fcall');
  if (all) {
    const ids = [...((S.my || []).length ? ['my'] : []), ...V.filter(fcStarted).map(u => u.id)], sel = new Set(fcSel()), on = ids.every(i => sel.has(i));
    S.fc.sel = on ? S.fc.sel.filter(i => !ids.includes(i)) : [...new Set([...S.fc.sel, ...ids])]; save(); fcR(); return;
  }
  const r = e.target.closest('[data-u]'); if (!r) return;
  const id = r.dataset.u, sel = fcSel();
  S.fc.sel = sel.includes(id) ? sel.filter(x => x !== id) : [...sel, id]; save();
  const op = $('fcl').querySelector('details.fco') && $('fcl').querySelector('details.fco').open;
  fcR(); const d = $('fcl').querySelector('details.fco'); if (d && op) d.open = true;
});

// ---------- the deck ----------
const fcFace = (c, front) => {
  const mean = isVi() ? c.vi : c.en, fiFirst = (S.fc.dir || 'f') === 'f';
  if (front) return (fiFirst ? '<div class="fcw">' + paint(c.fi) + '</div>' : '<div class="fcm">' + esc(mean) + '</div>') + '<span class="fct">' + esc(L2('Tap to flip', 'Chạm để lật')) + '</span>';
  // the back: the word, its meaning on the line below, then the word in a sentence
  const ex = c.k.m === 'g' && typeof vexOf === 'function' ? vexOf(c.fi) : c.mk && c.mk.s ? [c.mk.s.replace(c.mk.f, '[' + c.mk.f + ']'), c.mk.se, c.mk.sv] : null;
  const fi = ex ? ex[0].replace(/^(\[?)(\p{Ll})/u, (m, a, b) => a + b.toUpperCase()) : '';
  return '<div class="fcw">' + paint(c.fi) + '</div><div class="fcm">' + esc(mean) + '</div>' +
    (ex ? '<div class="fcex"><b>' + il(fi) + '</b><small>' + (typeof pairTr === 'function' ? pairTr(isVi() ? ex[2] : ex[1], bracketWords(fi), mean) : esc(isVi() ? ex[2] : ex[1])) + '</small></div>' : '');
};
const fcShow = () => {
  const c = FC.q[0], el = $('fcc');
  $('fcfill').style.width = (FC.n ? (FC.n - FC.q.length) / FC.n * 100 : 0) + '%';
  $('fcnum').textContent = (FC.n - FC.q.length) + t('of') + FC.n;
  if (!c) return fcEnd();
  FC.flip = false; el.classList.remove('flip', 'out');
  el.innerHTML = '<div class="fcf fca">' + fcFace(c, true) + '</div><div class="fcf fcb2">' + fcFace(c, false) + '</div>';
  el.style.transition = 'none'; el.style.transform = ''; void el.offsetWidth; el.style.transition = '';
  el.classList.remove('in'); void el.offsetWidth; el.classList.add('in');
  $('fcbtn').hidden = false;
  if ((S.fc.dir || 'f') === 'f') say(c.fi);
};
const fcFlip = () => {
  const c = FC.q[0]; if (!c) return;
  FC.flip = !FC.flip; $('fcc').classList.toggle('flip', FC.flip);
  if (FC.flip && (S.fc.dir || 'f') === 'm') say(c.fi);
};
const fcRate = good => {
  const c = FC.q.shift(); if (!c) return;
  const first = !FC.seen.has(c); FC.seen.add(c);
  schedule(c.k, good); tick();
  if (good) { if (first) FC.ok++; }
  else FC.q.splice(Math.min(FC.q.length, 3 + Math.floor(Math.random() * 2)), 0, c);
  save(); fcShow();
};
const fcGo = good => {
  const el = $('fcc'); if (!FC.q[0] || el.classList.contains('out')) return;
  el.classList.add('out'); el.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1), opacity .25s';
  el.style.transform = 'translateX(' + (good ? 120 : -120) + '%) rotate(' + (good ? 8 : -8) + 'deg)'; el.style.opacity = '0';
  setTimeout(() => { el.style.opacity = ''; fcRate(good); }, 200);
};
const fcEnd = () => {
  const el = $('fcc'); $('fcbtn').hidden = true;
  el.classList.remove('flip', 'out', 'in'); el.style.transition = 'none'; el.style.transform = ''; el.style.opacity = ''; void el.offsetWidth; el.style.transition = ''; el.classList.add('in');
  $('fcc').innerHTML = '<div class="fcf fca fcdone"><div class="fcm">' + esc(L2('Done', 'Xong')) + '</div><p class="fcsum">' + esc(L2(FC.ok + ' of ' + FC.n + ' known on the first try', 'Nhớ ngay ' + FC.ok + ' trên ' + FC.n + ' thẻ')) + '</p>' +
    '<div class="fcend"><button type="button" class="go" id="fcagain">' + esc(L2('Again', 'Học lại')) + '</button><button type="button" class="fcquit" id="fcquit">' + esc(L2('Close', 'Đóng')) + '</button></div></div>';
};
const fcStart = () => {
  const list = fcWords(fcSel()); if (!list.length) return;
  FC.q = shuf(list); FC.n = list.length; FC.ok = 0; FC.seen = new Set();
  $('fcp').hidden = true; $('fcd').hidden = false; fcShow();
};
$('fcgo').addEventListener('click', fcStart);
$('fcdx').addEventListener('click', () => { $('fcd').hidden = true; });
$('fcok').addEventListener('click', () => fcGo(true));
$('fcno').addEventListener('click', () => fcGo(false));
$('fcc').addEventListener('click', e => {
  if (e.target.closest('#fcagain')) { FC.q = shuf(fcWords(fcSel())); FC.n = FC.q.length; FC.ok = 0; FC.seen = new Set(); return fcShow(); }
  if (e.target.closest('#fcquit')) { $('fcd').hidden = true; return; }
  if (e.target.closest('.il') || FC.drag) return;
  if (FC.q[0]) fcFlip();
});
addEventListener('keydown', e => {
  if ($('fcd').hidden || !FC.q[0]) return;
  if (e.key === 'ArrowRight') fcGo(true); else if (e.key === 'ArrowLeft') fcGo(false); else if (e.key === ' ') { e.preventDefault(); fcFlip(); }
});
// drag the card: right = know, left = again
(() => {
  const el = $('fcc'); let d = null;
  el.addEventListener('pointerdown', e => { if (!FC.q[0] || el.classList.contains('out')) return; d = { x: e.clientX, y: e.clientY, dx: 0, ax: null }; FC.drag = false; });
  addEventListener('pointermove', e => {
    if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y;
    if (!d.ax && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) d.ax = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    if (d.ax !== 'x') return;
    FC.drag = true; d.dx = dx; el.style.transition = 'none'; el.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 24 + 'deg)';
    $('fcd').style.setProperty('--fcy', String(Math.max(0, Math.min(1, dx / 110)))); $('fcd').style.setProperty('--fcn', String(Math.max(0, Math.min(1, -dx / 110))));
  });
  const up = () => {
    if (!d) return; const dx = d.dx; d = null;
    $('fcd').style.setProperty('--fcy', '0'); $('fcd').style.setProperty('--fcn', '0');
    if (Math.abs(dx) > 90) { if (navigator.vibrate && S.snd !== false) try { navigator.vibrate(8); } catch (e) {} fcGo(dx > 0); }
    else { el.style.transition = 'transform .45s var(--sp-soft, cubic-bezier(.2,.8,.2,1))'; el.style.transform = ''; }
    setTimeout(() => { FC.drag = false; }, 0);
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
})();
// back button: the deck, then the picker
setTimeout(() => {
  const ob = window.__back;
  window.__back = () => {
    if (!$('fcd').hidden) { $('fcd').hidden = true; return true; }
    if (!$('fcp').hidden) { $('fcp').hidden = true; return true; }
    return ob();
  };
}, 0);
