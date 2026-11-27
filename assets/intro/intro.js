// 課程講義「進場動畫」共用模組｜技能 D:\skills\course-intro-animation
// 來源：15W382《Skill × 多代理人協作》登入進場（2026-11-17），抽成可設定模組。
// 設定只改同資料夾的 intro.json（標題兩行、方塊六面字、影片檔、播放時機）。
// 流程：有影片 → 播影片＋金色兩行標題；影片 5 秒內沒開始播 → 改播 3D 方塊＋星空穿越＋現場合成史詩音樂。
// 每次進站都播：登入當下播；已登入再打開網站（新分頁、重新整理、從書籤進來）會先出現「進入課程」畫面，
// 按下去（瀏覽器規定要點一下才能出聲）就播動畫。站內「回首頁」不重播，避免一直被打斷。

const BASE = new URL('./', import.meta.url);
let CFG = null;
async function cfg() {
  if (CFG) return CFG;
  try { CFG = await (await fetch(new URL('intro.json', BASE), { credentials: 'same-origin', cache: 'no-cache' })).json(); }
  catch (_) { CFG = {}; }
  CFG.line1 = CFG.line1 || document.title;
  CFG.line2 = CFG.line2 || '';
  CFG.faces = (CFG.faces && CFG.faces.length === 6) ? CFG.faces : ['AI', 'TEAM', 'SKILL', 'AGENT', '24/7', 'GO'];
  CFG.replay = CFG.replay || 'every-visit';
  CFG.enterLabel = CFG.enterLabel || '進入課程';
  return CFG;
}
const esc = t => String(t || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const titleHtml = c => '<h1 class="gi-title"><span class="l1">' + esc(c.line1) + '</span>' + (c.line2 ? '<span class="l2">' + esc(c.line2) + '</span>' : '') + '</h1>';

const CSS = `
#gintro,#gvid,#gtap{position:fixed;inset:0;z-index:99999;overflow:hidden;display:grid;place-items:center;transition:opacity .8s}
#gintro{background:radial-gradient(ellipse at center,#0b1a3a 0%,#02040b 70%)}
#gintro canvas{position:absolute;inset:0;width:100%;height:100%}
#gintro .gi-stage{perspective:900px;position:relative;z-index:2;animation:gifade 4.6s linear forwards}
#gintro .gi-cube{width:220px;height:220px;position:relative;transform-style:preserve-3d;animation:gispin 4.6s cubic-bezier(.2,.75,.25,1) forwards}
#gintro .gi-cube b{position:absolute;inset:0;display:grid;place-items:center;font:900 44px/1 "Noto Sans TC",system-ui,sans-serif;color:#fff;letter-spacing:2px;border:3px solid #7fe0ff;background:linear-gradient(135deg,rgba(18,70,130,.92),rgba(150,45,15,.92));box-shadow:0 0 34px #4fd1ff inset,0 0 50px rgba(79,209,255,.85);text-shadow:0 0 14px #9fe6ff;backface-visibility:hidden}
#gintro .f0{transform:translateZ(110px)}#gintro .f1{transform:rotateY(180deg) translateZ(110px)}#gintro .f2{transform:rotateY(90deg) translateZ(110px)}
#gintro .f3{transform:rotateY(-90deg) translateZ(110px)}#gintro .f4{transform:rotateX(90deg) translateZ(110px)}#gintro .f5{transform:rotateX(-90deg) translateZ(110px)}
@keyframes gispin{0%{transform:scale(.12) rotateX(-40deg) rotateY(0)}72%{transform:scale(1.15) rotateX(15deg) rotateY(620deg)}82%{transform:scale(1.25) rotateX(-12deg) rotateY(735deg)}100%{transform:scale(10) rotateX(0) rotateY(720deg)}}
@keyframes gifade{0%,86%{opacity:1}100%{opacity:0}}
#gintro .gi-ring{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border:3px solid #ffb547;border-radius:50%;opacity:0;z-index:1;box-shadow:0 0 30px #ffb547}
#gintro.go .gi-ring{animation:giring 1.4s ease-out forwards}#gintro.go .gi-ring.r2{animation-delay:.18s;border-color:#4fd1ff;box-shadow:0 0 30px #4fd1ff}
@keyframes giring{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(95)}}
.gi-title{position:absolute;left:0;right:0;bottom:13vh;margin:0;padding:0 16px;text-align:center;opacity:0;z-index:3;font-family:"Noto Serif TC","Songti TC",serif;font-weight:900;text-wrap:balance;filter:drop-shadow(0 4px 18px rgba(0,0,0,.65)) drop-shadow(0 0 28px rgba(255,190,80,.45))}
.gi-title .l1,.gi-title .l2{display:block;background:linear-gradient(180deg,#fffaf0 0%,#ffe6a8 38%,#e7b25a 70%,#b9822f 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.gi-title .l1{font-size:clamp(38px,6.4vw,96px);line-height:1.15;letter-spacing:.06em}
.gi-title .l2{margin-top:.35em;font-size:clamp(20px,3vw,46px);line-height:1.3;letter-spacing:.12em}
.slam .gi-title{animation:gislam .75s cubic-bezier(.2,1.6,.4,1) forwards}
@keyframes gislam{0%{opacity:0;transform:scale(3.2);filter:blur(12px)}100%{opacity:1;transform:scale(1);filter:blur(0)}}
#gintro .gi-flash{position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;z-index:4}
#gintro.go .gi-flash{animation:giflash .6s ease-out}
@keyframes giflash{0%{opacity:.92}100%{opacity:0}}
#gintro.go{animation:gishake .5s linear}
@keyframes gishake{0%,100%{transform:none}20%{transform:translate(6px,-4px)}40%{transform:translate(-5px,5px)}60%{transform:translate(4px,3px)}80%{transform:translate(-3px,-2px)}}
.gi-skip{position:absolute;right:20px;bottom:20px;z-index:5;font:700 16px system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.35);border:1px solid rgba(255,255,255,.5);border-radius:999px;padding:8px 18px;cursor:pointer}
#gvid{background:#000}
#gvid video{width:100%;height:100%;object-fit:cover}
#gtap{background:radial-gradient(ellipse at 50% 40%,#13284f 0%,#050913 72%);cursor:pointer}
#gtap .gi-title{position:static;opacity:1;margin-bottom:6vh}
#gtap .gi-go{font:800 clamp(20px,2.4vw,30px)/1 "Noto Sans TC",system-ui,sans-serif;letter-spacing:.12em;color:#2a1a05;background:linear-gradient(180deg,#fff3cf,#e7b25a);border:0;border-radius:999px;padding:18px 48px;box-shadow:0 0 40px rgba(255,190,80,.55);cursor:pointer;animation:gipulse 1.8s ease-in-out infinite}
@keyframes gipulse{0%,100%{transform:scale(1);box-shadow:0 0 30px rgba(255,190,80,.45)}50%{transform:scale(1.05);box-shadow:0 0 60px rgba(255,190,80,.8)}}
#gtap .gi-in{display:grid;justify-items:center;padding:0 16px}
#gintro.out,#gvid.out,#gtap.out{opacity:0}
/* 收尾轉場：畫面漸亮 → 金色光幕鋪滿 → 金幕淡出露出首頁（全程不經過黑幕） */
.gi-gold{position:absolute;inset:0;z-index:6;pointer-events:none;opacity:0;background:radial-gradient(ellipse at 50% 46%,#fffaf0 0%,#ffe3a3 38%,#f2c46a 70%,#d99a3a 100%);transform:scale(.6);transition:opacity .75s ease-in,transform .9s cubic-bezier(.2,.7,.2,1)}
#gvid video,#gintro canvas{transition:filter .75s ease-in}
#gvid.gold video,#gintro.gold canvas{filter:brightness(1.9) saturate(1.25)}
#gvid.gold .gi-gold,#gintro.gold .gi-gold{opacity:1;transform:scale(1.15)}
#gvid.gold .gi-title,#gintro.gold .gi-title{transition:opacity .6s ease;opacity:0}
#gvid,#gintro{transition:opacity .8s ease-out}
@media (prefers-reduced-motion: reduce){#gtap .gi-go{animation:none}}
`;
function css() {
  if (document.getElementById('gi-css')) return;
  const s = document.createElement('style'); s.id = 'gi-css'; s.textContent = CSS; document.head.appendChild(s);
}

/* 瀏覽器規定：要在使用者點擊的當下建立 AudioContext 才能出聲 */
export function makeAC() {
  try { const A = window.AudioContext || window.webkitAudioContext; if (A) { const ac = new A(); ac.resume(); return ac; } } catch (_) {}
  return null;
}

/* 電影史詩合成音樂（Web Audio 現場合成，無外部音檔）：太鼓、銅管、合唱、弦樂頓音、鈸、低音；約 6 秒 */
function epic(ac) {
  const T = ac.currentTime + 0.06, SR = ac.sampleRate, M = ac.createGain(); M.gain.value = 0.36;
  const comp = ac.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 6;
  const lim = ac.createDynamicsCompressor(); lim.threshold.value = -2; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.1;
  M.connect(comp); comp.connect(lim); lim.connect(ac.destination);
  const len = SR * 3.2, ir = ac.createBuffer(2, len, SR);
  for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
  const rv = ac.createConvolver(); rv.buffer = ir; const rg = ac.createGain(); rg.gain.value = 0.45; rv.connect(rg); rg.connect(M);
  const out = (x, wet) => { x.connect(M); if (wet !== 0) x.connect(rv); };
  const nb = ac.createBuffer(1, SR * 3, SR), nd = nb.getChannelData(0);
  for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
  const hz = m => 440 * Math.pow(2, (m - 69) / 12);
  const env = (g, t, a, v, hold, rel) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + a); g.gain.setValueAtTime(v, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel); };
  const taiko = (t, v) => {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(30, t + 0.7);
    env(g, t, 0.008, v, 0, 1.5); o.connect(g); out(g); o.start(t); o.stop(t + 1.6);
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), h = ac.createGain();
    s.buffer = nb; f.type = 'lowpass'; f.frequency.value = 800; env(h, t, 0.004, v * 0.55, 0, 0.3);
    s.connect(f); f.connect(h); out(h); s.start(t); s.stop(t + 0.4);
  };
  const brass = (t, notes, dur, v) => notes.forEach(fq => [-8, 8].forEach(dt => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = fq; o.detune.value = dt; f.type = 'lowpass'; f.Q.value = 1.6;
    f.frequency.setValueAtTime(260, t); f.frequency.linearRampToValueAtTime(2800, t + 0.14); f.frequency.exponentialRampToValueAtTime(800, t + dur);
    env(g, t, 0.05, v, dur * 0.6, dur * 0.4); o.connect(f); f.connect(g); out(g); o.start(t); o.stop(t + dur + 0.1);
  }));
  const choir = (t, notes, dur, v) => notes.forEach(fq => [-12, 0, 12].forEach(dt => {
    const o = ac.createOscillator(), g = ac.createGain(), lfo = ac.createOscillator(), lg = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = fq; o.detune.value = dt;
    lfo.frequency.value = 5 + Math.random(); lg.gain.value = 6; lfo.connect(lg); lg.connect(o.detune);
    const f1 = ac.createBiquadFilter(), f2 = ac.createBiquadFilter(), mix = ac.createGain();
    f1.type = 'bandpass'; f1.frequency.value = 800; f1.Q.value = 6; f2.type = 'bandpass'; f2.frequency.value = 1150; f2.Q.value = 7;
    o.connect(f1); o.connect(f2); f1.connect(mix); f2.connect(mix); mix.connect(g);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + dur * 0.5); g.gain.setValueAtTime(v, t + dur * 0.8); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    out(g); o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  }));
  const pluck = (t, fq, v) => {
    const o = ac.createOscillator(), f = ac.createBiquadFilter(), g = ac.createGain();
    o.type = 'sawtooth'; o.frequency.value = fq; f.type = 'lowpass'; f.frequency.value = 1400;
    env(g, t, 0.01, v, 0.03, 0.09); o.connect(f); f.connect(g); out(g, 0); o.start(t); o.stop(t + 0.2);
  };
  const swell = (t, d, top, v) => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nb; s.loop = true; f.type = 'bandpass'; f.Q.value = 3;
    f.frequency.setValueAtTime(250, t); f.frequency.exponentialRampToValueAtTime(top, t + d);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d); g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.06);
    s.connect(f); f.connect(g); out(g); s.start(t); s.stop(t + d + 0.1);
  };
  const crash = (t, v) => {
    const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
    s.buffer = nb; f.type = 'highpass'; f.frequency.value = 4500; env(g, t, 0.005, v, 0, 2.4);
    s.connect(f); f.connect(g); out(g); s.start(t); s.stop(t + 2.6);
  };
  const drone = ac.createOscillator(), dg = ac.createGain();
  drone.type = 'triangle'; drone.frequency.value = hz(26);
  dg.gain.setValueAtTime(0.0001, T); dg.gain.exponentialRampToValueAtTime(0.35, T + 1.2); dg.gain.setValueAtTime(0.35, T + 3.5); dg.gain.exponentialRampToValueAtTime(0.0001, T + 3.62);
  drone.connect(dg); out(dg, 0); drone.start(T); drone.stop(T + 3.7);
  const B = 0.8, prog = [[38, 50, 53, 57, 62], [34, 46, 50, 53, 58], [41, 53, 57, 60, 65], [36, 48, 52, 55, 60]], bass = [38, 34, 41, 36];
  swell(T, 1.6, 3000, 0.08);
  prog.forEach((ch, i) => {
    const t = T + i * B;
    taiko(t, 0.95); taiko(t + B * 0.5, 0.45); taiko(t + B * 0.75, 0.35);
    brass(t, ch.map(hz), B * 0.85, 0.055);
    for (let k = 0; k < 8; k++) pluck(t + k * B / 8, hz(bass[i] + 12 + (k % 2 ? 7 : 0)), 0.09);
  });
  choir(T + 0.4, [62, 65, 69].map(hz), 3.0, 0.05);
  for (let i = 0; i < 14; i++) taiko(T + 3.2 + i * 0.03, 0.15 + i * 0.045);
  swell(T + 2.2, 1.4, 9000, 0.25);
  const H = T + 3.6;
  taiko(H, 1.0); taiko(H + 0.02, 0.8); crash(H, 0.35);
  brass(H, [26, 38, 45, 50, 54, 57, 62, 66].map(hz), 2.4, 0.06);
  choir(H, [62, 66, 69, 74].map(hz), 2.5, 0.07);
  const sub = ac.createOscillator(), sg = ac.createGain();
  sub.type = 'sine'; sub.frequency.value = hz(26); env(sg, H, 0.02, 0.6, 1.2, 1.2); sub.connect(sg); out(sg, 0); sub.start(H); sub.stop(H + 2.5);
  M.gain.setValueAtTime(0.36, H + 1.6); M.gain.linearRampToValueAtTime(0.0001, H + 2.7);
}

