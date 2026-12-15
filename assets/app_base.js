;

/* ===== 数据 ===== */
const DB = window.__BANK__ || {};
const ITEMS = DB.items || [];
const _BYID0 = new Map(ITEMS.map(q => [q.id, q]));
const _res = a => (a || []).map(x => (typeof x === 'string' ? _BYID0.get(x) : x)).filter(Boolean);
const _grp = g => { if (!g) return null; const o = Object.assign({}, g); ['single', 'judge', 'multi'].forEach(k => { if (g[k]) o[k] = _res(g[k]); }); return o; };
const PAPERS = (DB.papers || []).map(_grp);
const FAST = _grp(DB.fast) || { name: '速刷', single: [], judge: [], multi: [] };
const CARDS = DB.cards || [];
const CHAPS = DB.chaps || [...new Set(ITEMS.map(q => q.ch).filter(Boolean))];
const META_INFO = DB.meta || {};
const BYID = new Map(ITEMS.map(q => [q.id, q]));
const TYPE_NAME = { 单选: '单项选择题', 判断: '判断题', 多选: '多项选择题', 填空: '填空题' };

/* ===== 存储 ===== */
const KEY = (DB.meta && DB.meta.storageKey) || ('tiku_v1_' + ((DB.meta && DB.meta.id) || 'default'));
const PREF_KEY = 'tiku_prefs_v1';   // 字号/主题跨题库共享
const DEF = { seen: {}, right: {}, wrong: {}, star: {}, hist: {}, exams: [], fs: 16, theme: '', last: null };
function loadPrefs() { try { return JSON.parse(localStorage.getItem(PREF_KEY) || '{}'); } catch (e) { return {}; } }
function savePrefs() { try { localStorage.setItem(PREF_KEY, JSON.stringify({ fs: S.fs, theme: S.theme })); } catch (e) { } }
let S = load();
function load() {
  const p = loadPrefs();
  let o = {};
  try { o = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { }
  return Object.assign({}, DEF, o, { fs: p.fs || 16, theme: p.theme || '' });
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); savePrefs(); } catch (e) { } }
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  document.querySelectorAll('#themeBtn,#mTheme,#sheetTheme').forEach(el => { if (el.id === 'sheetTheme') el.textContent = t === 'dark' ? '切换浅色模式' : '切换深色模式'; else el.textContent = t === 'dark' ? '☀️' : '🌙'; });
}
function boot() {
  if (S.fs) document.documentElement.style.setProperty('--fs', S.fs + 'px');
  applyTheme(S.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
}
boot();

/* ===== 品牌（由题库包 meta 驱动） ===== */
function applyBrand() {
  const name = META_INFO.name || '题库';
  const sub2 = [META_INFO.subtitle, ITEMS.length ? ITEMS.length + ' 题' : ''].filter(Boolean).join(' · ');
  document.title = name + (META_INFO.subtitle ? ' · ' + META_INFO.subtitle : '');
  document.querySelectorAll('[data-brand="name"]').forEach(el => { el.textContent = name; });
  document.querySelectorAll('[data-brand="sub"]').forEach(el => { el.textContent = sub2; });
  document.querySelectorAll('[data-brand="mark"]').forEach(el => { el.textContent = name.slice(0, 1); });
}
applyBrand();

/* ===== 工具 ===== */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1700); }
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const fmt = s => { s = Math.max(0, s | 0); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
const lettersOf = q => q.type === '判断' ? ['A', 'B'] : 'ABCDEFGH'.slice(0, Math.max(2, (q.opts || []).length)).split('');
const optText = (q, k) => q.type === '判断' ? (k === 'A' ? '正确' : '错误') : (q.opts['ABCDEFGH'.indexOf(k)] || '');
const hasOpts = q => q.type !== '判断' && q.opts.some(x => x);
const ansLetters = q => q.type === '判断' ? (q.ans === '正确' ? 'A' : q.ans === '错误' ? 'B' : q.ans) : (q.ans || '');
const ansArr = q => ansLetters(q).split('');
const isRight = (q, g) => g && g.slice().sort().join('') === ansArr(q).sort().join('');
const ansText = q => q.type === '判断' ? (ansLetters(q) === 'A' ? '正确' : '错误') : (q.ans || '').split('').join('、');
function mark(id, ok, mode) {
  S.seen[id] = 1; S.right[id] = ok ? 1 : 0;
  const h = S.hist[id] || { a: 0, r: 0, w: 0 };
  h.a++; h.r += ok ? 1 : 0; h.w += ok ? 0 : 1; h.last = Date.now(); h.mode = mode || 'practice';
  S.hist[id] = h;
  if (ok) { if (S.wrong[id]) { S.wrong[id] = Math.max(0, S.wrong[id] - 1); if (!S.wrong[id]) delete S.wrong[id]; } }
  else S.wrong[id] = (S.wrong[id] || 0) + 1;
  save();
}
function stats() {
  let seen = 0, right = 0;
  ITEMS.forEach(q => { if (S.seen[q.id]) { seen++; if (S.right[q.id]) right++; } });
  return { total: ITEMS.length, seen, right, p: pct(right, ITEMS.length), acc: pct(right, seen) };
}
function chStat(ch) {
  const qs = ITEMS.filter(q => q.ch === ch); let s = 0, r = 0;
  qs.forEach(q => { if (S.seen[q.id]) { s++; if (S.right[q.id]) r++; } });
  return { n: qs.length, s, r, p: pct(s, qs.length), acc: pct(r, s) };
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ===== 导航 ===== */
const VIEWS = ['home', 'practice', 'exam', 'fast', 'cards', 'wrong', 'star', 'bank', 'one', 'stats'];
const META = {
  home: ['学习', '首页'], practice: ['学习', '章节练习'], exam: ['学习', '冲刺试卷'], fast: ['学习', '1小时速刷'],
  cards: ['工具', '考点速记'], wrong: ['工具', '错题本'], star: ['工具', '收藏'], bank: ['工具', '题库记录'], one: ['工具', '题目详情'], stats: ['工具', '统计']
};
function go(v) { location.hash = '#' + v; }
function setNav(view) {
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('on', b.dataset.view === view));
  const more = ['cards', 'wrong', 'star', 'bank', 'one', 'stats'].includes(view);
  document.querySelectorAll('#mtab button').forEach(b => b.classList.toggle('on', b.dataset.view === view || (b.dataset.act === 'more' && more)));
  const sub = $('#mtopSub'); if (sub) sub.textContent = META[view] ? META[view][1] : '题库';
}
function route() {
  const raw = (location.hash || '#home').slice(1);
  const qi = raw.indexOf('?');
  const v = qi >= 0 ? raw.slice(0, qi) : raw;
  const view = VIEWS.includes(v) ? v : 'home';
  if (view === 'one') ONE = new URLSearchParams(qi >= 0 ? raw.slice(qi + 1) : '').get('id') || '';
  if (view !== 'practice') P = null;
  if (view !== 'exam') { E = null; clearInterval(TIMER); }
  if (view !== 'fast') { F = null; clearInterval(TIMER); }
  closeDrawer(); closeSheet();
  setNav(view);
  ({ home: vHome, practice: vPractice, exam: vExam, fast: vFast, cards: vCards, wrong: vWrong, star: vStar, bank: vBank, one: vOne, stats: vStats })[view]();
  try { window.scrollTo(0, 0); } catch (e) { }
}
window.addEventListener('hashchange', route);

/* ===== 通用片段 ===== */
function head(eyebrow, title, lead, actions) {
  return `<div class="page-h">
    <div><div class="eyebrow">${esc(eyebrow)}</div><h1>${esc(title)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}</div>
    ${actions ? `<div class="page-actions">${actions}</div>` : ''}
  </div>`;
}
function ring(p) { return `<div class="ring" style="--p:${p}"><div class="in"><div><b>${p}%</b><small>总掌握度</small></div></div></div>`; }
function chapterBar(ch) {
  const c = chStat(ch);
  return `<button class="chrow" data-act="ch" data-ch="${esc(ch)}">
    <div><div class="nm">${esc(ch)}</div><div class="mt">${c.n} 题 · 已练 ${c.s} · 正确率 ${c.s ? c.acc + '%' : '—'}</div></div>
    <div class="bar"><i style="width:${c.p}%"></i></div>
    <div class="pc">${c.p}%</div>
  </button>`;
}

/* ===== 首页 ===== */
function vHome() {
  const st = stats();
  const wrongN = Object.keys(S.wrong).length, starN = Object.keys(S.star).length;
  const last = S.last;
  const resumeText = last ? `上次练到「${esc(last.ch || '全部章节')}」，共 ${filterObj(last).length} 题` : `题库共 ${ITEMS.length} 题，按章节循序渐进`;
  const recent = S.exams.slice(-3).reverse();
  const weak = CHAPS.map(ch => Object.assign({ ch }, chStat(ch))).filter(x => x.s >= 5).sort((a, b) => a.acc - b.acc)[0];
  const rail = `<aside class="rail">
    <div class="rcard"><div class="rcard-h">学习概览</div>
      <div class="rrow"><span>总掌握度</span><b>${st.p}%</b></div>
      <div class="rrow"><span>已练题目</span><b>${st.seen} / ${st.total}</b></div>
      <div class="rrow"><span>累计正确率</span><b>${st.acc}%</b></div>
      <div class="rrow"><span>错题待复习</span><b>${wrongN}</b></div>
      <div class="rrow"><span>收藏</span><b>${starN}</b></div>
    </div>
    ${weak ? `<div class="rcard"><div class="rcard-h">薄弱章节</div><div class="rbig">${esc(weak.ch)}</div>
      <div class="tiny" style="margin-top:4px">正确率 ${weak.acc}% · 已练 ${weak.s} 题</div>
      <button class="btn soft" data-act="ch" data-ch="${esc(weak.ch)}">去练这一章</button></div>` : ''}
    <div class="rcard"><div class="rcard-h">最近考试<span>${S.exams.length} 次</span></div>
      ${recent.length ? recent.map(e => `<div class="rrow"><span>${esc(e.name)}</span><b>${e.score}</b></div>`).join('') : '<div class="tiny">还没有考试记录</div>'}
      <button class="btn ghost" data-act="go" data-v="exam">去模考</button>
    </div>
  </aside>`;
  app.innerHTML = `<div class="pagegrid"><div>
  <section class="focus">
    <div>
      <div class="eyebrow">今日目标</div>
      <h1>${last ? '接着上次继续' : '开始第一组练习'}</h1>
      <p class="lead">${resumeText}。每天 20 题，两周可以过完一轮。</p>
      <div class="cta">
        <button class="btn primary lg" data-act="resume">${last ? '继续练习' : '开始练习'}</button>
        <button class="btn lg" data-act="go" data-v="bank">题库记录</button>
      </div>
    </div>
    ${ring(st.p)}
  </section>

  <div class="kpis">
    <div class="kpi"><b>${st.seen}</b><span>已练题目 / ${st.total}</span></div>
    <div class="kpi"><b>${st.acc}%</b><span>累计正确率</span></div>
    <div class="kpi"><b>${wrongN}</b><span>错题待复习</span></div>
    <div class="kpi"><b>${starN}</b><span>收藏</span></div>
  </div>


  <section class="section">
    <div class="section-h"><h2>章节进度</h2><span class="more">按题量排序</span></div>
    <div class="chlist">${CHAPS.slice().sort((a, b) => chStat(b).n - chStat(a).n).map(chapterBar).join('')}</div>
  </section>
  <div class="footer">本机进度 · 可选云同步 · v14</div>
  </div>${rail}</div>`;
}
/* ===== 练习 ===== */
let P = null;
let F0 = { ch: '', type: '', kp: '', kw: '', key: false, wrong: false, random: false };
function filterObj(f) {
  let list = ITEMS.filter(q => {
    if (!q.ans) return false;
    if (f.ch && q.ch !== f.ch) return false;
    if (f.type && q.type !== f.type) return false;
    if (f.kp && q.kp !== f.kp) return false;
    if (f.key && !q.key) return false;
    if (f.wrong && !S.wrong[q.id]) return false;
    if (f.kw && !(q.stem.includes(f.kw) || q.opts.join(' ').includes(f.kw))) return false;
    return true;
  });
  if (f.random) list = shuffle(list);
  return list;
}
function vPractice() {
  if (P) return practiceQ();
  const typeCount = { 单选: 0, 判断: 0, 多选: 0, 填空: 0 };
  ITEMS.forEach(q => { if (typeCount[q.type] !== undefined) typeCount[q.type]++; });
  const kps = [...new Set(ITEMS.filter(q => !F0.ch || q.ch === F0.ch).map(q => q.kp))];
  const cnt = {}; ITEMS.forEach(q => { if (!F0.ch || q.ch === F0.ch) cnt[q.kp] = (cnt[q.kp] || 0) + 1; });
  const kpChips = `<button class="kp ${!F0.kp ? 'on' : ''}" data-act="kp" data-kp="">全部</button>` +
    kps.sort((a, b) => cnt[b] - cnt[a]).slice(0, 11).map(k => `<button class="kp ${F0.kp === k ? 'on' : ''}" data-act="kp" data-kp="${esc(k)}">${esc(k)} <span style="opacity:.55">${cnt[k]}</span></button>`).join('');
  const n = filterObj(F0).length;
  const base = filterObj(Object.assign({}, F0, { type: '' }));
  const byType = { 单选: 0, 判断: 0, 多选: 0, 填空: 0 };
  base.forEach(q => { if (byType[q.type] !== undefined) byType[q.type]++; });
  const keyN = filterObj(Object.assign({}, F0, { type: '', key: true, wrong: false })).length;
  const mins = Math.round(base.reduce((a, q) => a + (q.type === '判断' ? 20 : q.type === '多选' ? 60 : 35), 0) / 60);
  const preail = `<aside class="rail">
    <div class="rcard"><div class="rcard-h">本次范围</div>
      <div class="rbig">${n} <small>题</small></div>
      <div class="bar" style="margin:10px 0 10px"><i style="width:${base.length ? Math.round(n / base.length * 100) : 0}%"></i></div>
      <div class="rrow"><span>其中重点</span><b>${keyN}</b></div>
      <div class="rrow"><span>单选 / 判断</span><b>${byType.单选} / ${byType.判断}</b></div>
      <div class="rrow"><span>多选 / 填空</span><b>${byType.多选} / ${byType.填空}</b></div>
      <div class="rrow"><span>预计用时</span><b>${mins} 分钟</b></div>
    </div>
    <div class="rcard"><div class="rcard-h">建议</div><div class="tiny" style="line-height:1.9">先按章节过一轮，再用「只看重点」二轮。错题会自动进错题本，考前只刷错题本即可。</div></div>
  </aside>`;
  app.innerHTML = `
  ${head('学习', '章节练习', '先选范围，再开始。练习中可随时收藏、看依据。', `<button class="btn ghost" data-act="go" data-v="home">返回首页</button>`)}
  <div class="pagegrid"><div class="panel">
    <div class="field"><label>章节</label>
      <div><select class="sel" id="fCh">
        <option value="">全部章节（${ITEMS.length} 题）</option>
        ${CHAPS.map(c => `<option value="${esc(c)}" ${F0.ch === c ? 'selected' : ''}>${esc(c)}（${chStat(c).n}）</option>`).join('')}
      </select></div></div>
    <div class="field"><label>题型</label>
      <div class="seg" id="fType">
        <button class="${!F0.type ? 'on' : ''}" data-t="">全部</button>
        <button class="${F0.type === '单选' ? 'on' : ''}" data-t="单选">单选 ${typeCount.单选}</button>
        <button class="${F0.type === '判断' ? 'on' : ''}" data-t="判断">判断 ${typeCount.判断}</button>
        <button class="${F0.type === '多选' ? 'on' : ''}" data-t="多选">多选 ${typeCount.多选}</button>
        <button class="${F0.type === '填空' ? 'on' : ''}" data-t="填空">填空 ${typeCount.填空}</button>
      </div></div>
    <div class="field"><label>知识点</label><div class="kpcloud" id="kpCloud">${kpChips}</div></div>
    <div class="field"><label>搜索</label><div><input class="search" id="fKw" placeholder="输入关键词，如 听证、查封、期限" value="${esc(F0.kw)}"></div></div>
    <div class="field"><label>筛选</label><div class="row" style="gap:18px">
      <label class="switch"><input type="checkbox" id="fKey" ${F0.key ? 'checked' : ''}>只看重点（${ITEMS.filter(q => q.key).length}）</label>
      <label class="switch"><input type="checkbox" id="fWrong" ${F0.wrong ? 'checked' : ''}>只练错题（${Object.keys(S.wrong).length}）</label>
    </div></div>
    <div class="startline">
      <div class="n">将练习 <b id="fN">${n}</b> 题</div>
      <div class="row">
        <button class="btn" data-act="random" id="fRand">${F0.random ? '随机顺序' : '顺序排列'}</button>
        <button class="btn primary lg" data-act="start">开始练习</button>
      </div>
    </div>
  </div>${preail}</div>
  <div class="footer">快捷键 <kbd>A</kbd>–<kbd>D</kbd> 选择 · <kbd>Enter</kbd> 提交 / 下一题 · <kbd>←</kbd><kbd>→</kbd> 翻题</div>`;
  $('#fCh').addEventListener('change', e => { F0.ch = e.target.value; F0.kp = ''; vPractice(); });
  $('#fType').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; F0.type = b.dataset.t; vPractice(); });
  $('#fKw').addEventListener('input', e => { F0.kw = e.target.value.trim(); $('#fN').textContent = filterObj(F0).length; });
  $('#fKey').addEventListener('change', e => { F0.key = e.target.checked; if (e.target.checked) { F0.wrong = false; $('#fWrong').checked = false; } $('#fN').textContent = filterObj(F0).length; });
  $('#fWrong').addEventListener('change', e => { F0.wrong = e.target.checked; if (e.target.checked) { F0.key = false; $('#fKey').checked = false; } $('#fN').textContent = filterObj(F0).length; });
}
function startPractice() {
  const list = filterObj(F0);
  if (!list.length) return toast('没有符合条件的题目');
  P = { list, idx: 0, sel: {}, done: {}, from: F0.ch || '全部章节' };
  S.last = Object.assign({}, F0, { id: list[0].id }); save();
  practiceQ();
}
function resumePractice() {
  const f = S.last || {};
  const list = filterObj(f);
  if (!list.length) { F0 = Object.assign({}, f, { kw: '' }); return vPractice(); }
  let idx = list.findIndex(q => q.id === f.id); if (idx < 0) idx = 0;
  P = { list, idx, sel: {}, done: {}, from: f.ch || '全部章节' };
  practiceQ();
}
function practiceQ() {
  const q = P.list[P.idx];
  const done = !!P.done[q.id], sel = P.sel[q.id] || [];
  const answered = Object.keys(P.done).length;
  const rightN = P.list.filter(x => P.done[x.id] && isRight(x, P.sel[x.id] || [])).length;
  S.last = Object.assign({}, S.last || F0, { id: q.id }); save();
  const rail = `<aside class="rail">
    <div class="rcard"><div class="rcard-h">本组进度<span>${answered} 已答</span></div>
      <div class="rbig">${P.idx + 1} <small>/ ${P.list.length}</small></div>
      <div class="bar" style="margin:10px 0 10px"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
      <div class="rrow"><span>答对</span><b>${rightN}</b></div>
      <div class="rrow"><span>答错</span><b>${Math.max(0, answered - rightN)}</b></div>
    </div>
    <div class="rcard"><div class="rcard-h">本题</div>
      <div class="rrow"><span>章节</span><b>${esc(q.ch)}</b></div>
      <div class="rrow"><span>知识点</span><b>${esc(q.kp)}</b></div>
      <div class="rrow"><span>题型</span><b>${TYPE_NAME[q.type]}</b></div>
      ${q.key ? '<div class="rrow"><span>标记</span><b style="color:var(--warn)">重点</b></div>' : ''}
    </div>
    <div class="rcard"><div class="rcard-h">操作</div>
      <button class="btn soft" data-act="star">${S.star[q.id] ? '★ 取消收藏' : '☆ 收藏本题'}</button>
      <button class="btn ghost" data-act="setup">返回筛选</button>
    </div>
    <div class="rcard"><div class="rcard-h">快捷键</div><div class="tiny" style="line-height:1.9">A–D 选择<br>Enter 提交 / 下一题<br>← → 翻题</div></div>
  </aside>`;
  app.innerHTML = `<div class="pagegrid"><div>
  <div class="qhead">
    <div class="l"><b>第 ${P.idx + 1} 题</b><span class="dot"></span>${esc(P.from)}<span class="dot"></span>${P.list.length} 题</div>
    <div class="row" style="gap:4px">
      <button class="btn" data-act="palette">答题卡</button>
      <button class="star ${S.star[q.id] ? 'on' : ''}" data-act="star">${S.star[q.id] ? '★' : '☆'}</button>
      <button class="btn ghost" data-act="setup">筛选</button>
    </div>
  </div>
  <div class="progress"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
  ${qCard(q, { done, sel })}
  </div>${rail}</div>
  ${palDrawer(P.list, P.idx, x => P.done[x.id] ? (isRight(x, P.sel[x.id] || []) ? 'ok' : 'bad') : (S.hist[x.id] ? 'seen' : ''), 'jumpPractice')}`;
}
function palDrawer(list, idx, statusFn, act) {
  return `<div class="drawer ${PAL ? 'on' : ''}" id="drawer">
    <div class="mask" data-act="paletteClose"></div>
    <div class="pane">
      <div class="section-h" style="margin-bottom:14px"><h3>答题卡</h3><span class="tiny">共 ${list.length} 题</span></div>
      <div class="palette">${list.map((q, i) => `<button class="pal ${statusFn(q)} ${i === idx ? 'cur' : ''}" data-act="${act}" data-i="${i}">${i + 1}</button>`).join('')}</div>
      <div class="tiny" style="margin-top:14px">绿=答对，红=答错，灰=做过，空白=未做。点击题号跳转。</div>
    </div>
  </div>`;
}
function qCard(q, o) {
  const show = o.done;
  const given = o.sel || [];
  const isFill = q.type === '填空';
  const right = show && !isFill ? isRight(q, given) : null;
  const opts = lettersOf(q).map(k => {
    let c = 'opt';
    if (given.includes(k) && !show) c += ' sel';
    if (show) { if (ansArr(q).includes(k)) c += ' ok'; else if (given.includes(k)) c += ' bad'; }
    return `<button class="${c}" data-act="pick" data-k="${k}" ${show ? 'disabled' : ''}>
      <span class="k">${k}</span><span>${esc(optText(q, k))}</span></button>`;
  }).join('');
  const fb = show ? `<div class="fb ${right === false ? 'bad' : right === true ? 'ok' : ''}">
      <div class="h">${isFill ? '参考答案' : right ? '回答正确' : given.length ? '回答错误' : '未作答'}</div>
      <div class="b">正确答案：<b>${esc(ansText(q))}</b></div>
      ${q.ex ? `<div class="b"><b>解析：</b>${esc(q.ex)}</div>` : ''}
      ${q.basis ? `<div class="b" style="color:var(--fg-3)">依据：${esc(q.basis)}</div>` : ''}
      <div class="b" style="color:var(--fg-3)">考点：${esc(q.ch)} / ${esc(q.kp)}${q.bank ? ' · 来源 ' + esc(q.bank) : ''}</div>
    </div>` : '';
  const fillBlock = isFill ? `<div class="fillbox" style="margin-bottom:4px">
      <div class="tiny" style="margin-bottom:8px">填空题：先在纸上写出答案，再对照参考答案。</div>
      ${show ? '<div class="row" style="gap:8px;margin-top:10px"><button class="btn yes" data-act="selfOk">我答对了</button><button class="btn no" data-act="selfNo">我答错了</button></div>'
      : '<button class="btn primary" data-act="submitFill">对照答案</button>'}
    </div>` : `<div class="opts">${opts}</div>`;
  return `<article class="q">
    <div class="meta">
      <span class="t">${TYPE_NAME[q.type] || q.type}</span><span class="dot"></span>
      <span>${esc(q.ch)} · ${esc(q.kp)}</span>
      ${q.no ? '<span class="dot"></span><span>原题号 ' + q.no + '</span>' : ''}
      ${q.gid ? '<span class="dot"></span><span>全局 ' + q.gid + '</span>' : ''}
      ${q.key ? '<span class="dot"></span><span class="key">重点</span>' : ''}
      ${S.wrong[q.id] ? '<span class="dot"></span><span style="color:var(--bad)">错过 ' + S.wrong[q.id] + ' 次</span>' : ''}
    </div>
    <h2 class="text">${esc(q.stem)}</h2>
    ${fillBlock}
    ${fb}
    ${o.mode === 'exam' ? '' : `<div class="qact">
      <button class="btn" data-act="prev" ${P && P.idx === 0 ? 'disabled' : ''}>上一题</button>
      <span class="hint">${q.type === '多选' ? '多选题：选全且不选错才得分' : ''}</span>
      <div class="r">
        ${!show ? '<button class="btn primary" data-act="submit">提交答案</button>'
      : '<button class="btn primary" data-act="next">下一题</button>'}
      </div>
    </div>`}
  </article>`;
}
function pick(k) {
  const q = P.list[P.idx]; if (P.done[q.id]) return;
  let sel = P.sel[q.id] || [];
  if (q.type === '多选') sel = sel.includes(k) ? sel.filter(x => x !== k) : sel.concat(k).sort();
  else sel = [k];
  P.sel[q.id] = sel; practiceQ();
}
function submitPractice() {
  const q = P.list[P.idx]; if (P.done[q.id]) return;
  const sel = P.sel[q.id] || []; if (!sel.length) return toast('先选一个答案');
  P.done[q.id] = true; mark(q.id, isRight(q, sel), 'practice'); practiceQ();
}
function nextQ() {
  if (P.idx < P.list.length - 1) { P.idx++; practiceQ(); }
  else { toast('本组已练完'); const from = P.from; P = null; vPractice(); }
}
function prevQ() { if (P && P.idx > 0) { P.idx--; practiceQ(); } }

