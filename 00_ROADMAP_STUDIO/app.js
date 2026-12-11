/* THRE3RIC ROADMAP STUDIO — app.js (vanilla, no build) */
(() => {
'use strict';

// ════════════════════════════════════════ 상수
const KEY = 't3rs.data.v1', SNAP = 't3rs.snaps.v1';
const VIEWS = [
  { k: 'dashboard', l: '대시보드', ic: '◈' },
  { k: 'roadmap', l: '로드맵', ic: '⟿' },
  { k: 'bible', l: '기획 바이블', ic: '❖' },
  { k: 'heroes', l: '캐릭터', ic: '♞' },
  { k: 'pipeline', l: '제작 파이프라인', ic: '⛭' },
  { k: 'schedule', l: '일정 · 할 일', ic: '◷' },
  { k: 'prompts', l: '프롬프트', ic: '✦' },
  { k: 'decisions', l: '결정 · 아이디어', ic: '⚑' },
];
const STAGES = [
  { k: 'idea', l: '기획' }, { k: '2d', l: '2D' }, { k: 'tripo', l: 'Tripo' }, { k: 'rig', l: '리깅' },
  { k: 'blender', l: 'Blender' }, { k: 'motion', l: '모션' }, { k: 'fx', l: 'FX' }, { k: 'qa', l: '검증' }, { k: 'ingame', l: '인게임' },
];
const ROLES = ['수호자', '컨트롤러', '택티션', '블래스터', '어쌔신', '인챈터', '미정'];
const KINDS = { pre: '프리프로덕션', proto: '프로토타입', alpha: '알파 테스트', beta: '베타 테스트', launch: '공개 · 출시', live: '라이브 운영', other: '기타' };
const MSTAT = { todo: ['예정', ''], doing: ['진행 중', 'cy'], done: ['완료', 'good'], hold: ['보류', 'warn'] };
const KCOLS = [
  { k: 'backlog', l: '백로그', c: '#6E6A8C' }, { k: 'week', l: '이번 주', c: '#B48CFF' },
  { k: 'doing', l: '진행 중', c: '#5CE1FF' }, { k: 'done', l: '완료', c: '#5BE49B' },
];
const PRI = { high: '높음', mid: '보통', low: '낮음' };
const WD = ['일', '월', '화', '수', '목', '금', '토'];

// ════════════════════════════════════════ 유틸
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => JSON.parse(JSON.stringify(o));
const uid = (p = 'x') => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const pad = n => String(n).padStart(2, '0');
const todayStr = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const dn = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const ds = n => new Date(n * 864e5).toISOString().slice(0, 10);
const wdOf = s => new Date(dn(s) * 864e5).getUTCDay();
const fmtD = s => { if (!s) return ''; const [, m, d] = s.split('-'); return `${+m}/${+d}`; };
const fmtDL = s => { const [y, m, d] = s.split('-'); return `${y}.${m}.${d} (${WD[wdOf(s)]})`; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const debounce = (f, t) => { let h; return (...a) => { clearTimeout(h); h = setTimeout(() => f(...a), t); }; };

// ════════════════════════════════════════ 상태 & 저장
let S;
const P = () => S.projects[S.active];
const U = () => S.ui;

function hydrate(p) {
  const arr = ['milestones', 'docs', 'heroes', 'pipeline', 'daily', 'weekly', 'tasks', 'decisions', 'ideas', 'prompts'];
  arr.forEach(k => { if (!Array.isArray(p[k])) p[k] = []; });
  p.dailyLog ||= {}; p.pipeChecks ||= {};
  p.pipeline.forEach((s, i) => { if (!s.stage) s.stage = STAGES[i]?.k || ''; s.checklist ||= []; });
  p.heroes.forEach(h => { h.stages ||= {}; h.palette ||= []; });
  p.milestones.forEach(m => { m.checklist ||= []; });
  if (p.root === 'TRICKESS' && !p._kitMerged) { mergeKit(p, false); p._kitMerged = true; }
  mergePatches(p);
  return p;
}
// data/*.js 의 RS_SEED_PATCHES[프로젝트 id] 를 프로젝트마다 한 번만 "추가"로 합침 (기존 데이터는 지우거나 덮어쓰지 않음)
function mergePatches(p) {
  const list = window.RS_SEED_PATCHES?.[p.id] || [];
  p._patches ||= [];
  list.forEach(pt => {
    if (!pt?.id || p._patches.includes(pt.id)) return;
    const has = (arr, id) => arr.some(x => x.id === id);
    (pt.milestones || []).forEach(m0 => {
      const { after, ...m } = clone(m0); if (has(p.milestones, m.id)) return; m.checklist ||= [];
      const i = after ? p.milestones.findIndex(x => x.id === after) : -1;
      if (i >= 0) p.milestones.splice(i + 1, 0, m); else p.milestones.push(m);
    });
    Object.entries(pt.msAppend || {}).forEach(([id, a]) => {
      const m = p.milestones.find(x => x.id === id); if (!m) return;
      if (a.summary && !(a.marker && String(m.summary || '').includes(a.marker))) m.summary = (m.summary || '') + '\n' + a.summary;
      (a.checklist || []).forEach(t => { if (!m.checklist.some(c => c.t === t)) m.checklist.push({ t, d: false }); });
    });
    for (const k of ['docs', 'decisions', 'tasks', 'ideas', 'prompts']) (pt[k] || []).forEach(x => { if (!has(p[k], x.id)) p[k].push(clone(x)); });
    // update: { decisions: { q_d2: { status: 'done', ... } } } — 이미 있는 항목의 필드만 갱신 (결정 확정 등)
    Object.entries(pt.update || {}).forEach(([k, byId]) => Object.entries(byId || {}).forEach(([id, f]) => { const x = (p[k] || []).find(y => y.id === id); if (x) Object.assign(x, clone(f)); }));
    p._patches.push(pt.id);
  });
}
function mergeKit(p, report) {
  const kit = window.RS_KIT_PROMPTS || [];
  let add = 0, upd = 0;
  kit.forEach(k => {
    const cur = p.prompts.find(x => x.id === k.id);
    if (!cur) { p.prompts.push({ ...clone(k), kit: true, uses: 0 }); add++; }
    else if (cur.kit && !cur.edited && cur.body !== k.body) { Object.assign(cur, { body: k.body, title: k.title, updated: k.updated }); upd++; }
  });
  if (report) toast(`키트 동기화: 새 프롬프트 ${add}개 · 갱신 ${upd}개`, '✦');
}
function fresh() {
  const projects = {}, order = [];
  for (const id of ['trickess', 'pental']) {
    const seed = window.RS_SEEDS?.[id]; if (!seed) continue;
    projects[id] = hydrate(clone(seed)); order.push(id);
  }
  return { v: 1, active: order[0], theme: 'dark', projects, order, ui: {} };
}
function uiDefaults() {
  const u = S.ui ||= {};
  const d = { view: 'dashboard', doc: null, docEdit: false, docQ: '', pipeStep: null, pipeHero: null, schedTab: 'today', schedDate: todayStr(), pCat: 'all', pQ: '', kTag: 'all', gScale: 'month', heroRole: 'all', decFilter: 'all' };
  for (const k in d) if (u[k] === undefined) u[k] = d[k];
  u.schedDate = u.schedDate || todayStr();
}
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) { S = JSON.parse(raw); } } catch (e) { console.warn(e); }
  if (!S || !S.projects) S = fresh();
  Object.values(S.projects).forEach(hydrate);
  if (!S.projects[S.active]) S.active = S.order[0];
  uiDefaults();
  snapshot();
}
const persist = debounce(() => {
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('브라우저 저장 공간이 가득 찼어요 — JSON 파일로 저장해주세요', '⚠'); }
  writeFile().finally(() => setSave('ok'));
}, 350);
function save() { setSave('busy'); persist(); }
function snapshot() {
  try {
    const snaps = JSON.parse(localStorage.getItem(SNAP) || '[]');
    const t = todayStr();
    if (snaps[0]?.date === t) return;
    snaps.unshift({ date: t, at: new Date().toISOString(), data: JSON.stringify(S) });
    localStorage.setItem(SNAP, JSON.stringify(snaps.slice(0, 7)));
  } catch (e) { /* 용량 부족 시 스냅샷 생략 */ }
}

// ── 파일 연결 (File System Access API)
let fileH = null, filePerm = false;
const idb = (() => {
  const open = () => new Promise((res, rej) => { const r = indexedDB.open('t3rs', 1); r.onupgradeneeded = () => r.result.createObjectStore('kv'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('kv', mode); const q = fn(t.objectStore('kv')); t.oncomplete = () => res(q?.result); t.onerror = () => rej(t.error); }); };
  return { get: k => tx('readonly', s => s.get(k)), set: (k, v) => tx('readwrite', s => s.put(v, k)), del: k => tx('readwrite', s => s.delete(k)) };
})();
async function initFile() {
  try { fileH = await idb.get('file'); if (fileH) filePerm = (await fileH.queryPermission({ mode: 'readwrite' })) === 'granted'; } catch (e) { fileH = null; }
  renderSide();
}
async function writeFile() {
  if (!fileH || !filePerm) return;
  try { const w = await fileH.createWritable(); await w.write(JSON.stringify(S, null, 1)); await w.close(); S._fileSavedAt = Date.now(); }
  catch (e) { filePerm = false; renderSide(); }
}
async function linkFile() {
  if (!window.showSaveFilePicker) return downloadJSON();
  try {
    fileH = await showSaveFilePicker({ suggestedName: 'roadmap_studio_data.json', types: [{ description: 'Roadmap Studio JSON', accept: { 'application/json': ['.json'] } }] });
    filePerm = true; await idb.set('file', fileH); await writeFile(); toast('파일 연결 완료 — 이제 변경할 때마다 자동 저장돼요', '💾'); renderSide();
  } catch (e) { /* 취소 */ }
}
async function reconnectFile() {
  if (!fileH) return linkFile();
  try { filePerm = (await fileH.requestPermission({ mode: 'readwrite' })) === 'granted'; if (filePerm) { await writeFile(); toast('파일 다시 연결됨', '💾'); } } catch (e) { }
  renderSide();
}
async function openFile() {
  try {
    let text, handle = null;
    if (window.showOpenFilePicker) {
      [handle] = await showOpenFilePicker({ types: [{ description: 'JSON', accept: { 'application/json': ['.json'] } }] });
      text = await (await handle.getFile()).text();
    } else {
      text = await pickFileText('.json');
    }
    const data = JSON.parse(text);
    if (!data.projects) throw new Error('형식이 맞지 않아요');
    if (!confirm('이 파일의 내용으로 현재 데이터를 바꿀까요? (현재 상태는 오늘 스냅샷으로 남아 있어요)')) return;
    S = data; Object.values(S.projects).forEach(hydrate); uiDefaults();
    if (handle) { fileH = handle; filePerm = (await handle.requestPermission({ mode: 'readwrite' })) === 'granted'; await idb.set('file', handle); }
    save(); renderAll(); toast('불러오기 완료', '📂');
  } catch (e) { if (e.name !== 'AbortError') toast('불러오기 실패: ' + e.message, '⚠'); }
}
function pickFileText(accept) {
  return new Promise((res, rej) => { const i = document.createElement('input'); i.type = 'file'; i.accept = accept; i.onchange = () => i.files[0] ? i.files[0].text().then(res) : rej(new Error('취소')); i.click(); });
}
function download(name, text, type = 'application/json') {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function downloadJSON() { download(`roadmap_studio_${todayStr()}.json`, JSON.stringify(S, null, 1)); toast('JSON 백업 파일을 내려받았어요', '⬇'); }

// ════════════════════════════════════════ 마크다운
function inline(s) {
  const codes = [];
  s = esc(s).replace(/`([^`]+)`/g, (_, c) => { codes.push(c); return `\u0000${codes.length - 1}\u0000`; });
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/(^|[^&\w])#([0-9A-Fa-f]{6})\b/g, '$1<span class="hex" data-a="copyhex" data-hex="#$2"><i style="background:#$2"></i>#$2</span>')
    .replace(/⚑/g, '<span class="pill warn" style="padding:0 6px">⚑ 확정 필요</span>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => `<code>${codes[i]}</code>`);
}
function md(src, ctx = '') {
  const L = String(src || '').split(/\r?\n/); const out = []; let i = 0;
  const isTableSep = l => /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(l);
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  while (i < L.length) {
    const l = L[i];
    if (/^```/.test(l)) { const b = []; i++; while (i < L.length && !/^```/.test(L[i])) b.push(L[i++]); i++; out.push(`<pre>${esc(b.join('\n'))}</pre>`); continue; }
    if (/^\s*\|/.test(l) && isTableSep(L[i + 1] || '')) {
      const head = cells(l); i += 2; const rows = [];
      while (i < L.length && /^\s*\|/.test(L[i])) rows.push(cells(L[i++]));
      out.push(`<table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`); continue;
    }
    let m;
    if ((m = l.match(/^(#{1,4})\s+(.*)/))) { out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); i++; continue; }
    if (/^\s*(---|\*\*\*)\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(l)) { const b = []; while (i < L.length && /^>\s?/.test(L[i])) b.push(L[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${b.map(x => `<p>${inline(x)}</p>`).join('')}</blockquote>`); continue; }
    if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < L.length && /^\s*([-*]|\d+\.)\s+/.test(L[i])) {
        const li = L[i]; const ind = li.match(/^\s*/)[0].length; const body = li.replace(/^\s*([-*]|\d+\.)\s+/, '');
        const t = body.match(/^\[( |x|X)\]\s*(.*)/);
        const st = ind ? ` style="margin-left:${ind * 9}px"` : '';
        if (t) items.push(`<li class="task ${t[1] !== ' ' ? 'done' : ''}"${st}><input type="checkbox" ${t[1] !== ' ' ? 'checked' : ''} data-a="mdcheck" data-ctx="${ctx}" data-line="${i}"><span>${inline(t[2])}</span></li>`);
        else items.push(`<li${st}>${inline(body)}</li>`);
        i++;
      }
      out.push(ordered ? `<ol>${items.join('')}</ol>` : `<ul>${items.join('')}</ul>`); continue;
    }
    if (!l.trim()) { i++; continue; }
    const b = []; while (i < L.length && L[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*]|\d+\.)\s+|\s*\|)/.test(L[i])) b.push(L[i++]);
    if (!b.length) { b.push(L[i++]); }
    out.push(`<p>${b.map(inline).join('<br>')}</p>`);
  }
  return `<div class="md">${out.join('')}</div>`;
}
function toggleMdLine(text, line) {
  const L = text.split(/\r?\n/);
  if (L[line] != null) L[line] = /\[( )\]/.test(L[line]) ? L[line].replace('[ ]', '[x]') : L[line].replace(/\[(x|X)\]/, '[ ]');
  return L.join('\n');
}