/* 3D 方塊＋星空穿越＋閃光震動（影片不可用時的備援，也可單獨使用） */
function cube(ac, c, reveal) {
  return new Promise(done => {
    css();
    const quick = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const o = document.createElement('div'); o.id = 'gintro';
    o.innerHTML = '<canvas></canvas><i class="gi-ring"></i><i class="gi-ring r2"></i><div class="gi-stage"><div class="gi-cube">' +
      c.faces.map((w, i) => '<b class="f' + i + '">' + esc(w) + '</b>').join('') + '</div></div>' + titleHtml(c) +
      '<div class="gi-flash"></div><i class="gi-gold"></i><button class="gi-skip" type="button">略過 ▶</button>';
    document.body.appendChild(o);
    const cv = o.querySelector('canvas'), cx = cv.getContext('2d'), dpr = devicePixelRatio || 1;
    const fit = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; };
    fit(); addEventListener('resize', fit);
    const st = Array.from({ length: 750 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random(), c: Math.random() < 0.8 ? '159,230,255' : '255,181,71' }));
    let alive = true; const t0 = performance.now(); let last = t0;
    const draw = now => {
      if (!alive) return;
      const el = (now - t0) / 1000, dt = Math.min(0.05, (now - last) / 1000); last = now;
      const sp = 0.12 + Math.min(1, el / 3.6) * 2.8, w = cv.width, h = cv.height, f = Math.min(w, h) * 0.6;
      cx.fillStyle = 'rgba(2,4,11,0.35)'; cx.fillRect(0, 0, w, h);
      for (const s of st) {
        const pz = s.z; s.z -= sp * dt;
        if (s.z <= 0.02) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; continue; }
        const X = w / 2 + s.x / s.z * f, Y = h / 2 + s.y / s.z * f, PX = w / 2 + s.x / pz * f, PY = h / 2 + s.y / pz * f;
        cx.strokeStyle = 'rgba(' + s.c + ',' + Math.min(1, (1 - s.z) * 1.4) + ')'; cx.lineWidth = Math.max(1, (1 - s.z) * 3 * dpr);
        cx.beginPath(); cx.moveTo(PX, PY); cx.lineTo(X, Y); cx.stroke();
      }
      requestAnimationFrame(draw);
    };
    requestAnimationFrame(draw);
    let fin = false;
    const end = () => {
      if (fin) return; fin = true;
      goldOut(o, reveal, () => { alive = false; removeEventListener('resize', fit); o.remove(); done(); });
      if (ac) setTimeout(() => { try { ac.close(); } catch (_) {} }, 2000);
    };
    o.querySelector('.gi-skip').onclick = () => { if (ac) try { ac.close(); } catch (_) {} end(); };
    if (ac) try { epic(ac); } catch (_) {}
    const k = quick ? 0.3 : 1;
    setTimeout(() => o.classList.add('slam'), 2900 * k);
    setTimeout(() => o.classList.add('go'), 3660 * k);
    setTimeout(end, 5900 * k);
  });
}

