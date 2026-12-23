// ---------- review: harder questions as a word gets stronger, fresh sentences, re-teaching, speaking, backup ----------

const revOf = k => S.rev.find(x => same(x.k, k));

// a word climbs: choose it, fill its letters, type it, hear and type it, then use it in a new sentence
const LADDER = ['pick', 'gap', 'type', 'listen'];
const ladderMode = ok => ok < LADDER.length ? LADDER[Math.max(0, ok)] : (ok % 2 ? 'listen' : 'sent');

// a sentence for the word that is not the one shown while learning: lesson and story lines first, then the word's own example
const sentFor = w => {
  const low = w.toLowerCase().replace(/[.!?]+$/, ''), esc2 = low.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp('(^|[^A-Za-zÅÄÖåäö-])(' + esc2 + ')(?=[^A-Za-zÅÄÖåäö-]|$)', 'i');
  const hit = (typeof VEXP !== 'undefined' ? VEXP : []).find(x => re.test(x[0]) && x[0].split(' ').length >= 3);
  if (hit) { const m = hit[0].match(re); return { fi: hit[0].replace(re, (a, b) => b + '___'), form: m[2], en: hit[1], vi: hit[2], same: true }; }
  const v = typeof VEX !== 'undefined' && VEX[low];
  if (!v) return null;
  const [fi, en, vi] = v.split('|'), m = fi.match(/\[([^\]]+)\]/);
  if (!m) return null;
  return { fi: fi.replace(/\[[^\]]+\]/, '___'), form: m[1], en, vi, same: m[1].toLowerCase() === low };
};
const sentItem = (u, x, i) => {
  const s = sentFor(x.ans[0]); if (!s) return null;
  const end = /[.!?]$/.test(s.fi) ? '' : '.';
  return { q: s.fi + end + (s.same ? '' : ' (' + x.ans[0] + ')'), ans: [s.form], en: s.en, vi: s.vi, base: s.same ? undefined : x.ans[0], tags: [], key: { m: 'g', u: u.id, i }, sentRev: true };
};

// one due key becomes one question; grammar sometimes comes back as a brand new sentence of the same pattern
const revEntry = k => {
  if (k.m === 'mp') return { t: 'gen', x: mpItem(k.i), beat: -1 };
  if (k.m === 'w') return { t: 'gen', x: myItem(S.my.find(m => m.w === k.w)), beat: -1 };
  const u = byId(k.u), x = u.items[k.i], it = revOf(k) || {}, ok = it.ok || 0;
  if (u.ch === 'w' && x.voc) {
    let mode = ladderMode(ok);
    if (mode === 'sent') { const sx = sentItem(u, x, k.i); if (sx) return { t: 'gen', x: sx, beat: -1 }; mode = 'listen'; }
    return { t: 'item', u: ALL.indexOf(u), i: k.i, beat: -1, mode };
  }
  if (ok >= 1 && GEN2[u.id] && Math.random() < .5) {
    try { const gx = GEN2[u.id](); if (gx) return { t: 'gen', x: Object.assign({}, gx, { key: k }), beat: -1 }; } catch (e) {}
  }
  return { t: 'item', u: ALL.indexOf(u), i: k.i, beat: -1 };
};

// an item missed four times gets taught again before it is asked
const lev = (a, b) => {
  const m = a.length, n = b.length; if (Math.abs(m - n) > 3) return 9;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const c = [i]; for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
  return p[n];
};
const lookAlikes = w => {
  const low = w.toLowerCase(), out = [];
  for (const u of V) for (const x of u.items) {
    const y = x.ans[0], d = lev(low, y.toLowerCase());
    if (y.toLowerCase() !== low && d <= Math.max(2, Math.floor(low.length / 3))) out.push([d, x]);
  }
  return out.sort((a, b) => a[0] - b[0]).slice(0, 2).map(r => r[1]);
};
const leechCard = k => () => {
  const u = byId(k.u), x = u.items[k.i], lab = '<span class="tk">' + esc(L2('A closer look', 'Xem lại kỹ')) + '</span>';
  if (x.voc) {
    const v = vexOf(x.ans[0]), like = lookAlikes(x.ans[0]);
    return '<div class="tcard lc">' + lab + '<p class="lw">' + paint(x.ans[0]) + '</p><p class="lm">' + esc(tr(x)) + '</p>' +
      (v ? '<button type="button" class="exr ex" data-say="' + esc(v[0].replace(/[\[\]]/g, '')) + '"><span><b>' + il(v[0]) + '</b><small>' + pairTr(v[1 + (isVi() ? 1 : 0)], bracketWords(v[0])) + '</small></span>' + SPK + '</button>' : '') +
      (like.length ? '<p class="lh">' + esc(L2('Easy to mix up with', 'Dễ nhầm với')) + '</p>' + like.map(y => '<div class="ll"><b>' + paint(y.ans[0]) + '</b><span>' + esc(tr(y)) + '</span></div>').join('') : '') + '</div>';
  }
  const full = bare(x.q).replace('___', '[' + x.ans[0] + ']').replace(/\s*\([^)]*\)\s*$/, ''), why = isVi() ? x.wv : x.we;
  return '<div class="tcard lc">' + lab +
    '<button type="button" class="exr ex" data-say="' + esc(full.replace(/[\[\]]/g, '')) + '"><span><b>' + il(full) + '</b><small>' + pairTr(tr(x), bracketWords(full)) + '</small></span>' + SPK + '</button>' +
    (x.base ? morphView(x.base, x.ans[0]) : '') + (why ? '<div class="why">' + hl(why) + '</div>' : '') + '</div>';
};
const revEntries = k => {
  const e = revEntry(k), it = revOf(k);
  if (k.m === 'g' && it && (it.fails || 0) >= 4 && it.fails >= (it.rtf || 0) + 2 && byId(k.u)) {
    it.rtf = it.fails;
    return [{ t: 'xteach', html: leechCard(k), beat: -1 }, e];
  }
  return [e];
};

