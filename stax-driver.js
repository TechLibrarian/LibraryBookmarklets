(() => {
  const STAX_ORIGIN = 'https://stax.atriuum.com';
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const startTime = Date.now();
  const debugLog = [];
  const pending = new Map();
  let reqSeq = 1;
  let staxInfo = { url: STAX_ORIGIN, vw: 0, vh: 0, ua: navigator.userAgent, ver: 1 };
  let prepPromise = null;

  function dlog(step, data) {
    const entry = { t: Date.now() - startTime, step };
    if (data !== undefined) entry.data = data;
    debugLog.push(entry);
    try { console.log('[StaxDriver +' + entry.t + 'ms]', step, data || ''); } catch (e) {}
  }

  window.addEventListener('message', e => {
    if (e.origin !== STAX_ORIGIN || !e.data || !e.data.__stax) return;
    const q = pending.get(e.data.id);
    if (!q || !q.length) return;
    const waiter = q.shift();
    if (!q.length) pending.delete(e.data.id);
    clearTimeout(waiter.timer);
    if (e.data.ok) waiter.resolve(e.data.res);
    else waiter.reject(new Error(e.data.err || 'Bridge command failed'));
  });

  function rpc(cmd, params = {}, timeoutMs = 6000) {
    if (!window.opener) return Promise.reject(new Error('Not connected to a Stax tab.'));
    const wireId = (cmd === 'act' && params.fn !== 'winFocus')
      ? (params.id ? params.id : 0)
      : 'r' + (reqSeq++);
    const msg = Object.assign({}, params, { __stax: 1, cmd, id: wireId });
    if (cmd === 'act' && params.id !== undefined) msg.elId = params.id;

    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const q = pending.get(wireId);
        if (q) {
          const idx = q.indexOf(waiter);
          if (idx !== -1) q.splice(idx, 1);
          if (!q.length) pending.delete(wireId);
        }
        reject(new Error('Timed out waiting for Stax tab (' + cmd + (params.fn ? ':' + params.fn : '') + ').'));
      }, timeoutMs);
      const waiter = { resolve, reject, timer };
      if (!pending.has(wireId)) pending.set(wireId, []);
      pending.get(wireId).push(waiter);
      window.opener.postMessage(msg, STAX_ORIGIN);
    });
  }

  const escAttr = s => String(s).replace(/\\/g, '\\\\').replace(/"/g, '\\"');
  const norm = s => String(s || '').replace(/\u00a0/g, ' ').trim();

  function inDialog(el) {
    if (!el) return false;
    if (el.at && el.at.role === 'dialog') return true;
    return Array.isArray(el.anc) && el.anc.some(a => a.role === 'dialog');
  }

  function extractLines(el) {
    if (!el) return [];
    const parse = list => {
      const res = [];
      (list || []).forEach(s => {
        if (!s) return;
        String(s).split(/\r?\n/).forEach(line => {
          const t = norm(line);
          if (t && res[res.length - 1] !== t) res.push(t);
        });
      });
      return res;
    };
    const fromAria = parse([el.at && el.at['aria-label']]);
    const fromSub = parse(el.sub);
    if (fromAria.length) {
      if (fromAria.length === 1 && fromSub.length > 0 && fromSub[0] !== fromAria[0]) {
        fromSub.forEach(l => { if (!fromAria.includes(l)) fromAria.push(l); });
      }
      return fromAria;
    }
    if (fromSub.length) return fromSub;
    return parse([el.txt]);
  }

  async function enableFlutterSemantics() {
    const initial = await rpc('query', { sel: 'flt-semantics', limit: 15 });
    dlog('enableSemantics:start', { count: initial.length });
    if (initial.length > 10) return true;

    const placeholders = await rpc('query', {
      sel: 'flt-semantics-placeholder, [aria-label="Enable accessibility"]',
      limit: 10
    });
    for (const ph of placeholders) {
      try { await rpc('act', { id: ph.id, fn: 'click' }); } catch (e) {}
    }
    for (let i = 0; i < 25; i++) {
      await sleep(100);
      const cur = await rpc('query', { sel: 'flt-semantics', limit: 15 });
      if (cur.length > 10) {
        dlog('enableSemantics:ready', { afterMs: (i + 1) * 100 });
        return true;
      }
    }
    dlog('enableSemantics:timeout');
    return false;
  }

  async function dismissUnexpectedDialogs() {
    for (let attempt = 0; attempt < 3; attempt++) {
      const dlgs = await rpc('query', { sel: 'flt-semantics[role="dialog"]', limit: 3 });
      if (!dlgs.length) return;
      const dlg = dlgs[0];
      dlog('dismissDialog:found', { attempt, text: norm(dlg.txt).slice(0, 80) });
      const btns = await rpc('query', { sel: 'flt-semantics[role="button"]', rootId: dlg.id, limit: 20 });
      const closeBtn =
        btns.find(b => /close|cancel|dismiss/i.test(((b.at && b.at['aria-label']) || '') + ' ' + (b.txt || ''))) ||
        btns.find(b => {
          const lb = norm(((b.at && b.at['aria-label']) || '') + (b.txt || ''));
          return !lb && b.rect.w > 0 && b.rect.w <= 48 && b.rect.h > 0 && b.rect.h <= 48;
        });

      if (closeBtn) {
        await rpc('act', { id: closeBtn.id, fn: 'click' });
      } else {
        await rpc('act', { fn: 'key', init: { key: 'Escape', code: 'Escape', keyCode: 27 } });
      }
      await sleep(150);
    }
  }

  async function waitForFlutterReady(timeoutMs = 3000) {
    const t0 = Date.now();
    while (Date.now() - t0 < timeoutMs) {
      await dismissUnexpectedDialogs();
      const btns = await rpc('query', {
        sel: 'flt-semantics[role="button"], flt-semantics[role="combobox"]',
        limit: 25
      });
      const outside = btns.filter(b => !inDialog(b));
      if (outside.length > 10) return outside.length;
      await sleep(60);
    }
    return 0;
  }

  function isDropdownForField(el, fieldLabel) {
    if (!el || inDialog(el)) return false;
    const lines = extractLines(el);
    const t = norm(el.txt);
    const a = norm(el.at && el.at['aria-label']);
    return (
      lines[0] === fieldLabel ||
      (lines[0] && lines[0].startsWith(fieldLabel + ',')) ||
      t === fieldLabel ||
      t.startsWith(fieldLabel + '\n') ||
      a === fieldLabel ||
      a.startsWith(fieldLabel + '\n') ||
      a.startsWith(fieldLabel + ',')
    );
  }

  async function findDropdownBtn(fieldLabel, logDetails = false) {
    const allBtns = await rpc('query', {
      sel: 'flt-semantics[role="button"], flt-semantics[role="combobox"]'
    });
    const matches = allBtns.filter(el => isDropdownForField(el, fieldLabel));
    if (logDetails) {
      dlog('findDropdown:' + fieldLabel, {
        totalBtns: allBtns.length,
        matchCount: matches.length,
        sampleFields: allBtns.filter(b => !inDialog(b)).slice(0, 20).map(b => extractLines(b))
      });
    }
    return matches.pop() || null;
  }

  async function findLiveTextHostInput() {
    const act = await rpc('active');
    if (
      act &&
      (act.tag === 'INPUT' || act.tag === 'TEXTAREA') &&
      Array.isArray(act.anc) &&
      act.anc.some(a => (a.tag || '').toUpperCase() === 'FLT-TEXT-EDITING-HOST')
    ) {
      return act;
    }
    const hostIns = await rpc('query', {
      sel: 'flt-text-editing-host input, flt-text-editing-host textarea',
      limit: 5
    });
    return hostIns.pop() || null;
  }

  async function findNativeSemInput(sem) {
    if (!sem) return null;
    if (sem.tag === 'INPUT' || sem.tag === 'TEXTAREA') return sem;
    const inner = await rpc('query', { sel: 'input, textarea', rootId: sem.id, limit: 3 });
    return inner.length ? inner[0] : null;
  }

  async function tapFlutterCanvasAt(cx, cy) {
    const surfaces = await rpc('query', {
      sel: 'canvas, flt-scene-host, flt-canvas-container',
      limit: 10
    });
    let surf = surfaces.find(s =>
      s.tag === 'CANVAS' &&
      s.vis &&
      cx >= s.rect.x && cx <= s.rect.x + s.rect.w &&
      cy >= s.rect.y && cy <= s.rect.y + s.rect.h
    ) || surfaces.find(s => s.vis) || surfaces[0] || null;

    if (!surf) {
      surf = await rpc('fromPoint', { x: cx, y: cy });
    }
    if (!surf || !surf.id) return false;

    const baseInit = {
      pointerId: 1,
      pointerType: 'mouse',
      isPrimary: true,
      clientX: cx,
      clientY: cy,
      screenX: cx,
      screenY: cy,
      button: 0
    };
    await rpc('act', {
      id: surf.id,
      fn: 'mouse',
      events: ['pointerdown', 'mousedown'],
      init: Object.assign({}, baseInit, { buttons: 1 })
    });
    await sleep(30);
    await rpc('act', {
      id: surf.id,
      fn: 'mouse',
      events: ['pointerup', 'mouseup', 'click'],
      init: Object.assign({}, baseInit, { buttons: 0 })
    });
    return true;
  }

  async function setFlutterInput(ariaLabel, val) {
    const strVal = String(val ?? '');
    dlog('setInput:start', { ariaLabel, val: strVal });
    await waitForFlutterReady(3000);
    const q = escAttr(ariaLabel);
    const sel =
      'flt-semantics input[aria-label="' + q + '"], ' +
      'flt-semantics textarea[aria-label="' + q + '"], ' +
      'flt-semantics[aria-label="' + q + '"]';

    let sem = null;
    for (let i = 0; i < 40; i++) {
      const raw = await rpc('query', { sel });
      const matches = raw.filter(el => !inDialog(el));
      if (matches.length) { sem = matches.pop(); break; }
      await sleep(50);
    }
    if (!sem) throw new Error('Could not find input: ' + ariaLabel);

    await rpc('act', { id: sem.id, fn: 'scroll' });
    await sleep(40);

    const scrolled = (await rpc('query', { sel })).filter(el => !inDialog(el));
    if (scrolled.length) sem = scrolled.pop();

    const cx = Math.round(sem.rect.x + sem.rect.w / 2);
    const cy = Math.round(sem.rect.y + sem.rect.h / 2);

    const tapped = (sem.rect.w > 0 && sem.rect.h > 0)
      ? await tapFlutterCanvasAt(cx, cy)
      : false;
    await sleep(75);

    const postTap = (await rpc('query', { sel })).filter(el => !inDialog(el));
    if (postTap.length) sem = postTap.pop();

    let hostIn = await findLiveTextHostInput();
    let natSem = await findNativeSemInput(sem);

    if (!hostIn) {
      if (natSem) {
        await rpc('act', {
          id: natSem.id,
          fn: 'setVal',
          val: natSem.val,
          events: ['focus', 'focusin']
        });
      } else {
        await rpc('act', { id: sem.id, fn: 'focus' });
        await rpc('act', { id: sem.id, fn: 'click' });
      }
      await sleep(75);
      const postFocus = (await rpc('query', { sel })).filter(el => !inDialog(el));
      if (postFocus.length) sem = postFocus.pop();
      hostIn = await findLiveTextHostInput();
      natSem = await findNativeSemInput(sem);
    }

    let target = hostIn || natSem;
    if (!target) throw new Error('Could not activate input: ' + ariaLabel);

    dlog('setInput:activated', {
      ariaLabel,
      tapped,
      viaHost: !!hostIn,
      targetTag: target.tag,
      beforeVal: target.val
    });

    await rpc('act', {
      id: target.id,
      fn: 'setVal',
      val: strVal,
      events: ['input', 'change']
    });
    await sleep(75);

    const lateHost = await findLiveTextHostInput();
    if (lateHost && (lateHost.id !== target.id || lateHost.val !== strVal)) {
      target = lateHost;
      await rpc('act', {
        id: target.id,
        fn: 'setVal',
        val: strVal,
        events: ['input', 'change']
      });
      await sleep(75);
    } else if (!lateHost) {
      const postWrite = (await rpc('query', { sel })).filter(el => !inDialog(el));
      const latestSem = postWrite.length ? postWrite.pop() : sem;
      const checkSem = await findNativeSemInput(latestSem);
      if (checkSem && checkSem.val !== strVal) {
        dlog('setInput:retryWrite', { ariaLabel, sawVal: checkSem.val });
        target = checkSem;
        await rpc('act', {
          id: target.id,
          fn: 'setVal',
          val: strVal,
          events: ['input', 'change']
        });
        await sleep(75);
      }
    }

    try {
      await rpc('act', {
        id: target.id,
        fn: 'setVal',
        val: strVal,
        events: ['change', 'blur', 'focusout']
      });
      await rpc('act', { id: target.id, fn: 'blur' });
    } catch (e) {}
    await sleep(50);
    await waitForFlutterReady(2000);
  }

  async function findOptionInOpenMenu(optionLabel, btnId, allowAnyLine = false) {
    const target = norm(optionLabel);
    const isMatch = el => {
      if (!el || el.id === btnId || el.hasIn) return false;
      const rl = (el.at && el.at.role) || '';
      if (rl === 'menu' || rl === 'listbox' || rl === 'dialog' || rl === 'textbox') return false;
      const lines = extractLines(el);
      if (!lines.length) return false;
      return lines[0] === target || (allowAnyLine && lines.includes(target));
    };

    const items = await rpc('query', {
      sel: 'flt-semantics[role="menuitem"], flt-semantics[role="option"], [role="menuitem"], [role="option"]'
    });
    const hit = items.filter(el => el.vis).find(isMatch) || items.find(isMatch);
    if (hit) return hit;

    const fallback = await rpc('query', {
      sel: 'flt-semantics[role="menu"] flt-semantics, flt-semantics[role="listbox"] flt-semantics, flt-semantics[role="button"]'
    });
    return fallback.filter(el => el.vis && el.kids <= 4).find(isMatch) || null;
  }

  async function selectFlutterDropdown(fieldLabel, optionLabel, filterPlaceholder = 'Filter list...') {
    dlog('selectDropdown:start', { fieldLabel, optionLabel });
    let btn = null;
    const t0 = Date.now();
    let att = 0;
    while (Date.now() - t0 < 3500) {
      await dismissUnexpectedDialogs();
      btn = await findDropdownBtn(fieldLabel, att === 0);
      if (btn) break;
      att++;
      await sleep(75);
    }
    if (!btn) {
      await findDropdownBtn(fieldLabel, true);
      throw new Error('Could not find dropdown: ' + fieldLabel);
    }

    const bLines = extractLines(btn);
    const cur = norm(btn.txt || (btn.at && btn.at['aria-label']));
    if (
      (bLines[0] === fieldLabel && bLines[1] === optionLabel) ||
      cur === fieldLabel + '\n' + optionLabel ||
      cur === fieldLabel + ', ' + optionLabel ||
      bLines[0] === fieldLabel + ', ' + optionLabel
    ) {
      dlog('selectDropdown:alreadySelected', { fieldLabel, optionLabel });
      return;
    }

    await rpc('act', { id: btn.id, fn: 'scroll' });
    await sleep(30);
    await rpc('act', { id: btn.id, fn: 'click' });

    const fp = escAttr(filterPlaceholder);
    const filterSel = 'textarea[placeholder="' + fp + '"], input[placeholder="' + fp + '"]';

    for (let i = 0; i < 20; i++) {
      await sleep(50);
      const menuNodes = await rpc('query', {
        sel: 'flt-semantics[role="menu"], flt-semantics[role="menuitem"], flt-semantics[role="option"], flt-semantics[role="listbox"]',
        limit: 5
      });
      if (menuNodes.length) break;
      const fBoxes = await rpc('query', { sel: filterSel, limit: 5 });
      if (fBoxes.some(f => f.vis)) break;
    }

    let item = await findOptionInOpenMenu(optionLabel, btn.id, false);

    if (!item) {
      const act = await rpc('active');
      let fBox = (act && act.ph === filterPlaceholder) ? act : null;
      if (!fBox) {
        const allF = await rpc('query', { sel: filterSel });
        fBox = allF.filter(f => f.vis).pop() || null;
      }
      dlog('selectDropdown:filterBox', { fieldLabel, foundFilterBox: !!fBox });
      if (fBox) {
        await rpc('act', { id: fBox.id, fn: 'setVal', val: optionLabel });
        for (let i = 0; i < 18; i++) {
          await sleep(50);
          item =
            (await findOptionInOpenMenu(optionLabel, btn.id, false)) ||
            (i >= 6 ? await findOptionInOpenMenu(optionLabel, btn.id, true) : null);
          if (item) break;
        }
      }
    }

    if (!item) {
      const seen = await rpc('query', {
        sel: 'flt-semantics[role="menuitem"], flt-semantics[role="option"], flt-semantics[role="menu"] flt-semantics',
        limit: 20
      });
      dlog('selectDropdown:seenOptions', seen.map(s => ({
        role: (s.at && s.at.role) || '',
        vis: s.vis,
        lines: extractLines(s)
      })).filter(x => x.lines.length));
      throw new Error('Could not find option "' + optionLabel + '" in ' + fieldLabel);
    }

    dlog('selectDropdown:clicking', { fieldLabel, optionLabel, matchedLines: extractLines(item) });
    await rpc('act', { id: item.id, fn: 'click' });

    for (let i = 0; i < 20; i++) {
      await sleep(50);
      const openMenu = await rpc('query', { sel: 'flt-semantics[role="menu"]', limit: 2 });
      const openFilter = (await rpc('query', { sel: filterSel, limit: 3 })).some(f => f.vis);
      if (!openMenu.length && !openFilter) break;
    }
    await sleep(100);
    await waitForFlutterReady(3000);
  }

  function prepare(staxFields = {}) {
    if (!prepPromise) {
      prepPromise = (async () => {
        staxInfo = await rpc('info');
        await enableFlutterSemantics();
        const pLb = escAttr(staxFields.prefixInput || 'Call No. Prefix');
        const cLb = staxFields.circDropdown || 'Item Circulation Class';
        const pEls = await rpc('query', {
          sel: 'flt-semantics input[aria-label="' + pLb + '"], flt-semantics[aria-label="' + pLb + '"]',
          limit: 3
        });
        const cBtn = await findDropdownBtn(cLb, false);
        const ok = pEls.length > 0 && !!cBtn;
        dlog('prepare:done', { ok, prefixFound: pEls.length > 0, circFound: !!cBtn, bridgeVer: staxInfo.ver || 1 });
        return { ok };
      })();
    }
    return prepPromise;
  }

  async function applySelection({ steps, save, isRepeat = false, label = '' }) {
    if (!staxInfo.vw) {
      try { staxInfo = await rpc('info'); } catch (e) {}
    }
    const startMsg = isRepeat
      ? 'Repeating: ' + (label || 'last selection')
      : 'Applying Stax fields...';
    await rpc('toast', { msg: startMsg, bg: 'rgb(11,61,145)' });
    await rpc('act', { fn: 'winFocus' });
    await sleep(80);

    try {
      if (prepPromise) await prepPromise;
      else await enableFlutterSemantics();

      for (const st of steps) {
        if (st.op === 'input') await setFlutterInput(st.field, st.val);
        else await selectFlutterDropdown(st.field, st.val, st.filter);
      }
      if (save) {
        try {
          await rpc('storage', { op: 'set', key: 'lastCatalogSettings', val: JSON.stringify(save) });
        } catch (e) {
          dlog('storage:saveWarn', e.message);
        }
      }
      const doneMsg = 'Applied: ' + (label || 'Stax fields');
      await rpc('toast', { msg: doneMsg, bg: 'rgb(46,125,50)', ms: 1800 });
      dlog('applySelection:success');
    } catch (err) {
      dlog('applySelection:ERROR', { message: err.message });
      try {
        await rpc('toast', { msg: 'Stax Error — check popup log', bg: 'rgb(183,28,28)', ms: 4000 });
      } catch (e) {}
      throw err;
    }
  }

  function formatDebugReport(errMsg) {
    const lines = [
      '=== STAX CATALOGING DEBUG LOG ===',
      'Time: ' + new Date().toISOString(),
      'Stax URL: ' + (staxInfo.url || 'unknown'),
      'Stax Viewport: ' + staxInfo.vw + 'x' + staxInfo.vh,
      'Bridge Version: ' + (staxInfo.ver || 1),
      'UserAgent: ' + (staxInfo.ua || navigator.userAgent),
      'Error: ' + (errMsg || 'None'),
      '---------------------------------'
    ];
    debugLog.forEach(e => {
      lines.push('[+' + e.t + 'ms] ' + e.step + (e.data !== undefined ? '\n  ' + JSON.stringify(e.data) : ''));
    });
    return lines.join('\n');
  }

  window.StaxDriver = {
    rpc,
    dlog,
    prepare,
    applySelection,
    formatDebugReport,
    getStorage: key => rpc('storage', { op: 'get', key })
  };
})();