// ════════════════════════════════════════ 계산
const msProg = m => { const t = m.checklist.length, d = m.checklist.filter(c => c.d).length; return { t, d, p: m.status === 'done' ? 100 : pct(d, t) }; };
function projProg(p) { let t = 0, d = 0; p.milestones.forEach(m => { t += m.checklist.length; d += m.checklist.filter(c => c.d).length; }); return { t, d, p: pct(d, t) }; }
function heroProg(h) { const v = STAGES.reduce((a, s) => a + (h.stages[s.k] || 0), 0); return pct(v, STAGES.length * 2); }
function currentMs(p) {
  const t = dn(todayStr());
  return p.milestones.find(m => m.status === 'doing') || p.milestones.find(m => dn(m.start) <= t && t <= dn(m.end)) || p.milestones.find(m => dn(m.start) > t) || p.milestones[0];
}
function dayDone(p, date) { return (p.dailyLog[date] || []).filter(id => p.daily.some(d => d.id === id)).length; }
function streak(p) {
  let n = 0, t = dn(todayStr());
  if (!dayDone(p, ds(t))) t--;
  while (dayDone(p, ds(t)) > 0) { n++; t--; }
  return n;
}
const heroById = id => P().heroes.find(h => h.id === id);
const avatarStyle = h => h?.img ? `background-image:url('${esc(h.img)}')` : `background:${esc(h?.color || '#888')}`;

// ════════════════════════════════════════ 셸 렌더링
function applyTheme() {
  const r = document.documentElement; r.dataset.theme = S.theme;
  const p = P(); r.style.setProperty('--acc', p.accent || '#E8B04A'); r.style.setProperty('--acc2', p.accent2 || '#5CE1FF');
}
function renderSide() {
  const p = P();
  const counts = { bible: p.docs.length, heroes: p.heroes.length, prompts: p.prompts.length, decisions: p.decisions.filter(d => d.status === 'open').length || '', schedule: p.tasks.filter(t => t.status === 'doing' || t.status === 'week').length || '' };
  const fileState = !fileH ? ['off', '파일 미연결', '파일로 자동 저장 연결'] : filePerm ? ['', fileH.name, '연결됨'] : ['busy', fileH.name, '클릭해서 다시 연결'];
  $('#side').innerHTML = `
    <div class="brand"><div class="mark">T3</div><div><b>ROADMAP STUDIO</b><small>THRE3RIC GAMES</small></div></div>
    <h6>프로젝트</h6>
    <div class="projlist">
      ${S.order.map(id => { const x = S.projects[id]; const pr = projProg(x).p; return `
        <div class="proj ${id === S.active ? 'on' : ''}" style="--pc:${esc(x.accent)}" data-a="proj" data-id="${id}" title="${esc(x.tagline)}">
          <div class="pi">${esc(x.icon || '◆')}</div><div style="min-width:0;flex:1"><b>${esc(x.name)}</b><small>${esc(x.kr || '')} · ${pr}%</small></div>
        </div>`; }).join('')}
      <div class="proj add" data-a="newproj">＋ 새 프로젝트</div>
    </div>
    <h6>메뉴</h6>
    <nav class="nav">
      ${VIEWS.map((v, i) => `<a class="${U().view === v.k ? 'on' : ''}" data-a="view" data-v="${v.k}" title="Alt+${i + 1}"><span class="ic">${v.ic}</span><span>${v.l}</span>${counts[v.k] ? `<span class="cnt">${counts[v.k]}</span>` : ''}</a>`).join('')}
    </nav>
    <div class="foot">
      <div class="savebox" data-a="datamenu" style="cursor:pointer">
        <div class="row"><span class="dot" id="savedot"></span><span id="savetxt">자동 저장됨</span></div>
        <div class="row"><span class="dot ${fileState[0]}"></span><span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(fileState[1])}</span></div>
        <div class="faint" style="font-size:10.5px">${esc(fileState[2])} · 데이터 관리 ▸</div>
      </div>
      <div class="row">
        <button class="btn ghost sm" data-a="theme" style="flex:1">${S.theme === 'dark' ? '☾ 다크' : '☀ 라이트'}</button>
        <button class="btn ghost sm" data-a="projsettings" style="flex:1">⚙ 프로젝트</button>
      </div>
    </div>`;
  if (fileH && filePerm === false) $('.savebox').dataset.a = 'reconnect';
}
function setSave(st) {
  const d = $('#savedot'), t = $('#savetxt'); if (!d) return;
  d.className = 'dot' + (st === 'busy' ? ' busy' : '');
  t.textContent = st === 'busy' ? '저장 중…' : `자동 저장됨 · ${new Date().toTimeString().slice(0, 5)}`;
}
function renderTop() {
  const v = VIEWS.find(x => x.k === U().view);
  $('#top').innerHTML = `
    <div><div class="crumb">${esc(P().name)} ${P().kr ? '· ' + esc(P().kr) : ''}</div><h1>${v.ic} ${v.l}</h1></div>
    <div class="sp"></div>
    <div class="search" data-a="palette"><span>⌕</span><span style="flex:1">검색 · 이동…</span><kbd>Ctrl K</kbd></div>
    <button class="btn" data-a="exportmd" title="현재 프로젝트를 마크다운 문서로 내보내기">⇩ 문서로 내보내기</button>
    <button class="btn icon mob-only" data-a="datamenu" title="데이터 관리 · 파일 열기">⋯</button>
    <button class="btn pri" data-a="savefile">${fileH && filePerm ? '💾 파일 저장됨' : '💾 파일로 저장'}</button>`;
}
function renderAll() { applyTheme(); renderSide(); renderTop(); renderView(); }
function renderView() {
  const c = $('#content'); const st = c.scrollTop;
  const fn = { dashboard: vDashboard, roadmap: vRoadmap, bible: vBible, heroes: vHeroes, pipeline: vPipeline, schedule: vSchedule, prompts: vPrompts, decisions: vDecisions }[U().view];
  c.innerHTML = `<div class="view">${fn()}</div>`;
  c.scrollTop = keepScroll ? st : 0; keepScroll = false;
  afterRender[U().view]?.();
}
let keepScroll = false;
const rerender = () => { keepScroll = true; renderView(); renderSide(); };
const afterRender = {};
function go(view, extra = {}) { Object.assign(U(), { view }, extra); save(); renderSide(); renderTop(); renderView(); }

// ════════════════════════════════════════ 공용 위젯
function checklist(items, ctx) {
  return `<div class="chk">${items.map((c, i) => `
    <div class="ci ${c.d ? 'd' : ''}" data-a="chk" data-ctx="${ctx}" data-i="${i}"><span class="box"></span><span class="t">${inline(c.t)}</span><button class="x" data-a="chkdel" data-ctx="${ctx}" data-i="${i}" title="삭제">✕</button></div>`).join('')}
    </div>
    <form class="addline" data-f="chkadd" data-ctx="${ctx}"><input class="inp sm" name="t" placeholder="＋ 항목 추가 후 Enter"></form>`;
}
function resolveChk(ctx) {
  const [kind, id] = ctx.split(':'); const p = P();
  if (kind === 'ms') return p.milestones.find(m => m.id === id)?.checklist;
  return null;
}
function ring(p, label, color) { return `<div class="ring" style="--p:${p};--rc:${color || 'var(--acc)'}" data-l="${label ?? p + '%'}"></div>`; }
function matrix(p) {
  return `<table class="matrix"><thead><tr><th>영웅</th>${STAGES.map(s => `<th>${s.l}</th>`).join('')}<th>진행</th></tr></thead><tbody>
    ${p.heroes.map(h => `<tr style="--hc:${esc(h.color)}"><td class="n"><span class="av" style="${avatarStyle(h)}"></span><b style="cursor:pointer" data-a="hero" data-id="${h.id}">${esc(h.name)}</b></td>
      ${STAGES.map(s => `<td class="c s${h.stages[s.k] || 0}" data-a="stage" data-h="${h.id}" data-s="${s.k}" title="${esc(h.name)} · ${s.l}: ${['대기', '진행 중', '완료'][h.stages[s.k] || 0]} (클릭해서 변경)"></td>`).join('')}
      <td style="padding-left:8px;font-weight:800;font-family:var(--disp);font-size:12px;color:var(--tx2)">${heroProg(h)}%</td></tr>`).join('')}
    </tbody></table>
    <div class="legend" style="margin-top:10px"><span><i style="background:var(--acc)"></i>완료</span><span><i style="background:repeating-linear-gradient(135deg,var(--acc) 0 3px,transparent 3px 6px)"></i>진행 중</span><span><i style="background:var(--panel2)"></i>대기</span><span style="margin-left:auto">칸을 클릭하면 상태가 바뀌어요</span></div>`;
}
function miniTimeline(p) {
  if (!p.milestones.length) return '<div class="empty">마일스톤이 없어요</div>';
  const a = Math.min(...p.milestones.map(m => dn(m.start))), b = Math.max(...p.milestones.map(m => dn(m.end))); const w = b - a + 1; const t = dn(todayStr());
  return `<div class="mini-tl">${p.milestones.map((m, i) => `<div class="seg2" style="left:${(dn(m.start) - a) / w * 100}%;width:${(dn(m.end) - dn(m.start) + 1) / w * 100}%;background:${esc(m.color)};top:${i % 2 ? 22 : 2}px;height:18px" title="${esc(m.name)}">${esc(m.code)} ${esc(m.name)}</div>`).join('')}
    ${t >= a && t <= b ? `<div class="now" style="left:${(t - a) / w * 100}%"></div>` : ''}</div>
    <div class="row" style="justify-content:space-between;font-size:11px;color:var(--tx3);margin-top:4px"><span>${fmtDL(ds(a))}</span><span>${fmtDL(ds(b))}</span></div>`;
}
function heatmap(p, weeks = 18) {
  const t = dn(todayStr()); const end = t + (6 - new Date(t * 864e5).getUTCDay()); const start = end - weeks * 7 + 1; const tot = p.daily.length || 1; let h = '';
  for (let d = start; d <= end; d++) { const r = dayDone(p, ds(d)) / tot; const l = d > t ? 0 : r === 0 ? 0 : r < .34 ? 1 : r < .67 ? 2 : r < 1 ? 3 : 4; h += `<i data-l="${l}" class="${d === t ? 'today' : ''}" title="${ds(d)} · ${dayDone(p, ds(d))}/${p.daily.length}"></i>`; }
  return `<div class="heat">${h}</div>`;
}

