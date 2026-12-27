/*
 * Browny – đọc bộ đề thi thử từ file Excel của người dùng, ngay trên máy của họ.
 * Không có nội dung đề nào nằm trong mã nguồn này: file được mở trong trình duyệt và lưu vào IndexedDB của máy đó.
 *
 * Cấu trúc file hỗ trợ:
 *   - sheet "answerkey": dòng đầu "Đề 1, Đề 2…", các dòng sau là số câu 1–140 và chữ A–D
 *   - sheet "de 1", "de 2"…: câu 51–140 trong các text box, bài đọc là ảnh nằm cạnh text box câu hỏi
 *
 * BrownyExam.parse(ArrayBuffer) → [{ id, name, key[140], questions{n:{text,options[4]}}, passages[{from,to,images[Blob]}] }]
 */
(function () {
  /* ---------- Minimal zip reader ---------- */
  async function unzip(buf) {
    const dv = new DataView(buf), u8 = new Uint8Array(buf), dec = new TextDecoder();
    let e = buf.byteLength - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) throw new Error('Đây không phải file Excel (.xlsx)');
    const count = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true);
    const files = {};
    for (let i = 0; i < count; i++) {
      const method = dv.getUint16(p + 10, true), size = dv.getUint32(p + 20, true);
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
      files[dec.decode(u8.subarray(p + 46, p + 46 + nl))] = { method, size, off };
      p += 46 + nl + xl + cl;
    }
    const bytes = async name => {
      const f = files[name]; if (!f) return null;
      const start = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true);
      const raw = u8.subarray(start, start + f.size);
      if (f.method === 0) return raw;
      if (!window.DecompressionStream) throw new Error('Trình duyệt này cũ quá, cần iOS 16.4 trở lên');
      return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
    };
    const xml = async name => { const b = await bytes(name); return b && new DOMParser().parseFromString(dec.decode(b), 'application/xml'); };
    return { bytes, xml };
  }
  const all = (n, t) => [...n.getElementsByTagNameNS('*', t)];
  const rId = el => el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || el.getAttribute('r:id');
  const embed = el => el.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'embed') || el.getAttribute('r:embed');
  const resolve = (base, t) => { if (t[0] === '/') return t.slice(1); const a = base.split('/').slice(0, -1); t.split('/').forEach(s => s === '..' ? a.pop() : s !== '.' && a.push(s)); return a.join('/'); };
  async function rels(zip, part) {
    const i = part.lastIndexOf('/'), d = await zip.xml(`${part.slice(0, i)}/_rels/${part.slice(i + 1)}.rels`), out = {};
    if (d) all(d, 'Relationship').forEach(r => { if (r.getAttribute('TargetMode') !== 'External') out[r.getAttribute('Id')] = resolve(part, r.getAttribute('Target')); });
    return out;
  }

  /* ---------- Text box → questions ---------- */
  function parseBox(lines) {
    const qs = {}; let cur = null, headless = null;
    let last = 0;
    const start = n => { cur = { text: '', options: [] }; if (n) qs[n] = cur; else headless = cur; last = n; };
    for (let line of lines) {
      line = line.replace(/\u00a0/g, ' ').trim();
      if (!line || /^questions?$/i.test(line)) continue;
      let m = line.match(/^(?:questions?\s*)?(\d{2,3})\s*[.:]?\s*$/i) || line.match(/^(\d{2,3})\s*\.\s*(\S.*)$/);
      if (m && +m[1] >= 51 && +m[1] <= 140) { start(+m[1]); line = m[2] || ''; if (!line) continue; }
      // Typo in some files: "4." where "54." was meant, right after question 53 is complete.
      const short = line.match(/^(\d)\s*\.\s*$/);
      if (short && last && cur.options.length === 4 && +short[1] === (last + 1) % 10) { start(last + 1); continue; }
      line = line.replace(/^([A-D])\)/, '($1)'); // "A)" without its opening bracket
      if (!cur) { if (/^(đề|de)\s*\d/i.test(line)) continue; start(0); }
      const parts = line.split(/(?=\([A-D]\))/);
      parts.forEach(s => {
        const o = s.match(/^\(([A-D])\)\s*(.*)$/);
        if (o) cur.options['ABCD'.indexOf(o[1])] = o[2].trim();
        else if (cur.options.length) { const k = cur.options.length - 1; cur.options[k] = `${cur.options[k] || ''} ${s}`.trim(); }
        else cur.text = `${cur.text} ${s}`.trim();
      });
    }
    // The first question of a box may have lost its number: it is the one before the next number.
    if (headless && headless.options.length) { const first = Math.min(...Object.keys(qs).map(Number)); if (isFinite(first) && first > 51) qs[first - 1] = headless; }
    return qs;
  }
  const score = q => (q.text ? 1 : 0) + q.options.filter(Boolean).length * 2 + Math.min(q.text.length, 900) / 1000;

  async function parseSheet(zip, sheetPath) {
    const sr = await rels(zip, sheetPath), dPath = Object.values(sr).find(t => /drawings\/drawing/.test(t));
    if (!dPath) return null;
    const doc = await zip.xml(dPath), dr = await rels(zip, dPath);
    const boxes = [], pics = [];
    [...doc.documentElement.children].forEach(a => {
      const from = all(a, 'from')[0], ext = all(a, 'ext').find(x => x.getAttribute('cx'));
      if (!from) return;
      const col = +all(from, 'col')[0].textContent, row = +all(from, 'row')[0].textContent;
      const blip = all(a, 'blip')[0];
      if (blip) { pics.push({ col, row, h: ext ? +ext.getAttribute('cy') : 0, path: dr[embed(blip)] }); return; }
      const lines = all(a, 'p').map(p => [...all(p, 'r'), ...all(p, 'br')].length ? [...p.childNodes].map(n => n.localName === 'r' ? all(n, 't').map(t => t.textContent).join('') : n.localName === 'br' ? '\n' : '').join('') : '');
      if (lines.some(Boolean)) boxes.push({ col, row, qs: parseBox(lines.join('\n').split('\n')) });
    });
    const questions = {};
    boxes.forEach(b => Object.entries(b.qs).forEach(([n, q]) => { if (!questions[n] || score(q) > score(questions[n])) questions[n] = q; }));

    // Each passage: big pictures on (about) the same rows; its questions sit in the text boxes beside it.
    const groups = [];
    pics.filter(p => p.h > 1500000).sort((a, b) => a.row - b.row || a.col - b.col).forEach(p => {
      const g = groups.find(g => Math.abs(g.row - p.row) < 14); g ? g.pics.push(p) : groups.push({ row: p.row, pics: [p] });
    });
    const passages = [];
    for (const g of groups) {
      const near = boxes.filter(b => Math.abs(b.row - g.row) < 14).flatMap(b => Object.keys(b.qs).map(Number)).filter(n => n >= 91);
      if (!near.length) continue;
      const titles = pics.filter(p => p.h <= 1500000 && p.row <= g.row + 1 && g.row - p.row < 9);
      const images = [];
      for (const p of [...titles, ...g.pics]) { const b = await zip.bytes(p.path); if (b) images.push(new Blob([b], { type: 'image/png' })); }
      passages.push({ from: Math.min(...near), to: Math.max(...near), images });
    }
    passages.sort((a, b) => a.from - b.from);
    passages.forEach((p, i) => { p.to = i < passages.length - 1 ? passages[i + 1].from - 1 : 140; });
    return { questions, passages };
  }

  async function parse(buf) {
    const zip = await unzip(buf);
    const wb = await zip.xml('xl/workbook.xml'); if (!wb) throw new Error('Không đọc được file Excel này');
    const wr = await rels(zip, 'xl/workbook.xml');
    const sheets = all(wb, 'sheet').map(s => ({ name: s.getAttribute('name'), path: wr[rId(s)] }));
    const ss = await zip.xml('xl/sharedStrings.xml'), strings = ss ? all(ss, 'si').map(si => all(si, 't').map(t => t.textContent).join('')) : [];
    const ks = sheets.find(s => /answer|đáp án|dap an/i.test(s.name)); if (!ks) throw new Error('Không thấy sheet đáp án (answerkey) trong file');
    const cells = {};
    all(await zip.xml(ks.path), 'c').forEach(c => {
      const v = all(c, 'v')[0] || all(c, 't')[0]; if (!v) return;
      const [, col, row] = c.getAttribute('r').match(/([A-Z]+)(\d+)/);
      (cells[row] = cells[row] || {})[col] = (c.getAttribute('t') === 's' ? strings[+v.textContent] : v.textContent).trim();
    });
    const rows = Object.values(cells), head = rows.find(r => Object.values(r).some(v => /^(đề|de)\s*\d/i.test(v)));
    if (!head) throw new Error('Không thấy cột "Đề 1, Đề 2…" trong sheet đáp án');
    const tests = [];
    for (const [col, label] of Object.entries(head)) {
      const no = (label.match(/^(?:đề|de)\s*(\d+)/i) || [])[1]; if (!no) continue;
      const key = Array(140).fill('');
      rows.forEach(r => { const n = Object.entries(r).filter(([c]) => c !== col).map(([, v]) => v).find(v => /^\d+(\.0)?$/.test(v)); if (n && +n >= 1 && +n <= 140 && /^[A-D]$/i.test(r[col] || '')) key[+n - 1] = r[col].toUpperCase(); });
      if (key.filter(Boolean).length < 100) continue; // a missing test has an empty column
      const sh = sheets.find(s => new RegExp(`^(đề|de)\\s*${no}$`, 'i').test(s.name.trim()));
      const body = sh ? await parseSheet(zip, sh.path) : null;
      tests.push({ id: `de${no}`, no: +no, name: `Đề ${no}`, key, questions: {}, passages: [], ...body });
    }
    if (!tests.length) throw new Error('Không tìm thấy đề nào có đáp án trong file');
    return tests;
  }

  /* ---------- IndexedDB (this device only) ---------- */
  const open = () => new Promise((ok, no) => { const r = indexedDB.open('browny-exams', 1); r.onupgradeneeded = () => r.result.createObjectStore('tests', { keyPath: 'id' }); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const run = async (mode, fn) => { const db = await open(); return new Promise((ok, no) => { const tx = db.transaction('tests', mode), rq = fn(tx.objectStore('tests')); tx.oncomplete = () => { db.close(); ok(rq && rq.result); }; tx.onerror = tx.onabort = () => { db.close(); no(tx.error); }; }); };
  window.BrownyExam = {
    parse,
    save: tests => run('readwrite', s => { tests.forEach(t => s.put(t)); }),
    list: () => run('readonly', s => s.getAll()),
    clear: () => run('readwrite', s => s.clear()),
  };
})();