/* ===== 试卷 ===== */
let E = null, TIMER = null, PAL = false;
function vExam() { if (E) return E.submitted ? examResult() : examRun(); examList(); }
function examList() {
  const list = PAPERS.map((p, i) => {
    const best = S.exams.filter(x => x.name === p.name).sort((a, b) => b.score - a.score)[0];
    return `<div class="paper">
      <div><div class="nm">${esc(p.name)} ${best ? `<span class="best">最高 ${best.score} 分</span>` : ''}</div>
      <div class="meta">25 单选 · 10 判断 · 20 多选 · 满分 100 · 建议 60 分钟</div></div>
      <button class="btn primary" data-act="startExam" data-i="${i}">开始考试</button>
    </div>`;
  }).join('');
  app.innerHTML = `${head('学习', '冲刺试卷', `${PAPERS.length} 套题覆盖各章，交卷后自动判分并给出逐题解析。`, `<button class="btn ghost" data-act="go" data-v="home">返回首页</button>`)}
    <div class="plist two">${list}</div>
    <div class="section"><div class="section-h"><h2>计分规则</h2></div>
      <div class="panel" style="padding:16px 18px"><div class="muted" style="font-size:13.5px;line-height:1.9">单选每题 2 分、多选每题 2 分（错选、漏选不得分）、判断每题 1 分，满分 100 分。考试中可打开答题卡跳题，交卷后逐题查看解析。</div></div>
    </div>`;
}
function startExam(i) {
  const p = PAPERS[i];
  E = { paper: p, name: p.name, idx: 0, ans: {}, start: Date.now(), left: 3600, submitted: false };
  TIMER = setInterval(tick, 1000); examRun();
}
function tick() {
  if (!E || E.submitted) return;
  E.left = 3600 - Math.floor((Date.now() - E.start) / 1000);
  const el = $('#timer'); if (el) { el.textContent = fmt(E.left); el.classList.toggle('warn', E.left <= 300); }
  if (E.left <= 0) submitExam(true);
}
const examAll = () => [...E.paper.single, ...E.paper.judge, ...E.paper.multi];
function examRun() {
  const all = examAll(), q = all[E.idx];
  const doneN = all.filter(x => (E.ans[x.id] || []).length).length;
  const pal = all.map((x, i) => `<button class="pal ${(E.ans[x.id] || []).length ? 'done' : ''} ${i === E.idx ? 'cur' : ''}" data-act="jumpExam" data-i="${i}">${i + 1}</button>`).join('');
  app.innerHTML = `<div class="pagegrid"><div>
  <div class="exambar">
    <div class="l"><span class="nm">${esc(E.name)}</span><span class="tiny">已答 ${doneN}/${all.length}</span></div>
    <div class="row" style="gap:10px">
      <span class="timer ${E.left <= 300 ? 'warn' : ''}" id="timer">${fmt(E.left)}</span>
      <button class="btn" data-act="palette">答题卡</button>
      <button class="btn primary" data-act="submitExam">交卷</button>
    </div>
  </div>
  <div class="progress"><i style="width:${(E.idx + 1) / all.length * 100}%"></i></div>
  ${qCard(q, { done: false, sel: E.ans[q.id] || [], mode: 'exam' })}
  <div class="row" style="justify-content:space-between;margin-top:14px">
    <button class="btn" data-act="prevExam" ${E.idx === 0 ? 'disabled' : ''}>上一题</button>
    <button class="btn primary" data-act="nextExam">${E.idx === all.length - 1 ? '最后一题' : '下一题'}</button>
  </div>
  </div>
  <aside class="rail">
    <div class="rcard"><div class="rcard-h">答题卡<span>${doneN}/${all.length}</span></div>
      <div class="palette">${pal}</div>
      <div class="tiny" style="margin-top:12px">蓝色为已作答，点击题号跳转。</div>
      <button class="btn primary" data-act="submitExam">交卷</button>
    </div>
    <div class="rcard"><div class="rcard-h">计时</div>
      <div class="tiny" style="line-height:1.9">单选 2 分 · 多选 2 分（错选漏选不得分）· 判断 1 分，满分 100。</div>
    </div>
  </aside></div>
  <div class="drawer ${PAL ? 'on' : ''}" id="drawer">
    <div class="mask" data-act="paletteClose"></div>
    <div class="pane">
      <div class="section-h" style="margin-bottom:14px"><h3>答题卡</h3><span class="tiny">${doneN}/${all.length} 已答</span></div>
      <div class="palette">${pal}</div>
      <div class="tiny" style="margin-top:14px">蓝色为已作答，点击题号跳转。</div>
    </div>
  </div>`;
}
function examPick(k) {
  const q = examAll()[E.idx]; let sel = E.ans[q.id] || [];
  if (q.type === '多选') sel = sel.includes(k) ? sel.filter(x => x !== k) : sel.concat(k).sort();
  else sel = [k];
  E.ans[q.id] = sel; examRun();
}
function submitExam(auto) {
  if (!E || E.submitted) return;
  const all = examAll(), un = all.filter(q => !(E.ans[q.id] || []).length).length;
  if (!auto && un && !confirm(`还有 ${un} 题未作答，确定交卷？`)) return;
  let score = 0, rn = 0;
  const detail = all.map(q => {
    const g = E.ans[q.id] || [], ok = isRight(q, g), pt = q.type === '判断' ? 1 : 2;
    if (ok) { score += pt; rn++; } mark(q.id, ok, 'exam');
    return { id: q.id, ok, given: g };
  });
  E.submitted = true; E.score = score; E.rightN = rn; E.detail = detail;
  E.used = 3600 - Math.max(0, E.left);
  clearInterval(TIMER);
  S.exams.push({ name: E.name, score, right: rn, total: all.length, at: new Date().toISOString().slice(0, 10) }); save();
  examResult();
}
function examResult() {
  const all = examAll();
  const byCh = {}; all.forEach((q, i) => { const d = E.detail[i]; byCh[q.ch] = byCh[q.ch] || { n: 0, ok: 0 }; byCh[q.ch].n++; if (d.ok) byCh[q.ch].ok++; });
  const bars = Object.entries(byCh).map(([ch, v]) => `<div class="brow"><span>${esc(ch)}</span><span class="b"><i class="${v.ok / v.n < .6 ? 'low' : v.ok / v.n < .8 ? 'mid' : ''}" style="width:${pct(v.ok, v.n)}%"></i></span><span class="pc">${v.ok}/${v.n}</span></div>`).join('');
  app.innerHTML = `
  <div class="result">
    <div class="lbl">${esc(E.name)} · 已交卷</div>
    <div class="score" style="color:${E.score >= 85 ? 'var(--ok)' : E.score >= 60 ? 'var(--warn)' : 'var(--bad)'}">${E.score}<small> / 100</small></div>
    <div class="kpi3">
      <div><b>${E.rightN}</b><span>答对 / ${all.length} 题</span></div>
      <div><b>${fmt(E.used || (3600 - E.left))}</b><span>用时</span></div>
      <div><b>${pct(E.rightN, all.length)}%</b><span>正确率</span></div>
    </div>
    <div class="row" style="justify-content:center">
      <button class="btn primary" data-act="reviewExam">逐题解析</button>
      <button class="btn" data-act="againExam">再考一次</button>
      <button class="btn ghost" data-act="go" data-v="exam">返回列表</button>
    </div>
  </div>
  <div class="section"><div class="section-h"><h2>章节得分</h2></div><div class="panel"><div class="bars">${bars}</div></div></div>`;
}
function reviewExam() {
  const all = examAll();
  app.innerHTML = `<div class="exambar"><div class="l"><span class="nm">${esc(E.name)} · 逐题解析</span></div>
    <div class="row"><span class="timer">${E.score} 分</span><button class="btn" data-act="palette">答题卡</button><button class="btn ghost" data-act="backResult">返回成绩</button></div></div>
    <div class="plist">${all.map((q, i) => {
    const d = E.detail[i];
    return `<article class="q" id="rq${i}" style="padding:20px 22px">
        <div class="meta"><span class="t" style="color:${d.ok ? 'var(--ok)' : 'var(--bad)'}">${d.ok ? '答对' : '答错'}</span><span class="dot"></span><span>${TYPE_NAME[q.type]}</span><span class="dot"></span><span>${esc(q.ch)} · ${esc(q.kp)}</span><span class="dot"></span><span>第 ${i + 1} 题</span></div>
        <h2 class="text" style="font-size:15.5px">${esc(q.stem)}</h2>
        <div class="opts">${lettersOf(q).map(k => `<div class="opt ${ansArr(q).includes(k) ? 'ok' : (d.given.includes(k) ? 'bad' : '')}"><span class="k">${k}</span><span>${esc(optText(q, k))}</span></div>`).join('')}</div>
        <div class="fb ${d.ok ? 'ok' : 'bad'}"><div class="b">正确答案：<b>${esc(ansText(q))}</b> · 你的答案：${d.given.length ? esc(d.given.join('、')) : '未答'}</div>
        ${q.ex ? `<div class="b"><b>解析：</b>${esc(q.ex)}</div>` : ''}${q.basis ? `<div class="b" style="color:var(--fg-3)">依据：${esc(q.basis)}</div>` : ''}</div>
      </article>`;
  }).join('')}</div>
  <div class="drawer ${PAL ? 'on' : ''}" id="drawer">
    <div class="mask" data-act="paletteClose"></div>
    <div class="pane">
      <div class="section-h" style="margin-bottom:14px"><h3>答题卡</h3><span class="tiny">共 ${all.length} 题 · 点击跳转</span></div>
      <div class="palette">${all.map((q, i) => `<button class="pal ${E.detail[i].ok ? 'ok' : 'bad'} ${i === E.idx ? 'cur' : ''}" data-act="jumpReview" data-i="${i}">${i + 1}</button>`).join('')}</div>
    </div>
  </div>`;
}
function openPalette() { PAL = true; const d = $('#drawer'); if (d) d.classList.add('on'); }
function closeDrawer() { PAL = false; const d = $('#drawer'); if (d) d.classList.remove('on'); }