// how many come back today and tomorrow
const revForecast = () => {
  const now = Date.now(), end = new Date(); end.setHours(24, 0, 0, 0); const end2 = end.getTime() + DAY;
  const ok = S.rev.filter(x => dueOk(x.k));
  return { today: ok.filter(x => x.due <= end.getTime()).length, tomorrow: ok.filter(x => x.due > end.getTime() && x.due <= end2).length };
};
const REVFIRST = 40;

// ---------- speaking review (Android): say the word or the whole sentence ----------
const speakList = () => {
  const due = gDue().filter(x => x.k.m === 'g').sort((a, b) => a.due - b.due).map(x => x.k);
  const seen = S.rev.filter(x => x.k.m === 'g' && (x.ok || 0) >= 1 && dueOk(x.k) && !due.some(k => same(k, x.k))).map(x => x.k);
  return [...due.slice(0, 10), ...shuf(seen)].slice(0, 8).map(k => ({ t: 'spk', k }));
};
const startSpeak = () => { const l = speakList(); if (l.length) run(l, { unit: null, title: L2('Say it', 'Nói thành tiếng'), spkS: true }); };
XT.spk = {
  render: e => {
    const u = byId(e.k.u), x = u.items[e.k.i]; Q.sp = { e, x, done: false };
    qHead(u); $('qtitle').textContent = L2('Say it', 'Nói thành tiếng');
    const mic = '<button type="button" class="dmic qam" id="spmic">' + MIC + esc(L2('Tap and speak', 'Chạm rồi nói')) + '</button>';
    if (x.voc) { $('qq').innerHTML = '<span class="spm">' + esc(tr(x)) + '</span>' + mic; $('qen').textContent = L2('Say it in Finnish', 'Nói bằng tiếng Phần'); }
    else {
      const [pre, post] = bare(x.q).split('___'), h = hintOf(x);
      $('qq').innerHTML = paint(pre) + blankHtml('') + paint(post || '') + (h ? '<small>' + hl(hintL(h)) + '</small>' : '') + mic;
      $('qen').textContent = L2('Read the whole sentence aloud', 'Đọc to cả câu') + ': ' + tr(x);
    }
    setInputs('next'); qAct();
  },
  label: () => Q.sp && Q.sp.done ? t('next') : L2('Show the answer', 'Xem đáp án'),
  submit: () => { if (Q.sp.done) return false; spCheck(null); return true; }
};
const spCheck = heard => {
  const { e, x } = Q.sp, a = x.ans[0], alts = (heard || []).map(String);
  const best = alts.find(h => heardScore(h, a) >= 1) || alts[0] || '';
  const good = !!best && heardScore(best, a) >= 1;
  Q.sp.done = true; qDone = true; Q.n++; if (good) Q.right++; tick();
  schedule(e.k, good);
  const full = x.voc ? a : bare(x.q).replace('___', a).replace(/\s*\([^)]*\)\s*$/, '');
  const fb = $('qfb'); fb.className = 'fb ' + (good ? 'good' : 'bad');
  fb.innerHTML = '<div class="big"><span>' + paint(full) + '</span><span class="tag">' + esc(good ? t('correct') : heard ? L2('Try it like this', 'Thử nói thế này') : t('answer')) + '</span></div>' + (best && !good ? '<div class="you">' + esc(t('heard') + best) + '</div>' : '');
  setInputs('next'); $('qform').hidden = false; say(full, null); save(); qAct();
  if (good) autoNext(1600);
};
$('qq').addEventListener('click', e => {
  if (!e.target.closest('#spmic') || !Q || !Q.sp || Q.sp.done) return;
  const m = $('spmic');
  window.__sttHook = (type, v) => {
    if (type === 'start') { m.classList.add('on'); return; }
    window.__sttHook = null; m.classList.remove('on');
    if (type === 'error' || !(v || []).length) { $('qen').textContent = t('notcaught'); return; }
    spCheck(v);
  };
  try { window.AndroidSTT.listen(); } catch (err) { window.__sttHook = null; }
});

