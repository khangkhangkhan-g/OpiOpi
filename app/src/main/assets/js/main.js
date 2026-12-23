// Android back button and Escape
window.__back = () => {
  if (!$('ov').hidden) { endTour(); return true; }
  if (!$('pv').hidden) { pracClose(); return true; }
  if (!$('ls').hidden) { closeLesson(false); return true; }
  if (!$('tov').hidden) { closeSheet(); return true; }
  if (!$('qzs').hidden) { qBack(); return true; }
  if (!$('chap').hidden) { goHome(); return true; }
  if ($('home').hidden) { goHome(); return true; }
  return false;
};

const start = d => {
  if (d && d.mode) Object.assign(S, d);
  if (!S.learned || typeof S.learned !== 'object') S.learned = {};
  if (!S.stats || typeof S.stats !== 'object') S.stats = {};
  if (!Array.isArray(S.rev)) S.rev = [];
  if (!(S.speed in SPEEDS)) S.speed = 1;
  if (!MODES[S.mode]) S.mode = 'num';
  if (S.dir !== 'speak') S.dir = 'listen';
  if (!S.g || typeof S.g !== 'object') S.g = {};
  if (S.lang !== 'vi') S.lang = 'en';
  applyLang(); hud(); round(false); goHome();
  if (!S.toured) infoCard(HOMEINFO);
};
window.claude?.hot?.snapshot?.(() => Object.assign(keep(), { score: S.score, total: S.total, streak: S.streak }));
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {});
