// ---------- motion: entrances, feedback, finish ring. Logic files stay untouched ----------
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const replay = (el, cls) => { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };
  // soft sounds made on the fly: a two-note chime when right, one low note when wrong
  let ac = null;
  const tone = (f, at, len, type, vol) => {
    const o = ac.createOscillator(), g = ac.createGain(), t0 = ac.currentTime + at;
    o.type = type; o.frequency.setValueAtTime(f, t0);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + .012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + len);
    o.connect(g).connect(ac.destination); o.start(t0); o.stop(t0 + len + .05);
  };
  window.chime = kind => {
    if (S.snd === false) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
      if (kind === 'ok') { tone(1046.5, 0, .22, 'sine', .07); tone(1568, .07, .32, 'sine', .055); }
      else if (kind === 'no') { tone(220, 0, .2, 'triangle', .07); tone(196, .05, .22, 'sine', .04); }
      else if (kind === 'win') { [784, 988, 1175, 1568].forEach((f, i) => tone(f, i * .08, .38, 'sine', .05)); }
    } catch (e) {}
  };
  const buzz = ms => { if (S.snd === false) return; try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) {} };

  // screens and sheets slide in when shown
  const watchShow = (el, cls) => new MutationObserver(() => { if (!el.hidden) replay(el, cls); }).observe(el, { attributes: true, attributeFilter: ['hidden'] });
  // the screen or sheet being left stays as a still copy and animates away, so nothing behind it ever shows through
  const HID = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'hidden');
  const isHid = el => HID.get.call(el);
  const freeze = el => {
    const g = el.cloneNode(true);
    g.classList.remove('enter', 'popin', 'open', 'peek'); g.classList.add('ghost');
    g.setAttribute('aria-hidden', 'true');
    // the copy swallows taps while it animates, so nothing hidden underneath can be pressed by accident
    ['pointerdown', 'mousedown', 'touchstart', 'click'].forEach(t => g.addEventListener(t, e => { e.stopPropagation(); if (t !== 'touchstart') e.preventDefault(); }, true));
    const src = [el, ...el.querySelectorAll('*')], tops = src.map(n => n.scrollTop);
    g.querySelectorAll('.in,.enter,.open,.pop').forEach(n => n.classList.remove('in', 'enter', 'open', 'pop'));
    el.after(g);
    let done = false; const bye = () => { if (!done) { done = true; g.remove(); } };
    g.addEventListener('animationend', e => { if (e.target === g) bye(); }); setTimeout(bye, 4000);
    const dst = [g, ...g.querySelectorAll('*')];
    tops.forEach((t, i) => { if (t && dst[i]) dst[i].scrollTop = t; });
    return g;
  };
  const hook = (el, onHide) => Object.defineProperty(el, 'hidden', {
    configurable: true, get() { return isHid(this); },
    set(v) { if (v && !isHid(this) && !calm) onHide(this); HID.set.call(this, v); if (!v) onShow(this); }
  });
  // screens: going deeper slides the new one in over the old; going back slides the old one away
  const DEPTH = { home: 0, chap: 1, qzs: 2 };
  const depthOf = el => el ? (DEPTH[el.id] ?? 2) : 3;
  const scrs = [...document.querySelectorAll('.scr')];
  const visScr = () => scrs.find(x => !isHid(x)) || null;
  let cur = visScr(), pend = null, queued = false;
  const settle = () => {
    queued = false;
    const to = visScr(), from = cur, g = pend; cur = to; pend = null;
    if (from === to) { if (g) g.remove(); return; }
    const back = depthOf(to) < depthOf(from);
    if (to && to.classList.contains('peek')) {
      to.classList.remove('peek'); to.style.transition = to.style.transform = '';
    } else if (to) { to.classList.toggle('popin', back); to.classList.toggle('fadein', !g); replay(to, 'enter'); }
    if (g) {
      const panel = [...document.querySelectorAll('.ls:not(.ghost)')].some(x => !isHid(x));
      g.classList.add(!to ? (panel ? 'ghold' : 'gfade') : back ? 'gout' : 'gunder');
    }
  };
  const queue = () => { if (!queued) { queued = true; queueMicrotask(settle); } };
  function onShow(el) { if (el.classList.contains('scr')) { if (calm) cur = visScr(); else queue(); } else if (el.classList.contains('ov') || el.classList.contains('ls')) replay(el, 'open'); }
  scrs.forEach(sc => hook(sc, el => { if (pend) pend.remove(); pend = freeze(el); queue(); }));
  // sheets and full-screen panels: the copy slides down and the dimmed backdrop fades
  document.querySelectorAll('.ov,.ls').forEach(o => hook(o, el => freeze(el)));

  // a new question or card rises in; the dialogue only animates its newest bubble
  const qq = $('qq'), box = qq.parentElement;
  let lastChat = 0;
  new MutationObserver(() => {
    const chat = qq.querySelector('.chat');
    if (chat) { const n = chat.children.length; if (n > lastChat && lastChat) replay(chat.lastElementChild, 'pop'); else if (!lastChat) replay(box, 'in'); lastChat = n; return; }
    lastChat = 0; replay(box, 'in');
  }).observe(qq, { childList: true });

  // answer buttons come in one after another
  const ch = $('qch');
  new MutationObserver(() => { if (ch.children.length) replay(ch, 'in'); }).observe(ch, { childList: true });

  // feedback: slide up, a small buzz when wrong
  const fb = $('qfb');
  let fbSeen = '';
  new MutationObserver(() => {
    fb.classList.toggle('none', !fb.textContent.trim() && !fb.querySelector('svg,table,.ctab'));
    const sig = fb.innerHTML;
    if (!sig || sig === fbSeen) return;
    fbSeen = sig;
    replay(fb, 'in');
    if (fb.classList.contains('bad')) { buzz(40); replay(qq, 'nope'); chime('no'); }
    else if (fb.classList.contains('good')) { replay(qq, 'yes'); chime('ok'); }
  }).observe(fb, { attributes: true, attributeFilter: ['class'], childList: true });

  // the answer sheet hugs its content and glides to the new height
  const qf = document.querySelector('.qf'), wrap = qf && qf.firstElementChild;
  if (wrap && window.ResizeObserver) new ResizeObserver(() => { qf.style.height = wrap.offsetHeight + 'px'; }).observe(wrap);

  // today: a ring that fills toward the daily goal
  const st = $('stat'), tdy = $('tdy');
  if (st && tdy) {
    const R = 17, C = 2 * Math.PI * R;
    tdy.insertAdjacentHTML('beforebegin', '<svg class="tring" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="' + R + '" class="rb"/><circle cx="20" cy="20" r="' + R + '" class="rf" style="stroke-dasharray:' + C + ';stroke-dashoffset:' + C + '"/></svg>');
    const rf = st.querySelector('.tring .rf');
    const upd = () => { const n = parseInt(tdy.textContent, 10) || 0; rf.style.strokeDashoffset = C * (1 - Math.min(1, n / GOAL())); st.classList.toggle('full', n >= GOAL()); };
    new MutationObserver(upd).observe(tdy, { childList: true, characterData: true, subtree: true }); upd();
  }

  // a light tick under the finger on answer buttons (Android)
  document.addEventListener('pointerdown', e => { if (e.target.closest('.ch button:not(:disabled),.pvb,.yo')) buzz(6); }, { passive: true });

  // swipe from the left edge to go back; drag a sheet down to close it
  let drag = null;
  // ---------- gestures: every layer can be swiped away, lessons can be swiped through ----------
  const openSheet = () => [...document.querySelectorAll('.ov:not(.ghost)')].find(o => !o.hidden);
  const openPanel = () => { const l = [...document.querySelectorAll('.ls:not(.ghost)')].filter(o => !o.hidden); return l.find(o => o.id === 'ref') || l[0]; };
  const haptic = () => { if (S.snd === false) return; try { navigator.vibrate && navigator.vibrate(8); } catch (e) {} };
  const TEACH = ['teach', 'mixh', 'ctx', 'vctx', 'xteach', 'plg'];
  const qEntry = () => Q && Q.list && Q.list[Q.k];
  // the lesson is waiting for "next": one button, no choices and no box to type in
  const nextMode = () => !$('qzs').hidden && Q && !Q.end && $('qch').hidden && $('qans').hidden && !$('qform').hidden &&
    !['hf', 'yw', 'ys'].includes(qEntry().t) && !(qEntry().t === 'yk' && !(Q.yk && Q.yk.checked)) && !(qEntry().t === 'dlg' && !(Q.dg && Q.dg.done));
  const canBack = () => Q && Q.k > 0 && TEACH.includes(qEntry().t) && TEACH.includes(Q.list[Q.k - 1].t) && Q.list[Q.k - 1].t !== 'plg';
  const noSwipe = t => t.closest('input,textarea,select,.chat,.wpop,.calg,.fcc');
  const reset = (...els) => els.forEach(el => { if (el) el.style.transition = el.style.transform = el.style.opacity = el.style.boxShadow = ''; });
  document.addEventListener('touchstart', e => {
    drag = null; if (e.touches.length > 1) return;
    const p = e.touches[0], sh = openSheet(), pan = openPanel(), x = p.clientX, y = p.clientY;
    if ($('wpop') && !$('wpop').hidden) return;
    if (sh) {
      const card = sh.querySelector('.card'), r = card.getBoundingClientRect();
      if (y > r.top && (y < r.top + 56 || card.scrollTop <= 0)) drag = { kind: 'sheet', el: card, y0: y, x0: x, d: 0 };
    } else if (pan) {
      if (x < 24) drag = { kind: 'pedge', el: pan, x0: x, y0: y, d: 0 };
      else if (!noSwipe(e.target)) drag = { kind: 'pan', el: pan, x0: x, y0: y, d: 0, top: pan.scrollTop <= 0, tabs: pan.id === 'ref' };
    } else if (x < 24 && $('home').hidden) {
      const scr = visScr(), h = $('home');
      if (scr) { drag = { kind: 'edge', el: scr, x0: x, y0: y, d: 0, peek: h }; h.classList.add('peek'); h.style.transition = 'none'; h.style.transform = 'translateX(-22%)'; }
      else drag = { kind: 'bedge', x0: x, y0: y, d: 0 };
    } else if (!$('qzs').hidden && Q && !Q.end && e.target.closest('.qband') && !noSwipe(e.target) && nextMode()) {
      drag = { kind: 'band', el: $('qq').querySelector('.tcard') || $('qq'), x0: x, y0: y, d: 0, axis: null };
    }
  }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!drag) return; const p = e.touches[0], dx = p.clientX - drag.x0, dy = p.clientY - drag.y0;
    // decide the direction once, then stick to it
    if (!drag.axis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) drag.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    const el = drag.el;
    if (drag.kind === 'sheet') { drag.d = Math.max(0, dy); if (drag.axis === 'x') { reset(el); drag = null; return; } el.style.transition = 'none'; el.style.transform = 'translateY(' + drag.d + 'px)'; return; }
    if (drag.kind === 'pedge' || drag.kind === 'bedge') { drag.d = Math.max(0, dx); if (el) { el.style.transition = 'none'; el.style.transform = 'translateX(' + drag.d * .9 + 'px)'; el.style.boxShadow = '-12px 0 30px rgb(0 0 0/.12)'; } return; }
    if (drag.kind === 'pan') {
      if (drag.axis === 'y' && drag.top && dy > 0) { drag.mode = 'down'; drag.d = dy; el.style.transition = 'none'; el.style.transform = 'translateY(' + dy * .9 + 'px)'; }
      else if (drag.axis === 'x' && drag.tabs) { drag.mode = 'tab'; drag.d = dx; const c = $('refc'); c.style.transition = 'none'; c.style.transform = 'translateX(' + dx * .5 + 'px)'; c.style.opacity = String(1 - Math.min(.5, Math.abs(dx) / 400)); }
      else if (drag.axis) { if (drag.mode === 'down') reset(el); drag = null; }
      return;
    }
    if (drag.kind === 'band') {
      if (drag.axis === 'y') { reset(el); drag = null; return; }
      if (drag.axis !== 'x') return;
      const back = dx > 0, ok = back ? canBack() : true;
      drag.d = ok ? dx : dx * .25;
      el.style.transition = 'none'; el.style.transform = 'translateX(' + drag.d + 'px) rotate(' + drag.d / 70 + 'deg)';
      return;
    }
    if (drag.kind === 'edge') { drag.d = Math.max(0, dx); el.style.transition = 'none'; el.style.transform = 'translateX(' + drag.d * .9 + 'px)'; el.style.boxShadow = '-12px 0 30px rgb(0 0 0/.12)'; drag.peek.style.transform = 'translateX(' + (-22 * (1 - Math.min(1, drag.d * .9 / innerWidth))) + '%)'; }
  }, { passive: true });
  const ease = 'transform .32s cubic-bezier(.2,.8,.2,1), opacity .25s';
  // slide out, then let the page close the layer from where the finger left it
  const away = (el, to, after) => { el.style.transition = ease; el.style.transform = to; setTimeout(() => { el.style.transition = 'none'; el.style.transform = getComputedStyle(el).transform; after(); reset(el); }, 260); };
  document.addEventListener('touchend', () => {
    if (!drag) return; const g = drag; drag = null; const { el, d, kind } = g;
    if (kind === 'band') {
      if (d < -70) { haptic(); el.style.transition = ease; el.style.transform = 'translateX(-120%) rotate(-6deg)'; el.style.opacity = '0'; setTimeout(() => $('qform').requestSubmit(), 150); }
      else if (d > 70 && canBack()) { haptic(); el.style.transition = ease; el.style.transform = 'translateX(120%) rotate(6deg)'; el.style.opacity = '0'; setTimeout(() => { Q.k--; qItem(); }, 150); }
      else { el.style.transition = 'transform .45s var(--sp-soft)'; el.style.transform = ''; setTimeout(() => reset(el), 460); }
      return;
    }
    if (kind === 'bedge') { if (d > 90 && window.__back) { haptic(); window.__back(); } return; }
    if (kind === 'pan') {
      if (g.mode === 'down') { if (d > 110) { haptic(); away(el, 'translateY(100%)', () => window.__back && window.__back()); } else { el.style.transition = ease; el.style.transform = ''; setTimeout(() => reset(el), 340); } }
      if (g.mode === 'tab') { const c = $('refc'); if (Math.abs(d) > 70 && typeof refOpen === 'function') { haptic(); const nt = refTab === 'g' ? 'p' : 'g'; if ((d < 0 && refTab === 'g') || (d > 0 && refTab === 'p')) { reset(c); refOpen(nt); replay(c, d < 0 ? 'slin' : 'slinr'); } else { c.style.transition = ease; c.style.transform = ''; c.style.opacity = ''; setTimeout(() => reset(c), 340); } } else { c.style.transition = ease; c.style.transform = ''; c.style.opacity = ''; setTimeout(() => reset(c), 340); } }
      return;
    }
    if (kind === 'pedge') { if (d > 90) { haptic(); away(el, 'translateX(100%)', () => window.__back && window.__back()); } else { el.style.transition = ease; el.style.transform = ''; setTimeout(() => reset(el), 340); } return; }
    if (kind === 'sheet') { if (d > 90) { haptic(); away(el, 'translateY(110%)', () => window.__back && window.__back()); } else { el.style.transition = ease; el.style.transform = ''; setTimeout(() => reset(el), 340); } return; }
    // screen edge: the page underneath follows the finger
    const pk = $('home');
    el.style.transition = ease; pk.style.transition = ease;
    if (d > 110) {
      haptic(); el.style.transform = 'translateX(100%)'; pk.style.transform = 'translateX(0)';
      setTimeout(() => { el.style.transition = 'none'; el.style.transform = getComputedStyle(el).transform; if (window.__back) window.__back(); reset(el); setTimeout(() => { if (pk.classList.contains('peek')) { pk.classList.remove('peek'); reset(pk); } }, 0); }, 300);
    } else {
      el.style.transform = ''; pk.style.transform = 'translateX(-22%)';
      setTimeout(() => { reset(el); pk.classList.remove('peek'); reset(pk); }, 340);
    }
  }, { passive: true });
  document.addEventListener('touchcancel', () => { if (drag && drag.el) reset(drag.el); if (drag && drag.peek) { drag.peek.classList.remove('peek'); reset(drag.peek); } drag = null; }, { passive: true });
  // Escape closes the top layer on a keyboard
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if ($('wpop') && !$('wpop').hidden) { $('wpop').hidden = true; return; }
    if (window.__back) window.__back();
  });

  // intro leaves once the app is drawn
  const intro = $('intro');
  if (intro) { const out = () => { intro.classList.add('out'); const m = $('map'); replay(m, 'in'); setTimeout(() => m.classList.remove('in'), 1000); setTimeout(() => intro.remove(), 700); }; calm ? intro.remove() : setTimeout(out, 450); }

  // keep a filled blank or the last word together with the punctuation after it
  const glue = root => {
    root.querySelectorAll('u').forEach(u => {
      if (u.parentElement && u.parentElement.classList.contains('nw')) return;
      const n = u.nextSibling;
      if (n && n.nodeType === 3 && /^[.,!?:;]/.test(n.data)) {
        const sp = document.createElement('span'); sp.className = 'nw'; u.replaceWith(sp); sp.appendChild(u);
        sp.appendChild(document.createTextNode(n.data[0])); n.data = n.data.slice(1);
      }
    });
  };
  new MutationObserver(() => glue(qq)).observe(qq, { childList: true, subtree: true });

  // home path: lessons fade in from the top
  const map = $('map');
  // (the path only animates once, when the app opens)

  // finish: a ring that fills and a number that counts up
  window.finishFx = (pct, right, n) => {
    const r = 52, c = 2 * Math.PI * r, win = pct >= 80;
    qq.innerHTML = '<div class="fin' + (win ? ' win' : '') + '"><svg viewBox="0 0 128 128" aria-hidden="true"><circle cx="64" cy="64" r="' + r + '" class="rb"/><circle cx="64" cy="64" r="' + r + '" class="rf" style="stroke-dasharray:' + c + ';stroke-dashoffset:' + c + '"/></svg><b id="finp">0%</b>' +
      '</div>';
    const rf = qq.querySelector('.rf'), out = $('finp');
    requestAnimationFrame(() => requestAnimationFrame(() => { rf.style.strokeDashoffset = c * (1 - pct / 100); }));
    if (calm) { out.textContent = pct + '%'; return; }
    const t0 = performance.now(), step = now => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3); out.textContent = Math.round(pct * e) + '%'; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    if (win) { buzz([20, 60, 20]); setTimeout(() => chime('win'), 500); }
  };
})();