/* 進場影片＋金色兩行標題（影片最後 2.6 秒標題落下） */
function video(ac, c, reveal) {
  return new Promise(done => {
    css();
    const o = document.createElement('div'); o.id = 'gvid';
    o.innerHTML = '<video playsinline preload="auto"></video>' + titleHtml(c) + '<i class="gi-gold"></i><button class="gi-skip" type="button">略過 ▶</button>';
    document.body.appendChild(o);
    const v = o.querySelector('video'); let fin = false, started = false;
    const end = () => { if (fin) return; fin = true; v.pause(); goldOut(o, reveal, () => { o.remove(); done(); if (ac) try { ac.close(); } catch (_) {} }); };   // 停在最亮那一格，立刻開始金幕
    const fallback = () => { if (fin || started) return; fin = true; v.removeAttribute('src'); v.load(); o.remove(); cube(ac, c, reveal).then(done); };
    o.querySelector('.gi-skip').onclick = () => end();
    v.onended = end; v.onerror = fallback; v.onplaying = () => { started = true; };
    const cut = () => Math.min((v.duration || 99) - (c.videoEnd ? 0 : 0.9), c.videoEnd || 99);   // 在影片自己轉黑之前開始金幕：有設 videoEnd 用它，沒設就提早 0.9 秒
    v.ontimeupdate = () => { if (!v.duration) return; if (v.currentTime > cut() - 2.6) o.classList.add('slam'); if (v.currentTime >= cut()) end(); };
    const tick = () => { if (fin) return; if (v.duration && v.currentTime >= cut()) { end(); return; } requestAnimationFrame(tick); };   // 每一幀檢查停止點，停得準
    v.addEventListener('playing', () => requestAnimationFrame(tick), { once: true });
    v.src = new URL(c.video, BASE).href;
    v.play().catch(() => { v.muted = true; v.play().catch(fallback); });
    setTimeout(fallback, 5000);
    setTimeout(end, ((c.maxSeconds || 16) * 1000));
  });
}