// ════════════════════════════════════════ 뷰: 대시보드
function vDashboard() {
  const p = P(), pr = projProg(p), cm = currentMs(p), t = dn(todayStr());
  const cmp = cm ? msProg(cm) : null;
  const heroAvg = p.heroes.length ? Math.round(p.heroes.reduce((a, h) => a + heroProg(h), 0) / p.heroes.length) : 0;
  const heroDone = p.heroes.filter(h => (h.stages.qa || 0) === 2).length;
  const wk = p.tasks.filter(x => x.status === 'week' || x.status === 'doing');
  const open = p.decisions.filter(d => d.status === 'open');
  const td = dayDone(p, todayStr());
  const left = cm ? dn(cm.end) - t : 0;
  const next = p.milestones.find(m => dn(m.start) > t);
  return `
  <section class="hero-head">
    ${p.cover ? `<div class="cover" style="background-image:url('${esc(p.cover)}')"></div>` : ''}
    <div class="in">
      <div class="eyebrow">${esc(p.status || '')}</div>
      <h2>${esc(p.name)}<span class="kr">${esc(p.kr || '')}</span></h2>
      <p>${esc(p.tagline || '')}</p>
      <div class="row wrap">
        <button class="btn pri" data-a="view" data-v="roadmap">⟿ 로드맵 보기</button>
        <button class="btn" data-a="view" data-v="schedule">◷ 오늘 할 일</button>
        <button class="btn" data-a="view" data-v="prompts">✦ 프롬프트</button>
        <button class="btn ghost" data-a="projsettings">✎ 편집</button>
      </div>
    </div>
  </section>
  <div class="stats">
    <div class="stat"><div class="k">전체 진행률</div><div class="v">${pr.p}<small>%</small></div><div class="s">체크리스트 ${pr.d} / ${pr.t}</div><div class="bar" style="margin-top:10px"><i style="width:${pr.p}%"></i></div></div>
    <div class="stat" style="--sc:${esc(cm?.color || '')}"><div class="k">현재 마일스톤</div><div class="v">${cm ? (left >= 0 ? 'D-' + left : 'D+' + -left) : '—'}</div><div class="s">${cm ? esc(cm.code + ' ' + cm.name) : '없음'}</div></div>
    <div class="stat" style="--sc:var(--acc2)"><div class="k">캐릭터 제작</div><div class="v">${heroAvg}<small>%</small></div><div class="s">검증 완료 ${heroDone} / ${p.heroes.length}명</div></div>
    <div class="stat" style="--sc:var(--vio)"><div class="k">이번 주 할 일</div><div class="v">${wk.length}<small>개</small></div><div class="s">진행 중 ${wk.filter(x => x.status === 'doing').length} · 열린 결정 ${open.length}</div></div>
    <div class="stat" style="--sc:var(--good)"><div class="k">오늘 루틴</div><div class="v">${td}<small>/ ${p.daily.length}</small></div><div class="s">🔥 연속 ${streak(p)}일</div></div>
  </div>
  <div class="grid g3">
    <div class="card span2">
      ${cm ? `<h3><span style="color:${esc(cm.color)}">●</span> ${esc(cm.code)} · ${esc(cm.name)} <small>${fmtD(cm.start)} → ${fmtD(cm.end)}</small><span class="r"><span class="pill ${MSTAT[cm.status][1]}">${MSTAT[cm.status][0]}</span></span></h3>
      <div class="row" style="align-items:flex-start;gap:20px">${ring(cmp.p, null, cm.color)}<div style="flex:1;min-width:0">${checklist(cm.checklist, 'ms:' + cm.id)}</div></div>` : '<div class="empty">마일스톤을 추가해 주세요</div>'}
      ${next && next !== cm ? `<div class="faint" style="margin-top:12px;font-size:12px">다음: <b style="color:${esc(next.color)}">${esc(next.code)} ${esc(next.name)}</b> · ${fmtDL(next.start)} 시작 (D-${dn(next.start) - t})</div>` : ''}
    </div>
    <div class="card">
      <h3>◷ 오늘의 루틴 <small>${fmtDL(todayStr())}</small><span class="r"><button class="btn sm ghost" data-a="view" data-v="schedule">전체 ▸</button></span></h3>
      <div class="chk">${p.daily.map(d => { const on = (p.dailyLog[todayStr()] || []).includes(d.id); return `<div class="ci ${on ? 'd' : ''}" data-a="routine" data-id="${d.id}" data-date="${todayStr()}"><span class="box"></span><span class="t"><span class="faint" style="font-family:var(--mono);font-size:11.5px;margin-right:6px">${esc(d.time)}</span>${esc(d.title)}</span></div>`; }).join('') || '<div class="empty">루틴을 추가해 보세요</div>'}</div>
    </div>
    <div class="card span2">
      <h3>♞ 캐릭터 제작 매트릭스<span class="r"><button class="btn sm ghost" data-a="view" data-v="pipeline">파이프라인 ▸</button></span></h3>
      ${p.heroes.length ? matrix(p) : '<div class="empty">캐릭터가 없어요</div>'}
    </div>
    <div class="card">
      <h3>☰ 이번 주 할 일<span class="r"><button class="btn sm ghost" data-a="schedtab" data-t="kanban">칸반 ▸</button></span></h3>
      <div class="tasklist">${wk.map(x => { const h = heroById(x.hero); return `<div class="tk" data-a="task" data-id="${x.id}" style="cursor:pointer"><span class="prio ${x.pri}"></span><span style="flex:1">${esc(x.title)}</span>${x.status === 'doing' ? '<span class="pill cy">진행</span>' : ''}${h ? `<span class="kcard" style="all:unset"><span class="hav" style="display:inline-block;width:18px;height:18px;border-radius:6px;background-size:cover;border:1.5px solid ${esc(h.color)};${avatarStyle(h)}"></span></span>` : ''}</div>`; }).join('') || '<div class="empty">이번 주 할 일이 비어 있어요</div>'}</div>
      ${open.length ? `<div class="sect-t" style="margin-top:16px">⚑ 결정이 필요한 것</div>${open.slice(0, 3).map(d => `<div class="tk" data-a="view" data-v="decisions" style="cursor:pointer;font-size:12.5px"><span style="color:var(--warn)">⚑</span><span>${esc(d.title)}</span></div>`).join('')}` : ''}
    </div>
    <div class="card span2"><h3>⟿ 전체 일정 한눈에</h3>${miniTimeline(p)}</div>
    <div class="card"><h3>🔥 루틴 기록 <small>최근 18주</small></h3>${heatmap(p)}<div class="legend" style="margin-top:10px"><span>적음</span>${[0, 1, 2, 3, 4].map(l => `<i style="width:11px;height:11px;border-radius:3px;display:inline-block;background:${['var(--panel2)', 'color-mix(in srgb,var(--acc) 30%,transparent)', 'color-mix(in srgb,var(--acc) 55%,transparent)', 'color-mix(in srgb,var(--acc) 80%,transparent)', 'var(--acc)'][l]}"></i>`).join('')}<span>많음</span></div></div>
  </div>`;
}

// ════════════════════════════════════════ 뷰: 로드맵
function vRoadmap() {
  const p = P(), u = U();
  return `
  <div class="tabs-h">
    <div class="seg"><button class="${u.gScale === 'month' ? 'on' : ''}" data-a="gscale" data-s="month">월 단위</button><button class="${u.gScale === 'week' ? 'on' : ''}" data-a="gscale" data-s="week">주 단위</button></div>
    <span class="faint" style="font-size:12px">막대를 끌어서 일정 이동 · 양 끝을 끌어서 기간 조절</span>
    <div class="sp"></div>
    <button class="btn" data-a="print">⎙ 인쇄 / PDF</button>
    <button class="btn pri" data-a="msnew">＋ 마일스톤</button>
  </div>
  ${gantt(p)}
  <div class="grid g2" style="margin-top:18px">
    ${p.milestones.map(m => { const g = msProg(m); return `
    <div class="card ms" style="--mc:${esc(m.color)}" id="ms-${m.id}">
      <div class="head"><span class="code">${esc(m.code)}</span><div style="flex:1;min-width:0"><h4>${esc(m.name)}</h4><div class="dates">${fmtDL(m.start)} → ${fmtDL(m.end)} · ${dn(m.end) - dn(m.start) + 1}일 · ${KINDS[m.kind] || ''}</div></div>
        <button class="pill ${MSTAT[m.status][1]}" style="cursor:pointer" data-a="mscycle" data-id="${m.id}" title="클릭해서 상태 변경">${MSTAT[m.status][0]}</button>
        <button class="btn icon ghost" data-a="msedit" data-id="${m.id}" title="편집">✎</button></div>
      <div class="row" style="margin-bottom:12px"><div class="bar" style="flex:1;--bc:${esc(m.color)}"><i style="width:${g.p}%"></i></div><b style="font-size:12px">${g.p}%</b></div>
      ${m.summary ? md(m.summary) : ''}
      <div class="sect-t" style="margin-top:14px">체크리스트 ${g.d}/${g.t}</div>
      ${checklist(m.checklist, 'ms:' + m.id)}
    </div>`; }).join('')}
  </div>`;
}
function gRange(p) {
  const ms = p.milestones; const t = dn(todayStr());
  let a = ms.length ? Math.min(...ms.map(m => dn(m.start)), t) : t - 14, b = ms.length ? Math.max(...ms.map(m => dn(m.end)), t) : t + 90;
  const sa = ds(a - 10); a = dn(sa.slice(0, 8) + '01');
  const eb = new Date((b + 20) * 864e5); b = dn(`${eb.getUTCFullYear()}-${pad(eb.getUTCMonth() + 1)}-01`) + 31; b = dn(ds(b).slice(0, 8) + '01') - 1;
  return [a, b];
}
function gantt(p) {
  const [a, b] = gRange(p); const W = U().gScale === 'week' ? 16 : 5.2; const total = (b - a + 1) * W; const t = dn(todayStr());
  let months = '', grid = '';
  for (let d = a; d <= b;) {
    const s = ds(d); const y = +s.slice(0, 4), m = +s.slice(5, 7); const next = dn(`${m === 12 ? y + 1 : y}-${pad(m === 12 ? 1 : m + 1)}-01`);
    months += `<div style="width:${(next - d) * W}px">${m}월<small>${m === 1 || d === a ? y : ''}</small></div>`;
    grid += `<div class="gl" style="left:${(d - a) * W}px"></div>`; d = next;
  }
  if (U().gScale === 'week') for (let d = a; d <= b; d++) if (new Date(d * 864e5).getUTCDay() === 1) grid += `<div class="gl wk" style="left:${(d - a) * W}px"></div>`;
  const rows = p.milestones.map(m => { const g = msProg(m); return `<div class="grow"><div class="gbar" style="--gc:${esc(m.color)};left:${(dn(m.start) - a) * W}px;width:${(dn(m.end) - dn(m.start) + 1) * W}px" data-ms="${m.id}" title="${esc(m.name)} · 더블클릭: 편집">
      <div class="fill" style="width:${g.p}%"></div><span class="h l" data-h="l"></span><span class="code">${esc(m.code)}</span><b>${esc(m.name)}</b><span class="p">${fmtD(m.start)}–${fmtD(m.end)} · ${g.p}%</span><span class="h r" data-h="r"></span></div></div>`; }).join('');
  return `<div class="gantt" id="gantt" data-a0="${a}" data-w="${W}"><div class="inner" style="width:${total}px">
    <div class="months">${months}</div>
    <div class="rows">${grid}${rows}${t >= a && t <= b ? `<div class="today" style="left:${(t - a) * W}px"><span>오늘 ${fmtD(todayStr())}</span></div>` : ''}</div>
  </div></div>`;
}
afterRender.roadmap = () => {
  const g = $('#gantt'); if (!g) return; const a = +g.dataset.a0, W = +g.dataset.w;
  if (!keepScrollG) g.scrollLeft = Math.max(0, (dn(todayStr()) - a) * W - 260); keepScrollG = false;
  $$('.gbar', g).forEach(bar => {
    bar.addEventListener('dblclick', () => msEdit(bar.dataset.ms));
    bar.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      const m = P().milestones.find(x => x.id === bar.dataset.ms); const mode = e.target.dataset.h || 'move';
      const x0 = e.clientX, s0 = dn(m.start), e0 = dn(m.end), l0 = parseFloat(bar.style.left), w0 = parseFloat(bar.style.width);
      let dd = 0, moved = false; bar.setPointerCapture(e.pointerId); bar.classList.add('drag');
      const tip = document.createElement('div'); tip.className = 'dragtip'; document.body.appendChild(tip);
      const mv = ev => {
        dd = Math.round((ev.clientX - x0) / W); if (Math.abs(ev.clientX - x0) > 3) moved = true;
        let ns = s0, ne = e0;
        if (mode === 'move') { ns += dd; ne += dd; } else if (mode === 'l') ns = Math.min(s0 + dd, e0); else ne = Math.max(e0 + dd, s0);
        bar.style.left = (l0 + (ns - s0) * W) + 'px'; bar.style.width = ((ne - ns + 1) * W) + 'px';
        tip.textContent = `${fmtDL(ds(ns))} → ${fmtDL(ds(ne))} · ${ne - ns + 1}일`; tip.style.left = ev.clientX + 14 + 'px'; tip.style.top = ev.clientY + 14 + 'px';
        bar._ns = ns; bar._ne = ne;
      };
      const up = () => {
        bar.removeEventListener('pointermove', mv); bar.removeEventListener('pointerup', up); tip.remove(); bar.classList.remove('drag');
        if (moved && bar._ns != null) { m.start = ds(bar._ns); m.end = ds(bar._ne); save(); keepScrollG = true; rerender(); toast(`${m.code} 일정: ${fmtD(m.start)} → ${fmtD(m.end)}`, '⟿'); }
        else if (!moved) $('#ms-' + m.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      bar.addEventListener('pointermove', mv); bar.addEventListener('pointerup', up);
    });
  });
};
let keepScrollG = false;
function msEdit(id) {
  const p = P(); const isNew = !id; const m = isNew ? { id: uid('m'), code: 'M' + p.milestones.length, kind: 'other', name: '', start: todayStr(), end: ds(dn(todayStr()) + 27), status: 'todo', color: '#5CE1FF', summary: '', checklist: [] } : p.milestones.find(x => x.id === id);
  formModal({
    title: isNew ? '새 마일스톤' : '마일스톤 편집', data: m,
    fields: [
      { k: 'code', l: '코드', t: 'text' }, { k: 'name', l: '이름', t: 'text' },
      { k: 'start', l: '시작일', t: 'date' }, { k: 'end', l: '종료일', t: 'date' },
      { k: 'kind', l: '종류', t: 'select', o: Object.entries(KINDS) }, { k: 'status', l: '상태', t: 'select', o: Object.entries(MSTAT).map(([k, v]) => [k, v[0]]) },
      { k: 'color', l: '색상', t: 'color' }, { k: '_', t: 'spacer' },
      { k: 'summary', l: '설명 (마크다운)', t: 'md', full: true },
    ],
    onSave: v => { if (dn(v.end) < dn(v.start)) v.end = v.start; Object.assign(m, v); if (isNew) p.milestones.push(m); p.milestones.sort((x, y) => dn(x.start) - dn(y.start)); save(); rerender(); },
    onDelete: isNew ? null : () => { p.milestones.splice(p.milestones.indexOf(m), 1); save(); rerender(); },
  });
}

