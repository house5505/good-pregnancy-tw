(function () {
  const STORAGE_KEY = 'good_pregnancy_tw_state_v1';
  const REMOTE_CACHE_KEY = 'good_pregnancy_tw_remote_offers_v1';
  const CLOUD_CRED_KEY = 'good_pregnancy_tw_cloud_cred_v1';
  const CLOUD_FILENAME = 'good-pregnancy-sync.json';

  const DEFAULT_STATE = {
    updatedAt: 0,
    dueDate: window.APP_META.defaultDueDate,
    statuses: {}, // { [id]: 'pending' | 'done' | 'skipped' }
    notes: {},    // { [id]: string }
    customOffers: [], // 使用者自己新增的口袋優惠
    prenatalQuestions: [
      { id: 'q-init-1', text: '下次產檢確認正式預產期並領取媽媽手冊', done: false },
      { id: 'q-init-2', text: '詢問是否為桃園市「婦女健康整合型計畫」合約院所（唐篩/NIPT/SMA/疫苗補助）', done: false }
    ],
    bagChecked: {}, // { [bagId]: boolean }
    customBagItems: [],
    remoteUrl: window.APP_META.defaultRemoteUrl || '',
    lastSyncedAt: '',
    hideSalesAndHigh: false,
    theme: 'dark'
  };

  let state = loadState();
  let cloudCred = loadCloudCred();
  let cloudPushTimer = null;
  let cloudSyncState = 'idle'; // idle | syncing | synced | error
  let cloudLastSyncLabel = '';
  let remoteOffers = loadRemoteCache();
  let activeTab = 'timeline';
  let activeCat = 'all';
  let activeArea = 'all';
  let activeBudget = 'all';
  let activeStatusFilter = 'all'; // all | pending | todo | done
  let searchQuery = '';
  let activeStoreArea = '新屋';
  let modalOpen = false;
  let spotlightCleanup = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return {
        ...cloneDefault(),
        ...parsed,
        statuses: parsed.statuses || {},
        notes: parsed.notes || {},
        customOffers: Array.isArray(parsed.customOffers) ? parsed.customOffers : [],
        prenatalQuestions: Array.isArray(parsed.prenatalQuestions) ? parsed.prenatalQuestions : cloneDefault().prenatalQuestions,
        bagChecked: parsed.bagChecked || {},
        customBagItems: Array.isArray(parsed.customBagItems) ? parsed.customBagItems : []
      };
    } catch {
      return cloneDefault();
    }
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function loadCloudCred() {
    try {
      const raw = localStorage.getItem(CLOUD_CRED_KEY);
      if (!raw) return { token: '', gistId: '' };
      const p = JSON.parse(raw);
      return { token: String(p.token || '').trim(), gistId: String(p.gistId || '').trim() };
    } catch {
      return { token: '', gistId: '' };
    }
  }

  function saveCloudCred(cred) {
    cloudCred = { token: String(cred.token || '').trim(), gistId: String(cred.gistId || '').trim() };
    try {
      if (cloudCred.token) localStorage.setItem(CLOUD_CRED_KEY, JSON.stringify(cloudCred));
      else localStorage.removeItem(CLOUD_CRED_KEY);
    } catch {}
    updateCloudPill();
  }

  function updateCloudPill() {
    const pill = document.getElementById('cloud-sync-pill');
    if (!pill) return;
    if (!cloudCred.token || !cloudCred.gistId) {
      pill.style.display = 'none';
      return;
    }
    pill.style.display = 'inline-flex';
    if (cloudSyncState === 'syncing') pill.textContent = '☁️ 同步中…';
    else if (cloudSyncState === 'error') pill.textContent = '☁️ 離線暫存';
    else pill.textContent = '☁️ 已連動';
  }

  function saveState(skipCloudPush) {
    if (!skipCloudPush) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
    if (!skipCloudPush && cloudCred.token && cloudCred.gistId) {
      scheduleCloudPush();
    }
  }

  function scheduleCloudPush() {
    clearTimeout(cloudPushTimer);
    cloudSyncState = 'syncing';
    updateCloudPill();
    cloudPushTimer = setTimeout(() => {
      pushCloudState(true);
    }, 1100);
  }

  async function ensurePrivateGist(token) {
    const resp = await fetch('https://api.github.com/gists', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        description: 'Good Pregnancy TW Private Sync Data (Do Not Share)',
        public: false,
        files: {
          [CLOUD_FILENAME]: {
            content: JSON.stringify(state, null, 2)
          }
        }
      })
    });
    if (!resp.ok) throw new Error(`建立私人雲端失敗 (HTTP ${resp.status})`);
    const data = await resp.json();
    return data.id;
  }

  async function pushCloudState(silent) {
    if (!cloudCred.token || !cloudCred.gistId) return false;
    cloudSyncState = 'syncing';
    updateCloudPill();
    try {
      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(cloudCred.gistId)}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${cloudCred.token}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          files: {
            [CLOUD_FILENAME]: {
              content: JSON.stringify(state, null, 2)
            }
          }
        })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      cloudSyncState = 'synced';
      cloudLastSyncLabel = new Date().toLocaleTimeString('zh-TW', { hour12: false });
      updateCloudPill();
      if (!silent) showToast('☁️ 已將最新進度同步到私人雲端！');
      return true;
    } catch (err) {
      cloudSyncState = 'error';
      updateCloudPill();
      if (!silent) showToast(`雲端上傳失敗（已保存在本機）：${err.message}`);
      return false;
    }
  }

  async function pullAndMergeCloud(silent) {
    if (!cloudCred.token || !cloudCred.gistId) return false;
    cloudSyncState = 'syncing';
    updateCloudPill();
    try {
      const resp = await fetch(`https://api.github.com/gists/${encodeURIComponent(cloudCred.gistId)}?_t=${Date.now()}`, {
        headers: {
          Authorization: `Bearer ${cloudCred.token}`,
          Accept: 'application/vnd.github+json'
        },
        cache: 'no-store'
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const gist = await resp.json();
      const file = gist.files && gist.files[CLOUD_FILENAME];
      let remoteState = null;
      if (file && file.content) {
        try { remoteState = JSON.parse(file.content); } catch {}
      }

      const remoteTs = Number((remoteState && remoteState.updatedAt) || 0);
      const localTs = Number(state.updatedAt || 0);

      if (remoteState && remoteTs > localTs) {
        state = {
          ...cloneDefault(),
          ...remoteState,
          statuses: remoteState.statuses || {},
          notes: remoteState.notes || {},
          customOffers: Array.isArray(remoteState.customOffers) ? remoteState.customOffers : [],
          prenatalQuestions: Array.isArray(remoteState.prenatalQuestions) ? remoteState.prenatalQuestions : state.prenatalQuestions,
          bagChecked: remoteState.bagChecked || {},
          customBagItems: Array.isArray(remoteState.customBagItems) ? remoteState.customBagItems : []
        };
        saveState(true);
        applyTheme(state.theme);
        renderMain();
        cloudSyncState = 'synced';
        cloudLastSyncLabel = new Date().toLocaleTimeString('zh-TW', { hour12: false });
        updateCloudPill();
        if (!silent) showToast('☁️ 已同步別台裝置的最新進度！');
        return true;
      } else if (localTs > remoteTs) {
        await pushCloudState(silent);
        return true;
      } else {
        cloudSyncState = 'synced';
        cloudLastSyncLabel = new Date().toLocaleTimeString('zh-TW', { hour12: false });
        updateCloudPill();
        if (!silent) showToast('☁️ 電腦與手機進度已是最新一致！');
        return true;
      }
    } catch (err) {
      cloudSyncState = 'error';
      updateCloudPill();
      if (!silent) showToast(`雲端連線失敗（保留本機資料）：${err.message}`);
      return false;
    }
  }

  function parsePairingString(str) {
    const raw = String(str || '').trim();
    const idx = raw.indexOf('#pair=');
    const encoded = idx >= 0 ? raw.slice(idx + 6).trim() : '';
    if (!encoded) return null;
    try {
      const decoded = JSON.parse(decodeURIComponent(escape(atob(encoded))));
      if (decoded && decoded.t && decoded.g) {
        return { token: String(decoded.t).trim(), gistId: String(decoded.g).trim() };
      }
    } catch {}
    return null;
  }

  function handlePairingHash() {
    const hash = window.location.hash || '';
    if (!hash.startsWith('#pair=')) return false;
    const isLineWebview = /Line\//i.test(navigator.userAgent || '');
    const parsed = parsePairingString(hash);
    if (!parsed) return false;
    saveCloudCred(parsed);
    if (isLineWebview) {
      // 在 LINE 內建瀏覽器保留 #pair，方便使用者點「用 Safari 開啟」時把配對資訊一起帶過去！
      showToast('已配對！若要加到 iPhone 桌面，請點右下角「用 Safari 開啟」');
    } else {
      history.replaceState(null, '', window.location.pathname + window.location.search);
      showToast('🎉 已成功完成私人雲端配對，正在同步…');
    }
    return true;
  }

  function loadRemoteCache() {
    try {
      const raw = localStorage.getItem(REMOTE_CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) && parsed.length ? parsed : null;
    } catch {
      return null;
    }
  }

  function getAllOffers() {
    const base = remoteOffers || window.OFFERS_DATA;
    return [...(state.customOffers || []), ...base];
  }

  function applyTheme(theme) {
    const mode = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', mode);
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', mode === 'dark' ? '#141210' : '#FAF6F2');
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) btn.textContent = mode === 'dark' ? '☀️ 淺色' : '🌙 深色';
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove('show'), 2300);
  }

  function calcPregnancy(dueDateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDateStr + 'T00:00:00');
    if (isNaN(due.getTime())) {
      return { weeks: 5, days: 0, daysLeft: 245, pct: 12, babySize: '✨ 芝麻粒（約 3mm）', dueLabel: dueDateStr };
    }
    const diffMs = due.getTime() - today.getTime();
    const daysLeft = Math.round(diffMs / 86400000);
    const gestDays = Math.max(0, 280 - daysLeft);
    const weeks = Math.floor(gestDays / 7);
    const days = gestDays % 7;
    const pct = Math.min(100, Math.max(0, Math.round((gestDays / 280) * 100)));

    let babySize = '🌱 剛著床的小種子';
    const sizes = window.APP_META.babySizeByWeek || [];
    for (let i = 0; i < sizes.length; i++) {
      if (weeks >= sizes[i][0]) babySize = sizes[i][1];
    }
    if (daysLeft < 0) babySize = '🎉 寶寶已經來到身邊囉！';

    return { weeks, days, daysLeft, pct, babySize, dueLabel: dueDateStr };
  }

  function getDeadlineBadge(offer) {
    if (!offer.deadlineDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(offer.deadlineDate + 'T00:00:00');
    if (isNaN(target.getTime())) return null;
    const diffDays = Math.round((target.getTime() - today.getTime()) / 86400000);
    if (diffDays < 0) return { text: '已過該檔期（待查新公告）', cls: 'badge-warn' };
    if (diffDays <= 21) return { text: `⏰ 剩 ${diffDays} 天截止`, cls: 'badge-danger' };
    return { text: `📅 距檔期 ${diffDays} 天`, cls: 'badge-accent' };
  }

  function getTimingBadge(offer, curWeeks) {
    if (offer.validityStatus === 'ended' || offer.validityStatus === 'avoid') {
      return { text: '避雷／已停辦', cls: 'badge-danger' };
    }
    if (offer.validityStatus === 'tbd') {
      return { text: '待 2027 確認', cls: 'badge-warn' };
    }
    if (offer.stage === 'postpartum') {
      return { text: '產後申請', cls: 'badge-cat' };
    }
    if (curWeeks >= (offer.minWeek || 0) && curWeeks <= (offer.maxWeek || 45)) {
      return { text: '目前階段可領', cls: 'badge-ok' };
    }
    if (curWeeks < (offer.minWeek || 0)) {
      const waitW = offer.minWeek - curWeeks;
      return { text: `再等約 ${waitW} 週`, cls: 'badge-accent' };
    }
    return { text: offer.stageLabel || '常態', cls: 'badge-cat' };
  }

  function getValidityBadge(offer) {
    switch (offer.validityStatus) {
      case 'custom':
        return { text: '⭐ 我的自訂', cls: 'badge-accent' };
      case 'verified_2027':
        return { text: '✓ 2027 已確認', cls: 'badge-ok' };
      case 'ongoing':
        return { text: '✓ 官網常態', cls: 'badge-ok' };
      case 'verified_2026_12':
        return { text: '2026/12有效・2027待確認', cls: 'badge-warn' };
      case 'tbd':
        return { text: '⏳ 待確認', cls: 'badge-warn' };
      default:
        return { text: '⚠️ 避雷', cls: 'badge-danger' };
    }
  }

  function formatMoney(n) {
    return '$' + Number(n || 0).toLocaleString('zh-TW');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // RFC-4180 CSV 解析器（支援 Google 試算表發布的 CSV 含逗號與換行）
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    const clean = text.replace(/^\uFEFF/, '');
    for (let i = 0; i < clean.length; i++) {
      const c = clean[i];
      if (inQuotes) {
        if (c === '"' && clean[i + 1] === '"') {
          field += '"';
          i++;
        } else if (c === '"') {
          inQuotes = false;
        } else {
          field += c;
        }
      } else {
        if (c === '"') inQuotes = true;
        else if (c === ',') {
          row.push(field);
          field = '';
        } else if (c === '\r' && clean[i + 1] === '\n') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
          i++;
        } else if (c === '\n' || c === '\r') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else {
          field += c;
        }
      }
    }
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => h.trim());
    return rows.slice(1)
      .filter((r) => r.some((cell) => cell && cell.trim()))
      .map((r) => {
        const obj = {};
        headers.forEach((h, idx) => {
          obj[h] = (r[idx] || '').trim();
        });
        return normalizeRemoteOffer(obj);
      })
      .filter((o) => o && o.id && o.title);
  }

  function normalizeRemoteOffer(raw) {
    if (Array.isArray(raw.areas) && Array.isArray(raw.links)) return raw;
    const splitList = (s) => String(s || '').split('|').map((x) => x.trim()).filter(Boolean);
    const stores = splitList(raw.stores).map((item) => {
      const [name, address, phone] = item.split('::').map((x) => (x || '').trim());
      return { name: name || item, address: address || '', phone: phone || '' };
    });
    const links = splitList(raw.links).map((item) => {
      const [label, url] = item.split('::').map((x) => (x || '').trim());
      return url ? { label: label || '官方連結', url } : null;
    }).filter(Boolean);

    return {
      id: raw.id,
      icon: raw.icon || '🎁',
      hot: String(raw.hot).toLowerCase() === 'true',
      title: raw.title,
      subtitle: raw.subtitle || '',
      category: raw.category || 'online',
      categoryLabel: raw.categoryLabel || '其他優惠',
      stage: raw.stage || 'now_handbook',
      stageLabel: raw.stageLabel || '拿手冊可領',
      minWeek: Number(raw.minWeek || 0),
      maxWeek: Number(raw.maxWeek || 40),
      deadlineDate: raw.deadlineDate || '',
      costBadge: raw.costBadge || raw.costLabel || '$0',
      costLabel: raw.costLabel || '$0',
      costType: raw.costType || 'free',
      valueHighlight: raw.valueHighlight || '',
      cashValue: Number(raw.cashValue || 0),
      areas: splitList(raw.areas).length ? splitList(raw.areas) : ['線上宅配'],
      salesLevel: raw.salesLevel || 'none',
      salesLabel: raw.salesLabel || '未標註',
      validityStatus: raw.validityStatus || 'ongoing',
      validityLabel: raw.validityLabel || '雲端同步資料',
      summary: raw.summary || '',
      hiddenConditions: splitList(raw.hiddenConditions),
      stores,
      links
    };
  }

  async function syncRemoteOffers(url, silent) {
    const targetUrl = (url || state.remoteUrl || '').trim();
    if (!targetUrl) {
      if (!silent) showToast('請先填入 Google 試算表 CSV 或 JSON 網址');
      return false;
    }
    try {
      const sep = targetUrl.includes('?') ? '&' : '?';
      const resp = await fetch(`${targetUrl}${sep}_t=${Date.now()}`, { cache: 'no-store' });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const text = await resp.text();
      let items = [];
      if (text.trim().startsWith('[') || text.trim().startsWith('{')) {
        const json = JSON.parse(text);
        items = Array.isArray(json) ? json : (json.offers || []);
        items = items.map(normalizeRemoteOffer);
      } else {
        items = parseCsv(text);
      }
      if (!items.length) throw new Error('資料格式為空');
      remoteOffers = items;
      localStorage.setItem(REMOTE_CACHE_KEY, JSON.stringify(items));
      state.remoteUrl = targetUrl;
      state.lastSyncedAt = new Date().toLocaleString('zh-TW', { hour12: false });
      saveState();
      renderMain();
      if (!silent) showToast(`🔄 同步成功！已載入 ${items.length} 筆最新優惠`);
      return true;
    } catch (err) {
      if (!silent) showToast(`同步失敗（保留離線快取）：${err.message}`);
      return false;
    }
  }

  function renderHero() {
    const p = calcPregnancy(state.dueDate);
    const all = getAllOffers();
    const activeOffers = all.filter(
      (o) => o.validityStatus !== 'ended' && o.validityStatus !== 'avoid'
    );
    const doneCount = activeOffers.filter((o) => state.statuses[o.id] === 'done').length;
    const pendingCount = activeOffers.filter((o) => state.statuses[o.id] === 'pending').length;

    const totalCash = all.reduce((sum, o) => sum + (o.cashValue || 0), 0);
    const claimedCash = all.reduce(
      (sum, o) => sum + (state.statuses[o.id] === 'done' ? (o.cashValue || 0) : 0),
      0
    );

    const weekText = p.daysLeft >= 0
      ? `第 ${p.weeks} 週 ${p.days} 天`
      : `寶寶已出生 ${Math.abs(p.daysLeft)} 天`;
    const subText = p.daysLeft >= 0
      ? `預產期 ${p.dueLabel}（倒數 ${p.daysLeft} 天）`
      : `預產期 ${p.dueLabel}｜別忘了產後補助喔！`;

    document.getElementById('hero-week').textContent = weekText;
    document.getElementById('hero-sub').textContent = subText;
    document.getElementById('hero-baby-size').textContent = `寶寶大小參考：${p.babySize}`;
    document.getElementById('hero-pct').textContent = `${p.pct}%`;
    document.getElementById('hero-progress-fill').style.width = `${p.pct}%`;
    document.getElementById('stat-progress').textContent = `${doneCount} / ${activeOffers.length}`;
    document.getElementById('stat-pending').textContent = `${pendingCount} 筆`;
    document.getElementById('stat-cash-done').textContent = formatMoney(claimedCash);
    document.getElementById('stat-cash-label').textContent = `已入袋 / 共 ${formatMoney(totalCash)}`;

    const pill = document.getElementById('data-version-pill');
    if (pill) {
      pill.textContent = remoteOffers
        ? '☁️ 雲端同步版'
        : `實測 ${window.APP_META.verifiedDate.slice(5).replace('-', '/')}`;
    }
  }

  function getCostPillClass(offer) {
    if (offer.validityStatus === 'avoid' || offer.validityStatus === 'ended') return 'cost-warn';
    if (offer.cashValue && offer.cashValue >= 9000) return 'cost-cash';
    if (offer.costType === 'free') return 'cost-free';
    return 'cost-mid';
  }

  function renderOfferCard(offer, curWeeks) {
    const status = state.statuses[offer.id] || 'todo';
    const timing = getTimingBadge(offer, curWeeks);
    const validity = getValidityBadge(offer);
    const deadline = getDeadlineBadge(offer);
    const cardCls = status === 'done' ? 'is-done' : status === 'skipped' ? 'is-skipped' : '';
    const trapCount = (offer.hiddenConditions || []).length;
    const costText = offer.costBadge || offer.costLabel;

    const statusLabelMap = {
      todo: '🔲 未申請（點此切換）',
      pending: '⏳ 審核／寄送中',
      done: '✅ 已領取',
      skipped: '➖ 已略過'
    };

    const tagCls = (cls) => cls.replace('badge-', '');

    return `
      <article class="offer-card ${cardCls}" data-id="${escapeHtml(offer.id)}">
        <div class="card-head">
          <div class="card-icon">${escapeHtml(offer.icon || '🎁')}</div>
          <div class="card-head-main">
            <div class="card-title-row">
              <h3 class="card-title">${escapeHtml(offer.title)}</h3>
              <span class="cost-pill ${getCostPillClass(offer)}">${escapeHtml(costText)}</span>
            </div>
            <p class="card-subtitle">${escapeHtml(offer.subtitle)}</p>
          </div>
        </div>

        <div class="card-highlight">🎁 ${escapeHtml(offer.valueHighlight || offer.summary)}</div>

        <div class="card-tags">
          <span class="mini-tag">${escapeHtml(offer.categoryLabel)}</span>
          <span class="mini-tag ${tagCls(timing.cls)}">${escapeHtml(timing.text)}</span>
          <span class="mini-tag ${tagCls(validity.cls)}">${escapeHtml(validity.text)}</span>
          ${deadline ? `<span class="mini-tag ${tagCls(deadline.cls)}">${escapeHtml(deadline.text)}</span>` : ''}
          ${trapCount ? `<span class="mini-tag danger">⚠️ ${trapCount} 項提醒</span>` : ''}
        </div>

        <div class="card-footer">
          <button type="button" class="cycle-status-btn st-${status}" data-cycle-id="${escapeHtml(offer.id)}">
            ${statusLabelMap[status] || statusLabelMap.todo}
          </button>
          <span class="detail-hint">避雷與官網 ›</span>
        </div>
      </article>
    `;
  }

  function renderSpotlightCarousel(offers) {
    const hotItems = offers.filter((o) => o.hot);
    if (!hotItems.length) return '';
    return `
      <section class="spotlight-section" aria-label="網友與脆友爆推必搶精選">
        <div class="spotlight-head">
          <div class="spotlight-title">🔥 網友＆Threads 爆推必搶</div>
          <div class="spotlight-controls">
            <span class="spotlight-hint">共 ${hotItems.length} 筆・拖曳或點箭頭</span>
            <div class="spotlight-arrows">
              <button type="button" class="spotlight-arrow-btn" data-spot-dir="-1" aria-label="往左看上一組">‹</button>
              <button type="button" class="spotlight-arrow-btn" data-spot-dir="1" aria-label="往右看下一組">›</button>
            </div>
          </div>
        </div>
        <div class="spotlight-wrap">
          <button type="button" class="spotlight-edge-btn prev" data-spot-dir="-1" aria-label="往左捲動">‹</button>
          <div class="spotlight-track" id="spotlight-track">
            ${hotItems.map((o) => `
              <div class="spot-card" data-spot-id="${escapeHtml(o.id)}">
                <div class="spot-top">
                  <div class="spot-icon">${escapeHtml(o.icon || '🎁')}</div>
                  <span class="cost-pill ${getCostPillClass(o)}">${escapeHtml(o.costBadge || o.costLabel)}</span>
                </div>
                <div class="spot-title">${escapeHtml(o.title)}</div>
                <div class="spot-sub">${escapeHtml(o.valueHighlight)}</div>
              </div>
            `).join('')}
          </div>
          <button type="button" class="spotlight-edge-btn next" data-spot-dir="1" aria-label="往右捲動">›</button>
        </div>
      </section>
    `;
  }

  function getFilteredOffers() {
    return getAllOffers().filter((o) => {
      if (state.hideSalesAndHigh) {
        if (o.salesLevel === 'onsite' || o.salesLevel === 'phone_risk' || o.costType === 'high' || o.validityStatus === 'avoid' || o.validityStatus === 'ended') {
          return false;
        }
      }
      if (activeTab === 'all') {
        if (activeCat !== 'all' && o.category !== activeCat) return false;
        if (activeArea !== 'all' && !(o.areas || []).includes(activeArea)) return false;
        if (activeBudget === 'free' && o.costType !== 'free') return false;
        if (activeBudget === 'under100' && o.costType !== 'free' && o.costType !== 'under100') return false;
        const st = state.statuses[o.id] || 'todo';
        if (activeStatusFilter !== 'all' && st !== activeStatusFilter) return false;
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const blob = [o.title, o.subtitle, o.summary, o.costLabel, o.valueHighlight, ...(o.hiddenConditions || []), ...(o.areas || [])].join(' ').toLowerCase();
          if (!blob.includes(q)) return false;
        }
      }
      return true;
    });
  }

  function renderTimelineView() {
    const p = calcPregnancy(state.dueDate);
    const groups = [
      { key: 'now_handbook', title: '1️⃣ 拿到媽媽手冊立刻領（約 2026年底～2027/1）' },
      { key: 'week_12', title: '2️⃣ 懷孕滿 3 個月／12 週起（約 2027/2 月起）' },
      { key: 'week_16', title: '3️⃣ 懷孕滿 16～20 週黃金期（約 2027/3～4 月）' },
      { key: 'week_24_36', title: '4️⃣ 孕中後期（27～36 週打疫苗＆領尿布試用）' },
      { key: 'due_minus_3m', title: '5️⃣ 預產期前 3 個月當月（丁丁必領月份）' },
      { key: 'postpartum', title: '6️⃣ 產後報戶口＆每月補助（保底現金 $13 萬起）' },
      { key: 'reference', title: '📌 高門檻／待確認／避雷清單' }
    ];

    const filtered = getFilteredOffers();
    const pendingItems = filtered.filter((o) => state.statuses[o.id] === 'pending');

    let html = renderSpotlightCarousel(filtered) + `
      <div class="controls-wrap">
        <div class="toggle-row" style="flex-wrap:wrap;gap:8px;">
          <label class="switch-label">
            <input type="checkbox" id="toggle-clean-timeline" ${state.hideSalesAndHigh ? 'checked' : ''} />
            只看無推銷／低門檻（過濾電訪雷、現場介紹與高滿額）
          </label>
          <button type="button" class="btn-soft" id="open-custom-offer-btn">＋ 新增口袋優惠</button>
        </div>
      </div>
    `;

    if (pendingItems.length) {
      html += `
        <div class="section-head">
          <div class="section-title">⏳ 審核中／等包裹寄送（進行中追蹤）</div>
          <div class="section-count">${pendingItems.length} 筆</div>
        </div>
        <div class="card-list">
          ${pendingItems.map((o) => renderOfferCard(o, p.weeks)).join('')}
        </div>
      `;
    }

    let totalShown = 0;
    groups.forEach((g) => {
      const items = filtered.filter((o) => o.stage === g.key);
      if (!items.length) return;
      totalShown += items.length;
      html += `
        <div class="section-head">
          <div class="section-title">${g.title}</div>
          <div class="section-count">${items.length} 筆</div>
        </div>
        <div class="card-list">
          ${items.map((o) => renderOfferCard(o, p.weeks)).join('')}
        </div>
      `;
    });

    if (!totalShown) {
      html += `<div class="empty-state">目前篩選條件下沒有符合的項目，試著取消篩選看看！</div>`;
    }
    return html;
  }

  function renderAllView() {
    const p = calcPregnancy(state.dueDate);
    const items = getFilteredOffers();
    const cats = [
      ['all', '全部分類'],
      ['viral', '🔥 網友爆推'],
      ['gov', '🏛️ 政府補助'],
      ['pharmacy', '🏥 藥局門市'],
      ['online', '📦 線上申請'],
      ['expo', '🎪 婦幼展']
    ];
    const areas = ['all', '新屋', '楊梅', '中壢', '桃園全市', '線上宅配', '台北'];
    const budgets = [
      ['all', '不限費用'],
      ['free', '$0 免消費'],
      ['under100', '$100 內可接受']
    ];
    const statuses = [
      ['all', '全部狀態'],
      ['todo', '🔲 未申請'],
      ['pending', '⏳ 進行中'],
      ['done', '✅ 已領取']
    ];

    return `
      <div class="controls-wrap">
        <div style="display:flex;gap:8px;margin-bottom:10px;">
          <div class="search-box" style="flex:1;margin-bottom:0;">
            <span>🔍</span>
            <input type="search" id="search-input" placeholder="搜尋品牌、補助、地區（如 大樹、好孕專車、楊梅）" value="${escapeHtml(searchQuery)}" />
          </div>
          <button type="button" class="btn-soft" id="open-custom-offer-btn" style="white-space:nowrap;">＋ 自訂</button>
        </div>
        <div class="chip-scroll">
          ${cats.map(([k, label]) => `<button type="button" class="chip ${activeCat === k ? 'active' : ''}" data-filter="cat" data-val="${k}">${label}</button>`).join('')}
        </div>
        <div class="chip-scroll">
          ${areas.map((a) => `<button type="button" class="chip accent ${activeArea === a ? 'active' : ''}" data-filter="area" data-val="${a}">${a === 'all' ? '全部地區' : a}</button>`).join('')}
        </div>
        <div class="chip-scroll">
          ${statuses.map(([k, label]) => `<button type="button" class="chip ${activeStatusFilter === k ? 'active' : ''}" data-filter="status" data-val="${k}">${label}</button>`).join('')}
          ${budgets.map(([k, label]) => `<button type="button" class="chip ${activeBudget === k ? 'active' : ''}" data-filter="budget" data-val="${k}">${label}</button>`).join('')}
        </div>
        <div class="toggle-row">
          <label class="switch-label">
            <input type="checkbox" id="toggle-clean-all" ${state.hideSalesAndHigh ? 'checked' : ''} />
            隱藏現場介紹／電訪避雷／高滿額
          </label>
          <span>共 ${items.length} 筆</span>
        </div>
      </div>
      <div class="card-list">
        ${items.length ? items.map((o) => renderOfferCard(o, p.weeks)).join('') : '<div class="empty-state">找不到符合條件的優惠，換個關鍵字或篩選試試！</div>'}
      </div>
    `;
  }

  function renderStoresView() {
    const areaList = ['新屋', '楊梅', '中壢'];
    const storeCards = [];

    getAllOffers().forEach((o) => {
      if (o.category !== 'pharmacy') return;
      (o.stores || []).forEach((st) => {
        const text = `${st.name} ${st.address}`;
        if (text.includes(activeStoreArea)) {
          storeCards.push({ offer: o, store: st });
        }
      });
    });

    const routeTip = activeStoreArea === '新屋'
      ? '新屋區有大樹藥局（滿 16 週免消費）、杏一桃醫院外店（$199 首購）與維康院內店（待確認）。'
      : activeStoreArea === '楊梅'
      ? '楊梅區超齊全！拿到手冊就能順路去佑全環南店；滿 16 週去大樹（4家任選）；預產期前 3 個月去丁丁楊梅店！⚠️ 麗嬰房楊梅店已撤別白跑。'
      : '中壢最推薦兩條開車順路路線：① SOGO 6F（麗嬰房＋奇哥）＋元化路媽媽餵；② 大江 2F（免費停車一次搞定媽媽餵＋奇哥）。⚠️ 啄木鳥在中壢無分店！';

    return `
      <div class="controls-wrap">
        <div class="chip-scroll">
          ${areaList.map((a) => `<button type="button" class="chip accent ${activeStoreArea === a ? 'active' : ''}" data-store-area="${a}">📍 桃園市${a}區</button>`).join('')}
        </div>
      </div>
      <div class="info-panel" style="margin-bottom:12px;">
        <h3>🗺️ ${activeStoreArea}區順路領取建議</h3>
        <p style="margin:0;">${routeTip}</p>
      </div>
      <div class="card-list">
        ${storeCards.map(({ offer, store }) => {
          const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(store.address + ' ' + store.name);
          return `
            <div class="store-card">
              <div class="store-brand-tag">${escapeHtml(offer.title)}｜${escapeHtml(offer.costLabel)}</div>
              <div class="store-name">${escapeHtml(store.name)}</div>
              <div class="store-addr">${escapeHtml(store.address)}${store.phone ? ` ｜ 📞 ${escapeHtml(store.phone)}` : ''}</div>
              <div class="store-btns">
                <a class="btn-soft" href="${mapUrl}" target="_blank" rel="noopener">🧭 Google 地圖導航</a>
                ${store.phone ? `<a class="btn-soft" href="tel:${escapeHtml(store.phone.replace(/[^0-9]/g, ''))}">📞 撥打門市確認庫存</a>` : ''}
                <button type="button" class="btn-soft" data-open-offer="${escapeHtml(offer.id)}">查看領取條件 ›</button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderToolsView() {
    const allBagItems = [
      ...(window.APP_META.hospitalBagDefaults || []),
      ...(state.customBagItems || [])
    ];
    const bagDoneCount = allBagItems.filter((b) => state.bagChecked[b.id]).length;
    const bagGroups = [...new Set(allBagItems.map((b) => b.group))];

    return `
      <div class="settings-grid">
        <div class="info-panel">
          <h3>📝 產檢發問清單（金魚腦救星）</h3>
          <p style="margin:0 0 10px;">平常想到任何想問產檢醫師的問題先記在這，進診間照著問完打勾，不再腦袋一片空白！</p>
          <div class="inline-add-row">
            <input type="text" id="new-question-input" placeholder="例如：最近腰痠正常嗎？葉酸要吃到幾週？" />
            <button type="button" id="add-question-btn">新增</button>
          </div>
          <div>
            ${(state.prenatalQuestions || []).length
              ? state.prenatalQuestions.map((q) => `
                  <div class="checklist-item ${q.done ? 'checked' : ''}">
                    <label class="checklist-label">
                      <input type="checkbox" data-toggle-q="${escapeHtml(q.id)}" ${q.done ? 'checked' : ''} />
                      <span>${escapeHtml(q.text)}</span>
                    </label>
                    <button type="button" class="mini-del-btn" data-del-q="${escapeHtml(q.id)}" aria-label="刪除">✕</button>
                  </div>
                `).join('')
              : '<p style="color:var(--text-muted);text-align:center;">目前沒有待問問題，隨時想到都可以記下來！</p>'
            }
          </div>
        </div>

        <div class="info-panel">
          <h3>🧳 台灣版待產包 Checklist（已完成 ${bagDoneCount} / ${allBagItems.length}）</h3>
          <p style="margin:0 0 10px;">約懷孕 32 週起可開始慢慢準備，依各院所規定增減，也可自行新增個人物品：</p>
          <div class="inline-add-row">
            <input type="text" id="new-bag-input" placeholder="自行新增待產包物品（如：羊脂膏、髮圈）" />
            <button type="button" id="add-bag-btn">加入</button>
          </div>
          ${bagGroups.map((grp) => `
            <div style="font-size:12.5px;font-weight:800;color:var(--accent-dark);margin:12px 0 6px;">${escapeHtml(grp)}</div>
            ${allBagItems.filter((b) => b.group === grp).map((b) => {
              const isCustom = b.id.startsWith('cbag-');
              return `
                <div class="checklist-item ${state.bagChecked[b.id] ? 'checked' : ''}">
                  <label class="checklist-label">
                    <input type="checkbox" data-toggle-bag="${escapeHtml(b.id)}" ${state.bagChecked[b.id] ? 'checked' : ''} />
                    <span>${escapeHtml(b.text)}</span>
                  </label>
                  ${isCustom ? `<button type="button" class="mini-del-btn" data-del-bag="${escapeHtml(b.id)}" aria-label="刪除">✕</button>` : ''}
                </div>
              `;
            }).join('')}
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderSettingsView() {
    const traps = [
      '麗嬰房「楊梅門市」已撤出官網營業名單，中壢請去 SOGO 6F。',
      '啄木鳥藥局在「新屋、楊梅、中壢、平鎮」全數無分店，別被舊攻略騙白跑。',
      '大樹藥局 2026/12 官網已無「88 折」，且「全家／大全聯複合店」不適用媽媽禮。',
      '奇哥沒先上網報名審核 5～10 工作天，直接去現場會變消費滿 $3,500！',
      '施巴寶寶俱樂部 2026 年已停止線上申請，舊網站連結已失效。',
      '桃園唐篩／NIPT、中醫養胎、孕婦疫苗限「孕婦本人設籍桃園＋合約院所現場折抵」。',
      '桃園一生好運卡「新申請直接勾選配偶註記免費」（領卡後 2027 補辦要 $125）；零錢包負值會鎖卡。',
      '勞保局 10 萬元補助：國保欠費若大於 $42,206 會連同政府補助整筆不核發！'
    ];

    const syncStatusText = remoteOffers
      ? `☁️ 目前使用雲端資料源（共 ${remoteOffers.length} 筆）｜上次同步：${state.lastSyncedAt || '剛剛'}`
      : `📦 目前使用內建實測資料（查核日：${window.APP_META.verifiedDate}，共 ${window.OFFERS_DATA.length} 筆）`;

    const cloudStatusMsg = (cloudCred.token && cloudCred.gistId)
      ? `✅ 已啟用私人雲端自動連動（Gist: ${cloudCred.gistId.slice(0, 8)}…）${cloudLastSyncLabel ? `｜最後同步 ${cloudLastSyncLabel}` : ''}`
      : '尚未設定（設定後，電腦與 iPhone 的預產期、打卡、產檢筆記與待產包會自動雙向連動！）';

    return `
      <div class="settings-grid">
        <div class="info-panel">
          <h3>☁️ 私人雲端自動連動（電腦 ↔ 手機即時同步）</h3>
          <div class="sync-status-box">${escapeHtml(cloudStatusMsg)}</div>
          <p style="margin:0 0 8px;">使用您自己的 GitHub <strong>私人 Secret Gist</strong>（免費且完全私密，別人看不到）。只要填一次 Token，之後電腦與手機就會自動同步！</p>
          <div class="form-field">
            <label>1. GitHub 同步金鑰（也可以直接貼「手機一鍵配對網址」！）</label>
            <input type="password" id="cloud-token-input" placeholder="貼上 ghp_... 金鑰，或直接貼整串配對網址" value="${escapeHtml(cloudCred.token)}" autocomplete="off" />
          </div>
          <div class="form-field">
            <label>2. 私人 Gist ID（留空會自動幫您新建一個私人空間）</label>
            <input type="text" id="cloud-gist-input" placeholder="貼上 Gist ID，或留空自動建立" value="${escapeHtml(cloudCred.gistId)}" />
          </div>
          <div class="backup-row">
            <button type="button" class="btn-primary" id="save-cloud-btn">☁️ 儲存並立刻連動</button>
            <a class="btn-soft" href="https://github.com/settings/tokens/new?scopes=gist&description=GoodPregnancySync" target="_blank" rel="noopener" style="justify-content:center;">🔑 產生金鑰 ↗</a>
          </div>
          ${(cloudCred.token && cloudCred.gistId) ? `
          <div class="backup-row" style="margin-top:8px;">
            <button type="button" class="btn-soft" id="copy-pair-link-btn" style="justify-content:center;">📲 複製手機一鍵配對網址</button>
            <button type="button" class="btn-soft" id="disconnect-cloud-btn" style="justify-content:center;color:var(--danger);">解除本機連動</button>
          </div>
          ` : ''}
        </div>

        <div class="info-panel">
          <h3>📅 設定預產期（自動算懷孕週數與胎兒大小）</h3>
          <p style="margin:0 0 6px;">每位準媽咪都可以在這裡輸入自己的預產期，時間軸與寶寶水果比喻會立刻自動重算！</p>
          <input type="date" id="due-date-input" class="date-input" value="${escapeHtml(state.dueDate)}" />
          <button type="button" class="btn-primary" id="save-due-btn">儲存預產期</button>
        </div>

        <div class="info-panel">
          <h3>🔄 雲端持續更新（免重傳網站也能更新！）</h3>
          <div class="sync-status-box">${escapeHtml(syncStatusText)}</div>
          <p style="margin:0 0 8px;">將 Google 試算表「檔案 → 發布到網路（選 CSV）」的網址貼在下方，以後只要改試算表就能即時同步最新 2027 優惠（斷網也會保留離線快取）：</p>
          <div class="form-field">
            <input type="url" id="remote-url-input" placeholder="貼上 Google 試算表 CSV 或遠端 JSON 網址" value="${escapeHtml(state.remoteUrl)}" />
          </div>
          <div class="backup-row">
            <button type="button" class="btn-primary" id="sync-remote-btn">🔄 立即同步最新優惠</button>
            <button type="button" class="btn-soft" id="clear-remote-btn" style="justify-content:center;">回復內建實測版</button>
          </div>
        </div>

        <div class="info-panel">
          <h3>📱 各裝置加入桌面（像 App 一樣離線用）</h3>
          <ul>
            <li><strong>iPhone / iPad（Safari）</strong>：點選下方「分享（方框＋向上箭頭）」→「加入主畫面」→「新增」。</li>
            <li><strong>Android 手機（Chrome）</strong>：點右上角「⋮」→「加到主畫面 / 安裝應用程式」。</li>
            <li><strong>電腦（Chrome / Edge）</strong>：點網址列右側的安裝圖示即可獨立視窗開啟。</li>
          </ul>
        </div>

        <div class="info-panel">
          <h3>👜 出門領媽媽禮必帶三寶</h3>
          <ul>
            ${window.APP_META.checklistEssentials.map((x) => `<li>${escapeHtml(x)}</li>`).join('')}
          </ul>
        </div>

        <div class="info-panel">
          <h3>🚨 2026–2027 實測避雷總整理</h3>
          <ul>
            ${traps.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
          </ul>
        </div>

        <div class="info-panel">
          <h3>💾 個人紀錄備份 ＆ 分享給朋友</h3>
          <p style="margin:0 0 8px;">每個人的預產期、打卡、產檢筆記與待產包都獨立存在各自裝置本機，歡迎分享給其他準媽咪使用！</p>
          <button type="button" class="btn-soft" id="share-url-btn" style="width:100%; justify-content:center; margin-bottom:8px;">🔗 複製網址分享給朋友</button>
          <div class="backup-row">
            <button type="button" class="btn-soft" id="export-btn" style="justify-content:center;">⬇️ 匯出備份檔</button>
            <label class="btn-soft" style="justify-content:center; cursor:pointer;">
              ⬆️ 匯入備份檔
              <input type="file" id="import-input" accept="application/json" style="display:none;" />
            </label>
          </div>
          <button type="button" class="btn-soft" id="reset-btn" style="width:100%; justify-content:center; margin-top:8px; color:var(--danger);">重置全部打卡紀錄</button>
        </div>
      </div>
    `;
  }

  function renderMain() {
    renderHero();
    const main = document.getElementById('main-view');
    if (activeTab === 'timeline') main.innerHTML = renderTimelineView();
    else if (activeTab === 'all') main.innerHTML = renderAllView();
    else if (activeTab === 'stores') main.innerHTML = renderStoresView();
    else if (activeTab === 'tools') main.innerHTML = renderToolsView();
    else main.innerHTML = renderSettingsView();

    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });

    bindDynamicEvents();
  }

  function openOfferModal(id) {
    const offer = getAllOffers().find((o) => o.id === id);
    if (!offer) return;
    modalOpen = true;
    const status = state.statuses[id] || 'todo';
    const note = state.notes[id] || '';
    const validity = getValidityBadge(offer);
    const isCustom = offer.validityStatus === 'custom';

    const storesHtml = (offer.stores && offer.stores.length)
      ? `<div class="sheet-block">
          <div class="sheet-block-title">📍 領取據點／方式</div>
          <div class="link-stack">
            ${offer.stores.map((s) => {
              const isPhysical = /桃園|台北|新北|新竹|台中|高雄|路|街|號/.test(s.address);
              const mapUrl = isPhysical ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.address + ' ' + s.name) : '';
              return `<div style="background:var(--bg);padding:9px 11px;border-radius:10px;font-size:13px;">
                <strong>${escapeHtml(s.name)}</strong><br/>
                <span style="color:var(--text-sub);">${escapeHtml(s.address)}${s.phone ? ` ｜ ${escapeHtml(s.phone)}` : ''}</span>
                ${mapUrl ? `<div style="margin-top:6px;"><a class="btn-soft" href="${mapUrl}" target="_blank" rel="noopener">🧭 開啟地圖導航</a></div>` : ''}
              </div>`;
            }).join('')}
          </div>
        </div>`
      : '';

    const linksHtml = (offer.links && offer.links.length)
      ? `<div class="sheet-block">
          <div class="sheet-block-title">🔗 官方實測驗證連結</div>
          <div class="link-stack">
            ${offer.links.map((l) => `<a class="btn-primary" href="${escapeHtml(l.url)}" target="_blank" rel="noopener">${escapeHtml(l.label)} ↗</a>`).join('')}
          </div>
        </div>`
      : '';

    document.getElementById('modal-body').innerHTML = `
      <div class="sheet-handle"></div>
      <div class="sheet-header">
        <div>
          <div class="badge-group" style="margin-bottom:6px;">
            <span class="badge badge-cat">${escapeHtml(offer.categoryLabel)}</span>
            <span class="badge ${validity.cls}">${escapeHtml(offer.validityLabel)}</span>
          </div>
          <h2 style="margin:0;font-size:18px;line-height:1.35;">${escapeHtml(offer.title)}</h2>
        </div>
        <button type="button" class="close-btn" id="close-modal-btn" aria-label="關閉">✕</button>
      </div>

      <div class="meta-grid" style="margin-top:12px;">
        <div>
          <div class="meta-item-label">實際花費</div>
          <div class="meta-item-val">${escapeHtml(offer.costLabel)}</div>
        </div>
        <div>
          <div class="meta-item-label">推銷程度</div>
          <div class="meta-item-val">${escapeHtml(offer.salesLabel)}</div>
        </div>
        <div>
          <div class="meta-item-label">建議領取時機</div>
          <div class="meta-item-val">${escapeHtml(offer.stageLabel)}</div>
        </div>
        <div>
          <div class="meta-item-label">重點好康</div>
          <div class="meta-item-val">${escapeHtml(offer.valueHighlight)}</div>
        </div>
      </div>

      <div class="sheet-block">
        <div class="sheet-block-title">🎁 優惠內容說明</div>
        <p>${escapeHtml(offer.summary)}</p>
      </div>

      ${(offer.hiddenConditions && offer.hiddenConditions.length) ? `
      <div class="sheet-block">
        <div class="sheet-block-title">⚠️ 隱性條件與避雷提醒</div>
        <ul class="trap-list">
          ${offer.hiddenConditions.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>` : ''}

      ${storesHtml}
      ${linksHtml}

      <div class="sheet-block">
        <div class="sheet-block-title">📝 我的個人備註（如：申請日期、寄送單號、預計去的門市）</div>
        <textarea id="modal-note-input" class="note-textarea" placeholder="輸入備註，會自動存在手機裡...">${escapeHtml(note)}</textarea>
      </div>

      <div class="sheet-block modal-status-grid">
        <button type="button" class="status-btn ${status === 'todo' ? 'active-todo' : ''}" id="modal-todo-btn">
          未申請
        </button>
        <button type="button" class="status-btn ${status === 'pending' ? 'active-pending' : ''}" id="modal-pending-btn">
          ⏳ 進行中
        </button>
        <button type="button" class="status-btn ${status === 'done' ? 'active-done' : ''}" id="modal-done-btn">
          ✓ 已領取
        </button>
        <button type="button" class="status-btn ${status === 'skipped' ? 'active-skip' : ''}" id="modal-skip-btn">
          略過
        </button>
      </div>

      ${isCustom ? `<div class="sheet-block"><button type="button" class="btn-soft" id="delete-custom-offer-btn" style="width:100%;justify-content:center;color:var(--danger);">🗑️ 刪除此自訂優惠</button></div>` : ''}
    `;

    document.getElementById('modal-backdrop').classList.add('open');

    document.getElementById('close-modal-btn').onclick = closeModal;
    document.getElementById('modal-note-input').oninput = (e) => {
      state.notes[id] = e.target.value;
      saveState();
    };
    document.getElementById('modal-todo-btn').onclick = () => {
      delete state.statuses[id];
      saveState();
      renderMain();
      showToast('已重設為未申請');
      openOfferModal(id);
    };
    document.getElementById('modal-pending-btn').onclick = () => {
      toggleStatus(id, 'pending');
      openOfferModal(id);
    };
    document.getElementById('modal-done-btn').onclick = () => {
      toggleStatus(id, 'done');
      openOfferModal(id);
    };
    document.getElementById('modal-skip-btn').onclick = () => {
      toggleStatus(id, 'skipped');
      openOfferModal(id);
    };
    const delCustomBtn = document.getElementById('delete-custom-offer-btn');
    if (delCustomBtn) {
      delCustomBtn.onclick = () => {
        if (confirm('確定要刪除這筆自訂優惠嗎？')) {
          state.customOffers = state.customOffers.filter((c) => c.id !== id);
          delete state.statuses[id];
          delete state.notes[id];
          saveState();
          closeModal();
          renderMain();
          showToast('已刪除自訂優惠');
        }
      };
    }
  }

  function openCustomOfferModal() {
    modalOpen = true;
    document.getElementById('modal-body').innerHTML = `
      <div class="sheet-handle"></div>
      <div class="sheet-header" style="margin-bottom:12px;">
        <h2 style="margin:0;font-size:18px;">＋ 新增我的口袋優惠</h2>
        <button type="button" class="close-btn" id="close-modal-btn" aria-label="關閉">✕</button>
      </div>
      <p style="font-size:13px;color:var(--text-sub);margin:0 0 12px;">在網路上看到新的限時媽媽禮或附近藥局活動？直接記進 App 一起追蹤！</p>
      <div class="form-field">
        <label>品牌／活動名稱 *</label>
        <input type="text" id="co-title" placeholder="例如：XX 彌月蛋糕免費試吃" />
      </div>
      <div class="form-field">
        <label>分類</label>
        <select id="co-cat">
          <option value="online">📦 線上申請</option>
          <option value="pharmacy">🏥 藥局門市</option>
          <option value="gov">🏛️ 政府補助</option>
          <option value="expo">🎪 婦幼展／活動</option>
        </select>
      </div>
      <div class="form-field">
        <label>領取階段</label>
        <select id="co-stage">
          <option value="now_handbook">拿到手冊立刻領</option>
          <option value="week_12">懷孕滿 12 週起</option>
          <option value="week_16">懷孕滿 16 週起</option>
          <option value="week_24_36">孕中後期（24–36 週）</option>
          <option value="postpartum">產後申請</option>
        </select>
      </div>
      <div class="form-field">
        <label>實際花費（例如：$0 免運 / 運費 $80）</label>
        <input type="text" id="co-cost" placeholder="$0 免費" value="$0 免費" />
      </div>
      <div class="form-field">
        <label>重點贈品內容</label>
        <input type="text" id="co-value" placeholder="例如：彌月試吃盒＋折價券" />
      </div>
      <div class="form-field">
        <label>活動網址（選填）</label>
        <input type="url" id="co-url" placeholder="https://..." />
      </div>
      <div class="form-field">
        <label>隱性條件或提醒（選填）</label>
        <textarea id="co-trap" rows="2" placeholder="例如：需加官方 LINE、限滿 28 週申請"></textarea>
      </div>
      <button type="button" class="btn-primary" id="save-custom-offer-btn">儲存到我的攻略</button>
    `;

    document.getElementById('modal-backdrop').classList.add('open');
    document.getElementById('close-modal-btn').onclick = closeModal;
    document.getElementById('save-custom-offer-btn').onclick = () => {
      const title = document.getElementById('co-title').value.trim();
      if (!title) {
        showToast('請先輸入品牌／活動名稱喔！');
        return;
      }
      const cat = document.getElementById('co-cat').value;
      const catMap = { online: '線上申請', pharmacy: '藥局門市', gov: '政府補助', expo: '婦幼展' };
      const stage = document.getElementById('co-stage').value;
      const stageMap = {
        now_handbook: ['拿到手冊立刻領', 6],
        week_12: ['懷孕滿 12 週起', 12],
        week_16: ['懷孕滿 16 週起', 16],
        week_24_36: ['孕中後期（24–36 週）', 24],
        postpartum: ['產後申請', 40]
      };
      const cost = document.getElementById('co-cost').value.trim() || '$0';
      const val = document.getElementById('co-value').value.trim() || '自訂好禮';
      const url = document.getElementById('co-url').value.trim();
      const trap = document.getElementById('co-trap').value.trim();

      const newOffer = {
        id: 'custom-' + Date.now(),
        icon: '⭐',
        hot: false,
        title,
        subtitle: '個人自訂追蹤項目',
        category: cat,
        categoryLabel: catMap[cat] || '線上申請',
        stage,
        stageLabel: stageMap[stage][0],
        minWeek: stageMap[stage][1],
        maxWeek: 45,
        deadlineDate: '',
        costBadge: cost,
        costLabel: cost,
        costType: cost.includes('0') && !cost.includes('100') ? 'free' : 'under100',
        valueHighlight: val,
        cashValue: 0,
        areas: ['線上宅配', '新屋', '楊梅', '中壢'],
        salesLevel: 'none',
        salesLabel: '自訂項目',
        validityStatus: 'custom',
        validityLabel: '個人新增',
        summary: val,
        hiddenConditions: trap ? [trap] : [],
        stores: [],
        links: url ? [{ label: '開啟活動連結', url }] : []
      };

      state.customOffers.unshift(newOffer);
      saveState();
      closeModal();
      renderMain();
      showToast('已加入您的口袋優惠 ⭐');
    };
  }

  function closeModal() {
    document.getElementById('modal-backdrop').classList.remove('open');
    modalOpen = false;
  }

  function toggleStatus(id, targetStatus) {
    if (state.statuses[id] === targetStatus) {
      delete state.statuses[id];
      showToast('已重設為未申請');
    } else {
      state.statuses[id] = targetStatus;
      const msg = targetStatus === 'done'
        ? '太棒了！已標記為已領取 🎉'
        : targetStatus === 'pending'
        ? '已標記為審核／寄送中 ⏳'
        : '已標記略過';
      showToast(msg);
    }
    saveState();
    renderMain();
  }

  function cycleStatus(id) {
    const cur = state.statuses[id] || 'todo';
    if (cur === 'todo') toggleStatus(id, 'pending');
    else if (cur === 'pending') toggleStatus(id, 'done');
    else {
      delete state.statuses[id];
      saveState();
      renderMain();
      showToast('已重設為未申請');
    }
  }

  function bindSpotlightCarousel() {
    if (typeof spotlightCleanup === 'function') {
      spotlightCleanup();
      spotlightCleanup = null;
    }
    const track = document.getElementById('spotlight-track');
    if (!track) return;

    const prevBtns = Array.from(document.querySelectorAll('[data-spot-dir="-1"]'));
    const nextBtns = Array.from(document.querySelectorAll('[data-spot-dir="1"]'));

    const updateNavButtons = () => {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const atStart = track.scrollLeft <= 4;
      const atEnd = track.scrollLeft >= maxScroll - 4;
      prevBtns.forEach((b) => { b.disabled = atStart; });
      nextBtns.forEach((b) => { b.disabled = atEnd; });
    };

    const scrollByStep = (dir) => {
      const step = Math.max(230, Math.round(track.clientWidth * 0.72));
      track.scrollBy({ left: dir * step, behavior: 'smooth' });
    };

    prevBtns.forEach((b) => b.addEventListener('click', () => scrollByStep(-1)));
    nextBtns.forEach((b) => b.addEventListener('click', () => scrollByStep(1)));
    track.addEventListener('scroll', updateNavButtons, { passive: true });
    requestAnimationFrame(updateNavButtons);

    // 電腦滑鼠按住拖曳左右滑動（區分拖曳與點擊，不誤開卡片）
    let isPointerDown = false;
    let startX = 0;
    let startScrollLeft = 0;
    let dragged = false;

    track.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      isPointerDown = true;
      dragged = false;
      startX = e.pageX;
      startScrollLeft = track.scrollLeft;
      track.classList.add('is-dragging');
    });

    const onMouseMove = (e) => {
      if (!isPointerDown) return;
      const dx = e.pageX - startX;
      if (Math.abs(dx) > 5) dragged = true;
      track.scrollLeft = startScrollLeft - dx;
    };

    const stopDrag = () => {
      if (!isPointerDown) return;
      isPointerDown = false;
      track.classList.remove('is-dragging');
      setTimeout(() => { dragged = false; }, 60);
    };

    window.addEventListener('resize', updateNavButtons, { passive: true });
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', stopDrag);
    track.addEventListener('mouseleave', () => {
      if (isPointerDown) stopDrag();
    });

    spotlightCleanup = () => {
      window.removeEventListener('resize', updateNavButtons);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', stopDrag);
    };

    // Shift + 滾輪 或 觸控板橫向滑動支援
    track.addEventListener('wheel', (e) => {
      if (e.shiftKey && Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        track.scrollLeft += e.deltaY;
      }
    }, { passive: false });

    track.querySelectorAll('.spot-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (dragged) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }
        openOfferModal(card.dataset.spotId);
      });
    });
  }

  function bindDynamicEvents() {
    bindSpotlightCarousel();

    document.querySelectorAll('.offer-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const cycleBtn = e.target.closest('[data-cycle-id]');
        if (cycleBtn) {
          e.stopPropagation();
          cycleStatus(cycleBtn.dataset.cycleId);
          return;
        }
        openOfferModal(card.dataset.id);
      });
    });

    document.querySelectorAll('[data-open-offer]').forEach((btn) => {
      btn.addEventListener('click', () => openOfferModal(btn.dataset.openOffer));
    });

    const addOfferBtn = document.getElementById('open-custom-offer-btn');
    if (addOfferBtn) addOfferBtn.addEventListener('click', openCustomOfferModal);

    document.querySelectorAll('[data-filter]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const type = chip.dataset.filter;
        const val = chip.dataset.val;
        if (type === 'cat') activeCat = val;
        if (type === 'area') activeArea = val;
        if (type === 'budget') activeBudget = val;
        if (type === 'status') activeStatusFilter = val;
        renderMain();
      });
    });

    document.querySelectorAll('[data-store-area]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeStoreArea = chip.dataset.storeArea;
        renderMain();
      });
    });

    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderMain();
        const nextInput = document.getElementById('search-input');
        if (nextInput) {
          nextInput.focus();
          nextInput.setSelectionRange(searchQuery.length, searchQuery.length);
        }
      });
    }

    ['toggle-clean-timeline', 'toggle-clean-all'].forEach((tid) => {
      const el = document.getElementById(tid);
      if (el) {
        el.addEventListener('change', (e) => {
          state.hideSalesAndHigh = e.target.checked;
          saveState();
          renderMain();
        });
      }
    });

    // Tools: 產檢發問清單
    const addQBtn = document.getElementById('add-question-btn');
    const newQInput = document.getElementById('new-question-input');
    if (addQBtn && newQInput) {
      const doAddQ = () => {
        const text = newQInput.value.trim();
        if (!text) return;
        state.prenatalQuestions.unshift({ id: 'q-' + Date.now(), text, done: false });
        saveState();
        renderMain();
        showToast('已記進產檢發問清單 📝');
      };
      addQBtn.addEventListener('click', doAddQ);
      newQInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAddQ(); });
    }
    document.querySelectorAll('[data-toggle-q]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const item = state.prenatalQuestions.find((q) => q.id === cb.dataset.toggleQ);
        if (item) {
          item.done = cb.checked;
          saveState();
          renderMain();
        }
      });
    });
    document.querySelectorAll('[data-del-q]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.prenatalQuestions = state.prenatalQuestions.filter((q) => q.id !== btn.dataset.delQ);
        saveState();
        renderMain();
      });
    });

    // Tools: 待產包 Checklist
    const addBagBtn = document.getElementById('add-bag-btn');
    const newBagInput = document.getElementById('new-bag-input');
    if (addBagBtn && newBagInput) {
      const doAddBag = () => {
        const text = newBagInput.value.trim();
        if (!text) return;
        state.customBagItems.push({ id: 'cbag-' + Date.now(), group: '⭐ 我的自訂物品', text });
        saveState();
        renderMain();
        showToast('已加入待產包清單 🧳');
      };
      addBagBtn.addEventListener('click', doAddBag);
      newBagInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') doAddBag(); });
    }
    document.querySelectorAll('[data-toggle-bag]').forEach((cb) => {
      cb.addEventListener('change', () => {
        state.bagChecked[cb.dataset.toggleBag] = cb.checked;
        saveState();
        renderMain();
      });
    });
    document.querySelectorAll('[data-del-bag]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.customBagItems = state.customBagItems.filter((b) => b.id !== btn.dataset.delBag);
        delete state.bagChecked[btn.dataset.delBag];
        saveState();
        renderMain();
      });
    });

    // Settings: 私人雲端自動連動
    const saveCloudBtn = document.getElementById('save-cloud-btn');
    if (saveCloudBtn) {
      saveCloudBtn.addEventListener('click', async () => {
        let token = document.getElementById('cloud-token-input').value.trim();
        let gistId = document.getElementById('cloud-gist-input').value.trim();
        const fromPair = parsePairingString(token);
        if (fromPair) {
          token = fromPair.token;
          gistId = fromPair.gistId;
        }
        if (!token) {
          showToast('請先貼上您的 GitHub 同步金鑰或整串配對網址喔！');
          return;
        }
        saveCloudBtn.disabled = true;
        saveCloudBtn.textContent = '連線驗證中…';
        try {
          if (!gistId) {
            gistId = await ensurePrivateGist(token);
          }
          saveCloudCred({ token, gistId });
          await pullAndMergeCloud(false);
          renderMain();
        } catch (err) {
          showToast(`設定失敗：${err.message}`);
          saveCloudBtn.disabled = false;
          saveCloudBtn.textContent = '☁️ 儲存並立刻連動';
        }
      });
    }

    const copyPairBtn = document.getElementById('copy-pair-link-btn');
    if (copyPairBtn) {
      copyPairBtn.addEventListener('click', async () => {
        const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ t: cloudCred.token, g: cloudCred.gistId }))));
        const base = window.location.origin + window.location.pathname;
        const pairUrl = `${base}#pair=${payload}`;
        try {
          await navigator.clipboard.writeText(pairUrl);
          showToast('📲 已複製私人配對網址！傳到自己 LINE 點開即自動完成手機連動');
        } catch {
          prompt('請複製以下私人配對網址（切勿分享給別人），傳到自己手機點開即可自動配對：', pairUrl);
        }
      });
    }

    const disconnectCloudBtn = document.getElementById('disconnect-cloud-btn');
    if (disconnectCloudBtn) {
      disconnectCloudBtn.addEventListener('click', () => {
        if (confirm('確定要解除這台裝置的雲端連動嗎？（雲端備份與本機資料都會保留）')) {
          saveCloudCred({ token: '', gistId: '' });
          cloudSyncState = 'idle';
          renderMain();
          showToast('已解除本機雲端連動');
        }
      });
    }

    // Settings
    const saveDueBtn = document.getElementById('save-due-btn');
    if (saveDueBtn) {
      saveDueBtn.addEventListener('click', () => {
        const val = document.getElementById('due-date-input').value;
        if (!val) return;
        state.dueDate = val;
        saveState();
        renderMain();
        showToast('預產期已更新，週數與寶寶大小已重算！');
      });
    }

    const syncRemoteBtn = document.getElementById('sync-remote-btn');
    if (syncRemoteBtn) {
      syncRemoteBtn.addEventListener('click', () => {
        const url = document.getElementById('remote-url-input').value.trim();
        syncRemoteOffers(url, false);
      });
    }

    const clearRemoteBtn = document.getElementById('clear-remote-btn');
    if (clearRemoteBtn) {
      clearRemoteBtn.addEventListener('click', () => {
        remoteOffers = null;
        localStorage.removeItem(REMOTE_CACHE_KEY);
        state.remoteUrl = '';
        state.lastSyncedAt = '';
        saveState();
        renderMain();
        showToast('已切回內建實測資料');
      });
    }

    const exportBtn = document.getElementById('export-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `好孕攻略備份_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('備份檔已下載');
      });
    }

    const importInput = document.getElementById('import-input');
    if (importInput) {
      importInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            state = { ...cloneDefault(), ...parsed };
            saveState();
            applyTheme(state.theme);
            renderMain();
            showToast('備份已成功匯入！');
          } catch {
            showToast('檔案格式錯誤，無法匯入');
          }
        };
        reader.readAsText(file);
      });
    }

    const resetBtn = document.getElementById('reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        if (confirm('確定要清除所有已領取、進行中與備註紀錄嗎？（預產期與自訂項目將保留）')) {
          state.statuses = {};
          state.notes = {};
          saveState();
          renderMain();
          showToast('已重置打卡紀錄');
        }
      });
    }

    const shareUrlBtn = document.getElementById('share-url-btn');
    if (shareUrlBtn) {
      shareUrlBtn.addEventListener('click', async () => {
        const url = window.location.href;
        if (navigator.share) {
          try {
            await navigator.share({ title: '好孕攻略｜2026–2027 孕婦與寶寶優惠指南', url });
            return;
          } catch {}
        }
        try {
          await navigator.clipboard.writeText(url);
          showToast('已複製網址，快分享給準媽咪朋友吧！');
        } catch {
          showToast('請直接複製瀏覽器網址列分享');
        }
      });
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTab = btn.dataset.tab;
        window.scrollTo({ top: 0, behavior: 'instant' });
        renderMain();
      });
    });

    document.getElementById('hero-due-btn').addEventListener('click', () => {
      activeTab = 'settings';
      window.scrollTo({ top: 0, behavior: 'instant' });
      renderMain();
    });

    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        state.theme = state.theme === 'dark' ? 'light' : 'dark';
        saveState();
        applyTheme(state.theme);
        showToast(state.theme === 'dark' ? '已切換為深色護眼模式 🌙' : '已切換為淺色模式 ☀️');
      });
    }

    document.getElementById('modal-backdrop').addEventListener('click', (e) => {
      if (e.target.id === 'modal-backdrop') closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOpen) closeModal();
    });

    // Android Chrome / 桌面瀏覽器一鍵安裝 PWA 按鈕
    let deferredPrompt = null;
    const installBtn = document.getElementById('install-pwa-btn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.style.display = 'inline-flex';
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.style.display = 'none';
      });
    }

    const cloudPill = document.getElementById('cloud-sync-pill');
    if (cloudPill) {
      cloudPill.addEventListener('click', () => {
        pullAndMergeCloud(false);
      });
    }

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && cloudCred.token && cloudCred.gistId) {
        pullAndMergeCloud(true);
      }
    });

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    const justPaired = handlePairingHash();
    applyTheme(state.theme);
    updateCloudPill();
    renderMain();

    if (cloudCred.token && cloudCred.gistId) {
      pullAndMergeCloud(!justPaired);
    }

    // 若已設定遠端持續更新網址，啟動時自動背景靜默同步（Stale-While-Revalidate）
    if (state.remoteUrl) {
      syncRemoteOffers(state.remoteUrl, true);
    }
  });
})();