/* ===== 速刷 ===== */
let F = null;
function vFast() {
  if (F) return F.done ? fastResult() : fastQ();
  const n = FAST.single.length + FAST.judge.length + FAST.multi.length;
  app.innerHTML = `${head('学习', '1 小时速刷', '140 道高频题，60 分钟。看题—显示答案—标记会或不会，结束后只刷不会的。')}
  <div class="panel">
    <div class="row" style="gap:26px;flex-wrap:wrap">
      <div><div class="tiny">题目</div><div style="font-size:22px;font-weight:750">${n} 题</div></div>
      <div><div class="tiny">构成</div><div style="font-size:14px;margin-top:4px">${FAST.single.length} 单选 · ${FAST.judge.length} 判断 · ${FAST.multi.length} 多选</div></div>
      <div><div class="tiny">计时</div><div style="font-size:14px;margin-top:4px">60:00</div></div>
    </div>
    <div class="startline"><div class="n">建议先看「考点速记」再开始，速度会快很多。</div>
      <div class="row"><button class="btn" data-act="go" data-v="cards">看考点速记</button><button class="btn primary lg" data-act="startFast">开始速刷</button></div></div>
  </div>`;
}
function startFast() {
  F = { list: [...FAST.single, ...FAST.judge, ...FAST.multi], idx: 0, reveal: false, known: {}, left: 3600, start: Date.now(), done: false };
  TIMER = setInterval(fastTick, 1000); fastQ();
}
function fastTick() {
  if (!F || F.done) return;
  F.left = 3600 - Math.floor((Date.now() - F.start) / 1000);
  const el = $('#ftimer'); if (el) { el.textContent = fmt(F.left); el.classList.toggle('warn', F.left <= 300); }
  if (F.left <= 0) finishFast();
}
function fastQ() {
  if (F.done) return fastResult();
  const q = F.list[F.idx];
  app.innerHTML = `
  <div class="exambar"><div class="l"><span class="nm">1 小时速刷</span><span class="tiny">${F.idx + 1} / ${F.list.length}</span></div>
    <div class="row" style="gap:10px"><span class="timer" id="ftimer">${fmt(F.left)}</span><button class="btn" data-act="palette">答题卡</button><button class="btn ghost" data-act="endFast">结束</button></div></div>
  <div class="progress"><i style="width:${(F.idx + 1) / F.list.length * 100}%"></i></div>
  <article class="fastq">
    <div class="meta" style="font-size:12px;color:var(--fg-3)">${TYPE_NAME[q.type]} · ${esc(q.ch)} · ${esc(q.kp)}${q.key ? ' · <span style="color:var(--warn);font-weight:650">重点</span>' : ''}</div>
    <div class="text">${esc(q.stem)}</div>
    ${hasOpts(q) ? `<div class="opts">${lettersOf(q).map(k => `<div class="opt"><span class="k">${k}</span><span>${esc(optText(q, k))}</span></div>`).join('')}</div>` : ''}
    ${F.reveal ? `<div class="answer"><b>答案：${esc(ansText(q))}</b>${q.ex ? `<div style="margin-top:6px">${esc(q.ex)}</div>` : ''}${q.basis ? `<div class="tiny" style="margin-top:4px">依据：${esc(q.basis)}</div>` : ''}</div>` : ''}
    ${!F.reveal ? `<div class="row" style="margin-top:20px"><button class="btn primary" data-act="reveal">显示答案</button><span class="tiny">先自己想，再核对</span></div>`
      : `<div class="fastact"><button class="btn no" data-act="fastNo">不会，待会儿再看</button><button class="btn yes" data-act="fastYes">会了，下一题</button></div>`}
  </article>
  ${palDrawer(F.list, F.idx, x => F.known[x.id] === true ? 'ok' : F.known[x.id] === false ? 'bad' : '', 'jumpFast')}`;
}
function fastNext(ok) {
  const q = F.list[F.idx]; F.known[q.id] = ok; mark(q.id, ok, 'fast');
  if (F.idx < F.list.length - 1) { F.idx++; F.reveal = false; fastQ(); } else finishFast();
}
function finishFast() {
  if (!F || F.done) return; F.done = true; clearInterval(TIMER); renderFastResult();
}
function renderFastResult() {
  const all = F.list, no = all.filter(q => F.known[q.id] === false), yes = all.filter(q => F.known[q.id] === true);
  app.innerHTML = `<div class="result"><div class="lbl">速刷结束</div>
    <div class="score">${yes.length}<small> / ${all.length}</small></div>
    <div class="kpi3"><div><b>${yes.length}</b><span>标记会</span></div><div><b>${no.length}</b><span>不会</span></div><div><b>${fmt(3600 - Math.max(0, F.left))}</b><span>用时</span></div></div>
    <div class="row" style="justify-content:center">
      ${no.length ? `<button class="btn primary" data-act="drillNo">只刷不会的 ${no.length} 题</button>` : ''}
      <button class="btn" data-act="go" data-v="cards">看考点速记</button>
      <button class="btn ghost" data-act="go" data-v="home">回首页</button>
    </div></div>`;
}
function drillNo() {
  const no = F.list.filter(q => F.known[q.id] === false);
  F = { list: no, idx: 0, reveal: false, known: {}, left: 1800, start: Date.now(), done: false };
  TIMER = setInterval(fastTick, 1000); fastQ();
}
function fastResult() { return renderFastResult(); }