// ---------- backup: progress to a file and back ----------
const bkName = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return 'opiopi-' + d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + '.json'; };
const bkSay = (msg, btn) => { const n = $('bknote'); n.hidden = false; n.innerHTML = '<span>' + esc(msg) + '</span>' + (btn ? '<button type="button" class="chip" id="bkuse">' + esc(btn) + '</button>' : ''); };
let bkPending = null;
const bkExport = () => {
  const json = JSON.stringify({ app: 'opiopi', v: 1, at: Date.now(), s: keep() });
  if (window.AndroidBackup) { try { window.AndroidBackup.save(bkName(), json); } catch (e) { bkSay(L2('Could not save the file.', 'Không lưu được file.')); } return; }
  try {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([json], { type: 'application/json' })); a.download = bkName();
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    bkSay(L2('Saved to your downloads.', 'Đã lưu vào thư mục tải về.'));
  } catch (e) { bkSay(L2('Could not save the file.', 'Không lưu được file.')); }
};
const bkRead = text => {
  let o = null; try { o = JSON.parse(text); } catch (e) {}
  if (!o || o.app !== 'opiopi' || !o.s || typeof o.s !== 'object') { bkPending = null; return bkSay(L2('This is not an OpiOpi backup.', 'File này không phải bản sao lưu của OpiOpi.')); }
  bkPending = o.s;
  const d = new Date(o.at || 0), n = Object.values(o.s.g || {}).filter(v => v >= 80).length;
  bkSay(L2('Backup from ' + d.toLocaleDateString('en-GB') + ', ' + n + ' lessons done.', 'Bản lưu ngày ' + d.toLocaleDateString('vi-VN') + ', ' + n + ' bài đã xong.'), L2('Use this', 'Dùng bản này'));
};
const bkApply = () => {
  if (!bkPending) return;
  try { localStorage.setItem('kuuntele-v1', JSON.stringify(bkPending)); } catch (e) { return bkSay(L2('Could not restore.', 'Không khôi phục được.')); }
  location.reload();
};
window.__backupHook = (type, text) => {
  if (type === 'saved') bkSay(L2('Backup saved.', 'Đã lưu bản sao lưu.'));
  else if (type === 'open') bkRead(text);
  else if (type === 'error') bkSay(L2('Something went wrong with the file.', 'Có lỗi với file.'));
};
$('bkout').addEventListener('click', bkExport);
$('bkin').addEventListener('click', () => { if (window.AndroidBackup) { try { window.AndroidBackup.open(); } catch (e) {} } else $('bkfile').click(); });
$('bkfile').addEventListener('change', e => { const f = e.target.files && e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => bkRead(String(r.result)); r.readAsText(f); e.target.value = ''; });
$('bknote').addEventListener('click', e => { if (e.target.closest('#bkuse')) bkApply(); });

// ---------- daily reminder lives in Settings (Android) ----------
const remSync = () => {
  const on = !!S.remind; $('remrow').hidden = !window.AndroidRemind;
  $('remb').setAttribute('aria-checked', on ? 'true' : 'false'); $('remt').value = S.remind || $('remt').value || '19:00';
};
$('remb').addEventListener('click', () => {
  const rem = window.AndroidRemind; if (!rem) return;
  if (S.remind) { try { rem.cancel(); } catch (x) {} S.remind = null; }
  else { const v = $('remt').value || '19:00', [h, m] = v.split(':').map(Number); try { rem.set(h, m, L2('Time for a little Finnish!', 'Đến giờ học tiếng Phần Lan rồi!')); } catch (x) {} S.remind = v; }
  save(); remSync();
});
$('remt').addEventListener('change', () => {
  if (!S.remind || !window.AndroidRemind) return;
  const v = $('remt').value || '19:00', [h, m] = v.split(':').map(Number);
  try { window.AndroidRemind.set(h, m, L2('Time for a little Finnish!', 'Đến giờ học tiếng Phần Lan rồi!')); } catch (x) {} S.remind = v; save();
});
remSync();
