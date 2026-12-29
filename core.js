/*
 * Browny – phần lõi dùng chung cho mọi trang. Nạp trước sound.js và rewards.js.
 *   Browny.load / store      đọc, ghi localStorage an toàn (dữ liệu hỏng thì dùng mặc định)
 *   Browny.day / dayStart    ngày theo giờ của máy (không dùng UTC)
 *   Browny.range / addScore / estimate   một bảng quy đổi điểm duy nhất và điểm ITP từ kết quả thật
 *   Browny.clock             đồng hồ thi: tự dừng khi thoát ra hoặc khi máy khoá màn hình
 *   Browny.miss              sổ lỗi sai chung, ôn lại cách ngày
 *   Browny.vocab             số thẻ từ vựng cần học hôm nay
 *   Browny.backup / restore  sao lưu ra file và khôi phục
 *   Browny.busy              đang làm bài thì hoãn cập nhật app
 */
(function () {
  const DAY = 86400000;
  const pad = n => String(n).padStart(2, '0');
  const day = (t = Date.now()) => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  // Local midnight, n days from today.
  const dayStart = (n = 0) => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n).getTime(); };

  const kindOf = v => Array.isArray(v) ? 'array' : v === null ? 'null' : typeof v;
  function load(key, defaults) {
    const out = JSON.parse(JSON.stringify(defaults));
    try {
      const o = JSON.parse(localStorage.getItem(key) || 'null');
      if (kindOf(o) !== 'object') return out;
      for (const k in o) if (!(k in defaults) || defaults[k] === null || kindOf(o[k]) === kindOf(defaults[k])) out[k] = o[k];
    } catch (e) {}
    return out;
  }
  let warned = false;
  function store(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { if (!warned) { warned = true; alert('Máy sắp hết chỗ nên Browny chưa lưu được bài. Hãy xoá bớt ảnh hoặc ứng dụng rồi mở lại.'); } }
  }

  /* ---------- Score conversion (ranges printed in the ETS Level 1 practice book) ---------- */
  const ROWS = [48, 45, 42, 39, 36, 33, 30, 27, 24, 21, 18, 15, 12, 9, 0];
  const S2 = [[63, 68], [59, 61], [56, 58], [53, 55], [50, 52], [48, 49], [45, 47], [42, 44], [38, 40], [32, 36], [31, 31]];
  const SCALE = {
    L: [[64, 68], [59, 62], [56, 58], [54, 56], [52, 54], [51, 52], [49, 50], [48, 49], [46, 47], [45, 46], [43, 44], [40, 42], [36, 39], [32, 33], [31, 31]],
    S: [S2[0], S2[0], S2[0], S2[0], ...S2],
    R: [[65, 67], [62, 64], [59, 61], [57, 58], [55, 56], [53, 54], [51, 52], [49, 50], [47, 48], [44, 46], [41, 43], [37, 40], [31, 35], [31, 31], [31, 31]],
  };
  const FULL = { L: 50, S: 40, R: 50 };
  const range = (k, correct, total = FULL[k]) => { const n = Math.round(correct / total * FULL[k]); return SCALE[k][ROWS.findIndex(m => n >= m)]; };
  const show = ([a, b]) => a === b ? `${a}` : `${a}–${b}`;

  const SKEY = 'browny-scores-v1';
  const scores = () => load(SKEY, { L: [], S: [], R: [] });
  function addScore(k, correct, total, src, at = Date.now()) {
    const s = scores(); at = +new Date(at);
    if (s[k].some(x => x.at === at)) return;
    s[k].push({ c: correct, n: total, src, at }); s[k].sort((a, b) => a.at - b.at); s[k] = s[k].slice(-30); store(SKEY, s);
  }
  // The latest full-length result of each section; a total only when all three exist.
  function estimate() {
    // Results saved by older versions count too.
    const lis = load('browny-listening-v1', { results: {} }).results, ets = load('browny-reading-v1', { ets: {} }).ets;
    Object.values(lis).forEach(x => x && x.at && addScore('L', x.correct, 50, 'Bài nghe', x.at));
    Object.values(ets).forEach(x => x && x.result && x.result.at && addScore('R', x.result.correct, 50, 'Đề ETS', x.result.at));
    const s = scores(), parts = {};
    for (const k of ['L', 'S', 'R']) { const x = s[k][s[k].length - 1]; parts[k] = x ? { ...x, range: range(k, x.c, x.n) } : null; }
    const all = Object.values(parts);
    const total = all.every(Boolean) ? [0, 1].map(i => Math.round(all.reduce((a, p) => a + p.range[i], 0) * 10 / 3)) : null;
    return { parts, total };
  }

  /* ---------- Exam clock ---------- */
  // Counts only time spent on screen: a locked phone or a closed app pauses it, so a phone call cannot cost a test.
  function clock({ left, tick, end, save }) {
    let last = Date.now(), saved = last, on = true;
    const stop = () => { if (!on) return; on = false; clearInterval(id); if (save) save(left); };
    const id = setInterval(() => {
      const now = Date.now(); left -= Math.min(now - last, 1500); last = now;
      if (left <= 0) { left = 0; stop(); end(); return; }
      tick(left);
      if (save && now - saved > 4000) { saved = now; save(left); }
    }, 500);
    tick(left);
    return { stop, left: () => left };
  }
  const fmt = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${pad(s % 60)}`; };

  /* ---------- Mistakes notebook (shared by every page) ---------- */
  // A wrong answer is due at once; it leaves after three correct reviews, 3 and 7 days apart.
  const MKEY = 'browny-mistakes-v1', GAP = [3, 7];
  const items = () => load(MKEY, { items: {} }).items;
  const miss = {
    all: () => Object.values(items()).filter(x => x && x.id).sort((a, b) => b.at - a.at),
    get: id => items()[id],
    due: () => miss.all().filter(x => x.due <= Date.now()),
    add(list) { const m = items(); [].concat(list).forEach(x => { m[x.id] = { ...x, step: 0, due: Date.now(), at: Date.now() }; }); store(MKEY, { items: m }); },
    // Returns 'gone' when the item has been learnt.
    review(id, ok) {
      const m = items(), x = m[id]; if (!x) return '';
      if (!ok) { x.step = 0; x.due = dayStart(1); }
      else if (x.due > Date.now()) return '';
      else if (x.step >= GAP.length) delete m[id];
      else { x.due = dayStart(GAP[x.step]); x.step++; }
      store(MKEY, { items: m }); return m[id] ? 'later' : 'gone';
    },
  };

  /* ---------- Vocabulary counters (used by the home page and the vocabulary page) ---------- */
  const NEW_PER_DAY = 10;
  function vocab() {
    const v = load('browny-vocab-v1', { cards: {}, day: '', newToday: 0, reviewed: 0 });
    const decks = (window.BROWNY_VOCAB || { DECKS: [] }).DECKS, mine = load('browny-reading-v1', { vocab: [] }).vocab.map(x => `mine:${x.word}`);
    const ids = [...decks.flatMap(d => d.cards.map(c => c.id)), ...mine], soon = dayStart(1);
    const due = ids.filter(id => v.cards[id] && v.cards[id].due < soon).length, fresh = ids.filter(id => !v.cards[id]).length;
    const used = v.day === day() ? v.newToday : 0;
    return { due, fresh: Math.max(0, Math.min(NEW_PER_DAY - used, fresh)), reviewed: v.day === day() ? v.reviewed : 0 };
  }

  /* ---------- Backup ---------- */
  const mineKey = k => /^browny-/.test(k);
  function snapshot() { const data = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (mineKey(k)) data[k] = localStorage.getItem(k); } return { type: 'browny-backup', v: 1, at: Date.now(), data }; }
  async function backup() {
    const name = `browny-${day()}.json`, file = new File([JSON.stringify(snapshot())], name, { type: 'application/json' });
    const done = () => { store('browny-backup-v1', { at: Date.now() }); return true; };
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'Sao lưu Browny' }); return done(); }
      catch (e) { if (e.name === 'AbortError') return false; }
    }
    const a = document.createElement('a'); a.href = URL.createObjectURL(file); a.download = name; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000); return done();
  }
  async function readBackup(file) {
    let o; try { o = JSON.parse(await file.text()); } catch (e) { throw new Error('File này không đọc được'); }
    if (!o || o.type !== 'browny-backup' || kindOf(o.data) !== 'object') throw new Error('Đây không phải file sao lưu của Browny');
    for (const k in o.data) { if (!mineKey(k) || typeof o.data[k] !== 'string') throw new Error('File sao lưu bị hỏng'); JSON.parse(o.data[k]); }
    let xp = 0, streak = 0; try { const r = JSON.parse(o.data['browny-rewards-v1']); xp = +r.xp || 0; streak = +r.streak || 0; } catch (e) {}
    return { at: o.at, xp, streak, apply() { Object.keys(snapshot().data).forEach(k => localStorage.removeItem(k)); for (const k in o.data) localStorage.setItem(k, o.data[k]); } };
  }

  /* ---------- Page safety ---------- */
  let isBusy = false, pendingReload = false;
  const reload = () => { if (isBusy) pendingReload = true; else location.reload(); };
  const busy = on => { isBusy = !!on; if (!isBusy && pendingReload) location.reload(); };
  // A page restored by swipe-back holds old data: open it fresh.
  addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
  try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {}); } catch (e) {}

  // A double tap must never submit, confirm or skip: the second tap on the same spot is dropped.
  let lastTap = { t: 0, x: 0, y: 0 };
  addEventListener('click', e => {
    if (!e.isTrusted || !e.target.closest) return;
    const b = e.target.closest('.btn, .go, .node, .skill, .task, #rate button, #back, #b, #quit'); if (!b) return;
    const now = Date.now(), again = now - lastTap.t < 550 && Math.abs(e.clientX - lastTap.x) < 40 && Math.abs(e.clientY - lastTap.y) < 40;
    if (again) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    lastTap = { t: now, x: e.clientX, y: e.clientY };
  }, true);

  /* ---------- Written Expression: underline the four parts ---------- */
  // A part is matched as whole words, in order A–D; if it could sit in several places it gets no underline.
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function marked(text, options) {
    const norm = x => x.toLowerCase().replace(/[’‘]/g, "'"), hay = norm(text), word = c => /[a-z0-9]/.test(c || '');
    const need = options.map(o => norm((o || '').trim().replace(/[.,;:]+$/, '')));
    const spots = need.map(o => { const r = []; for (let k = o ? hay.indexOf(o) : -1; k >= 0; k = hay.indexOf(o, k + 1)) if (!(word(hay[k - 1]) && word(o[0])) && !(word(hay[k + o.length]) && word(o[o.length - 1]))) r.push(k); return r; });
    const seen = [new Set(), new Set(), new Set(), new Set()];
    const walk = (i, min, acc) => { if (i === 4) { acc.forEach((k, x) => seen[x].add(k)); return; } spots[i].forEach(k => k >= min && walk(i + 1, k + need[i].length, [...acc, k])); };
    walk(0, 0, []);
    let out = '', p = 0;
    seen.forEach((set, i) => { if (set.size !== 1) return; const [k] = set, e = k + need[i].length; out += `${esc(text.slice(p, k))}<u>${esc(text.slice(k, e))}<sub>${'ABCD'[i]}</sub></u>`; p = e; });
    return out + esc(text.slice(p));
  }

  /* ---------- Bottom navigation on the landing screen of each page ---------- */
  // Landing screens carry a [data-sound] slot in their header; exercises do not, so the bar steps away there.
  const NAV = [
    ['index.html', 'home', 'Học', '<path d="M4 11l8-7 8 7v8a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z"/>'],
    ['index.html#mistakes', 'mistakes', 'Sổ lỗi sai', '<path d="M5 4h11l3 3v13H5z"/><path d="M9 10h6M9 14h6"/>'],
    ['mock.html', 'mock', 'Thi thử', '<circle cx="12" cy="13" r="7"/><path d="M12 9v4l2.5 2M9 3h6"/>'],
  ];
  function mountNav(tab) {
    const css = document.createElement('style');
    css.textContent = `body:has(.bn:not([hidden])){padding-bottom:calc(84px + env(safe-area-inset-bottom,0px))}.bn[hidden]{display:none}.bn{position:fixed;left:0;right:0;bottom:0;z-index:20;background:color-mix(in srgb,var(--bg) 90%,transparent);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-top:2px solid var(--line);padding:8px max(16px,env(safe-area-inset-right,0px)) calc(8px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}
.bn div{max-width:460px;margin:0 auto;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.bn a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px;border-radius:14px;font-size:12px;font-weight:800;color:var(--fg-soft);text-decoration:none;min-height:48px}
.bn a.on{color:var(--brown);background:var(--surface-2)}.bn svg{width:26px;height:26px}
@media(min-width:744px) and (min-height:600px){.bn div{max-width:720px}.bn a{flex-direction:row;gap:8px;font-size:15px}}`;
    document.head.append(css);
    const n = document.createElement('nav'); n.className = 'bn'; n.setAttribute('aria-label', 'Điều hướng');
    n.innerHTML = `<div>${NAV.map(([href, id, name, d]) => `<a href="${href}" ${id === tab ? 'class="on" aria-current="page"' : ''}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>${name}</a>`).join('')}</div>`;
    document.body.append(n);
    const sync = () => { const off = !document.querySelector('[data-sound]'); if (n.hidden !== off) n.hidden = off; };
    new MutationObserver(sync).observe(document.getElementById('app'), { childList: true, subtree: true }); sync();
  }

  window.Browny = { DAY, day, dayStart, load, store, range, show, addScore, scores, estimate, clock, fmt, miss, vocab, NEW_PER_DAY, backup, readBackup, lastBackup: () => load('browny-backup-v1', { at: 0 }).at, busy, reload, marked, mountNav, esc };
})();