/* ===== 速记 ===== */
let CK = '';
function vCards() {
  const groups = CARDS.map(g => {
    const items = g.items.filter(it => !CK || (it.k + it.v).includes(CK));
    if (!items.length) return '';
    return `<div class="kcard"><h3>${esc(g.title)}<span>${esc(g.ch)}</span></h3>
      ${items.map(it => `<div class="kitem"><b>${esc(it.k)}</b><span>${esc(it.v)}</span></div>`).join('')}</div>`;
  }).join('');
  app.innerHTML = `${head('工具', '考点速记', '最容易混的时限、数额、程序节点。考前 10 分钟过一遍。',
    `<input class="search" id="ckw" placeholder="搜索考点，如 30日 / 听证 / 罚款" value="${esc(CK)}" style="width:240px">`)}
    <div class="cards">${groups || '<div class="empty"><b>没有匹配的考点</b>换个关键词试试</div>'}</div>`;
  const ck = $('#ckw');
  $('#ckw').addEventListener('input', e => { CK = e.target.value; clearTimeout(window.__ck); window.__ck = setTimeout(() => { vCards(); const n = $('#ckw'); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }, 180); });
}

/* ===== 错题 / 收藏 ===== */
function vWrong() { listView('wrong'); }
function vStar() { listView('star'); }
function listView(kind) {
  const ids = Object.keys(kind === 'wrong' ? S.wrong : S.star).sort((a, b) => kind === 'wrong' ? (S.wrong[b] || 0) - (S.wrong[a] || 0) : 0);
  const qs = ids.map(id => BYID.get(id)).filter(Boolean);
  const title = kind === 'wrong' ? '错题本' : '收藏';
  const lead = kind === 'wrong' ? '答错自动进入，答对后递减；可一键成组重练。' : '练习时点右上角「收藏」加入。';
  app.innerHTML = `${head('工具', title, `${lead} 共 ${qs.length} 题。`,
    `${qs.length ? `<button class="btn primary" data-act="practiceSet" data-kind="${kind}">开始练习</button>` : ''}
     ${kind === 'wrong' && qs.length ? `<button class="btn danger" data-act="clearWrong">清空</button>` : ''}`)}
  ${qs.length ? `<div class="qlist">${qs.map((q, i) => `<button class="qrow" data-act="single" data-id="${q.id}">
      <span class="idx">${i + 1}</span>
      <span style="flex:1;min-width:0"><span class="stem">${esc(q.stem)}</span>
      <span class="m">${TYPE_NAME[q.type]} · ${esc(q.ch)} · ${esc(q.kp)}${kind === 'wrong' ? ' · 错 ' + S.wrong[q.id] + ' 次' : ''}</span></span>
      <span class="go">查看</span></button>`).join('')}</div>`
      : `<div class="empty"><b>还没有题目</b>${kind === 'wrong' ? '做错的题会自动出现在这里' : '练习时点收藏即可加入'}</div>`}`;
}
function practiceSet(kind) {
  const ids = Object.keys(kind === 'wrong' ? S.wrong : S.star);
  const list = ids.map(id => BYID.get(id)).filter(Boolean);
  if (!list.length) return toast('没有题目');
  P = { list: shuffle(list), idx: 0, sel: {}, done: {}, from: kind === 'wrong' ? '错题本' : '收藏' };
  practiceQ();
}
function singleView(id) { const q = BYID.get(id); if (!q) return; P = { list: [q], idx: 0, sel: {}, done: {}, from: '单题' }; practiceQ(); }