/* 播進場動畫：ac 要在使用者點擊當下用 makeAC() 建立 */
/* 等首頁畫好（reveal 回傳的 Promise，最多等 1.5 秒）再繼續 */
/* 金幕轉場：立刻漸亮鋪滿金色（0.75 秒），同時在底下畫首頁；兩件都好了，金幕整層淡出露出首頁（0.8 秒） */
function goldOut(o, reveal, fin) {
  o.classList.add('gold');
  let n = 0; const both = () => { if (++n === 2) { o.classList.add('out'); setTimeout(fin, 850); } };
  setTimeout(both, 780);
  revealThen(reveal, both);
}

function revealThen(reveal, go) {
  let ok = false; const once = () => { if (!ok) { ok = true; go(); } };
  try { Promise.resolve(reveal && reveal()).then(once, once); } catch (_) { once(); }
  setTimeout(once, 1500);
}

export async function playIntro(ac, reveal) {
  const c = await cfg();
  if (c.replay === 'off') { if (ac) try { ac.close(); } catch (_) {} return; }
  return c.video ? video(ac, c, reveal) : cube(ac, c, reveal);
}

/* 已登入、重新進站時要不要重播：站內「回首頁」不重播；新分頁、重新整理、書籤、外部連結進來都重播 */
export async function shouldReplay() {
  const c = await cfg();
  if (c.replay === 'off' || c.replay === 'login-only') return false;
  let nav = '';
  try { nav = (performance.getEntriesByType('navigation')[0] || {}).type || ''; } catch (_) {}
  if (nav === 'reload') return true;
  if (nav === 'back_forward') return false;
  try { if (document.referrer && new URL(document.referrer).origin === location.origin) return false; } catch (_) {}
  return true;
}

/* 「進入課程」畫面：讓已登入的人點一下（取得出聲權限）再播動畫 */
export async function tapToEnter() {
  const c = await cfg(); css();
  return new Promise(res => {
    const o = document.createElement('div'); o.id = 'gtap';
    o.innerHTML = '<div class="gi-in">' + titleHtml(c) + '<button class="gi-go" type="button">▶ ' + esc(c.enterLabel) + '</button></div>';
    document.body.appendChild(o);
    const go = () => { const ac = makeAC(); o.classList.add('out'); setTimeout(() => o.remove(), 500); res(ac); };
    o.addEventListener('click', go, { once: true });
    addEventListener('keydown', function k(e) { if (e.key === 'Enter' || e.key === ' ') { removeEventListener('keydown', k); if (o.isConnected) o.click(); } });
  });
}

/* 一行呼叫：已登入重新進站 → 進入課程畫面 → 動畫 */
export async function replayIfNeeded(reveal) {
  if (!(await shouldReplay())) return;
  const ac = await tapToEnter();
  await playIntro(ac, reveal);
}