// ════════════════════════════════════════ 뷰: 기획 바이블
function vBible() {
  const p = P(), u = U();
  if (!p.docs.find(d => d.id === u.doc)) u.doc = p.docs[0]?.id;
  const d = p.docs.find(x => x.id === u.doc);
  const q = (u.docQ || '').toLowerCase();
  const list = p.docs.filter(x => !q || (x.title + x.body + x.group).toLowerCase().includes(q));
  const groups = [...new Set(list.map(x => x.group || '기타'))];
  return `<div class="split">
    <div class="card doclist">
      <div class="row" style="margin-bottom:8px"><input class="inp sm" id="docq" placeholder="⌕ 문서 검색" value="${esc(u.docQ)}"><button class="btn icon sm" data-a="docnew" title="새 문서">＋</button></div>
      ${groups.map(g => `<div class="grp">${esc(g)}</div>${list.filter(x => (x.group || '기타') === g).map(x => `<div class="di ${x.id === u.doc ? 'on' : ''}" data-a="doc" data-id="${x.id}"><span>${esc(x.icon || '📄')}</span><span>${esc(x.title)}</span></div>`).join('')}`).join('') || '<div class="empty">검색 결과 없음</div>'}
    </div>
    <div class="card docpane">${d ? docPane(d) : '<div class="empty">문서를 추가해 주세요</div>'}</div>
  </div>`;
}
function docPane(d) {
  const u = U(); const src = (d.source || '').split(/\s[·§]/)[0].trim();
  return `<div class="dh"><span style="font-size:24px">${esc(d.icon || '📄')}</span><span class="pill">${esc(d.group || '')}</span><div class="sp" style="flex:1"></div>
    <div class="seg"><button class="${!u.docEdit ? 'on' : ''}" data-a="docmode" data-m="0">보기</button><button class="${u.docEdit ? 'on' : ''}" data-a="docmode" data-m="1">편집</button></div>
    <button class="btn icon ghost" data-a="docmeta" title="제목·아이콘·그룹">⚙</button></div>
    ${d.source ? `<div class="src" data-a="opensrc" data-src="${esc(src)}" title="클릭: 원본 파일 열기">⎘ 출처: ${esc(d.source)}</div>` : '<div style="height:14px"></div>'}
    ${u.docEdit ? `<div class="toolbar">${[['## ', '제목'], ['**굵게**', 'B'], ['- ', '• 목록'], ['- [ ] ', '☐ 체크'], ['> ', '❝ 인용'], ['| 항목 | 내용 |\n| :--- | :--- |\n|  |  |\n', '▦ 표'], ['```\n\n```\n', '{ } 코드']].map(([s, l]) => `<button class="btn sm" data-a="mdins" data-s="${esc(s)}">${esc(l)}</button>`).join('')}<span class="faint" style="margin-left:auto;font-size:11.5px;align-self:center">자동 저장 · 마크다운 지원</span></div>
      <div class="editor"><textarea id="doced" spellcheck="false">${esc(d.body)}</textarea><div class="pv" id="docpv">${md(d.body, 'doc:' + d.id)}</div></div>`
      : `<h1 style="font-family:var(--disp);font-size:28px;margin:0 0 18px">${esc(d.title)}</h1>${md(d.body, 'doc:' + d.id)}`}`;
}
afterRender.bible = () => {
  const q = $('#docq'); if (q) q.addEventListener('input', debounce(() => { U().docQ = q.value; rerender(); setTimeout(() => { const n = $('#docq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); }, 200));
  const ed = $('#doced'); if (!ed) return; const d = P().docs.find(x => x.id === U().doc);
  ed.addEventListener('input', () => { d.body = ed.value; $('#docpv').innerHTML = md(d.body, 'doc:' + d.id); save(); });
  ed.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); ed.setRangeText('  ', ed.selectionStart, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); } });
};
function docMeta(id) {
  const p = P(); const isNew = !id; const d = isNew ? { id: uid('doc'), group: '기타', icon: '📄', title: '새 문서', source: '', body: '# 새 문서\n\n' } : p.docs.find(x => x.id === id);
  formModal({
    title: isNew ? '새 문서' : '문서 정보', data: d,
    fields: [{ k: 'title', l: '제목', t: 'text' }, { k: 'icon', l: '아이콘 (이모지)', t: 'text' }, { k: 'group', l: '그룹', t: 'text', list: [...new Set(p.docs.map(x => x.group))] }, { k: 'source', l: '출처 파일 경로', t: 'text' }],
    onSave: v => { Object.assign(d, v); if (isNew) { p.docs.push(d); U().doc = d.id; U().docEdit = true; } save(); rerender(); },
    onDelete: isNew ? null : () => { p.docs.splice(p.docs.indexOf(d), 1); save(); rerender(); },
  });
}

// ════════════════════════════════════════ 뷰: 캐릭터
function vHeroes() {
  const p = P(), u = U(); const roles = [...new Set(p.heroes.map(h => h.role))];
  const list = p.heroes.filter(h => u.heroRole === 'all' || h.role === u.heroRole);
  return `<div class="tabs-h">
    <div class="seg"><button class="${u.heroRole === 'all' ? 'on' : ''}" data-a="herorole" data-r="all">전체 ${p.heroes.length}</button>${roles.map(r => `<button class="${u.heroRole === r ? 'on' : ''}" data-a="herorole" data-r="${esc(r)}">${esc(r)}</button>`).join('')}</div>
    <div class="sp"></div><button class="btn pri" data-a="heronew">＋ 캐릭터</button></div>
  <div class="heroes">${list.map(h => `
    <div class="hcard" style="--hc:${esc(h.color)}" data-a="hero" data-id="${h.id}">
      <div class="img ${h.img ? '' : 'none'}" style="${h.img ? `background-image:url('${esc(h.img)}')` : ''}">${h.img ? '' : esc(h.name.slice(0, 1))}</div>
      <span class="pill role" style="background:color-mix(in srgb,${esc(h.color)} 30%,rgba(0,0,0,.4));color:#fff;border-color:transparent;backdrop-filter:blur(8px)">${esc(h.role)}</span>
      ${h.version ? `<span class="pill ver">${esc(h.version)}</span>` : ''}
      <div class="bd">
        <h4>${esc(h.name)}<small>${esc(h.en)}${h.alias ? ' · ' + esc(h.alias) : ''}</small></h4>
        <div class="pips" title="${h.hp} HP">${Array.from({ length: Math.round((h.hp || 0) / 10) }, () => '<i></i>').join('')}</div>
        <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--tx3);margin-bottom:6px"><span>${h.hp ? h.hp + ' HP' : ''} ${h.size ? '· ' + esc(h.size) : ''}</span><b style="color:var(--tx)">${heroProg(h)}%</b></div>
        <div class="stagebar">${STAGES.map(s => `<i class="s${h.stages[s.k] || 0}" title="${s.l}"></i>`).join('')}</div>
      </div>
    </div>`).join('')}</div>`;
}
function openHero(id) {
  const p = P(); const h = p.heroes.find(x => x.id === id); if (!h) return;
  const rel = p.prompts.filter(x => (x.tags || []).includes(h.name) || (!x.kit && x.title.includes(h.name))).slice(0, 8);
  const tasks = p.tasks.filter(t => t.hero === h.id && t.status !== 'done');
  const body = () => `<div class="hdetail" style="--hc:${esc(h.color)}">
    <div class="art" id="heroart" style="${h.img ? `background-image:url('${esc(h.img)}')` : `background:radial-gradient(circle at 50% 40%, ${esc(h.color)}66, transparent)`}"><div class="hint">🖼 이미지 파일을 여기로 끌어다 놓으면 교체돼요</div></div>
    <div class="info">
      <div><div class="row"><span class="pill" style="color:${esc(h.color)};border-color:${esc(h.color)}55">${esc(h.role)}</span>${h.version ? `<span class="pill">${esc(h.version)}</span>` : ''}${h.folder ? `<span class="pill" style="cursor:pointer" data-a="opensrc" data-src="${esc(h.folder)}">📁 폴더</span>` : ''}</div>
        <h2 style="font-family:var(--disp);font-size:34px;margin:10px 0 2px">${esc(h.name)} <small style="font-size:15px;color:var(--tx3)">${esc(h.en)} ${h.alias ? '· ' + esc(h.alias) : ''}</small></h2>
        <div class="faint">${h.hp ? h.hp + ' HP · ' + Math.round(h.hp / 10) + '눈금' : ''} ${h.size ? '· ' + esc(h.size) : ''}</div></div>
      ${h.look ? `<div><div class="sect-t">외형</div><div style="line-height:1.65">${esc(h.look)}</div></div>` : ''}
      <div class="skills">
        <div class="skill s"><div class="lb">STRIKE · 스트라이크</div><p>${esc(h.strike || '—')}</p></div>
        <div class="skill t"><div class="lb">TRICK · 트릭</div><p>${esc(h.trick || '—')}</p></div>
        <div class="skill u"><div class="lb">CHECKMATE · 체크메이트</div><p>${esc(h.ult || '—')}</p></div>
      </div>
      ${h.palette.length ? `<div><div class="sect-t">팔레트 <span style="letter-spacing:0;font-weight:500">· 클릭해서 복사</span></div><div class="swatches">${h.palette.map(c => `<div class="sw" data-a="copyhex" data-hex="${esc(c)}"><i style="background:${esc(c)}"></i><span>${esc(c)}</span></div>`).join('')}</div></div>` : ''}
      <div><div class="sect-t">제작 단계 · 클릭해서 대기 → 진행 → 완료</div><div class="stepper">${STAGES.map(s => `<button class="s${h.stages[s.k] || 0}" data-a="stage" data-h="${h.id}" data-s="${s.k}" data-m="1"><i></i>${s.l}</button>`).join('')}</div></div>
      ${tasks.length ? `<div><div class="sect-t">진행 중인 할 일</div>${tasks.map(t => `<div class="tk row" style="padding:5px 0"><span class="prio ${t.pri}"></span>${esc(t.title)}</div>`).join('')}</div>` : ''}
      ${rel.length ? `<div><div class="sect-t">관련 프롬프트</div>${rel.map(x => `<div class="row" style="padding:5px 0;gap:8px"><span class="pill">${esc(x.category)}</span><span style="flex:1;font-size:12.5px">${esc(x.title)}</span><button class="btn sm" data-a="pcopy" data-id="${x.id}">복사</button></div>`).join('')}</div>` : ''}
      ${h.notes ? `<div><div class="sect-t">메모</div><div class="muted" style="line-height:1.6">${esc(h.notes)}</div></div>` : ''}
    </div></div>`;
  const mo = modal({ title: `${h.name} — 캐릭터 시트`, wide: true, body: body(), foot: `<button class="btn danger l" data-a="herodel" data-id="${h.id}">삭제</button><button class="btn" data-a="close">닫기</button><button class="btn pri" data-a="heroedit" data-id="${h.id}">✎ 편집</button>` });
  mo.refresh = () => { $('.body', mo.el).innerHTML = body(); bindDrop(); };
  const bindDrop = () => {
    const art = $('#heroart', mo.el); if (!art) return;
    art.addEventListener('dragover', e => { e.preventDefault(); art.classList.add('drop'); });
    art.addEventListener('dragleave', () => art.classList.remove('drop'));
    art.addEventListener('drop', async e => { e.preventDefault(); art.classList.remove('drop'); const f = e.dataTransfer.files[0]; if (!f || !f.type.startsWith('image/')) return; h.img = await shrinkImage(f, 720); save(); mo.refresh(); rerender(); toast('이미지 교체 완료', '🖼'); });
  };
  bindDrop(); openHeroModal = mo;
}
let openHeroModal = null;
function shrinkImage(file, max) {
  return new Promise(res => { const r = new FileReader(); r.onload = () => { const im = new Image(); im.onload = () => { const k = Math.min(1, max / Math.max(im.width, im.height)); const c = document.createElement('canvas'); c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); res(c.toDataURL('image/jpeg', .86)); }; im.src = r.result; }; r.readAsDataURL(file); });
}
function heroEdit(id) {
  const p = P(); const isNew = !id; const h = isNew ? { id: uid('h'), name: '', en: '', alias: '', role: '미정', hp: 130, size: '1.28m', color: '#5CE1FF', palette: [], img: '', folder: '', look: '', strike: '', trick: '', ult: '', version: '기획', stages: {}, notes: '' } : p.heroes.find(x => x.id === id);
  formModal({
    title: isNew ? '새 캐릭터' : `${h.name} 편집`, data: { ...h, palette: h.palette.join(', ') },
    fields: [
      { k: 'name', l: '이름', t: 'text' }, { k: 'en', l: '영문명', t: 'text' }, { k: 'alias', l: '별칭 / 구 이름', t: 'text' },
      { k: 'role', l: '역할군', t: 'text', list: ROLES }, { k: 'hp', l: 'HP', t: 'number' }, { k: 'size', l: '크기', t: 'text' },
      { k: 'color', l: '대표 색', t: 'color' }, { k: 'version', l: '버전 / 상태', t: 'text' },
      { k: 'img', l: '이미지 경로 (상대 경로 또는 URL · 드래그로도 교체 가능)', t: 'text', full: true },
      { k: 'folder', l: '에셋 폴더 경로', t: 'text', full: true },
      { k: 'look', l: '외형', t: 'textarea', full: true },
      { k: 'strike', l: '스트라이크', t: 'textarea' }, { k: 'trick', l: '트릭', t: 'textarea' }, { k: 'ult', l: '체크메이트', t: 'textarea', full: true },
      { k: 'palette', l: '팔레트 (쉼표로 구분한 HEX)', t: 'text', full: true }, { k: 'notes', l: '메모', t: 'textarea', full: true },
    ],
    onSave: v => {
      v.hp = +v.hp || 0; v.palette = v.palette.split(/[,\s]+/).filter(x => /^#?[0-9a-f]{3,8}$/i.test(x)).map(x => x.startsWith('#') ? x : '#' + x);
      if (isNew && !v.name) v.name = '새 캐릭터';
      Object.assign(h, v); if (isNew) p.heroes.push(h); save(); rerender(); closeAll(); openHero(h.id);
    },
  });
}

// ════════════════════════════════════════ 뷰: 파이프라인
function vPipeline() {
  const p = P(), u = U();
  if (!p.pipeline.find(s => s.id === u.pipeStep)) u.pipeStep = p.pipeline[0]?.id;
  if (!p.heroes.find(h => h.id === u.pipeHero)) u.pipeHero = p.heroes[0]?.id;
  const s = p.pipeline.find(x => x.id === u.pipeStep); const h = heroById(u.pipeHero);
  const checks = h && s ? (p.pipeChecks[h.id]?.[s.id] || []) : [];
  return `<div class="card" style="margin-bottom:18px"><h3>⛭ 제작 흐름 <small>단계를 클릭하세요</small><span class="r"><button class="btn sm" data-a="stepnew">＋ 단계</button></span></h3>
    <div class="flow">${p.pipeline.map(x => { const n = p.heroes.filter(hh => (hh.stages[x.stage] || 0) === 2).length; return `<div class="fstep ${x.id === u.pipeStep ? 'on' : ''}" data-a="step" data-id="${x.id}"><div class="node">${esc(x.icon || '•')}<b>${x.step ?? ''}</b></div><div class="lb">${esc(x.title)}</div><div class="tl">${esc(x.tool || '')}</div>${p.heroes.length && x.stage ? `<div class="cnt">${n}/${p.heroes.length} 완료</div>` : ''}</div>`; }).join('')}</div></div>
  ${s ? `<div class="grid g3">
    <div class="card span2"><h3>${esc(s.icon || '')} ${s.step ?? ''}. ${esc(s.title)} ${s.tool ? `<span class="pill acc">${esc(s.tool)}</span>` : ''}<span class="r"><button class="btn sm ghost" data-a="stepedit" data-id="${s.id}">✎ 편집</button></span></h3>${md(s.body)}</div>
    <div class="card"><h3>✓ 영웅별 체크</h3>
      <div class="row wrap" style="margin-bottom:12px;gap:6px">${p.heroes.map(x => `<button class="pill" data-a="pipehero" data-id="${x.id}" style="cursor:pointer;${x.id === u.pipeHero ? `background:${esc(x.color)}33;color:var(--tx);border-color:${esc(x.color)}` : ''}"><span style="width:14px;height:14px;border-radius:4px;background-size:cover;display:inline-block;${avatarStyle(x)}"></span>${esc(x.name)}</button>`).join('')}</div>
      ${h ? `<div class="chk">${s.checklist.map((c, i) => `<div class="ci ${checks[i] ? 'd' : ''}" data-a="pipechk" data-i="${i}"><span class="box"></span><span class="t">${esc(c)}</span></div>`).join('') || '<div class="empty">체크리스트가 없어요 — 편집에서 추가</div>'}</div>
      <div class="row" style="margin-top:14px"><span class="faint" style="font-size:12px;flex:1">${esc(h.name)} · ${esc(s.title)}: <b style="color:var(--tx)">${['대기', '진행 중', '완료'][h.stages[s.stage] || 0]}</b></span>${s.stage ? `<button class="btn sm pri" data-a="stagedone" data-h="${h.id}" data-s="${s.stage}">단계 완료 ✓</button>` : ''}</div>` : '<div class="empty">캐릭터를 먼저 추가하세요</div>'}
    </div>
  </div>` : ''}
  <div class="card" style="margin-top:18px"><h3>♞ 캐릭터 × 단계 매트릭스</h3>${p.heroes.length ? matrix(p) : '<div class="empty">캐릭터가 없어요</div>'}</div>`;
}
function stepEdit(id) {
  const p = P(); const isNew = !id; const s = isNew ? { id: uid('p'), step: p.pipeline.length + 1, title: '', tool: '', icon: '•', stage: '', body: '', checklist: [] } : p.pipeline.find(x => x.id === id);
  formModal({
    title: isNew ? '새 단계' : '단계 편집', data: { ...s, checklist: s.checklist.join('\n') },
    fields: [{ k: 'step', l: '순서', t: 'number' }, { k: 'icon', l: '아이콘', t: 'text' }, { k: 'title', l: '단계 이름', t: 'text' }, { k: 'tool', l: '도구', t: 'text' },
      { k: 'stage', l: '연결할 캐릭터 단계', t: 'select', o: [['', '(없음)'], ...STAGES.map(x => [x.k, x.l])] }, { k: '_', t: 'spacer' },
      { k: 'body', l: '설명 (마크다운)', t: 'md', full: true }, { k: 'checklist', l: '체크리스트 (한 줄에 하나)', t: 'textarea', full: true }],
    onSave: v => { v.step = +v.step; v.checklist = v.checklist.split('\n').map(x => x.trim()).filter(Boolean); Object.assign(s, v); if (isNew) { p.pipeline.push(s); U().pipeStep = s.id; } p.pipeline.sort((a, b) => a.step - b.step); save(); rerender(); },
    onDelete: isNew ? null : () => { p.pipeline.splice(p.pipeline.indexOf(s), 1); save(); rerender(); },
  });
}

// ════════════════════════════════════════ 뷰: 일정
function vSchedule() {
  const u = U();
  return `<div class="tabs-h"><div class="seg">${[['today', '☀ 오늘 루틴'], ['week', '▦ 주간 계획'], ['kanban', '☰ 칸반 보드']].map(([k, l]) => `<button class="${u.schedTab === k ? 'on' : ''}" data-a="schedtab" data-t="${k}">${l}</button>`).join('')}</div><div class="sp"></div>
    ${u.schedTab === 'today' ? '<button class="btn" data-a="routinenew">＋ 루틴 항목</button>' : u.schedTab === 'kanban' ? '<button class="btn pri" data-a="tasknew">＋ 할 일</button>' : ''}</div>
  ${{ today: sToday, week: sWeek, kanban: sKanban }[u.schedTab]()}`;
}
function sToday() {
  const p = P(), u = U(), date = u.schedDate, log = p.dailyLog[date] || [], dd = dayDone(p, date);
  const wk = p.weekly.find(w => w.day === WD[wdOf(date)]);
  return `<div class="grid g3">
    <div class="card span2">
      <div class="row" style="margin-bottom:16px">
        <button class="btn icon" data-a="sdate" data-d="-1">‹</button>
        <div style="flex:1;text-align:center"><div style="font-family:var(--disp);font-size:20px;font-weight:800">${fmtDL(date)}</div><div class="faint" style="font-size:12px">${date === todayStr() ? '오늘' : (dn(date) < dn(todayStr()) ? dn(todayStr()) - dn(date) + '일 전' : dn(date) - dn(todayStr()) + '일 후')}</div></div>
        <button class="btn icon" data-a="sdate" data-d="1">›</button>${date !== todayStr() ? '<button class="btn sm" data-a="sdate" data-d="0">오늘</button>' : ''}
        ${ring(pct(dd, p.daily.length), `${dd}/${p.daily.length}`)}
      </div>
      <div class="routine">${p.daily.map(d => `<div class="rt ${log.includes(d.id) ? 'd' : ''}" data-a="routine" data-id="${d.id}" data-date="${date}"><span class="tm">${esc(d.time)}</span><span class="nd"></span><span class="tt"><b>${esc(d.title)}</b><small>${esc(d.desc || '')}</small></span><span class="row" style="gap:4px">${d.tag ? `<span class="pill">${esc(d.tag)}</span>` : ''}<button class="btn icon sm ghost" data-a="routineedit" data-id="${d.id}" title="편집">✎</button></span></div>`).join('') || '<div class="empty">하루 루틴을 추가해 보세요</div>'}</div>
    </div>
    <div class="grid" style="align-content:start">
      <div class="card"><h3>🔥 연속 기록</h3><div class="row"><div style="font-family:var(--disp);font-size:46px;font-weight:800;color:var(--acc)">${streak(p)}</div><div class="muted">일 연속<br>루틴 달성</div></div><div style="margin-top:14px">${heatmap(p, 15)}</div></div>
      ${wk ? `<div class="card"><h3>▦ ${esc(wk.day)}요일 포커스</h3><div style="font-family:var(--disp);font-size:17px;margin-bottom:8px">${esc(wk.focus || '—')}</div>${wk.items.map(x => `<div class="muted" style="padding:3px 0">• ${esc(x)}</div>`).join('')}</div>` : ''}
      <div class="card"><h3>☰ 진행 중</h3>${p.tasks.filter(t => t.status === 'doing').map(t => `<div class="tk row" data-a="task" data-id="${t.id}" style="padding:6px 0;cursor:pointer"><span class="prio ${t.pri}"></span>${esc(t.title)}</div>`).join('') || '<div class="faint">없음</div>'}</div>
    </div>
  </div>`;
}
function sWeek() {
  const p = P(); const today = WD[wdOf(todayStr())];
  const order = ['월', '화', '수', '목', '금', '토', '일'];
  const t = dn(todayStr()); const mon = t - ((new Date(t * 864e5).getUTCDay() + 6) % 7);
  return `<div class="week">${order.map((d, i) => { const w = p.weekly.find(x => x.day === d) || (p.weekly.push({ day: d, focus: '', items: [] }), p.weekly[p.weekly.length - 1]); return `
    <div class="wday ${d === today ? 'today' : ''}">
      <div class="dn">${d}<small>${fmtD(ds(mon + i))}</small></div>
      <div class="fc" contenteditable="true" data-wfocus="${d}" data-ph="포커스">${esc(w.focus)}</div>
      ${w.items.map((x, j) => `<div class="wi"><span contenteditable="true" data-witem="${d}" data-j="${j}">${esc(x)}</span><button class="x" data-a="wdel" data-d="${d}" data-j="${j}">✕</button></div>`).join('')}
      <button class="add" data-a="wadd" data-d="${d}">＋ 항목</button>
    </div>`; }).join('')}</div>
    <div class="faint" style="font-size:12px;margin-top:12px">글자를 클릭해서 바로 고칠 수 있어요 · 매주 반복되는 기본 리듬입니다</div>`;
}
afterRender.schedule = () => {
  $$('[data-wfocus]').forEach(el => el.addEventListener('blur', () => { const w = P().weekly.find(x => x.day === el.dataset.wfocus); w.focus = el.innerText.trim(); save(); }));
  $$('[data-witem]').forEach(el => {
    el.addEventListener('blur', () => { const w = P().weekly.find(x => x.day === el.dataset.witem); const v = el.innerText.trim(); if (v) w.items[+el.dataset.j] = v; else w.items.splice(+el.dataset.j, 1); save(); rerender(); });
    el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); el.blur(); } });
  });
  // 칸반 드래그
  $$('.kcard').forEach(c => {
    c.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', c.dataset.id); c.classList.add('dragging'); });
    c.addEventListener('dragend', () => c.classList.remove('dragging'));
  });
  $$('.kcol').forEach(col => {
    col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('over'); });
    col.addEventListener('dragleave', e => { if (!col.contains(e.relatedTarget)) col.classList.remove('over'); });
    col.addEventListener('drop', e => {
      e.preventDefault(); col.classList.remove('over'); const id = e.dataTransfer.getData('text/plain'); const t = P().tasks.find(x => x.id === id); if (!t) return;
      const after = [...col.querySelectorAll('.kcard:not(.dragging)')].find(el => e.clientY < el.getBoundingClientRect().top + el.offsetHeight / 2);
      const arr = P().tasks; arr.splice(arr.indexOf(t), 1); t.status = col.dataset.k;
      if (after) arr.splice(arr.findIndex(x => x.id === after.dataset.id), 0, t); else arr.push(t);
      if (t.status === 'done') { t.doneAt = todayStr(); toast('완료! 🎉 ' + t.title, '✓'); }
      save(); rerender();
    });
  });
  $$('[data-f="kadd"] input').forEach(i => i.addEventListener('keydown', e => { if (e.key === 'Escape') i.blur(); }));
};
function sKanban() {
  const p = P(), u = U(); const tags = [...new Set(p.tasks.map(t => t.tag).filter(Boolean))];
  const list = p.tasks.filter(t => u.kTag === 'all' || t.tag === u.kTag);
  return `<div class="row wrap" style="margin-bottom:14px;gap:6px"><button class="pill" style="cursor:pointer;${u.kTag === 'all' ? 'color:var(--tx);border-color:var(--acc)' : ''}" data-a="ktag" data-t="all">전체</button>${tags.map(t => `<button class="pill" style="cursor:pointer;${u.kTag === t ? 'color:var(--tx);border-color:var(--acc)' : ''}" data-a="ktag" data-t="${esc(t)}">#${esc(t)}</button>`).join('')}</div>
  <div class="kanban">${KCOLS.map(c => { const items = list.filter(t => t.status === c.k); return `
    <div class="kcol kc-${c.k}" data-k="${c.k}">
      <div class="kh"><i style="background:${c.c};box-shadow:0 0 8px ${c.c}"></i>${c.l}<span class="n">${items.length}</span></div>
      <form data-f="kadd" data-k="${c.k}" style="margin-bottom:8px"><input class="inp sm" name="t" placeholder="＋ 빠르게 추가"></form>
      ${items.map(t => { const h = heroById(t.hero); return `<div class="kcard" draggable="true" data-id="${t.id}" data-a="task"><div class="kt">${esc(t.title)}</div><div class="km"><span class="prio ${t.pri}" title="우선순위 ${PRI[t.pri] || ''}"></span>${t.tag ? `<span class="pill">#${esc(t.tag)}</span>` : ''}${t.due ? `<span class="pill ${dn(t.due) < dn(todayStr()) && t.status !== 'done' ? 'bad' : ''}">⏱ ${fmtD(t.due)}</span>` : ''}${h ? `<span class="hav" style="--hc:${esc(h.color)};${avatarStyle(h)}" title="${esc(h.name)}"></span>` : ''}</div></div>`; }).join('')}
    </div>`; }).join('')}</div>`;
}
function taskEdit(id, status) {
  const p = P(); const isNew = !id; const t = isNew ? { id: uid('t'), title: '', status: status || 'backlog', tag: '', pri: 'mid', hero: '', due: '', note: '' } : p.tasks.find(x => x.id === id);
  formModal({
    title: isNew ? '새 할 일' : '할 일 편집', data: t,
    fields: [{ k: 'title', l: '제목', t: 'text', full: true }, { k: 'status', l: '상태', t: 'select', o: KCOLS.map(c => [c.k, c.l]) }, { k: 'pri', l: '우선순위', t: 'select', o: Object.entries(PRI) },
      { k: 'tag', l: '태그', t: 'text', list: [...new Set(p.tasks.map(x => x.tag).filter(Boolean))] }, { k: 'due', l: '마감일', t: 'date' },
      { k: 'hero', l: '관련 캐릭터', t: 'select', o: [['', '(없음)'], ...p.heroes.map(h => [h.id, h.name])] }, { k: '_', t: 'spacer' },
      { k: 'note', l: '메모', t: 'textarea', full: true }],
    onSave: v => { if (!v.title.trim()) return; Object.assign(t, v); if (isNew) p.tasks.push(t); save(); rerender(); },
    onDelete: isNew ? null : () => { p.tasks.splice(p.tasks.indexOf(t), 1); save(); rerender(); },
  });
}
function routineEdit(id) {
  const p = P(); const isNew = !id; const d = isNew ? { id: uid('d'), time: '09:00', title: '', desc: '', tag: '' } : p.daily.find(x => x.id === id);
  formModal({
    title: isNew ? '루틴 추가' : '루틴 편집', data: d,
    fields: [{ k: 'time', l: '시간', t: 'time' }, { k: 'tag', l: '태그', t: 'text' }, { k: 'title', l: '할 일', t: 'text', full: true }, { k: 'desc', l: '설명', t: 'textarea', full: true }],
    onSave: v => { Object.assign(d, v); if (isNew) p.daily.push(d); p.daily.sort((a, b) => a.time.localeCompare(b.time)); save(); rerender(); },
    onDelete: isNew ? null : () => { p.daily.splice(p.daily.indexOf(d), 1); save(); rerender(); },
  });
}

// ════════════════════════════════════════ 뷰: 프롬프트
function promptVars(body) { return [...new Set([...(body || '').matchAll(/\{\{\s*([^}]+?)\s*\}\}/g)].map(m => m[1]))]; }
function vPrompts() {
  const p = P(), u = U(); const cats = [...new Set(p.prompts.map(x => x.category || '기타'))];
  const q = (u.pQ || '').toLowerCase();
  let list = p.prompts.filter(x => u.pCat === 'all' || (u.pCat === 'fav' ? x.fav : u.pCat === 'recent' ? x.lastUsed : (x.category || '기타') === u.pCat));
  if (q) list = list.filter(x => (x.title + ' ' + x.body + ' ' + (x.tags || []).join(' ')).toLowerCase().includes(q));
  if (u.pCat === 'recent') list.sort((a, b) => (b.lastUsed || '').localeCompare(a.lastUsed || ''));
  const fi = (k, l, n) => `<div class="fi ${u.pCat === k ? 'on' : ''}" data-a="pcat" data-c="${esc(k)}"><span>${l}</span><span class="n">${n}</span></div>`;
  return `<div class="plib">
    <div class="card pfilter">
      ${fi('all', '◈ 전체', p.prompts.length)}${fi('fav', '★ 즐겨찾기', p.prompts.filter(x => x.fav).length)}${fi('recent', '◷ 최근 사용', p.prompts.filter(x => x.lastUsed).length)}
      <div class="sect-t" style="margin:14px 10px 6px">카테고리</div>
      ${cats.map(c => fi(c, esc(c), p.prompts.filter(x => (x.category || '기타') === c).length)).join('')}
      ${p.root === 'TRICKESS' ? `<button class="btn sm" style="width:100%;margin-top:14px;justify-content:center" data-a="kitsync" title="프롬프트_가져오기.bat 실행 후 누르세요">⟳ 키트 동기화</button>` : ''}
    </div>
    <div>
      <div class="row" style="margin-bottom:14px"><input class="inp" id="pq" placeholder="⌕ 프롬프트 검색 (제목 · 내용 · 태그)" value="${esc(u.pQ)}" style="flex:1"><button class="btn pri" data-a="pnew">＋ 새 프롬프트</button></div>
      <div class="pgrid">${list.map(x => { const vars = promptVars(x.body); return `
        <div class="pcard" data-a="popen" data-id="${x.id}">
          <div class="pt"><span>${esc(x.title)}</span><button class="star ${x.fav ? 'on' : ''}" data-a="pfav" data-id="${x.id}" title="즐겨찾기">★</button></div>
          <div class="row wrap" style="gap:5px"><span class="pill acc">${esc(x.category || '기타')}</span>${x.tool ? `<span class="pill">${esc(x.tool)}</span>` : ''}${vars.length ? `<span class="pill cy">{{ }} ${vars.length}</span>` : ''}${x.kit ? '<span class="pill" title="TRICKESS 프롬프트 키트에서 가져옴">KIT</span>' : ''}</div>
          <pre>${esc(x.body.slice(0, 400))}</pre>
          <div class="pf">${(x.tags || []).filter(t => t !== x.category).slice(0, 3).map(t => `<span class="faint" style="font-size:11px">#${esc(t)}</span>`).join('')}${x.uses ? `<span class="faint" style="font-size:11px">· ${x.uses}회</span>` : ''}<button class="btn sm" data-a="pcopy" data-id="${x.id}">⧉ 복사</button></div>
        </div>`; }).join('') || '<div class="empty" style="grid-column:1/-1">프롬프트가 없어요</div>'}</div>
    </div>
  </div>`;
}
afterRender.prompts = () => {
  const q = $('#pq'); if (q) q.addEventListener('input', debounce(() => { U().pQ = q.value; rerender(); setTimeout(() => { const n = $('#pq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }); }, 180));
};
function copyText(t) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(t).catch(() => fallbackCopy(t));
  fallbackCopy(t); return Promise.resolve();
}
function fallbackCopy(t) { const a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); }
function usePrompt(x, text) { copyText(text); x.uses = (x.uses || 0) + 1; x.lastUsed = new Date().toISOString(); save(); toast('클립보드에 복사했어요', '⧉'); }
function pcopy(id) { const x = P().prompts.find(y => y.id === id); if (!x) return; if (promptVars(x.body).length) return popen(id); usePrompt(x, x.body); rerender(); }
function popen(id) {
  const x = P().prompts.find(y => y.id === id); if (!x) return; const vars = promptVars(x.body); const vals = {};
  const fill = () => x.body.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (_, k) => vals[k] ? vals[k] : `{{${k}}}`);
  const hl = t => esc(t).replace(/\{\{\s*([^}]+?)\s*\}\}/g, '<span class="var">{{$1}}</span>');
  const mo = modal({
    title: x.title, wide: true,
    body: `<div class="row wrap" style="gap:6px;margin-bottom:14px"><span class="pill acc">${esc(x.category || '')}</span>${x.tool ? `<span class="pill">${esc(x.tool)}</span>` : ''}${(x.tags || []).map(t => `<span class="pill">#${esc(t)}</span>`).join('')}${x.source ? `<span class="pill" style="cursor:pointer" data-a="opensrc" data-src="${esc(x.source)}">⎘ ${esc(x.source.split('/').pop())}</span>` : ''}</div>
      ${vars.length ? `<div class="sect-t">빈칸 채우기</div><div class="form" style="margin-bottom:16px">${vars.map(v => `<div class="field"><label>${esc(v)}</label><input data-var="${esc(v)}" placeholder="${esc(v)}"></div>`).join('')}</div>` : ''}
      <div class="pview" id="pv">${hl(x.body)}</div>`,
    foot: `<button class="btn danger l" data-a="pdel" data-id="${x.id}">삭제</button><button class="btn" data-a="pedit" data-id="${x.id}">✎ 편집</button><button class="btn pri" id="pcopybtn">⧉ ${vars.length ? '채워서 ' : ''}복사</button>`,
  });
  $$('[data-var]', mo.el).forEach(i => i.addEventListener('input', () => { vals[i.dataset.var] = i.value; $('#pv', mo.el).innerHTML = hl(fill()); }));
  $('[data-var]', mo.el)?.focus();
  $('#pcopybtn', mo.el).onclick = () => { usePrompt(x, fill()); mo.close(); rerender(); };
}
function pedit(id) {
  const p = P(); const isNew = !id; const x = isNew ? { id: uid('u'), title: '', category: U().pCat !== 'all' && U().pCat !== 'fav' && U().pCat !== 'recent' ? U().pCat : '내 프롬프트', tool: '', tags: [], fav: false, body: '' } : p.prompts.find(y => y.id === id);
  formModal({
    title: isNew ? '새 프롬프트' : '프롬프트 편집', wide: true, data: { ...x, tags: (x.tags || []).join(', ') },
    fields: [{ k: 'title', l: '제목', t: 'text', full: true }, { k: 'category', l: '카테고리', t: 'text', list: [...new Set(p.prompts.map(y => y.category))] }, { k: 'tool', l: '사용 도구', t: 'text', list: ['Gemini · ChatGPT', 'Claude Code', 'Claude · Blender', 'Tripo3D', 'Any'] },
      { k: 'tags', l: '태그 (쉼표 구분)', t: 'text', full: true },
      { k: 'body', l: '프롬프트 본문 — {{변수명}} 을 쓰면 복사할 때 빈칸 채우기 창이 떠요', t: 'code', full: true }],
    onSave: v => { v.tags = v.tags.split(',').map(s => s.trim()).filter(Boolean); if (x.kit) v.edited = true; Object.assign(x, v); if (isNew) p.prompts.unshift(x); save(); closeAll(); rerender(); },
  });
}

// ════════════════════════════════════════ 뷰: 결정 & 아이디어
function vDecisions() {
  const p = P(), u = U(); const list = p.decisions.filter(d => u.decFilter === 'all' || d.status === u.decFilter).sort((a, b) => (a.status === 'open' ? 0 : 1) - (b.status === 'open' ? 0 : 1) || (b.date || '').localeCompare(a.date || ''));
  return `<div class="grid g2" style="align-items:start">
    <div class="card"><h3>⚑ 결정 로그 <small>무엇을 왜 정했는지 남겨두기</small><span class="r"><button class="btn sm pri" data-a="decnew">＋ 결정</button></span></h3>
      <div class="seg" style="margin-bottom:14px">${[['all', '전체'], ['open', '확정 필요 ' + p.decisions.filter(d => d.status === 'open').length], ['done', '확정됨']].map(([k, l]) => `<button class="${u.decFilter === k ? 'on' : ''}" data-a="decf" data-f="${k}">${l}</button>`).join('')}</div>
      ${list.map(d => `<div class="dec ${d.status}"><div class="flag" data-a="dectoggle" data-id="${d.id}" title="클릭: 확정/미확정 전환">${d.status === 'open' ? '⚑' : '✓'}</div><div class="dt" style="flex:1;min-width:0"><b>${esc(d.title)}</b><small>${esc(d.date || '')} · ${d.status === 'open' ? '확정 필요' : '확정'}</small>${d.body ? `<p>${inline(d.body)}</p>` : ''}</div><div class="acts"><button class="btn icon sm ghost" data-a="decedit" data-id="${d.id}">✎</button></div></div>`).join('') || '<div class="empty">아직 기록이 없어요</div>'}
    </div>
    <div class="card"><h3>💡 아이디어 인박스 <small>떠오르면 일단 던져두기</small></h3>
      <form data-f="ideaadd" class="addline" style="margin:0 0 14px"><input class="inp" name="t" placeholder="아이디어를 적고 Enter…"></form>
      ${p.ideas.map(i => `<div class="idea"><span>💡</span><div style="flex:1"><div style="line-height:1.55">${esc(i.text)}</div><small class="faint">${esc(i.date || '')}</small></div><div class="acts"><button class="btn sm" data-a="idea2task" data-id="${i.id}" title="칸반 백로그로">→ 할 일</button><button class="btn sm" data-a="idea2dec" data-id="${i.id}" title="결정 로그로">→ 결정</button><button class="btn icon sm ghost" data-a="ideadel" data-id="${i.id}">✕</button></div></div>`).join('') || '<div class="empty">비어 있어요</div>'}
    </div>
  </div>`;
}
function decEdit(id) {
  const p = P(); const isNew = !id; const d = isNew ? { id: uid('q'), date: todayStr(), title: '', status: 'open', body: '' } : p.decisions.find(x => x.id === id);
  formModal({
    title: isNew ? '새 결정' : '결정 편집', data: d,
    fields: [{ k: 'title', l: '무엇을 정하나요', t: 'text', full: true }, { k: 'date', l: '날짜', t: 'date' }, { k: 'status', l: '상태', t: 'select', o: [['open', '확정 필요'], ['done', '확정됨']] }, { k: 'body', l: '내용 · 이유 · 선택지', t: 'textarea', full: true }],
    onSave: v => { Object.assign(d, v); if (isNew) p.decisions.unshift(d); save(); rerender(); },
    onDelete: isNew ? null : () => { p.decisions.splice(p.decisions.indexOf(d), 1); save(); rerender(); },
  });
}

// ════════════════════════════════════════ 모달 & 폼 & 토스트
function modal({ title, body, foot = '', wide }) {
  const el = document.createElement('div'); el.className = 'scrim';
  el.innerHTML = `<div class="modal ${wide ? 'wide' : ''}"><header><h4>${esc(title)}</h4><button class="btn icon ghost" data-a="close">✕</button></header><div class="body">${body}</div>${foot ? `<footer>${foot}</footer>` : ''}</div>`;
  el.addEventListener('mousedown', e => { if (e.target === el) close(); });
  document.body.appendChild(el);
  const close = () => { el.remove(); if (openHeroModal?.el === el) openHeroModal = null; };
  const m = { el, close }; el._m = m; return m;
}
function closeAll() { $$('.scrim').forEach(s => s._m ? s._m.close() : s.remove()); }
function formModal({ title, fields, data, onSave, onDelete, wide }) {
  const f = (x) => {
    if (x.t === 'spacer') return '<div></div>';
    const v = data[x.k] ?? ''; const id = 'f_' + x.k; const cls = x.full ? 'field full' : 'field';
    let inp;
    if (x.t === 'select') inp = `<select id="${id}" name="${x.k}">${x.o.map(([k, l]) => `<option value="${esc(k)}" ${String(v) === String(k) ? 'selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    else if (x.t === 'textarea') inp = `<textarea id="${id}" name="${x.k}">${esc(v)}</textarea>`;
    else if (x.t === 'md' || x.t === 'code') inp = `<textarea id="${id}" name="${x.k}" class="code" spellcheck="false">${esc(v)}</textarea>`;
    else inp = `<input id="${id}" name="${x.k}" type="${x.t}" value="${esc(v)}" ${x.list ? `list="${id}_l"` : ''}>${x.list ? `<datalist id="${id}_l">${x.list.map(o => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}`;
    return `<div class="${cls}"><label for="${id}">${esc(x.l)}</label>${inp}</div>`;
  };
  const mo = modal({ title, wide, body: `<form class="form" id="mform">${fields.map(f).join('')}</form>`, foot: `${onDelete ? '<button class="btn danger l" id="mdel">삭제</button>' : ''}<button class="btn" data-a="close">취소</button><button class="btn pri" id="msave">저장 <kbd style="margin-left:4px">Ctrl ↵</kbd></button>` });
  const form = $('#mform', mo.el);
  const doSave = () => { const v = {}; fields.forEach(x => { if (x.t !== 'spacer') v[x.k] = form.elements[x.k].value; }); mo.close(); onSave(v); };
  $('#msave', mo.el).onclick = doSave;
  form.addEventListener('submit', e => { e.preventDefault(); doSave(); });
  form.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); doSave(); } });
  if (onDelete) $('#mdel', mo.el).onclick = () => { if (confirm('정말 삭제할까요?')) { mo.close(); onDelete(); toast('삭제했어요', '🗑'); } };
  setTimeout(() => form.querySelector('input,textarea,select')?.focus(), 50);
  return mo;
}
function toast(msg, ic = '✓') {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = `<span>${ic}</span><span>${esc(msg)}</span>`;
  $('#toasts').appendChild(t); setTimeout(() => { t.style.transition = '.3s'; t.style.opacity = 0; t.style.transform = 'translateY(10px)'; setTimeout(() => t.remove(), 300); }, 2400);
}

// ════════════════════════════════════════ 명령 팔레트
function palette() {
  const p = P(); const items = [];
  VIEWS.forEach((v, i) => items.push({ ty: '화면', t: v.ic + ' ' + v.l, s: 'Alt+' + (i + 1), go: () => go(v.k) }));
  S.order.forEach(id => items.push({ ty: '프로젝트', t: S.projects[id].icon + ' ' + S.projects[id].name, s: S.projects[id].kr, go: () => switchProj(id) }));
  p.docs.forEach(d => items.push({ ty: '문서', t: d.icon + ' ' + d.title, s: d.group, body: d.body, go: () => go('bible', { doc: d.id, docEdit: false }) }));
  p.heroes.forEach(h => items.push({ ty: '캐릭터', t: h.name + ' ' + h.en, s: h.role, body: h.look + h.strike + h.trick + h.ult, go: () => { go('heroes'); openHero(h.id); } }));
  p.milestones.forEach(m => items.push({ ty: '마일스톤', t: m.code + ' ' + m.name, s: fmtD(m.start) + '–' + fmtD(m.end), body: m.summary, go: () => { go('roadmap'); setTimeout(() => $('#ms-' + m.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60); } }));
  p.prompts.forEach(x => items.push({ ty: '프롬프트', t: x.title, s: x.category, body: x.body, go: () => { go('prompts'); popen(x.id); } }));
  p.tasks.forEach(x => items.push({ ty: '할 일', t: x.title, s: KCOLS.find(c => c.k === x.status)?.l, go: () => taskEdit(x.id) }));
  p.decisions.forEach(x => items.push({ ty: '결정', t: x.title, s: x.status === 'open' ? '확정 필요' : '확정', body: x.body, go: () => decEdit(x.id) }));
  [['＋ 새 할 일', () => taskEdit(null, 'week')], ['＋ 새 프롬프트', () => pedit(null)], ['＋ 새 문서', () => { go('bible'); docMeta(null); }], ['＋ 새 마일스톤', () => msEdit(null)], ['💾 파일로 저장', linkFile], ['⬇ JSON 백업 내려받기', downloadJSON], ['☾ 테마 전환', toggleTheme]].forEach(([t, f]) => items.push({ ty: '실행', t, s: '', go: f }));
  const el = document.createElement('div'); el.className = 'scrim';
  el.innerHTML = `<div class="cmdk"><input placeholder="문서 · 캐릭터 · 프롬프트 · 할 일 검색, 또는 명령 실행…"><div class="res"></div><div class="hint"><span><kbd>↑↓</kbd> 이동</span><span><kbd>Enter</kbd> 열기</span><span><kbd>Esc</kbd> 닫기</span></div></div>`;
  document.body.appendChild(el); el._m = { close: () => el.remove() };
  const inp = $('input', el), res = $('.res', el); let sel = 0, cur = [];
  const draw = () => {
    const q = inp.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    cur = items.map(x => { const hay = (x.t + ' ' + (x.s || '')).toLowerCase(), body = (x.body || '').toLowerCase(); if (!q.every(w => hay.includes(w) || body.includes(w))) return null; const sc = q.reduce((a, w) => a + (hay.includes(w) ? 2 : 1), 0); let snip = ''; if (q[0] && !hay.includes(q[0]) && body.includes(q[0])) { const k = body.indexOf(q[0]); snip = (x.body || '').slice(Math.max(0, k - 20), k + 40).replace(/\s+/g, ' '); } return { ...x, sc, snip }; }).filter(Boolean).sort((a, b) => b.sc - a.sc).slice(0, 60);
    sel = Math.min(sel, Math.max(0, cur.length - 1));
    res.innerHTML = cur.map((x, i) => `<div class="it ${i === sel ? 'on' : ''}" data-i="${i}"><span class="ty">${esc(x.ty)}</span><span class="tt">${esc(x.t)}</span><span class="sn">${esc(x.snip ? '…' + x.snip + '…' : x.s || '')}</span></div>`).join('') || '<div class="faint" style="padding:20px;text-align:center">결과 없음</div>';
    res.querySelector('.on')?.scrollIntoView({ block: 'nearest' });
  };
  const run = i => { const x = cur[i]; if (!x) return; el.remove(); x.go(); };
  inp.addEventListener('input', () => { sel = 0; draw(); });
  inp.addEventListener('keydown', e => { if (e.key === 'ArrowDown') { sel = Math.min(sel + 1, cur.length - 1); draw(); e.preventDefault(); } else if (e.key === 'ArrowUp') { sel = Math.max(sel - 1, 0); draw(); e.preventDefault(); } else if (e.key === 'Enter') run(sel); });
  res.addEventListener('click', e => { const it = e.target.closest('.it'); if (it) run(+it.dataset.i); });
  el.addEventListener('mousedown', e => { if (e.target === el) el.remove(); });
  draw(); inp.focus();
}

// ════════════════════════════════════════ 프로젝트 & 데이터 관리
function switchProj(id) { S.active = id; U().doc = null; U().pipeStep = null; U().pipeHero = null; save(); renderAll(); toast(`${S.projects[id].name} 프로젝트로 전환`, S.projects[id].icon); }
function toggleTheme() { S.theme = S.theme === 'dark' ? 'light' : 'dark'; save(); renderAll(); }
function newProject() {
  formModal({
    title: '새 프로젝트', data: { name: '', kr: '', tagline: '', icon: '◆', accent: '#5CE1FF', accent2: '#B48CFF', tpl: 'blank' },
    fields: [{ k: 'name', l: '프로젝트 이름 (영문)', t: 'text' }, { k: 'kr', l: '한글 이름', t: 'text' }, { k: 'tagline', l: '한 줄 정의', t: 'text', full: true }, { k: 'icon', l: '아이콘 (글자/이모지)', t: 'text' }, { k: 'tpl', l: '시작 템플릿', t: 'select', o: [['blank', '게임 기본 템플릿 (펜탈과 동일 구조)'], ['copy', '현재 프로젝트 구조 복사 (내용 포함)']] }, { k: 'accent', l: '메인 색', t: 'color' }, { k: 'accent2', l: '보조 색', t: 'color' }],
    onSave: v => {
      if (!v.name.trim()) return toast('이름을 입력해주세요', '⚠');
      const id = v.name.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString(36).slice(-3);
      const base = v.tpl === 'copy' ? clone(P()) : clone(window.RS_SEEDS.pental);
      const proj = hydrate(Object.assign(base, { id, name: v.name, kr: v.kr, tagline: v.tagline, icon: v.icon, accent: v.accent, accent2: v.accent2, cover: v.tpl === 'copy' ? base.cover : '', root: v.tpl === 'copy' ? base.root : '', status: '컨셉 단계', dailyLog: {}, _kitMerged: true }));
      S.projects[id] = proj; S.order.push(id); switchProj(id);
    },
  });
}
function projSettings() {
  const p = P();
  formModal({
    title: `${p.name} 프로젝트 설정`, data: p,
    fields: [{ k: 'name', l: '이름', t: 'text' }, { k: 'kr', l: '한글 이름', t: 'text' }, { k: 'tagline', l: '한 줄 정의', t: 'text', full: true }, { k: 'status', l: '현재 단계 문구', t: 'text', full: true }, { k: 'icon', l: '아이콘', t: 'text' }, { k: 'cover', l: '대표 이미지 경로', t: 'text' }, { k: 'accent', l: '메인 색', t: 'color' }, { k: 'accent2', l: '보조 색', t: 'color' }],
    onSave: v => { Object.assign(p, v); save(); renderAll(); },
    onDelete: S.order.length > 1 ? () => { delete S.projects[p.id]; S.order = S.order.filter(x => x !== p.id); S.active = S.order[0]; save(); renderAll(); } : null,
  });
  // 초기값 복원 버튼 추가
  const foot = $('.scrim:last-child footer');
  if (window.RS_SEEDS?.[p.id]) { const b = document.createElement('button'); b.className = 'btn'; b.textContent = '↺ 초기값으로'; b.style.marginRight = 'auto'; b.onclick = () => { if (!confirm(`${p.name}을(를) 처음 가져온 상태로 되돌릴까요? 편집한 내용이 사라집니다 (오늘 스냅샷은 남아요).`)) return; S.projects[p.id] = hydrate(clone(window.RS_SEEDS[p.id])); save(); closeAll(); renderAll(); toast('초기값으로 복원했어요', '↺'); }; foot.prepend(b); }
}
function dataMenu() {
  let snaps = []; try { snaps = JSON.parse(localStorage.getItem(SNAP) || '[]'); } catch (e) { }
  const fsOK = !!window.showSaveFilePicker;
  const mo = modal({
    title: '데이터 관리 · 저장', body: `
    <div class="grid g2">
      <div class="card" style="box-shadow:none"><h3>💾 파일 자동 저장</h3><p class="muted" style="margin-top:0;line-height:1.6">JSON 파일 하나를 연결하면 수정할 때마다 그 파일에도 저장돼요. OneDrive 폴더에 두면 다른 PC에서도 이어서 쓸 수 있어요.</p>
        <div class="faint" style="margin-bottom:12px">상태: <b style="color:var(--tx)">${fileH ? esc(fileH.name) + (filePerm ? ' · 연결됨' : ' · 권한 필요') : '연결 안 됨'}</b></div>
        <div class="row wrap">${fsOK ? `<button class="btn pri" data-a="savefile">${fileH ? '다른 파일로 연결' : '파일 연결하기'}</button>${fileH && !filePerm ? '<button class="btn" data-a="reconnect">다시 연결</button>' : ''}<button class="btn" data-a="openfile">📂 파일 열기</button>` : '<span class="faint">이 브라우저는 파일 직접 저장을 지원하지 않아요 → JSON 백업을 써주세요 (Chrome/Edge 권장)</span>'}</div></div>
      <div class="card" style="box-shadow:none"><h3>⇅ 백업 · 이동</h3>
        <div class="row wrap"><button class="btn" data-a="dljson">⬇ JSON 백업</button><button class="btn" data-a="importjson">⬆ JSON 가져오기</button><button class="btn" data-a="exportmd">⇩ 마크다운 문서</button></div>
        <p class="faint" style="font-size:12px;line-height:1.6;margin-bottom:0">브라우저 저장소에도 항상 자동 저장돼요. index.html을 여는 방식(더블클릭 vs 서버)이 바뀌면 저장소가 달라지니 파일 연결을 추천해요.</p></div>
      <div class="card span2" style="box-shadow:none"><h3>◷ 하루 1번 자동 스냅샷 <small>최근 7일</small></h3>
        ${snaps.map((s, i) => `<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span style="flex:1">${fmtDL(s.date)} <span class="faint">${s.at.slice(11, 16)}</span></span><button class="btn sm" data-a="snaprestore" data-i="${i}">이 시점으로 복원</button></div>`).join('') || '<div class="faint">아직 없어요</div>'}
      </div>
    </div>`, wide: true,
  });
  return mo;
}
function exportMd() {
  const p = P(); const L = [];
  L.push(`# ${p.name} ${p.kr ? '(' + p.kr + ')' : ''} — 로드맵`, '', `> ${p.tagline || ''}`, '', `내보낸 날짜: ${todayStr()} · 전체 진행률 ${projProg(p).p}%`, '');
  L.push('## 로드맵', '');
  p.milestones.forEach(m => { L.push(`### ${m.code} ${m.name} (${m.start} → ${m.end}) — ${MSTAT[m.status][0]} ${msProg(m).p}%`, '', m.summary || '', ''); m.checklist.forEach(c => L.push(`- [${c.d ? 'x' : ' '}] ${c.t}`)); L.push(''); });
  L.push('## 캐릭터', '', '| 이름 | 역할 | HP | 진행 | 스트라이크 | 트릭 | 체크메이트 |', '| :--- | :--- | :--- | :--- | :--- | :--- | :--- |');
  p.heroes.forEach(h => L.push(`| ${h.name} (${h.en}) | ${h.role} | ${h.hp} | ${heroProg(h)}% | ${h.strike} | ${h.trick} | ${h.ult} |`)); L.push('');
  L.push('## 제작 파이프라인', ''); p.pipeline.forEach(s => { L.push(`### ${s.step}. ${s.title} — ${s.tool}`, '', s.body, ''); s.checklist.forEach(c => L.push(`- ${c}`)); L.push(''); });
  L.push('## 하루 루틴', ''); p.daily.forEach(d => L.push(`- **${d.time}** ${d.title} — ${d.desc}`)); L.push('');
  L.push('## 주간 리듬', ''); p.weekly.forEach(w => L.push(`- **${w.day}** ${w.focus}: ${w.items.join(' · ')}`)); L.push('');
  L.push('## 할 일', ''); KCOLS.forEach(c => { L.push(`### ${c.l}`); p.tasks.filter(t => t.status === c.k).forEach(t => L.push(`- [${c.k === 'done' ? 'x' : ' '}] ${t.title}${t.tag ? ' #' + t.tag : ''}`)); L.push(''); });
  L.push('## 결정 로그', ''); p.decisions.forEach(d => L.push(`- ${d.status === 'open' ? '⚑' : '✓'} **${d.title}** (${d.date}) ${d.body}`)); L.push('');
  L.push('## 기획 바이블', ''); p.docs.forEach(d => L.push(`---`, '', `## ${d.icon} ${d.title}`, '', d.body, ''));
  download(`${p.name}_ROADMAP_${todayStr()}.md`, L.join('\n'), 'text/markdown'); toast('마크다운 문서를 내려받았어요', '⇩');
}

// ════════════════════════════════════════ 이벤트
const ACT = {
  view: a => go(a.dataset.v),
  proj: a => a.dataset.id !== S.active && switchProj(a.dataset.id),
  newproj: newProject, projsettings: projSettings, theme: toggleTheme,
  palette, print: () => window.print(), exportmd: exportMd,
  savefile: () => fileH && filePerm ? (writeFile(), toast('파일에 저장했어요 · ' + fileH.name, '💾')) : linkFile(),
  reconnect: reconnectFile, openfile: () => { closeAll(); openFile(); }, datamenu: dataMenu, dljson: downloadJSON,
  importjson: () => { closeAll(); openFile(); },
  snaprestore: a => { const snaps = JSON.parse(localStorage.getItem(SNAP) || '[]'); const s = snaps[+a.dataset.i]; if (!s || !confirm(`${s.date} 시점으로 되돌릴까요?`)) return; S = JSON.parse(s.data); Object.values(S.projects).forEach(hydrate); uiDefaults(); save(); closeAll(); renderAll(); toast('복원했어요', '↺'); },
  close: a => { const s = a.closest('.scrim'); s?._m ? s._m.close() : s?.remove(); },
  copyhex: a => { copyText(a.dataset.hex); toast(a.dataset.hex + ' 복사', '🎨'); },
  opensrc: a => { const src = a.dataset.src; const path = src.startsWith('TRICKESS') || !src.includes(':') ? '../' + src : src; copyText(src.replace(/\//g, '\\')); window.open(encodeURI(path), '_blank'); toast('경로 복사 + 새 탭에서 열기', '⎘'); },
  // 체크리스트
  chk: (a, e) => { if (e.target.closest('.x')) return; const list = resolveChk(a.dataset.ctx); const c = list[+a.dataset.i]; c.d = !c.d; save(); rerender(); if (c.d) toast('완료: ' + c.t.replace(/\*\*/g, ''), '✓'); },
  chkdel: a => { const list = resolveChk(a.dataset.ctx); list.splice(+a.dataset.i, 1); save(); rerender(); },
  mdcheck: a => { const [k, id] = a.dataset.ctx.split(':'); if (k === 'doc') { const d = P().docs.find(x => x.id === id); d.body = toggleMdLine(d.body, +a.dataset.line); save(); rerender(); } },
  // 로드맵
  gscale: a => { U().gScale = a.dataset.s; save(); renderView(); },
  msnew: () => msEdit(null), msedit: a => msEdit(a.dataset.id),
  mscycle: a => { const m = P().milestones.find(x => x.id === a.dataset.id); const o = ['todo', 'doing', 'done', 'hold']; m.status = o[(o.indexOf(m.status) + 1) % o.length]; save(); rerender(); },
  // 바이블
  doc: a => { U().doc = a.dataset.id; save(); renderView(); },
  docmode: a => { U().docEdit = a.dataset.m === '1'; save(); rerender(); },
  docmeta: () => docMeta(U().doc), docnew: () => docMeta(null),
  mdins: a => { const ed = $('#doced'); if (!ed) return; const s = a.dataset.s; const pre = ed.selectionStart > 0 && ed.value[ed.selectionStart - 1] !== '\n' && /^(#|-|>|\||```)/.test(s) ? '\n' : ''; ed.setRangeText(pre + s, ed.selectionStart, ed.selectionEnd, 'end'); ed.focus(); ed.dispatchEvent(new Event('input')); },
  // 캐릭터
  hero: a => openHero(a.dataset.id), heronew: () => heroEdit(null), heroedit: a => { closeAll(); heroEdit(a.dataset.id); },
  herodel: a => { if (!confirm('이 캐릭터를 삭제할까요?')) return; const p = P(); p.heroes = p.heroes.filter(h => h.id !== a.dataset.id); save(); closeAll(); rerender(); },
  herorole: a => { U().heroRole = a.dataset.r; save(); renderView(); },
  stage: a => { const h = heroById(a.dataset.h); const k = a.dataset.s; h.stages[k] = ((h.stages[k] || 0) + 1) % 3; save(); rerender(); openHeroModal?.refresh(); },
  stagedone: a => { const h = heroById(a.dataset.h); h.stages[a.dataset.s] = 2; save(); rerender(); toast(`${h.name} · 단계 완료!`, '✓'); },
  // 파이프라인
  step: a => { U().pipeStep = a.dataset.id; save(); rerender(); }, stepedit: a => stepEdit(a.dataset.id), stepnew: () => stepEdit(null),
  pipehero: a => { U().pipeHero = a.dataset.id; save(); rerender(); },
  pipechk: a => { const p = P(), h = U().pipeHero, s = U().pipeStep; const st = p.pipeline.find(x => x.id === s); p.pipeChecks[h] ||= {}; const arr = p.pipeChecks[h][s] ||= []; arr[+a.dataset.i] = !arr[+a.dataset.i]; const hero = heroById(h); if (st.stage) { const n = st.checklist.filter((_, i) => arr[i]).length; const before = hero.stages[st.stage] || 0; hero.stages[st.stage] = n === st.checklist.length ? 2 : n ? 1 : (before === 2 ? 2 : 0); if (n === st.checklist.length && before !== 2) toast(`${hero.name} · ${st.title} 완료!`, '🎉'); } save(); rerender(); },
  // 일정
  schedtab: a => go('schedule', { schedTab: a.dataset.t }),
  sdate: a => { const d = +a.dataset.d; U().schedDate = d === 0 ? todayStr() : ds(dn(U().schedDate) + d); save(); rerender(); },
  routine: (a, e) => { if (e.target.closest('[data-a="routineedit"]')) return; const p = P(); const d = a.dataset.date; const log = p.dailyLog[d] ||= []; const i = log.indexOf(a.dataset.id); i >= 0 ? log.splice(i, 1) : log.push(a.dataset.id); if (dayDone(p, d) === p.daily.length && i < 0) toast('오늘 루틴 전부 달성! 🔥', '🏆'); save(); rerender(); },
  routineedit: a => routineEdit(a.dataset.id), routinenew: () => routineEdit(null),
  wadd: a => { const w = P().weekly.find(x => x.day === a.dataset.d); w.items.push('새 항목'); save(); rerender(); setTimeout(() => { const els = $$(`[data-witem="${a.dataset.d}"]`); const el = els[els.length - 1]; el?.focus(); document.execCommand('selectAll'); }); },
  wdel: a => { const w = P().weekly.find(x => x.day === a.dataset.d); w.items.splice(+a.dataset.j, 1); save(); rerender(); },
  task: a => taskEdit(a.dataset.id), tasknew: () => taskEdit(null, 'week'),
  ktag: a => { U().kTag = a.dataset.t; save(); rerender(); },
  // 프롬프트
  pcat: a => { U().pCat = a.dataset.c; save(); rerender(); },
  popen: (a, e) => { if (e.target.closest('[data-a="pcopy"],[data-a="pfav"]')) return; popen(a.dataset.id); },
  pcopy: a => pcopy(a.dataset.id), pnew: () => pedit(null), pedit: a => { closeAll(); pedit(a.dataset.id); },
  pfav: a => { const x = P().prompts.find(y => y.id === a.dataset.id); x.fav = !x.fav; save(); rerender(); },
  pdel: a => { if (!confirm('이 프롬프트를 삭제할까요?')) return; const p = P(); p.prompts = p.prompts.filter(x => x.id !== a.dataset.id); save(); closeAll(); rerender(); },
  kitsync: () => { mergeKit(P(), true); save(); rerender(); },
  // 결정 / 아이디어
  decnew: () => decEdit(null), decedit: a => decEdit(a.dataset.id),
  decf: a => { U().decFilter = a.dataset.f; save(); rerender(); },
  dectoggle: a => { const d = P().decisions.find(x => x.id === a.dataset.id); d.status = d.status === 'open' ? 'done' : 'open'; if (d.status === 'done') d.date = todayStr(); save(); rerender(); },
  idea2task: a => { const p = P(); const i = p.ideas.find(x => x.id === a.dataset.id); p.tasks.push({ id: uid('t'), title: i.text, status: 'backlog', tag: '아이디어', pri: 'low' }); p.ideas = p.ideas.filter(x => x !== i); save(); rerender(); toast('칸반 백로그로 옮겼어요', '→'); },
  idea2dec: a => { const p = P(); const i = p.ideas.find(x => x.id === a.dataset.id); p.decisions.unshift({ id: uid('q'), date: todayStr(), title: i.text, status: 'open', body: '' }); p.ideas = p.ideas.filter(x => x !== i); save(); rerender(); toast('결정 로그로 옮겼어요', '⚑'); },
  ideadel: a => { const p = P(); p.ideas = p.ideas.filter(x => x.id !== a.dataset.id); save(); rerender(); },
};
document.addEventListener('click', e => {
  const a = e.target.closest('[data-a]'); if (!a) return;
  if (a.dataset.a === 'mdcheck') { ACT.mdcheck(a, e); return; }
  const fn = ACT[a.dataset.a]; if (fn) { if (a.tagName === 'A' || a.tagName === 'BUTTON') e.preventDefault(); fn(a, e); }
});
document.addEventListener('submit', e => {
  const f = e.target.closest('[data-f]'); if (!f) return; e.preventDefault();
  const v = f.elements.t.value.trim(); if (!v) return; const p = P();
  if (f.dataset.f === 'chkadd') resolveChk(f.dataset.ctx).push({ t: v, d: false });
  else if (f.dataset.f === 'kadd') p.tasks.push({ id: uid('t'), title: v, status: f.dataset.k, tag: '', pri: 'mid' });
  else if (f.dataset.f === 'ideaadd') p.ideas.unshift({ id: uid('i'), text: v, date: todayStr() });
  save(); rerender();
  setTimeout(() => { const sel = f.dataset.ctx ? `[data-f="${f.dataset.f}"][data-ctx="${f.dataset.ctx}"] input` : f.dataset.k ? `[data-f="kadd"][data-k="${f.dataset.k}"] input` : `[data-f="${f.dataset.f}"] input`; $(sel)?.focus(); });
});
document.addEventListener('keydown', e => {
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (!$('.cmdk')) palette(); return; }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); localStorage.setItem(KEY, JSON.stringify(S)); writeFile(); setSave('ok'); toast(fileH && filePerm ? '저장 완료 · ' + fileH.name : '저장 완료 (브라우저)', '💾'); return; }
  if (e.key === 'Escape') { const s = $$('.scrim').pop(); if (s) { s._m ? s._m.close() : s.remove(); } return; }
  if (e.altKey && /^[1-8]$/.test(e.key)) { e.preventDefault(); go(VIEWS[+e.key - 1].k); return; }
  if (!typing && e.key === '/' ) { e.preventDefault(); palette(); }
});
window.addEventListener('beforeunload', () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } });

// ════════════════════════════════════════ 시작
load();
renderAll();
initFile();
window.RS = { get state() { return S; }, save, renderAll };
})();