/* ===== 统计 ===== */
let ONE = '';
let B0 = { st: 'all', ch: '', q: '', n: 60 };
function bankList() {
  return ITEMS.filter(q => {
    if (B0.ch && q.ch !== B0.ch) return false;
    if (B0.q && !(q.stem.includes(B0.q) || q.opts.join(' ').includes(B0.q))) return false;
    const h = S.hist[q.id];
    if (B0.st === 'undo') return !h;
    if (B0.st === 'wrong') return (h && h.w > 0) || S.wrong[q.id] > 0;
    if (B0.st === 'ok') return h && h.w === 0 && h.r > 0;
    if (B0.st === 'star') return !!S.star[q.id];
    if (B0.st === 'key') return !!q.key;
    return true;
  });
}
function vBank() {
  const list = bankList();
  const shown = list.slice(0, B0.n);
  const tabs = [['all', '全部'], ['undo', '未做'], ['wrong', '答错过'], ['ok', '全对'], ['star', '收藏'], ['key', '重点']];
  const h = S.hist;
  const done = ITEMS.filter(q => h[q.id]).length;
  const rows = shown.map((q, i) => {
    const r = h[q.id];
    const badge = !r ? '<span class="bdg">未做</span>' : r.w ? `<span class="bdg bad">错 ${r.w}</span>` : `<span class="bdg ok">对 ${r.r}</span>`;
    return `<button class="qrow" data-act="openQ" data-id="${q.id}">
      <span class="bi">${i + 1}</span>
      <span class="bt"><b>${esc(q.stem)}</b><small>${esc(q.ch)} / ${esc(q.kp)} · ${esc(q.type)}${q.key ? ' · 重点' : ''}${S.star[q.id] ? ' · ★' : ''}</small></span>
      ${badge}</button>`;
  }).join('');
  app.innerHTML = `${head('工具', '题库记录', '按答题情况筛选全部题目，也可直接搜索题干；点开即可看答案与解析。', `<button class="btn ghost" data-act="go" data-v="home">返回首页</button>`)}
  <section class="section">
    <div class="bankbar">
      <input id="bq" class="input" style="flex:1;min-width:200px" placeholder="搜索题干或选项…" value="${esc(B0.q)}">
      <select id="bst" class="input">${tabs.map(([v, t]) => `<option value="${v}" ${B0.st === v ? 'selected' : ''}>${t}</option>`).join('')}</select>
      <select id="bch" class="input">${['<option value="">全部章节</option>'].concat(CHAPS.map(c => `<option value="${esc(c)}" ${B0.ch === c ? 'selected' : ''}>${esc(c)}</option>`)).join('')}</select>
    </div>
    <div class="tiny" style="margin:10px 0 14px">共 ${list.length} 题 · 已练 ${done} / ${ITEMS.length}${B0.q ? ` · 搜索「${esc(B0.q)}」` : ''}</div>
    <div class="banklist">${rows || '<div class="tiny" style="padding:24px 0">没有符合条件的题目。</div>'}</div>
    ${list.length > B0.n ? `<button class="btn lg" data-act="bankMore" style="margin-top:14px">加载更多（还有 ${list.length - B0.n} 题）</button>` : ''}
  </section>`;
  const q = $('#bq');
  q.addEventListener('input', e => { B0.q = e.target.value.trim(); B0.n = 60; vBank(); q.focus(); q.setSelectionRange(q.value.length, q.value.length); });
  $('#bst').addEventListener('change', e => { B0.st = e.target.value; B0.n = 60; vBank(); });
  $('#bch').addEventListener('change', e => { B0.ch = e.target.value; B0.n = 60; vBank(); });
}
function vOne() {
  const q = ITEMS.find(x => x.id === ONE);
  if (!q) { go('bank'); return; }
  const letters = ansLetters(q).split('');
  const r = S.hist[q.id];
  const opts = q.opts.map((o, i) => {
    const k = 'ABCDEFGH'[i]; if (!o) return '';
    return `<div class="opt ${letters.includes(k) ? 'ok' : ''}" style="cursor:default"><span class="k">${k}</span><span>${esc(o)}</span></div>`;
  }).join('');
  app.innerHTML = `${head('题库记录', '题目详情', `${q.ch} / ${q.kp} · ${q.type}${q.bank ? ' · ' + q.bank : ''}`, `<button class="btn ghost" data-act="go" data-v="bank">返回题库</button>`)}
  <section class="section"><article class="qcard">
    <div class="qmeta"><span>${esc(q.type)}</span><span>${esc(q.ch)}</span>${q.key ? '<span class="tag">重点</span>' : ''}</div>
    <div class="stem">${esc(q.stem)}</div>
    <div class="opts">${opts}</div>
    <div class="fb ok">
      <div class="b">正确答案：<b>${esc(ansText(q))}</b></div>
      ${q.ex ? `<div class="b"><b>解析：</b>${esc(q.ex)}</div>` : ''}
      ${q.basis ? `<div class="b" style="color:var(--fg-3)">依据：${esc(q.basis)}</div>` : ''}
      <div class="b" style="color:var(--fg-3)">答题记录：${r ? `${r.a} 次 · 对 ${r.r} · 错 ${r.w}` : '未做'}</div>
    </div>
    <div class="row" style="margin-top:14px"><button class="btn ${S.star[q.id] ? 'soft' : ''}" data-act="starId" data-id="${q.id}">${S.star[q.id] ? '★ 已收藏' : '☆ 收藏'}</button></div>
  </article></section>`;
}
function cntMode(m) { let n = 0; for (const id in S.hist) if (S.hist[id].mode === m) n++; return n; }
function clearMode(m) {
  const names = { practice: '章节练习记录', exam: '冲刺考试记录', fast: '速刷记录', wrong: '错题本', star: '收藏' };
  if (!confirm(`清空${names[m] || m}？此操作不可恢复。`)) return;
  if (m === 'exam') S.exams = [];
  else if (m === 'wrong') S.wrong = {};
  else if (m === 'star') S.star = {};
  else if (m === 'practice' || m === 'fast') {
    for (const id in S.hist) if (S.hist[id].mode === m) delete S.hist[id];
    S.seen = {}; S.right = {};
    for (const id in S.hist) { S.seen[id] = 1; if (S.hist[id].r > 0) S.right[id] = 1; }
  }
  save(); vStats();
}
function vStats() {
  const st = stats();
  const bars = CHAPS.map(ch => { const c = chStat(ch); const acc = c.s ? c.acc : 0; return `<div class="brow"><span>${esc(ch)}</span><span class="b"><i class="${acc < 60 ? 'low' : acc < 80 ? 'mid' : ''}" style="width:${c.s ? acc : 0}%"></i></span><span class="pc">${c.s ? acc + '%' : '—'}</span></div>`; }).join('');
  const exams = S.exams.slice().reverse().map(e => `<div class="res"><span class="sc ${e.score >= 85 ? 'ok' : e.score >= 60 ? 'mid' : 'low'}">${e.score}</span><span style="flex:1">${esc(e.name)}</span><span class="tiny">${e.right}/${e.total}</span><span class="tiny">${esc(e.at)}</span></div>`).join('') || '<div class="tiny">还没有考试记录</div>';
  app.innerHTML = `${head('工具', '统计', '按已作答题目计算；进度只存在本机浏览器。')}
  <div class="pagegrid"><div>
    <div class="statgrid">
      <div><b>${st.seen}</b><span>已练 / ${st.total}</span></div>
      <div><b>${st.acc}%</b><span>累计正确率</span></div>
      <div><b>${Object.keys(S.wrong).length}</b><span>错题本</span></div>
      <div><b>${Object.keys(S.star).length}</b><span>收藏</span></div>
    </div>
    <div class="section"><div class="section-h"><h2>各章节正确率</h2></div><div class="panel"><div class="bars">${bars}</div></div></div>
  </div>
  <aside class="rail">
    <div class="rcard"><div class="rcard-h">考试记录<span>${S.exams.length} 次</span></div><div class="reslist">${exams}</div></div>
    <div class="rcard"><div class="rcard-h">清空模块</div>
      <div class="tiny" style="margin:2px 0 8px">只清指定模块，其他进度保留。</div>
      <button class="btn ghost" data-act="clearMode" data-m="practice">章节练习记录（${cntMode('practice')}）</button>
      <button class="btn ghost" data-act="clearMode" data-m="exam">冲刺考试记录（${S.exams.length}）</button>
      <button class="btn ghost" data-act="clearMode" data-m="fast">速刷记录（${cntMode('fast')}）</button>
      <button class="btn ghost" data-act="clearMode" data-m="wrong">错题本（${Object.keys(S.wrong).length}）</button>
      <button class="btn ghost" data-act="clearMode" data-m="star">收藏（${Object.keys(S.star).length}）</button>
    </div>
    <div class="rcard"><div class="rcard-h">数据</div>
      <button class="btn soft" data-act="export">导出进度</button>
      <button class="btn ghost" data-act="import">导入进度</button>
      <button class="btn danger" data-act="reset">重置全部</button>
      <div class="tiny" style="margin-top:10px">换设备时导出 JSON，再在新设备导入。</div>
    </div>
  </aside></div>`;
}
/* ===== 交互 ===== */
document.addEventListener('click', e => {
  const v = e.target.closest('[data-view]');
  if (v && !e.target.closest('[data-act]')) { go(v.dataset.view); return; }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  if (act === 'go') return go(b.dataset.v);
  if (act === 'more') return openSheet();
  if (act === 'ch') { F0 = { ch: b.dataset.ch, type: '', kp: '', kw: '', key: false, wrong: false, random: false }; return go('practice'); }
  if (act === 'resume') return resumePractice();
  if (act === 'start') return startPractice();
  if (act === 'setup') { P = null; return vPractice(); }
  if (act === 'random') { F0.random = !F0.random; return vPractice(); }
  if (act === 'kp') { F0.kp = b.dataset.kp; $('#fN').textContent = filterObj(F0).length; document.querySelectorAll('#kpCloud .kp').forEach(x => x.classList.toggle('on', x === b)); return; }
  if (act === 'pick') { if (E && !E.submitted) return examPick(b.dataset.k); return pick(b.dataset.k); }
  if (act === 'submit') return submitPractice();
  if (act === 'submitFill') { const q = P.list[P.idx]; P.done[q.id] = true; return practiceQ(); }
  if (act === 'selfOk') { const q = P.list[P.idx]; mark(q.id, true, 'practice'); P.done[q.id] = true; toast('已记为答对'); return nextQ(); }
  if (act === 'selfNo') { const q = P.list[P.idx]; mark(q.id, false, 'practice'); P.done[q.id] = true; toast('已加入错题本'); return nextQ(); }
  if (act === 'next') return nextQ();
  if (act === 'prev') return prevQ();
  if (act === 'star') { const q = P.list[P.idx]; if (S.star[q.id]) delete S.star[q.id]; else S.star[q.id] = 1; save(); return practiceQ(); }
  if (act === 'startExam') return startExam(+b.dataset.i);
  if (act === 'palette') return openPalette();
  if (act === 'clearMode') return clearMode(b.dataset.m);
  if (act === 'jumpReview') { const i = +b.dataset.i; PAL = false; const dr = $('#drawer'); if (dr) dr.classList.remove('on'); const el = $('#rq' + i); if (el) el.scrollIntoView({ block: 'center' }); return; }
  if (act === 'openQ') { location.hash = '#one?id=' + b.dataset.id; return; }
  if (act === 'bankMore') { B0.n += 60; return vBank(); }
  if (act === 'starId') { const id = b.dataset.id; if (S.star[id]) delete S.star[id]; else S.star[id] = 1; save(); return vOne(); }
  if (act === 'jumpPractice') { P.idx = +b.dataset.i; closeDrawer(); return practiceQ(); }
  if (act === 'jumpFast') { F.idx = +b.dataset.i; F.reveal = false; closeDrawer(); return fastQ(); }
  if (act === 'paletteClose') return closeDrawer();
  if (act === 'jumpExam') { E.idx = +b.dataset.i; closeDrawer(); return examRun(); }
  if (act === 'prevExam') { if (E.idx > 0) E.idx--; return examRun(); }
  if (act === 'nextExam') { if (E.idx < examAll().length - 1) E.idx++; else toast('已是最后一题'); return examRun(); }
  if (act === 'submitExam') return submitExam(false);
  if (act === 'reviewExam') return reviewExam();
  if (act === 'backResult') return examResult();
  if (act === 'againExam') { const nm = E.name; clearInterval(TIMER); E = null; return startExam(PAPERS.findIndex(x => x.name === nm)); }
  if (act === 'startFast') return startFast();
  if (act === 'reveal') { F.reveal = true; return fastQ(); }
  if (act === 'fastYes') return fastNext(true);
  if (act === 'fastNo') return fastNext(false);
  if (act === 'endFast') { if (confirm('结束速刷并查看结果？')) finishFast(); return; }
  if (act === 'drillNo') return drillNo();
  if (act === 'single') return singleView(b.dataset.id);
  if (act === 'practiceSet') return practiceSet(b.dataset.kind);
  if (act === 'clearWrong') { if (confirm('清空错题本？')) { S.wrong = {}; save(); vWrong(); } return; }
  if (act === 'export') {
    const blob = new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = (META_INFO.name || '题库') + '进度_' + new Date().toISOString().slice(0, 10) + '.json'; a.click(); toast('已导出'); return;
  }
  if (act === 'import') {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json';
    inp.onchange = () => { const f = inp.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => { try { S = Object.assign({}, DEF, JSON.parse(r.result)); save(); toast('已导入'); vStats(); } catch (err) { toast('文件格式不对'); } }; r.readAsText(f); };
    inp.click(); return;
  }
  if (act === 'reset') { if (confirm('清空所有练习记录、错题和收藏？不可恢复。')) { localStorage.removeItem(KEY); S = Object.assign({}, DEF); save(); toast('已重置'); vStats(); } return; }
});
function openSheet() { $('#sheetMask').classList.add('on'); }
function closeSheet() { $('#sheetMask').classList.remove('on'); }
$('#sheetMask').addEventListener('click', e => { if (e.target.id === 'sheetMask' || e.target.closest('[data-view]')) closeSheet(); if (e.target.id === 'sheetTheme') { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; S.theme = t; save(); applyTheme(t); } });

