// ---------- progress by email: the mail app opens with a short report filled in ----------
const mailReport = () => {
  const H = S.hist || {}, vi = isVi(), d = new Date();
  let streak = 0; const d0 = new Date(); if (!(H[dayKey(d0)] > 0)) d0.setDate(d0.getDate() - 1);
  while (H[dayKey(d0)] > 0 && streak < 3650) { streak++; d0.setDate(d0.getDate() - 1); }
  const lessons = PATH.filter(u => !u.cp && u.id !== 'mp'), done = lessons.filter(u => gBest(u.id) >= 80).length;
  const words = V.filter(u => gBest(u.id) >= 80).reduce((a, u) => a + u.w.length, 0), f = revForecast();
  const wd = vi ? ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const week = [...Array(7)].map((_, i) => { const x = new Date(); x.setDate(x.getDate() - 6 + i); return [x, H[dayKey(x)] || 0]; });
  const dd = x => x.getDate() + '.' + (x.getMonth() + 1) + '.', sum = week.reduce((a, w) => a + w[1], 0);
  const nx = nextUnit(), lvl = levelNow(), my = (S.my || []).slice(-8).map(m => m.b);
  const L = vi ? [
    'Tiến độ học tiếng Phần Lan với OpiOpi, ngày ' + dd(d) + d.getFullYear(), '',
    'Cấp độ: ' + ((t('lv') || {})[lvl] || lvl),
    'Chuỗi ngày học: ' + streak + ' ngày liên tiếp',
    'Bài đã xong: ' + done + ' trên ' + lessons.length,
    'Từ đã học: ' + words,
    'Câu đã làm trong 7 ngày: ' + sum,
    'Cần ôn hôm nay: ' + f.today,
    nx ? 'Bài tiếp theo: ' + nx.v : 'Đã xong toàn bộ lộ trình', '',
    '7 ngày gần nhất', ...week.map(([x, n]) => wd[x.getDay()] + ' ' + dd(x) + '  ' + n + (n >= GOAL() ? '  đạt mục tiêu' : '')),
    ...(my.length ? ['', 'Từ lưu gần đây: ' + my.join(', ')] : [])
  ] : [
    'My Finnish progress with OpiOpi, ' + dd(d) + d.getFullYear(), '',
    'Level: ' + ((t('lv') || {})[lvl] || lvl),
    'Streak: ' + streak + ' days in a row',
    'Lessons done: ' + done + ' of ' + lessons.length,
    'Words learned: ' + words,
    'Answers in the last 7 days: ' + sum,
    'To review today: ' + f.today,
    nx ? 'Next lesson: ' + nx.t : 'The whole path is done', '',
    'Last 7 days', ...week.map(([x, n]) => wd[x.getDay()] + ' ' + dd(x) + '  ' + n + (n >= GOAL() ? '  goal reached' : '')),
    ...(my.length ? ['', 'Recently saved words: ' + my.join(', ')] : [])
  ];
  return { subject: L2('OpiOpi: my Finnish progress', 'OpiOpi: tiến độ học tiếng Phần Lan'), body: L.join('\n') };
};
const mailSend = () => {
  const r = mailReport();
  if (window.AndroidMail) { try { window.AndroidMail.send(r.subject, r.body); return; } catch (e) {} }
  const url = 'mailto:?subject=' + encodeURIComponent(r.subject) + '&body=' + encodeURIComponent(r.body);
  const w = window.open(url, '_blank'); if (!w) location.href = url;
};
(() => {
  const base = window.statsExtra;
  window.statsExtra = () => {
    if (base) base();
    $('kv').insertAdjacentHTML('beforeend', '<button type="button" class="mailr" id="mailr"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M4 7l8 6 8-6"/></svg><span>' + esc(L2('Send by email', 'Gửi qua email')) + '</span></button>');
  };
  $('kv').addEventListener('click', e => { if (e.target.closest('#mailr')) mailSend(); });
})();
