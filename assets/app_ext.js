
/* ===== v14：练习 / 速刷合并 + 云同步 ===== */
(function () {
  'use strict';

  /* ---------- 移动端题目头部 ---------- */
  (function () {
    const st = document.createElement('style');
    st.textContent = '@media(max-width:980px){.qhead{flex-wrap:wrap}.qhead>.row{width:100%;justify-content:flex-start;gap:6px;flex-wrap:wrap}.qhead>.row .btn{padding:0 10px;height:36px}}.qact [data-act=\"prev\"],.qact [data-act=\"next\"]{display:none!important}';
    document.head.appendChild(st);
  })();

  /* ---------- v15 UI：模式卡 / 双色进度 / 题卡状态 ---------- */
  (function () {
    const st = document.createElement('style');
    st.textContent = `
      .modeblock{padding:4px 0 16px;border-bottom:1px solid var(--line-2);margin-bottom:2px}
      .modeblock-h{display:flex;align-items:baseline;justify-content:space-between;gap:10px;margin-bottom:9px}
      .modeblock-h b{font-size:15px;letter-spacing:.01em}
      .modeblock-h span{font-size:11.5px;color:var(--fg-3)}
      .modecards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .modecard{display:flex;gap:11px;align-items:flex-start;padding:13px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);text-align:left;transition:.16s}
      .modecard:hover{border-color:color-mix(in srgb,var(--accent) 38%,var(--line));background:var(--surface-2)}
      .modecard.on{border-color:var(--accent);background:var(--accent-soft);box-shadow:0 0 0 2px color-mix(in srgb,var(--accent) 16%,transparent)}
      .modecard .mi{width:31px;height:31px;border-radius:9px;display:grid;place-items:center;flex:none;background:var(--surface-2);font-size:16px}
      .modecard.on .mi{background:var(--surface);color:var(--accent)}
      .modecard b{display:block;font-size:14px;margin-bottom:2px}
      .modecard small{display:block;font-size:11.5px;color:var(--fg-3);line-height:1.55}
      .modecard.on small{color:var(--fg-2)}
      .fastrange{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:9px;font-size:11.5px;color:var(--fg-3)}
      .fastrange .chip{padding:4px 9px;border-radius:999px;background:var(--warn-soft);color:var(--warn);font-weight:600}
      .verifyopt{margin-top:10px;font-size:12.5px;color:var(--fg-2)}
      .verifyhint{margin-top:5px;line-height:1.7;color:var(--fg-3)}
      .verifyq{border-color:color-mix(in srgb,var(--warn) 55%,var(--line));box-shadow:0 0 0 2px color-mix(in srgb,var(--warn) 12%,transparent)}
      .verify-badge{display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:var(--warn);background:var(--warn-soft);border-radius:999px;padding:4px 9px;margin-bottom:10px}
      .verifyq .opt.sel{border-color:var(--accent);background:var(--accent-soft)}
      .duo-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
      .duo-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;font-size:12.5px;color:var(--fg-3)}
      .duo-head b{font-size:16px;color:var(--fg);font-variant-numeric:tabular-nums}
      .duo-track{display:flex;height:12px;background:var(--surface-3);border-radius:999px;overflow:hidden;margin:9px 0 8px}
      .duo-track i{height:100%;flex:none;transition:width .35s}
      .duo-track .done{background:var(--accent)}
      .duo-track .fast{background:var(--warn)}
      .duo-legend{display:flex;gap:14px;flex-wrap:wrap;font-size:11.5px;color:var(--fg-3)}
      .duo-legend span{display:inline-flex;align-items:center;gap:5px}
      .duo-legend i{width:8px;height:8px;border-radius:2px;display:inline-block}
      .duo-legend i.fast{background:var(--warn)} .duo-legend i.done{background:var(--accent)}
      .duo-mini{display:flex;height:8px;background:var(--surface-3);border-radius:999px;overflow:hidden}
      .duo-mini i{height:100%;flex:none}
      .duo-mini .done{background:var(--accent)} .duo-mini .fast{background:var(--warn)}
      .chaprow .duo-mini{width:100%}
      .statgrid.five{grid-template-columns:repeat(5,1fr)}
      .statgrid .sm{font-size:11.5px;color:var(--fg-3);margin-top:3px}
      .statgrid .b2{font-size:20px}
      .sync-card-clean{padding:14px 16px}
      .sync-card-clean .rcard-h{margin-bottom:8px}
      .sync-card-clean .tiny{line-height:1.7}
      .pal.p{background:var(--accent-soft);border-color:color-mix(in srgb,var(--accent) 36%,var(--line));color:var(--accent);font-weight:650}
      .pal.f{background:var(--warn-soft);border-color:color-mix(in srgb,var(--warn) 38%,var(--line));color:var(--warn);font-weight:650}
      .pal.both{background:linear-gradient(135deg,var(--accent-soft) 0 50%,var(--warn-soft) 50% 100%);border-color:color-mix(in srgb,var(--accent) 28%,var(--line));color:var(--fg);font-weight:650}
      .pal-legend{display:flex;gap:13px;flex-wrap:wrap;margin-top:14px;font-size:11.5px;color:var(--fg-3)}
      .pal-legend span{display:inline-flex;align-items:center;gap:5px}
      .pal-legend i{width:8px;height:8px;border-radius:2px;display:inline-block}
      .pal-legend i.p{background:var(--accent)} .pal-legend i.f{background:var(--warn)} .pal-legend i.b{background:linear-gradient(135deg,var(--accent) 0 50%,var(--warn) 50% 100%)}
      .palette .pal{position:relative}
      @media(max-width:600px){.modecards{grid-template-columns:1fr}.statgrid.five{grid-template-columns:repeat(2,1fr)}
        .chrow{grid-template-columns:1fr 46px;row-gap:6px}
        .chrow .duo-mini{display:flex;grid-column:1/-1;grid-row:2;width:100%;margin-top:2px}
        .chrow .pc{display:block;grid-column:2;grid-row:1}}
    `;
    document.head.appendChild(st);
  })();

  /* ---------- 模式与共享筛选 ---------- */
  F0.mode = F0.mode || 'practice';
  F0.reveal = typeof F0.reveal === 'boolean' ? F0.reveal : true;
  function normF() {
    F0.mode = F0.mode === 'fast' ? 'fast' : 'practice';
    F0.reveal = typeof F0.reveal === 'boolean' ? F0.reveal : true;
  }
  function modeName() { return F0.mode === 'fast' ? '速刷' : '练习'; }
  function qNo(q) { return q && q.no != null ? q.no : (q ? q.id : ''); }
  const fastCount = ['single', 'judge', 'multi'].reduce((a, k) => a + ((FAST[k] || []).length), 0);
  function fromLabel() { return (F0.ch || '全部章节') + (F0.kp ? ' · ' + F0.kp : ''); }
  function filterCount() { return filterObj(F0).length; }

  /* ---------- 做题 / 速刷双进度 ---------- */
  function ensureProgress(force) {
    if (!S.done || typeof S.done !== 'object') S.done = {};
    if (!S.fast || typeof S.fast !== 'object') S.fast = {};
    if (!S.verified || typeof S.verified !== 'object') S.verified = {};
    if (typeof S.verifyOn !== 'boolean') S.verifyOn = false;
    if (S._progressMigrated && !force) return;
    for (const id in (S.hist || {})) if (S.hist[id] && !S.fast[id]) S.done[id] = 1;
    for (const id in (S.seen || {})) if (!S.done[id] && !S.fast[id]) S.done[id] = 1;
    if (S.last) {
      if (S.last.mode === 'fast' && !S.lastF) S.lastF = S.last;
      else if (S.last.mode !== 'fast' && !S.lastP) S.lastP = S.last;
    }
    S._progressMigrated = 1;
  }
  ensureProgress();

  /* ---------- 全局编号 gid：同一道题在各题库之间共享做题/速刷进度 ---------- */
  const GIDMAP = window.__TIKU_GIDMAP__ || null;
  function gidShareApply(otherBanks, noSave) {
    if (!GIDMAP) return false;
    const cur = (DB.meta && DB.meta.id) || 'default';
    const G = {};
    const addState = (st, ent) => {
      if (!st || !ent || !ent.map) return;
      const mp = ent.map;
      ['seen', 'right', 'star', 'done', 'fast', 'verified'].forEach(k => {
        const o = st[k]; if (!o) return;
        for (const id in o) { const g = mp[id]; if (g && o[id]) (G[g] = G[g] || {})[k] = 1; }
      });
      const w = st.wrong;
      if (w) for (const id in w) { const g = mp[id]; if (!g) continue; const t = G[g] = G[g] || {}; t.wrong = Math.max(t.wrong || 0, w[id] || 0); }
      const h = st.hist;
      if (h) for (const id in h) { const g = mp[id]; if (!g || !h[id]) continue; const t = G[g] = G[g] || {}; if (!t.hist || (h[id].last || 0) > (t.hist.last || 0)) t.hist = h[id]; }
    };
    for (const bid in GIDMAP) {
      const ent = GIDMAP[bid];
      let st = null;
      if (bid === cur) st = S;
      else { try { st = JSON.parse(localStorage.getItem(ent.key || ('tiku_v1_' + bid)) || 'null'); } catch (e) { } }
      addState(st, ent);
      if (otherBanks && otherBanks[bid]) addState(otherBanks[bid], ent);
    }
    let changed = false;
    ITEMS.forEach(q => {
      if (!q.gid) return;
      const s = G[q.gid]; if (!s) return;
      if (s.seen && !S.seen[q.id]) { S.seen[q.id] = 1; changed = true; }
      if (s.right != null && S.right[q.id] == null) { S.right[q.id] = s.right; changed = true; }
      if (s.wrong && (S.wrong[q.id] || 0) < s.wrong) { S.wrong[q.id] = s.wrong; changed = true; }
      if (s.hist && (!S.hist[q.id] || (s.hist.last || 0) > (S.hist[q.id].last || 0))) { S.hist[q.id] = s.hist; changed = true; }
      if (s.star && !S.star[q.id]) { S.star[q.id] = 1; changed = true; }
      if (s.done && !S.done[q.id]) { S.done[q.id] = 1; changed = true; }
      if (s.fast && !S.fast[q.id]) { S.fast[q.id] = 1; changed = true; }
      if (s.verified && !S.verified[q.id]) { S.verified[q.id] = 1; changed = true; }
    });
    if (changed && !noSave) save();
    return changed;
  }
  gidShareApply();
  function progStats() {
    let done = 0, fast = 0, both = 0;
    for (const q of ITEMS) {
      const d = !!(S.done && S.done[q.id]), f = !!(S.fast && S.fast[q.id]);
      if (d) done++; if (f) fast++; if (d && f) both++;
    }
    return { done, fast, both, fastOnly: fast - both, union: done + fast - both, total: ITEMS.length };
  }
  function chapProg(ch) {
    const qs = ITEMS.filter(q => q.ch === ch); let done = 0, fast = 0, both = 0;
    qs.forEach(q => { const d = !!(S.done && S.done[q.id]), f = !!(S.fast && S.fast[q.id]); if (d) done++; if (f) fast++; if (d && f) both++; });
    return { n: qs.length, done, fast, both, fastOnly: fast - both, union: done + fast - both, p: pct(done + fast - both, qs.length) };
  }
  function duoBar(done, fast, total, both, mini) {
    const dp = total ? Math.round(done / total * 100) : 0;
    const fp = total ? Math.round(Math.max(0, fast - (both || 0)) / total * 100) : 0;
    const cls = mini ? 'duo-mini' : 'duo-track';
    return `<div class="${cls}"><i class="done" style="width:${dp}%"></i><i class="fast" style="width:${fp}%"></i></div>`;
  }
  function duoLegend(done, fast, both) {
    return `<div class="duo-legend"><span><i class="done"></i>做题完成 ${done}</span><span><i class="fast"></i>仅速刷 ${Math.max(0, fast - (both || 0))}</span><span>速刷总计 ${fast}${both ? ` · 重合 ${both} 取蓝` : ''}</span></div>`;
  }
  const VERIFY_GAP = 6; // 5 intervening fast questions; due at idx + 6
  const VERIFY_SAMPLE = 10; // sample one fast question per 10 to avoid a 1:1 practice/fast rhythm
  function filterSig(f) { return [f.ch || '', f.type || '', f.kp || '', f.kw || '', f.key ? 1 : 0, f.wrong ? 1 : 0, f.random ? 1 : 0].join('|'); }
  function sameFilter(a, b) { return a && filterSig(a) === filterSig(b); }
  function lastFor(mode) { return mode === 'fast' ? S.lastF : S.lastP; }
  function lastIndexIn(last, list) { if (!last || !last.id) return 0; const i = list.findIndex(q => q.id === last.id); return i < 0 ? 0 : i; }
  function remember(mode, q, idx, preset, reveal) {
    const key = mode === 'fast' ? 'lastF' : 'lastP';
    S[key] = Object.assign({}, F0, { id: q.id, idx, mode, preset: preset || 'filter', at: Date.now(), reveal: mode === 'fast' ? !!reveal : undefined });
  }

  const oldPick = pick;
  const _mark = mark;
  mark = function (id, ok, mode) {
    if (mode !== 'fast') S.done[id] = 1;
    return _mark(id, ok, mode);
  };
  function palState(id, cur) {
    const d = !!(S.done && S.done[id]) || !!(cur && cur.mode === 'practice' && cur.done && cur.done[id]);
    const f = !!(S.fast && S.fast[id]) || !!(cur && cur.mode === 'fast' && ((cur.visited && cur.visited[id]) || (S.fast && S.fast[id])));
    if (d) return 'p';
    if (f) return 'f';
    return '';
  }

  palDrawer = function (list, idx, statusFn, act) {
    return `<div class="drawer ${PAL ? 'on' : ''}" id="drawer">
      <div class="mask" data-act="paletteClose"></div>
      <div class="pane">
        <div class="section-h" style="margin-bottom:14px"><h3>题卡</h3><span class="tiny">共 ${list.length} 题</span></div>
        <div class="palette">${list.map((q, i) => `<button class="pal ${statusFn(q)} ${i === idx ? 'cur' : ''}" data-act="${act}" data-i="${i}">${i + 1}</button>`).join('')}</div>
        <div class="pal-legend"><span><i class="p"></i>做题完成</span><span><i class="f"></i>仅速刷</span><span>两者都有取蓝色</span><span>点击题号跳转</span></div>
      </div>
    </div>`;
  };

  /* ---------- 练习/速刷设置页 ---------- */
  vPractice = function () {
    normF(); ensureProgress();
    if (P) return practiceQ();
    clearInterval(TIMER);
    const TYPES = ['单选', '判断', '多选', '填空'];
    const typeCount = {}, byType = {};
    TYPES.forEach(t => { typeCount[t] = filterObj(Object.assign({}, F0, { type: t })).length; byType[t] = 0; });
    filterObj(Object.assign({}, F0, { type: '' })).forEach(q => { if (byType[q.type] !== undefined) byType[q.type]++; });
    const n = filterObj(F0).length;
    const keyN = filterObj(Object.assign({}, F0, { key: true, wrong: false })).length;
    const wrongN = filterObj(Object.assign({}, F0, { wrong: true, key: false })).length;
    const kpBase = filterObj(Object.assign({}, F0, { kp: '' }));
    const kpMap = {}; kpBase.forEach(q => { kpMap[q.kp] = (kpMap[q.kp] || 0) + 1; });
    const kps = [...new Set(kpBase.map(q => q.kp))].sort((a, b) => (kpMap[b] || 0) - (kpMap[a] || 0)).slice(0, 11);
    if (F0.kp && !kps.includes(F0.kp)) kps.unshift(F0.kp);
    const kpChips = `<button class="kp ${!F0.kp ? 'on' : ''}" data-act="kp" data-kp="">全部 <span class="ct" data-kp-total>${kpBase.length}</span></button>` +
      kps.map(k => `<button class="kp ${F0.kp === k ? 'on' : ''}" data-act="kp" data-kp="${esc(k)}">${esc(k)} <span class="ct" data-kp="${esc(k)}">${kpMap[k] || 0}</span></button>`).join('');
    const chCounts = {}; CHAPS.forEach(c => { chCounts[c] = filterObj(Object.assign({}, F0, { ch: c, kp: '' })).length; });
    const chAllN = filterObj(Object.assign({}, F0, { ch: '', kp: '' })).length;
    const isFast = F0.mode === 'fast';
    const last = lastFor(F0.mode);
    const listForLast = filterObj(F0);
    const resume = !!(last && sameFilter(last, F0) && (!isFast || !last.preset || last.preset === 'filter'));
    const lastIdx = resume ? lastIndexIn(last, listForLast) : 0;
    const mins = Math.round(filterObj(F0).reduce((a, q) => a + (q.type === '判断' ? 20 : q.type === '多选' ? 60 : 35), 0) / 60);
    const modeCards = `<div class="modeblock"><div class="modeblock-h"><b>模式</b><span>两种模式共用下面的范围与筛选</span></div>
      <div class="modecards" id="fMode">
        <button class="modecard ${!isFast ? 'on' : ''}" data-m="practice"><span class="mi">✍</span><span><b>做题练习</b><small>逐题作答、提交判分，自动记录错题和正确率</small></span></button>
        <button class="modecard ${isFast ? 'on' : ''}" data-m="fast"><span class="mi">⚡</span><span><b>答案速刷</b><small>不判对错，默认直接看答案，适合快速过题和记忆</small></span></button>
      </div>
      ${isFast ? `<div class="fastrange"><span>速刷范围</span><button class="chip" data-act="preset" data-preset="hour">${esc(FAST.name || '1 小时速刷')} · ${fastCount} 题</button><button class="chip" data-act="preset" data-preset="all">全量 · ${ITEMS.length} 题</button><span>当前筛选直接用下方开始</span></div>
        <label class="switch verifyopt"><input type="checkbox" id="fVerify" ${S.verifyOn ? 'checked' : ''}>速刷验证（可选）</label>
        <div class="tiny verifyhint">为避免每几题就打断一次，采用“抽样 + 间隔”验证：每 10 道速刷题抽 1 道，在间隔 5 题后以做题模式复现 1 次；题量不足时按最小间隔复现，答完计入做题进度。</div>` : ''}
    </div>`;
    const rail = `<aside class="rail">
      <div class="rcard"><div class="rcard-h">本次范围</div>
        <div class="rbig">${n} <small>题</small></div>
        <div class="bar" style="margin:10px 0 10px"><i style="width:${listForLast.length ? Math.round(n / listForLast.length * 100) : 0}%"></i></div>
        <div class="rrow"><span>其中重点</span><b id="rangeKey">${keyN}</b></div>
        <div class="rrow"><span>单选 / 判断</span><b id="rangeTypeA">${byType.单选} / ${byType.判断}</b></div>
        <div class="rrow"><span>多选 / 填空</span><b id="rangeTypeB">${byType.多选} / ${byType.填空}</b></div>
        <div class="rrow"><span>${isFast ? '速览方式' : '预计用时'}</span><b>${isFast ? (F0.reveal ? '直接显示答案' : '先想再看') : mins + ' 分钟'}</b></div>
      </div>
      ${resume ? `<div class="rcard"><div class="rcard-h">上次位置</div><div class="rbig">第 ${lastIdx + 1} 题</div><div class="tiny" style="margin-top:4px">开始后自动从这里继续。</div></div>` : ''}
      <div class="rcard"><div class="rcard-h">建议</div><div class="tiny" style="line-height:1.9">${isFast ? '速刷不判对错，只记“看过”；题卡里蓝色是做过、黄色是速刷过。' : '多选题按确认后再提交；错题会自动进入错题本，题卡会保留做题与速刷两种进度。'}</div></div>
    </aside>`;
    app.innerHTML = `
    ${head('学习', '练习与速刷', '先选模式，再选范围；同一套筛选，两种学习方式。', `<button class="btn ghost" data-act="go" data-v="home">返回首页</button>`)}
    <div class="pagegrid"><div class="panel">
      ${modeCards}
      <div class="field"><label>章节</label>
        <div><select class="sel" id="fCh">
          <option value="">全部章节（${chAllN} 题）</option>
          ${CHAPS.map(c => `<option value="${esc(c)}" data-ch="${esc(c)}" ${F0.ch === c ? 'selected' : ''}>${esc(c)}（${chCounts[c]}）</option>`).join('')}
        </select></div></div>
      <div class="field"><label>题型</label>
        <div class="seg" id="fType">
          <button class="${!F0.type ? 'on' : ''}" data-t="">全部 <span class="ct" data-type="">${filterObj(Object.assign({}, F0, { type: '' })).length}</span></button>
          ${TYPES.map(t => `<button class="${F0.type === t ? 'on' : ''}" data-t="${t}">${t} <span class="ct" data-type="${t}">${typeCount[t]}</span></button>`).join('')}
        </div></div>
      <div class="field"><label>知识点</label><div class="kpcloud" id="kpCloud">${kpChips}</div></div>
      <div class="field"><label>搜索</label><div><input class="search" id="fKw" placeholder="输入关键词，如 听证、查封、期限" value="${esc(F0.kw)}"></div></div>
      <div class="field"><label>筛选</label><div class="row" style="gap:18px;flex-wrap:wrap">
        <label class="switch"><input type="checkbox" id="fKey" ${F0.key ? 'checked' : ''}>只看重点（<span id="fKeyN">${keyN}</span>）</label>
        <label class="switch"><input type="checkbox" id="fWrong" ${F0.wrong ? 'checked' : ''}>只看错题（<span id="fWrongN">${wrongN}</span>）</label>
        ${isFast ? `<label class="switch"><input type="checkbox" id="fReveal" ${F0.reveal ? 'checked' : ''}>默认直接显示答案</label>` : ''}
      </div></div>
      <div class="startline">
        <div class="n">${isFast ? '将速刷' : '将练习'} <b id="fN">${n}</b> 题 <span class="tiny">· ${isFast ? '不判分，只记看过' : '逐题作答，答完看解析'}${resume ? ` · 自动接上次第 ${lastIdx + 1} 题` : ''}</span></div>
        <div class="row">
          <button class="btn" data-act="random" id="fRand">${F0.random ? '随机顺序' : '顺序排列'}</button>
          <button class="btn primary lg" data-act="start">${resume ? (isFast ? '继续速刷' : '继续练习') : (isFast ? '开始速刷' : '开始练习')}</button>
        </div>
      </div>
    </div>${rail}</div>
    <div class="footer">快捷键 <kbd>A</kbd>–<kbd>D</kbd> 选择 · <kbd>Enter</kbd> 提交 / 下一题 · <kbd>←</kbd><kbd>→</kbd> 翻题</div>`;
    $('#fCh').addEventListener('change', e => { F0.ch = e.target.value; F0.kp = ''; vPractice(); });
    $('#fType').addEventListener('click', e => { const b = e.target.closest('button[data-t]'); if (!b) return; F0.type = b.dataset.t; vPractice(); });
    $('#fMode').addEventListener('click', e => { const b = e.target.closest('button[data-m]'); if (!b) return; F0.mode = b.dataset.m; P = null; vPractice(); });
    $('#fKw').addEventListener('input', e => { F0.kw = e.target.value.trim(); refreshSetupCounts(); });
    $('#fKey').addEventListener('change', e => { F0.key = e.target.checked; if (e.target.checked) { F0.wrong = false; $('#fWrong').checked = false; } refreshSetupCounts(); });
    $('#fWrong').addEventListener('change', e => { F0.wrong = e.target.checked; if (e.target.checked) { F0.key = false; $('#fKey').checked = false; } refreshSetupCounts(); });
    if ($('#fReveal')) $('#fReveal').addEventListener('change', e => { F0.reveal = e.target.checked; });
    if ($('#fVerify')) $('#fVerify').addEventListener('change', e => { S.verifyOn = e.target.checked; save(); });
  };

  function refreshSetupCounts() {
    if (!document.querySelector('#fN')) return;
    const n = filterObj(F0).length;
    document.querySelectorAll('[data-type]').forEach(el => {
      const t = el.dataset.type;
      el.textContent = filterObj(Object.assign({}, F0, { type: t || '' })).length;
    });
    const kpBase = filterObj(Object.assign({}, F0, { kp: '' }));
    document.querySelectorAll('[data-kp-total]').forEach(el => { el.textContent = kpBase.length; });
    document.querySelectorAll('.ct[data-kp]').forEach(el => {
      const k = el.dataset.kp; if (!k) return;
      el.textContent = kpBase.filter(q => q.kp === k).length;
    });
    const keyN = filterObj(Object.assign({}, F0, { key: true, wrong: false })).length;
    const wrongN = filterObj(Object.assign({}, F0, { wrong: true, key: false })).length;
    const fk = document.querySelector('#fKeyN'); if (fk) fk.textContent = keyN;
    const fw = document.querySelector('#fWrongN'); if (fw) fw.textContent = wrongN;
    const fn = document.querySelector('#fN'); if (fn) fn.textContent = n;
    const rk = document.querySelector('#rangeKey'); if (rk) rk.textContent = keyN;
    const bt = { 单选: 0, 判断: 0, 多选: 0, 填空: 0 };
    filterObj(Object.assign({}, F0, { type: '' })).forEach(q => { if (bt[q.type] !== undefined) bt[q.type]++; });
    const rta = document.querySelector('#rangeTypeA'); if (rta) rta.textContent = `${bt.单选} / ${bt.判断}`;
    const rtb = document.querySelector('#rangeTypeB'); if (rtb) rtb.textContent = `${bt.多选} / ${bt.填空}`;
    document.querySelectorAll('#fCh option[data-ch]').forEach(o => {
      const c = o.dataset.ch; o.textContent = `${c}（${filterObj(Object.assign({}, F0, { ch: c, kp: '' })).length}）`;
    });
  }

  /* ---------- 开始 ---------- */
  function buildList(preset) {
    if (preset === 'hour') return [...FAST.single, ...FAST.judge, ...FAST.multi];
    if (preset === 'all') return ITEMS.slice();
    return filterObj(F0);
  }
  startPractice = function (opts) {
    opts = opts || {};
    normF(); ensureProgress();
    const mode = opts.mode || F0.mode || 'practice';
    const preset = opts.preset || 'filter';
    const list = buildList(preset);
    if (!list.length) return toast('没有符合条件的题目');
    clearInterval(TIMER);
    const from = preset === 'hour' ? '1 小时速刷' : preset === 'all' ? '全量速刷' : fromLabel();
    const last = lastFor(mode);
    let idx = 0;
    if (last && last.id && ((preset === 'filter' && sameFilter(last, F0)) || (last.preset === preset && preset !== 'filter'))) {
      idx = lastIndexIn(last, list);
    }
    if (mode === 'fast') {
      P = { list, idx, mode: 'fast', reveal: opts.reveal == null ? F0.reveal : !!opts.reveal, from, preset, timer: opts.timer || (preset === 'hour' ? 3600 : 0), left: opts.timer || (preset === 'hour' ? 3600 : 0), start: Date.now(), visited: {}, sel: {}, done: {}, verify: !!S.verifyOn, nextSampleAt: 0, verifyQ: null, verifyAtEnd: false, verifySel: {}, verifyFill: '', pending: [], scheduled: {} };
      remember('fast', list[idx], idx, preset, P.reveal);
      save();
      if (P.timer) TIMER = setInterval(tickP, 1000);
    } else {
      P = { list, idx, sel: {}, done: {}, from, mode: 'practice', preset };
      remember('practice', list[idx], idx, preset);
      save();
    }
    practiceQ();
  };

  function tickP() {
    if (!P || P.mode !== 'fast' || !P.timer) return;
    P.left = P.timer - Math.floor((Date.now() - P.start) / 1000);
    const el = $('#ptimer'); if (el) { el.textContent = fmt(P.left); el.classList.toggle('warn', P.left <= 300); }
    if (P.left <= 0) { clearInterval(TIMER); toast('1 小时到，继续看完或回到筛选'); }
  }

  /* ---------- 会话渲染 ---------- */
  practiceQ = function () {
    if (!P) return vPractice();
    if (P.mode === 'fast') return fastReview();
    const q = P.list[P.idx];
    const isVerify = !!P.verifyMode;
    const done = !!P.done[q.id], sel = P.sel[q.id] || [];
    const answered = Object.keys(P.done).length;
    const rightN = P.list.filter(x => P.done[x.id] && isRight(x, P.sel[x.id] || [])).length;
    let newlyDone = false;
    Object.keys(P.done).forEach(id => { if (!S.done[id]) { S.done[id] = 1; newlyDone = true; } });
    if (isVerify) {
      if (P.done[q.id] && !S.verified[q.id]) S.verified[q.id] = 1;
      save();
    } else {
      remember('practice', q, P.idx, P.preset || 'filter');
      save();
    }
    const rail = `<aside class="rail">
      <div class="rcard"><div class="rcard-h">本组进度<span>${answered} 已答</span></div>
        <div class="rbig">${P.idx + 1} <small>/ ${P.list.length}</small></div>
        <div class="bar" style="margin:10px 0 10px"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
        <div class="rrow"><span>答对</span><b>${rightN}</b></div>
        <div class="rrow"><span>答错</span><b>${Math.max(0, answered - rightN)}</b></div>
      </div>
      <div class="rcard"><div class="rcard-h">提示</div><div class="tiny" style="line-height:1.9">题卡可快速跳题；顶部可收藏或返回筛选。<br>A–D 选择 · Enter 提交 / 下一题 · ← → 翻题</div></div>
    </aside>`;
    app.innerHTML = `<div class="pagegrid"><div>
    <div class="qhead">
      <div class="l"><b>${isVerify ? '速刷验证 · 做题模式' : '练习'} 第 ${qNo(q)} 题</b><span class="dot"></span>${esc(P.from)}<span class="dot"></span>本章 ${P.idx + 1} / ${P.list.length}</div>
      <div class="row" style="gap:4px">
        <button class="btn" data-act="prev" ${P.idx === 0 && !isVerify ? 'disabled' : ''}>${isVerify ? '返回速刷' : '上一题'}</button>
        <button class="btn" data-act="next">${isVerify ? '下一条' : '下一题'}</button>
        ${isVerify ? '' : '<button class="btn" data-act="palette">题卡</button>'}
        <button class="star ${S.star[q.id] ? 'on' : ''}" data-act="star">${S.star[q.id] ? '★' : '☆'}</button>
        ${isVerify ? '<button class="btn ghost" data-act="verifyBack">返回</button><button class="btn ghost" data-act="verifyDisable">关闭验证</button>' : '<button class="btn ghost" data-act="setup">筛选</button>'}
      </div>
    </div>
    <div class="progress"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
    ${qCard(q, { done, sel })}
    </div>${rail}</div>
    ${isVerify ? '' : palDrawer(P.list, P.idx, x => palState(x.id, P), 'jumpPractice')}`;
  };

  function scheduleVerify(q, idx) {
    if (!P || !P.verify || !q || S.done[q.id] || S.verified[q.id] || P.scheduled[q.id]) return;
    P.scheduled[q.id] = 1;
    const due = (idx + VERIFY_GAP < P.list.length) ? idx + VERIFY_GAP : P.list.length;
    P.pending.push({ id: q.id, due });
  }
  function toggleSessionVerify() {
    if (!P || P.mode !== 'fast') return;
    P.verify = !P.verify;
    S.verifyOn = P.verify;
    if (!P.verify) {
      // Turning off cancels only not-yet-shown reminders; past questions are not rescheduled.
      P.pending = [];
      P.scheduled = {};
      toast('速刷验证已关闭：不再安排新的验证');
    } else {
      const q = P.list[P.idx];
      P.nextSampleAt = P.idx;
      scheduleVerify(q, P.idx);
      P.nextSampleAt = P.idx + VERIFY_SAMPLE;
      toast('速刷验证已开启：当前题及后续抽样生效');
    }
    save();
    practiceQ();
  }
  function startVerification(due, atEnd) {
    const parent = P;
    const q = parent.list.find(x => x.id === due.id); if (!q) return finishVerification();
    S.verified[q.id] = 1;
    P = { list: [q], idx: 0, sel: {}, done: {}, from: '速刷验证', preset: 'filter', mode: 'practice', verifyMode: true, verifyParent: parent, verifyAtEnd: !!atEnd, verifyQ: q.id };
    save();
    practiceQ();
  }
  function finishVerification() {
    if (!P || !P.verifyMode) return;
    const parent = P.verifyParent;
    const atEnd = P.verifyAtEnd;
    const qid = P.list[0] && P.list[0].id;
    if (qid) S.verified[qid] = 1;
    P = parent || null;
    if (!P) return vPractice();
    if (atEnd) {
      const next = (P.pending || []).find(v => !S.verified[v.id]);
      if (next) return startVerification(next, true);
      P = null; toast('速刷与验证已完成'); return vPractice();
    }
    practiceQ();
  }
  function disableVerification() {
    if (!P || !P.verifyMode) return;
    const parent = P.verifyParent;
    S.verifyOn = false;
    if (parent) { parent.verify = false; parent.pending = []; parent.scheduled = {}; P = parent; }
    save(); toast('速刷验证已关闭'); practiceQ();
  }
  function verifyCard() {
    const q = P.list.find(x => x.id === P.verifyQ);
    if (!q) { P.verifyQ = null; return fastReview(); }
    const sel = P.verifySel[q.id] || [];
    const isFill = q.type === '填空';
    const labels = lettersOf(q);
    const opts = isFill ? '' : `<div class="opts">${labels.map(k => `<button class="opt ${sel.includes(k) ? 'sel' : ''}" data-act="verifyPick" data-k="${k}"><span class="k">${k}</span><span>${esc(optText(q, k))}</span></button>`).join('')}</div>`;
    const fill = isFill ? `<input class="search" id="verifyFill" placeholder="输入答案" value="${esc(P.verifyFill || '')}" style="margin-top:12px">` : '';
    const rail = `<aside class="rail">
      <div class="rcard"><div class="rcard-h">速刷验证<span>做题模式</span></div>
        <div class="rbig">${P.idx + 1} <small>/ ${P.list.length}</small></div>
        <div class="rrow"><span>来源</span><b>速刷看过</b></div>
        <div class="rrow"><span>安排</span><b>间隔 5 题后</b></div>
        <div class="tiny" style="margin-top:8px;line-height:1.8">提交后计入做题进度；本题只验证这一次。</div>
      </div>
      <div class="rcard"><div class="rcard-h">提示</div><div class="tiny" style="line-height:1.9">这是回忆测试，先作答再看结果。<br>答完自动回到速刷。</div></div>
    </aside>`;
    app.innerHTML = `<div class="pagegrid"><div>
      <div class="qhead"><div class="l"><b>速刷验证 · 做题模式</b><span class="dot"></span>${esc(q.ch)}<span class="dot"></span>第 ${qNo(q)} 题</div>
        <div class="row"><button class="btn ghost" data-act="verifySkip">跳过本题</button><button class="btn ghost" data-act="verifyDisable">关闭验证</button></div></div>
      <div class="progress"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
      <article class="qcard verifyq">
        <div class="verify-badge">间隔 5 题 · 回忆验证</div>
        <div class="qmeta"><span>${TYPE_NAME[q.type]}</span><span>${esc(q.ch)} · ${esc(q.kp)}</span>${q.key ? '<span class="tag">重点</span>' : ''}</div>
        <div class="stem">${esc(q.stem)}</div>
        ${opts}${fill}
        <div class="qact"><div class="hint">选择答案后提交，计入做题进度</div><div class="r"><button class="btn primary" data-act="verifySubmit">提交验证</button></div></div>
      </article>
    </div>${rail}</div>`;
  }
  function finishVerify() {
    const id = P.verifyQ;
    const atEnd = P.verifyAtEnd;
    P.verifyQ = null; P.verifySel = {}; P.verifyFill = '';
    if (atEnd) {
      const next = (P.pending || []).find(v => !S.verified[v.id]);
      if (next) { P.verifyQ = next.id; P.verifyAtEnd = true; P.verifySel = {}; return verifyCard(); }
      P = null; toast('速刷与验证已完成'); return vPractice();
    }
    practiceQ();
  }
  function submitVerify() {
    const q = P.list.find(x => x.id === P.verifyQ); if (!q) return finishVerify();
    const sel = P.verifySel[q.id] || [];
    let ok = false;
    if (q.type === '填空') {
      const v = String(P.verifyFill || '').trim();
      if (!v) return toast('请先填写答案');
      ok = v === String(q.ans || '').trim();
    } else {
      if (!sel.length) return toast('请先选择答案');
      ok = isRight(q, sel);
    }
    mark(q.id, ok, 'practice');
    S.verified[q.id] = 1;
    toast(ok ? '验证正确，已计入做题进度' : '验证完成，已计入做题进度');
    finishVerify();
  }

  function fastReview() {
    const q = P.list[P.idx];
    if (!q) return vPractice();
    if (P.verify) {
      const due = (P.pending || []).find(v => !S.verified[v.id] && v.due <= P.idx);
      if (due) { startVerification(due, false); return; }
    }
    P.visited[q.id] = 1;
    let fastChanged = false;
    if (!S.fast[q.id]) { S.fast[q.id] = 1; fastChanged = true; }
    if (!S.seen[q.id]) { S.seen[q.id] = 1; fastChanged = true; }
    remember('fast', q, P.idx, P.preset || 'filter', P.reveal);
    if (P.verify && P.idx >= P.nextSampleAt) {
      scheduleVerify(q, P.idx);
      P.nextSampleAt = P.idx + VERIFY_SAMPLE;
    }
    if (fastChanged) save(); else save();
    const labels = lettersOf(q);
    const shown = !!P.reveal;
    const opts = labels.map(k => `<div class="opt ${shown && ansArr(q).includes(k) ? 'ok' : ''}"><span class="k">${k}</span><span>${esc(optText(q, k))}</span></div>`).join('');
    const answer = shown ? `<div class="answer"><b>答案：${esc(ansText(q))}</b>${q.ex ? `<div style="margin-top:6px"><b>解析：</b>${esc(q.ex)}</div>` : ''}${q.basis ? `<div class="tiny" style="margin-top:4px">依据：${esc(q.basis)}</div>` : ''}</div>`
      : `<div class="tiny" style="margin-top:16px">按「显示答案」或空格查看答案。</div>`;
    const rail = `<aside class="rail">
      <div class="rcard"><div class="rcard-h">速刷进度<span>${P.visited ? Object.keys(P.visited).length : 0} 已看</span></div>
        <div class="rbig">${P.idx + 1} <small>/ ${P.list.length}</small></div>
        <div class="bar" style="margin:10px 0 10px"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
        <div class="rrow"><span>范围</span><b>${esc(P.from)}</b></div>
        <div class="rrow"><span>方式</span><b>${shown ? '直接看答案' : '先想再看'}</b></div>
      </div>
      <div class="rcard"><div class="rcard-h">提示</div><div class="tiny" style="line-height:1.9">题卡可快速跳题；顶部可收藏或返回筛选。<br>← → 翻题 · 空格 显示 / 隐藏答案 · Enter 下一题</div></div>
    </aside>`;
    app.innerHTML = `<div class="pagegrid"><div>
      <div class="qhead"><div class="l"><b>速刷 第 ${qNo(q)} 题</b><span class="dot"></span>${esc(P.from)}<span class="dot"></span>本章 ${P.idx + 1} / ${P.list.length}</div>
        <div class="row" style="gap:4px">
          <button class="btn" data-act="prev" ${P.idx === 0 ? 'disabled' : ''}>上一题</button>
          <button class="btn" data-act="next">下一题</button>
          <button class="btn" data-act="showAns">${shown ? '隐藏答案' : '显示答案'}</button>
          <button class="btn ${P.verify ? 'soft' : 'ghost'}" data-act="toggleVerify">验证 ${P.verify ? '开' : '关'}</button>
          <button class="btn" data-act="palette">题卡</button>
          <button class="star ${S.star[q.id] ? 'on' : ''}" data-act="star">${S.star[q.id] ? '★' : '☆'}</button>
          <button class="btn ghost" data-act="setup">筛选</button>
        </div></div>
      <div class="progress"><i style="width:${(P.idx + 1) / P.list.length * 100}%"></i></div>
      <article class="fastq">
        <div class="meta" style="font-size:12px;color:var(--fg-3);display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <span>${TYPE_NAME[q.type]}</span><span class="dot"></span><span>${esc(q.ch)} · ${esc(q.kp)}</span>
          ${q.key ? '<span class="dot"></span><span style="color:var(--warn);font-weight:650">重点</span>' : ''}
          ${P.timer ? `<span style="margin-left:auto" class="timer ${P.left <= 300 ? 'warn' : ''}" id="ptimer">${fmt(P.left)}</span>` : ''}
        </div>
        <div class="text">${esc(q.stem)}</div>
        ${q.type !== '填空' ? `<div class="opts">${opts}</div>` : ''}
        ${answer}
      </article>
      </div>${rail}</div>
      ${palDrawer(P.list, P.idx, x => palState(x.id, P), 'jumpPractice')}`;
  }

  /* ---------- 导航与键盘 ---------- */
  pick = function (k) {
    if (P && P.mode === 'fast') return;
    return oldPick(k);
  };
  nextQ = function () {
    if (!P) return;
    if (P.verifyMode) return finishVerification();
    if (P.idx < P.list.length - 1) { P.idx++; return practiceQ(); }
    if (P.mode === 'fast') {
      const due = (P.pending || []).find(v => !S.verified[v.id]);
      if (due) { startVerification(due, true); return; }
      return toast('已经是最后一题，可用题卡跳转');
    }
    const from = P.from; P = null; toast('本组已练完'); vPractice();
  };
  prevQ = function () { if (!P) return; if (P.verifyMode) return finishVerification(); if (P.idx > 0) { P.idx--; practiceQ(); } };
  resumePractice = function (mode) {
    ensureProgress();
    mode = mode === 'fast' || mode === 'practice' ? mode : (S.lastP ? 'practice' : S.lastF ? 'fast' : F0.mode);
    const f = lastFor(mode) || (S.last && (S.last.mode === 'fast' ? 'fast' : 'practice') === mode ? S.last : null);
    if (!f) { F0.mode = mode; P = null; return vPractice(); }
    F0 = Object.assign({}, F0, { ch: f.ch || '', type: f.type || '', kp: f.kp || '', kw: f.kw || '', key: !!f.key, wrong: !!f.wrong, random: !!f.random, mode, reveal: f.reveal !== false });
    const list = buildList(f.preset || 'filter');
    if (!list.length) return vPractice();
    const idx = lastIndexIn(f, list);
    clearInterval(TIMER);
    if (mode === 'fast') {
      P = { list, idx, mode: 'fast', reveal: f.reveal !== false, from: f.preset === 'hour' ? '1 小时速刷' : f.preset === 'all' ? '全量速刷' : (f.ch || '全部章节'), preset: f.preset || 'filter', timer: f.preset === 'hour' ? 3600 : 0, left: f.preset === 'hour' ? 3600 : 0, start: Date.now(), visited: {}, sel: {}, done: {}, verify: !!S.verifyOn, nextSampleAt: 0, verifyQ: null, verifyAtEnd: false, verifySel: {}, verifyFill: '', pending: [], scheduled: {} };
      if (P.timer) TIMER = setInterval(tickP, 1000);
    } else {
      P = { list, idx, sel: {}, done: {}, from: f.ch || '全部章节', mode: 'practice', preset: f.preset || 'filter' };
    }
    practiceQ();
  };
  vFast = function () { F0.mode = 'fast'; P = null; vPractice(); };
  startFast = function () { startPractice({ mode: 'fast', preset: 'filter' }); };

  /* 速刷时键盘：左右翻题、空格显示答案、Enter 下一题 */
  document.addEventListener('keydown', e => {
    if (!P || P.mode !== 'fast' || P.verifyQ) return;
    const tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'select' || tag === 'textarea') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopImmediatePropagation(); prevQ(); }
    else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); e.stopImmediatePropagation(); nextQ(); }
    else if (e.key === ' ') { e.preventDefault(); e.stopImmediatePropagation(); P.reveal = !P.reveal; practiceQ(); }
  }, true);

  /* 旧版速刷按钮/快捷键兼容 */
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'toggleVerify') { toggleSessionVerify(); return; }
    if (b.dataset.act === 'verifyBack') { finishVerification(); return; }
    if (b.dataset.act === 'verifyDisable') { disableVerification(); return; }
    if (b.dataset.act === 'verifyPick') { if (P && P.verifyQ) { const q = P.list.find(x => x.id === P.verifyQ); const arr = P.verifySel[q.id] || []; const k = b.dataset.k; const at = arr.indexOf(k); if (at >= 0) arr.splice(at, 1); else { if (q.type !== '多选') arr.length = 0; arr.push(k); } P.verifySel[q.id] = arr; return verifyCard(); } }
    if (b.dataset.act === 'verifySubmit') { if (P && P.verifyQ) return submitVerify(); }
    if (b.dataset.act === 'verifySkip') { if (P && P.verifyQ) { S.verified[P.verifyQ] = 1; save(); toast('已跳过验证'); finishVerify(); } return; }
    if (b.dataset.act === 'showAns') { if (P && P.mode === 'fast') { P.reveal = !P.reveal; practiceQ(); } }
    if (b.dataset.act === 'preset') {
      const preset = b.dataset.preset;
      startPractice({ mode: 'fast', preset });
    }
    if (b.dataset.act === 'resumeP') resumePractice('practice');
    if (b.dataset.act === 'resumeF') resumePractice('fast');
    if (b.dataset.act === 'kp') refreshSetupCounts();
  });

  /* 移除独立速刷入口，改为练习内模式 */
  const _setNav = setNav;
  setNav = function (view) {
    _setNav(view);
    if (view === 'cards') { const more = document.querySelector('#mtab [data-act="more"]'); if (more) more.classList.remove('on'); }
  };
  document.querySelectorAll('.side [data-view="fast"], #mtab [data-view="fast"]').forEach(b => b.remove());
  const mtab = document.querySelector('#mtab');
  if (mtab && !mtab.querySelector('[data-view="cards"]')) {
    const more = mtab.querySelector('[data-act="more"]');
    const b = document.createElement('button');
    b.dataset.view = 'cards';
    b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h3"/></svg>速记';
    if (more) mtab.insertBefore(b, more); else mtab.appendChild(b);
  }

  /* ---------- 云同步 ---------- */
  const _NO_SYNC = location.protocol === 'file:';   // 单文件离线版不启用云同步；GitHub Pages 正常同步
  const CFG = _NO_SYNC ? null : (window.__TIKU_SYNC__ || null);
  const SIMPLE = !!(CFG && CFG.mode === 'simple');   // 极简同步（/api：Cloudflare Worker 为主，NAS 为备份）
  const SYNC_KEY = 'zf_tiku_sync_v1';
  /* 云端按题库分仓：data = { v:2, banks:{ <bankId>: 进度 } }；旧格式整份 data 视为执法证题库进度 */
  const BANK_ID = (DB.meta && DB.meta.id) || 'default';
  const LEGACY_BANK_ID = 'zhifazheng';
  let cloudBanks = null;
  function cloudMap(data) {
    if (!data || typeof data !== 'object') return {};
    if (data.banks && typeof data.banks === 'object') return data.banks;
    return { [LEGACY_BANK_ID]: data };
  }
  let SY = { token: '', refresh: '', uid: '', username: '', exp: 0, ready: false, auto: true, syncing: false };
  try { SY = Object.assign(SY, JSON.parse(localStorage.getItem(SYNC_KEY) || '{}')); } catch (e) { }
  // 换过后端（如 InsForge → 云端）时，旧令牌无效，直接登出
  // 同一后端的备用域名（pages.dev / workers.dev）互通，不登出
  const SYNC_URLS = (function () {
    if (!CFG || !CFG.url) return [];
    const a = [CFG.url].concat(CFG.fallback || []);
    return a.filter(function (x, i) { return x && a.indexOf(x) === i; });
  })();
  if (SY.token && SYNC_URLS.indexOf(SY.backend) === -1) clearSY();
  function saveSY() { try { localStorage.setItem(SYNC_KEY, JSON.stringify({ token: SY.token, refresh: SY.refresh, uid: SY.uid, username: SY.username, exp: SY.exp || 0, auto: SY.auto !== false, backend: CFG ? CFG.url : '' })); } catch (e) { } }
  function clearSY() { SY = { token: '', refresh: '', uid: '', username: '', exp: 0, ready: false, auto: true, syncing: false }; try { localStorage.removeItem(SYNC_KEY); } catch (e) { } }
  function jwtExp(t) { try { let p = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); p += '='.repeat((4 - p.length % 4) % 4); const j = JSON.parse(atob(p)); return j.exp || 0; } catch (e) { return 0; } }
  async function ensureToken() {
    if (SIMPLE) return;   // 极简模式：token 不透明，无需刷新
    if (!SY.token) return;
    if (!SY.refresh || (SY.exp && Date.now() / 1000 < SY.exp - 60)) return;
    const r = await api('/api/auth/refresh?client_type=server', { method: 'POST', body: JSON.stringify({ refreshToken: SY.refresh }) });
    if (r.ok) {
      const j = await r.json();
      if (j.accessToken) { SY.token = j.accessToken; SY.refresh = j.refreshToken || SY.refresh; SY.exp = jwtExp(j.accessToken); saveSY(); }
    } else if (r.status === 401) clearSY();
  }
  function utf8Bytes(s) {
    return typeof TextEncoder !== 'undefined' ? new TextEncoder().encode(s) : Uint8Array.from(unescape(encodeURIComponent(s)), c => c.charCodeAt(0));
  }
  function sha256Hex(s) {
    const utf8 = utf8Bytes(s);
    const K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
    const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const l = utf8.length, bits = l * 8;
    const padded = new Uint8Array(((l + 9 + 63) >> 6) << 6);
    padded.set(utf8); padded[l] = 0x80;
    const dv = new DataView(padded.buffer);
    dv.setUint32(padded.length - 8, Math.floor(bits / 0x100000000), false);
    dv.setUint32(padded.length - 4, bits >>> 0, false);
    const w = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let off = 0; off < padded.length; off += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(off + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
        const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0;
        d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
    }
    return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  async function sha(s) {
    if (typeof crypto !== 'undefined' && crypto.subtle) {
      const b = await crypto.subtle.digest('SHA-256', utf8Bytes(s));
      return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
    }
    return sha256Hex(s);
  }
  async function emailOf(name) { return 'u' + (await sha(name.trim().toLowerCase())).slice(0, 24) + '@tiku.local'; }
  let API_URL = SYNC_URLS.length ? SYNC_URLS[0] : '';   // 当前可用的后端地址（失败自动换下一个）
  function api(path, opt) {
    opt = opt || {};
    const headers = Object.assign({ 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (opt.token || (SIMPLE ? '' : CFG.anon)) }, opt.headers || {});
    const urls = SYNC_URLS.length ? [API_URL].concat(SYNC_URLS.filter(u => u !== API_URL)) : [CFG.url];
    // 依次尝试各地址：仅对“网络层失败”（fetch 抛错 / DNS 污染）换下一个；HTTP 有响应就直接返回
    return (async function () {
      let lastErr = null;
      for (const u of urls) {
        try {
          const r = await fetch(u + path, Object.assign({}, opt, { headers }));
          API_URL = u;
          return r;
        } catch (e) { lastErr = e; }
      }
      throw lastErr || new Error('网络错误');
    })();
  }
  async function authCall(path, body) {
    const r = await api(path, { method: 'POST', body: JSON.stringify(body) });
    const txt = await r.text(); let j = null; try { j = JSON.parse(txt); } catch (e) { }
    if (!r.ok) throw new Error((j && (j.message || j.error)) || ('HTTP ' + r.status));
    return j;
  }
  function syncStatus(text) { const el = document.querySelector('#syncBadge'); if (el) el.textContent = text || ''; }
  let syncTab = 'login';
  function syncStateText() {
    if (!SY.token) return '未登录';
    if (SY.syncing) return '同步中';
    return SY.auto ? '已开启' : '已暂停';
  }
  function syncRender() {
    const m = document.querySelector('#syncBody'); if (!m) return;
    if (!SY.token) {
      const reg = syncTab === 'reg';
      m.innerHTML = `<div class="sync-note">登录后，章节练习、试卷、速刷、错题、收藏和统计会同步到云端，换手机 / 电脑后登录同一账号即可继续。</div>
        <div class="sync-tabs"><button class="${reg ? '' : 'on'}" data-act="syncTab" data-tab="login">登录</button><button class="${reg ? 'on' : ''}" data-act="syncTab" data-tab="reg">注册</button></div>
        <div class="field"><label>账号</label><input class="search" id="syName" placeholder="2–20 个字符，支持中文" autocomplete="username"></div>
        <div class="field"><label>密码</label><input class="search" id="syPass" type="password" placeholder="至少 6 位" autocomplete="current-password"></div>
        <div class="row" style="margin-top:14px"><button class="btn primary" data-act="${reg ? 'syncReg' : 'syncLogin'}">${reg ? '注册并进入' : '登录并进入'}</button></div>
        <div class="tiny" style="margin-top:12px">账号仅用于本应用同步；密码仅以加盐哈希保存在同步服务端，本页不保存密码。登录后会自动合并本机和云端进度，不再需要选择方向。</div>`;
    } else {
      m.innerHTML = `<div class="sync-note">已连接：<b>${esc(SY.username || '账号')}</b><br>自动同步：<b>${syncStateText()}</b>。本机与云端按题目记录合并，已有的做题、速刷、错题和收藏不会被空进度覆盖。</div>
        <label class="switch" style="margin-top:14px"><input type="checkbox" id="liveSyncModal" ${SY.auto ? 'checked' : ''}>自动同步（答题后自动上传）</label>
        <div class="row" style="margin-top:14px;flex-wrap:wrap">
          <button class="btn primary" data-act="syncNow">立即同步</button>
          <button class="btn ghost" data-act="syncPw">修改密码</button>
          <button class="btn ghost" data-act="syncLogout">退出</button>
        </div>
        <div class="tiny" style="margin-top:12px">登录和每次答题都会自动执行“拉取云端 → 合并本机 → 上传合并结果”。</div>`;
    }
  }
  function openSync() {
    const m = document.querySelector('#syncModal'); if (!m) return;
    m.classList.add('on'); syncRender();
  }
  function closeSync() { const m = document.querySelector('#syncModal'); if (m) m.classList.remove('on'); }
  function localProgressCount() {
    ensureProgress();
    return Object.keys(S.done || {}).length + Object.keys(S.fast || {}).length +
      Object.keys(S.star || {}).length + Object.keys(S.wrong || {}).length + (S.exams || []).length +
      Object.keys(S.hist || {}).length;
  }
  function newer(a, b) {
    if (!a) return b || null;
    if (!b) return a;
    return (Number(a.at || a.idx || 0) >= Number(b.at || b.idx || 0)) ? a : b;
  }
  function mergeProgress(local, remote) {
    local = local || {}; remote = remote || {};
    const out = Object.assign({}, remote, local);
    const union = key => {
      const m = Object.assign({}, remote[key] || {}, local[key] || {});
      return m;
    };
    out.done = union('done'); out.fast = union('fast'); out.star = union('star'); out.verified = union('verified');
    out.verifyOn = local.verifyOn === true;
    out.seen = Object.assign({}, remote.seen || {}, local.seen || {}, out.done, out.fast);
    out.right = Object.assign({}, remote.right || {}, local.right || {});
    out.wrong = {};
    for (const id of Object.keys(Object.assign({}, remote.wrong || {}, local.wrong || {}))) {
      out.wrong[id] = Math.max(Number((remote.wrong || {})[id] || 0), Number((local.wrong || {})[id] || 0));
    }
    out.hist = {};
    const hids = Object.keys(Object.assign({}, remote.hist || {}, local.hist || {}));
    for (const id of hids) {
      const a = (local.hist || {})[id], b = (remote.hist || {})[id];
      if (a && b) out.hist[id] = (Number(a.last || 0) >= Number(b.last || 0) ? a : b);
      else out.hist[id] = a || b;
    }
    const ex = {}; [...(remote.exams || []), ...(local.exams || [])].forEach(e => { if (e) ex[(e.name || '') + '|' + (e.at || '')] = e; });
    out.exams = Object.values(ex);
    out.lastP = newer(local.lastP, remote.lastP);
    out.lastF = newer(local.lastF, remote.lastF);
    out.last = newer(local.lastP, remote.lastP) || newer(local.lastF, remote.lastF) || local.last || remote.last || null;
    out.updatedAt = Math.max(Number(local.updatedAt || 0), Number(remote.updatedAt || 0));
    out._progressMigrated = 1;
    return out;
  }
  let syncBusy = false, syncQueued = false;
  async function syncNow(opts) {
    opts = opts || {};
    if (!SY.token || !CFG) return false;
    if (syncBusy) { syncQueued = true; return false; }
    syncBusy = true; SY.syncing = true; syncStatus('同步中');
    let synced = false;
    try {
      await ensureToken();
      const row = await fetchRemote();
      const banks = cloudMap(row && row.data);
      cloudBanks = banks;
      const remote = banks[BANK_ID];
      if (remote) {
        const merged = mergeProgress(S, remote);
        SY.pulling = true;
        S = Object.assign({}, DEF, merged);
        S._progressMigrated = 0; ensureProgress(true);
        save(); SY.pulling = false;
      }
      gidShareApply(banks, true);
      await pushRemote();
      S.syncedAt = Date.now();
      _save();
      syncStatus('已连接');
      synced = true;
      if (!opts.silent) toast('已同步：本机与云端已合并');
      return true;
    } catch (e) {
      syncStatus('同步失败');
      if (!opts.silent) toast('同步失败：' + e.message);
      return false;
    } finally {
      syncBusy = false; SY.syncing = false; saveSY();
      if (synced) {
        // 只在“没有进行中的做题/考试/速刷会话”时重渲染，否则会把用户从做题界面踢回首页
        const inSession = (typeof P !== 'undefined' && P) || (typeof E !== 'undefined' && E) || (typeof F !== 'undefined' && F);
        if (!inSession) {
          if (location.hash === '#home' || !location.hash) vHome();
          else if (location.hash === '#stats') vStats();
        }
      }
      try { syncRender(); } catch (e) { }
      if (syncQueued) { syncQueued = false; setTimeout(() => syncNow({ silent: true }), 250); }
    }
  }
  async function autoSyncAfterAuth(kind) {
    const ok = await syncNow({ silent: true });
    if (ok) toast(kind === 'reg' ? '注册成功，自动同步已开启' : '登录成功，已自动合并云端与本机进度');
    else toast('登录成功，自动同步暂时失败，可稍后点“立即同步”');
  }
  async function doAuth(kind) {
    if (!CFG) return toast('云同步未配置');
    const name = (document.querySelector('#syName') || {}).value || '';
    const pass = (document.querySelector('#syPass') || {}).value || '';
    if (!/^[\w\u4e00-\u9fa5]{2,20}$/.test(name.trim())) return toast('账号需 2–20 个字符（中文/字母/数字/下划线）');
    if (pass.length < 6) return toast('密码至少 6 位');
    const email = await emailOf(name);
    try {
      let r;
      if (SIMPLE) {
        r = await authCall(kind === 'reg' ? '/api/register' : '/api/login', { username: name.trim(), password: pass });
        if (!r.token) throw new Error('登录未返回令牌');
      } else {
        r = await authCall(kind === 'reg' ? '/api/auth/users?client_type=server' : '/api/auth/sessions?client_type=server',
          kind === 'reg' ? { email, password: pass, name: name.trim() } : { email, password: pass });
        if (!r.accessToken) throw new Error('登录未返回令牌，请检查邮箱验证设置');
      }
      SY.token = r.accessToken || r.token; SY.refresh = r.refreshToken || ''; SY.uid = (r.user && r.user.id) || r.uid || ''; SY.username = name.trim();
      SY.exp = SIMPLE ? 0 : jwtExp(r.accessToken);
      saveSY(); syncStatus('已连接'); syncRender(); await autoSyncAfterAuth(kind);
    } catch (e) {
      let msg = e && e.message ? e.message : '网络错误';
      if (/invalid credentials/i.test(msg)) msg = '账号或密码不正确';
      else if (/fetch|network|load failed|failed to fetch/i.test(msg)) msg = '无法连接同步服务器（网络不通或被拦截）。请检查网络后重试';
      toast('失败：' + msg + '。本机进度不会丢失，可检查账号或重新注册。');
    }
  }
  async function changePassword() {
    const oldPw = window.prompt('请输入原密码');
    if (oldPw === null) return;
    const newPw = window.prompt('请输入新密码（至少 6 位）');
    if (newPw === null) return;
    if (newPw.length < 6) return toast('新密码至少 6 位');
    try {
      const r = await api('/api/password', { method: 'POST', token: SY.token, body: JSON.stringify({ oldPassword: oldPw, newPassword: newPw }) });
      let j = {}; try { j = await r.json(); } catch (e) { }
      if (!r.ok) throw new Error((j && (j.error || j.message)) || ('HTTP ' + r.status));
      toast('密码已修改');
    } catch (e) { toast('修改失败：' + (e.message || e)); }
  }
  async function fetchRemote() {
    if (SIMPLE) {
      const r = await api('/api/progress', { token: SY.token });
      if (r.status === 401) { clearSY(); throw new Error('登录已过期，请重新登录'); }
      if (!r.ok) throw new Error('读取云端失败 HTTP ' + r.status);
      const j = await r.json();
      return { data: (j && j.data) || {} };
    }
    await ensureToken();
    const r = await api('/api/database/records/tiku_progress?select=data,updated_at&limit=1', { token: SY.token });
    if (r.status === 401) throw new Error('登录已过期，请重新登录');
    if (!r.ok) throw new Error('读取云端失败 HTTP ' + r.status);
    const a = await r.json(); return a && a[0] ? a[0] : null;
  }
  async function pushRemote() {
    if (!SY.token) return;
    if (SIMPLE) {
      const banks0 = Object.assign({}, cloudBanks || {});
      banks0[BANK_ID] = S;
      const r = await api('/api/progress', { method: 'PUT', token: SY.token, body: JSON.stringify({ data: { v: 2, banks: banks0 } }) });
      if (!r.ok) throw new Error('写入云端失败 HTTP ' + r.status);
      return;
    }
    await ensureToken();
    const r0 = await api('/api/database/records/tiku_progress?select=user_id&limit=1', { token: SY.token });
    if (!r0.ok) throw new Error('读取云端失败 HTTP ' + r0.status);
    const rows = await r0.json();
    const banks = Object.assign({}, cloudBanks || {});
    banks[BANK_ID] = S;
    const body = { data: { v: 2, banks }, updated_at: new Date().toISOString() };
    let r;
    if (rows && rows.length) r = await api('/api/database/records/tiku_progress?user_id=eq.' + encodeURIComponent(SY.uid), { method: 'PATCH', token: SY.token, body: JSON.stringify(body) });
    else r = await api('/api/database/records/tiku_progress', { method: 'POST', token: SY.token, body: JSON.stringify([Object.assign({ user_id: SY.uid }, body)]) });
    if (!r.ok) throw new Error('写入云端失败 HTTP ' + r.status);
  }
  let syncTimer = null;
  function schedulePush() {
    if (!SY.token || !SY.auto || SY.pulling || !CFG) return;
    if (SY.syncing) { syncQueued = true; return; }
    clearTimeout(syncTimer); syncTimer = setTimeout(() => syncNow({ silent: true }), 1400);
  }
  const _save = save;
  save = function () {
    if (!SY.pulling && !SY.syncing) S.updatedAt = Date.now();
    _save(); schedulePush();
  };
  function injectSyncUI() {
    const css = document.createElement('style');
    css.textContent = `
      .sync-modal{position:fixed;inset:0;z-index:120;background:rgba(10,15,25,.38);display:none;align-items:center;justify-content:center;padding:18px}
      .sync-modal.on{display:flex}
      .sync-card{width:min(480px,100%);background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--sh-2);padding:22px}
      .sync-card h2{font-size:19px;margin:0 0 4px}.sync-card .sub{font-size:12.5px;color:var(--fg-3);margin-bottom:14px}
      .sync-note{font-size:13px;color:var(--fg-2);line-height:1.8;background:var(--surface-2);border-radius:10px;padding:12px 14px}
      .sync-tabs{display:flex;gap:4px;margin:14px 0 4px}.sync-tabs button{padding:7px 12px;border-radius:8px;color:var(--fg-3);font-size:13px}.sync-tabs button.on{background:var(--accent-soft);color:var(--accent);font-weight:650}
      .sync-card .field{margin-top:12px}.sync-card .field label{display:block;font-size:12px;color:var(--fg-3);margin-bottom:5px}
      .sync-badge{font-size:10px;color:var(--ok);margin-left:auto}.sync-x{float:right;color:var(--fg-3);font-size:18px;line-height:1}
      @media(max-width:600px){.sync-card{padding:18px}.sync-card .row .btn{flex:1}}
    `;
    document.head.appendChild(css);
    const side = document.querySelector('.side');
    if (side) {
      const anchor = side.querySelector('[data-view="stats"]');
      const b = document.createElement('button');
      b.className = 'navitem'; b.dataset.act = 'sync';
      b.innerHTML = '<svg viewBox="0 0 24 24"><path d="M6 18h12a4 4 0 0 0 .7-7.9A6 6 0 0 0 7 8.5 4.5 4.5 0 0 0 6 18Z"/></svg>云同步 <span class="sync-badge" id="syncBadge"></span>';
      if (anchor) anchor.insertAdjacentElement('afterend', b); else side.appendChild(b);
    }
    const sheet = document.querySelector('#sheet');
    if (sheet) {
      const theme = sheet.querySelector('#sheetTheme');
      const b = document.createElement('button'); b.className = 'sitem'; b.dataset.act = 'sync'; b.textContent = '云同步';
      if (theme) sheet.insertBefore(b, theme); else sheet.appendChild(b);
    }
    const div = document.createElement('div');
    div.className = 'sync-modal'; div.id = 'syncModal';
    div.innerHTML = `<div class="sync-card"><button class="sync-x" data-act="syncClose">×</button><h2>云同步</h2><div class="sub">账号 + 进度同步 · ${SIMPLE ? '云端' : 'InsForge'}</div><div id="syncBody"></div></div>`;
    document.body.appendChild(div);
    div.addEventListener('click', e => { if (e.target.id === 'syncModal') closeSync(); });
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-act]'); if (!b) return;
    const act = b.dataset.act;
    if (act === 'sync') { e.preventDefault(); openSync(); }
    else if (act === 'syncClose') closeSync();
    else if (act === 'syncLogin') doAuth('login');
    else if (act === 'syncReg') doAuth('reg');
    else if (act === 'syncNow') syncNow();
    else if (act === 'syncPw') changePassword();
    else if (act === 'syncLogout') { clearSY(); syncStatus(''); syncRender(); toast('已退出云同步'); }
    else if (act === 'syncTab') { syncTab = b.dataset.tab === 'reg' ? 'reg' : 'login'; syncRender(); }
  });
  document.addEventListener('input', e => { if (e.target.id === 'verifyFill' && P) P.verifyFill = e.target.value; });
  document.addEventListener('change', e => {
    if (e.target.id === 'liveSyncToggle' || e.target.id === 'liveSyncModal') {
      SY.auto = !!e.target.checked; saveSY();
      if (SY.auto) { if (SY.token) syncNow({ silent: true }); else openSync(); }
      if (location.hash === '#stats') vStats();
      syncRender();
    }
  });
  injectSyncUI(); syncStatus(SY.token ? '已连接' : '');
  if (SY.token && SY.auto) setTimeout(() => { syncNow({ silent: true }); }, 900);
  if (SY.token) setTimeout(() => { syncRender(); }, 60);
  window.addEventListener('online', () => { if (SY.token && SY.auto) syncNow({ silent: true }); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && SY.token && SY.auto) syncNow({ silent: true }); });

  /* 更新页脚提示 */
  document.querySelectorAll('.footer').forEach(el => { if (el.textContent.includes('进度只存本机')) el.textContent = '本机进度 · 可选云同步'; });

  function chapterDualRow(ch) {
    const c = chapProg(ch);
    return `<button class="chrow" data-act="ch" data-ch="${esc(ch)}">
      <div><div class="nm">${esc(ch)}</div><div class="mt">${c.n} 题 · 做题 ${c.done} · 速刷 ${c.fast}</div></div>
      ${duoBar(c.done, c.fast, c.n, c.both, true)}
      <div class="pc">${c.p}%</div>
    </button>`;
  }
  function lastInfo(mode) {
    const f = lastFor(mode); if (!f || !f.id) return '';
    const list = buildList(f.preset || 'filter');
    const idx = lastIndexIn(f, list);
    return `第 ${idx + 1}/${list.length} 题 · ${f.ch || '全部章节'}`;
  }
  vHome = function () {
    ensureProgress();
    const p = progStats(), st = stats();
    const wrongN = Object.keys(S.wrong).length, starN = Object.keys(S.star).length;
    const lp = lastInfo('practice'), lf = lastInfo('fast');
    const recent = S.exams.slice(-3).reverse();
    const weak = CHAPS.map(ch => Object.assign({ ch }, chStat(ch))).filter(x => x.s >= 5).sort((a, b) => a.acc - b.acc)[0];
    const rail = `<aside class="rail">
      <div class="rcard"><div class="rcard-h">学习概览</div>
        <div class="rrow"><span>做题完成</span><b>${p.done} / ${p.total}</b></div>
        <div class="rrow"><span>速刷看过</span><b>${p.fast} / ${p.total}</b></div>
        <div class="rrow"><span>综合覆盖</span><b>${p.union} / ${p.total}</b></div>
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
          <h1>${lp ? '接着上次做题' : lf ? '接着上次速刷' : '开始第一组学习'}</h1>
          <p class="lead">${lp ? `上次做题：${lp}。` : lf ? `上次速刷：${lf}。` : `题库共 ${ITEMS.length} 题，做题和速刷分别记录。`}每天 20 题，两周可以过完一轮。</p>
          <div class="cta">
            <button class="btn primary lg" data-act="resumeP">${lp ? '继续做题' : '开始做题'}</button>
            <button class="btn lg" data-act="resumeF">${lf ? '继续速刷' : '答案速刷'}</button>
            <button class="btn lg" data-act="go" data-v="bank">题库记录</button>
          </div>
        </div>
        ${ring(pct(p.union, p.total))}
      </section>
      <div class="duo-card" style="margin-top:18px">
        <div class="duo-head"><span>总进度（做题优先）</span><b>${p.union} / ${p.total}</b></div>
        ${duoBar(p.done, p.fast, p.total, p.both)}
        ${duoLegend(p.done, p.fast, p.both)}
      </div>
      <div class="kpis">
        <div class="kpi"><b>${p.done}</b><span>做题完成 / ${p.total}</span></div>
        <div class="kpi"><b>${p.fast}</b><span>速刷看过 / ${p.total}</span></div>
        <div class="kpi"><b>${p.union}</b><span>综合覆盖</span></div>
        <div class="kpi"><b>${st.acc}%</b><span>累计正确率</span></div>
      </div>
      <section class="section">
        <div class="section-h"><h2>章节进度</h2><span class="more">同一条进度条：蓝=做题，黄=仅速刷；重合取蓝</span></div>
        <div class="chlist">${CHAPS.slice().sort((a, b) => chStat(b).n - chStat(a).n).map(chapterDualRow).join('')}</div>
      </section>
      <div class="footer">本机进度 · 登录后自动同步 · ${esc((DB.meta && DB.meta.version) || '')}</div>
    </div>${rail}</div>`;
  };

  function syncStatsCard() {
    const state = syncStateText();
    return `<div class="rcard" id="liveSyncCard"><div class="rcard-h">实时同步<span>${state}</span></div>
      <label class="switch"><input type="checkbox" id="liveSyncToggle" ${SY.token && SY.auto ? 'checked' : ''} ${SY.token ? '' : 'disabled'}>实时同步（每次答题自动上传）</label>
      <button class="btn soft" data-act="sync">${SY.token ? '管理账号 / 立即同步' : '登录并开启同步'}</button>
      <div class="tiny" style="margin-top:8px;line-height:1.8">${SY.token ? '换设备登录同一账号即可恢复进度。' : '不登录也能做题；登录后进度可跨设备。'}</div>
    </div>`;
  }
  function statChapterRow(ch) {
    const c = chapProg(ch), cs = chStat(ch);
    return `<button class="chrow" data-act="ch" data-ch="${esc(ch)}">
      <div><div class="nm">${esc(ch)}</div><div class="mt">做题 ${c.done} · 速刷 ${c.fast} · ${c.n} 题</div></div>
      ${duoBar(c.done, c.fast, c.n, c.both, true)}
      <div class="pc">${cs.s ? cs.acc + '%' : '—'}</div>
    </button>`;
  }
  vStats = function () {
    ensureProgress();
    const p = progStats(), st = stats();
    const exams = S.exams.slice().reverse().map(e => `<div class="res"><span class="sc ${e.score >= 85 ? 'ok' : e.score >= 60 ? 'mid' : 'low'}">${e.score}</span><span style="flex:1">${esc(e.name)}</span><span class="tiny">${e.right}/${e.total}</span><span class="tiny">${esc(e.at)}</span></div>`).join('') || '<div class="tiny">还没有考试记录</div>';
    const chapters = CHAPS.slice().sort((a, b) => chapProg(b).n - chapProg(a).n).map(statChapterRow).join('');
    app.innerHTML = `${head('工具', '统计', '做题与速刷计入同一条完成进度；题卡中蓝=做题完成，黄=仅速刷；两者都有取蓝色。')}
    <div class="pagegrid"><div>
      <div class="statgrid">
        <div><b>${p.done}</b><span>做题完成 / ${p.total}</span></div>
        <div><b>${p.fast}</b><span>速刷看过 / ${p.total}</span></div>
        <div><b>${p.union}</b><span>综合覆盖</span></div>
        <div><b>${st.acc}%</b><span>累计正确率</span></div>
      </div>
      <div class="duo-card" style="margin-top:16px">
        <div class="duo-head"><span>总进度</span><b>${p.union} / ${p.total}</b></div>
        ${duoBar(p.done, p.fast, p.total, p.both)}
        ${duoLegend(p.done, p.fast, p.both)}
      </div>
      <div class="section"><div class="section-h"><h2>各章节</h2><span class="more">同一条进度条：蓝=做题，黄=仅速刷；重合取蓝</span></div>
        <div class="chlist">${chapters}</div>
      </div>
    </div>
    <aside class="rail">
      ${syncStatsCard()}
      <div class="rcard"><div class="rcard-h">考试记录<span>${S.exams.length} 次</span></div><div class="reslist">${exams}</div></div>
      <div class="rcard"><div class="rcard-h">数据</div>
        <button class="btn soft" data-act="export">导出进度</button>
        <button class="btn ghost" data-act="import">导入进度</button>
        <button class="btn danger" data-act="reset">重置全部</button>
        <div class="tiny" style="margin-top:10px">做题、速刷、错题、收藏都会保存在本机；登录后自动同步。</div>
      </div>
    </aside></div>`;
  };

  /* 重新渲染当前页，应用新模式 */
  route();
})();