/* ===== 主题 / 字号 ===== */
function toggleTheme() { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; S.theme = t; save(); applyTheme(t); }
$('#themeBtn').addEventListener('click', toggleTheme);
$('#mTheme') && $('#mTheme').addEventListener('click', toggleTheme);
function setFs(d) { S.fs = Math.min(20, Math.max(13, (S.fs || 16) + d)); save(); document.documentElement.style.setProperty('--fs', S.fs + 'px'); }
$('#fontPlus').addEventListener('click', () => setFs(1));
$('#fontMinus').addEventListener('click', () => setFs(-1));

/* ===== 键盘 ===== */
document.addEventListener('keydown', e => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
  const inQ = !!(P || (E && !E.submitted)), inF = !!(F && !F.done);
  if (!inQ && !inF) return;
  const k = e.key.toUpperCase();
  if ('ABCDEFGH'.includes(k)) {
    const q = inF ? F.list[F.idx] : (E ? examAll()[E.idx] : P.list[P.idx]);
    if ('ABCDEFGH'.indexOf(k) < (q.type === '判断' ? 2 : (q.opts || []).length)) {
      e.preventDefault();
      if (inF) return;
      if (E) examPick(k); else if (!P.done[q.id]) pick(k);
    }
    return;
  }
  if (e.key === 'Enter') {
    e.preventDefault();
    if (inF) { if (!F.reveal) { F.reveal = true; fastQ(); } return; }
    if (E) { if (E.idx < examAll().length - 1) { E.idx++; examRun(); } return; }
    if (P.done[P.list[P.idx].id]) nextQ(); else submitPractice();
    return;
  }
  if (e.key === 'ArrowRight') { if (inF) return; if (E) { if (E.idx < examAll().length - 1) { E.idx++; examRun(); } } else nextQ(); }
  if (e.key === 'ArrowLeft') { if (inF) return; if (E) { if (E.idx > 0) { E.idx--; examRun(); } } else prevQ(); }
});
window.addEventListener('beforeunload', e => { if (E && !E.submitted) { e.preventDefault(); e.returnValue = '考试尚未交卷'; } });

/* ===== 启动 ===== */
route();

