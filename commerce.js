/* ==========================================================================
   Motor Comercial v4: USD $4.00 + Nequi / Llave Bre-B & PayPal + i18n Total
   ========================================================================== */

const SELLER_CONFIG_KEY = 'un_detallito_seller_cfg_v4';
const UNWRAPPED_SESSION_KEY = 'un_detallito_unwrapped_v4';
const PROJECTS_LIST_KEY = 'un_detallito_projects_v1';
const UNUSED_CODES_KEY = 'un_detallito_unused_codes_v1';

const DEFAULT_SELLER_CONFIG = {
  brandName: 'UnDetallito',
  supportWhatsapp: '573189314978',
  walletPhoneRaw: '3173104097',
  walletInfo: 'Nequi / Llave Bre-B: 317 310 4097',
  nequiQrDataUrl: '',
  priceCopSingle: 10000,
  priceCopOld: 24900,
  priceCopPack2: 16900,
  priceUsdSingle: '4.00',
  priceUsdOld: '8.99',
  priceUsdPack2: '6.99',
  paypalCheckoutUrlUsd: 'https://paypal.me/UnDetallitoRegalo',
  sellerPin: '2026'
};

const PALETTES = [
  { id: 'nochebuena', name: '🎄 Nochebuena', colors: ['#380b17', '#c41e30', '#f0c456'] },
  { id: 'romance', name: '🌹 Romance', colors: ['#450f30', '#db2f6e', '#f7b5cc'] },
  { id: 'estrellada', name: '🌙 Estrellada', colors: ['#0e1b3d', '#254ea3', '#f5cd62'] },
  { id: 'fiesta', name: '🎂 Fiesta', colors: ['#2e1352', '#e63576', '#ffd24d'] },
  { id: 'rubi', name: '🍷 Rubí', colors: ['#3b060e', '#d91428', '#f5c653'] },
  { id: 'esmeralda', name: '❄️ Esmeralda', colors: ['#0b2e21', '#1c7854', '#f0d26e'] },
  { id: 'custom', nameKey: 'palCustom', name: '🎨 Crear paleta', colors: ['#2b0918', '#c92a5a', '#f5c451'] }
];

const WRAPS = [
  { id: 'sobre', btnKey: 'unwrapBtnSobre', btnText: '💌 Romper sello y abrir sobre' },
  { id: 'caja', btnKey: 'unwrapBtnCaja', btnText: '🎁 Desatar lazo y abrir caja' },
  { id: 'puerta', btnKey: 'unwrapBtnPuerta', btnText: '🚪 Girar pomo y abrir puerta' }
];

function tr(key, fallback, vars) {
  if (typeof window.t === 'function') {
    const out = window.t(key, vars);
    if (out && out !== key) return out;
  }
  return fallback;
}

function getLocalizedDemoSurprise(dayNum) {
  if (dayNum === 1) {
    return { type: 'letter', title: tr('demo1T', 'Empieza tu sorpresa diaria ♥'), body: tr('demo1B', 'Preparé este calendario digital solo para ti.') };
  }
  if (dayNum === 9) {
    return { type: 'song', title: tr('demo9T', 'Nuestra canción favorita 🎶'), body: tr('demo9B', 'Dale play mientras lees esto ♥'), spotifyUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v' };
  }
  if (dayNum === 14) {
    return { type: 'voucher', title: tr('demo14T', 'Cena especial invitada 100% por mí 🍕🥂'), body: tr('demo14B', 'Válido cualquier día sin excusas ♥') };
  }
  return {
    type: 'photo',
    title: tr('demo24T', 'El Gran Día · Escapada juntos ✨🥂'),
    body: tr('demo24B', 'Haz una maleta pequeña porque el plan corre por mi cuenta ♥'),
    imageUrl: createCoupleSvgDataUrl('#db2f6e', '#240719', '🥂💑✨', '♥')
  };
}

let currentCurrency = 'COP';
let activePayMethod = 'nequi_daviplata'; // 'nequi_daviplata' (Nequi / Llave Bre-B) | 'paypal'
let selectedCheckoutPlan = 'single';
let uploadedReceiptDataUrl = '';

let wizardState = {
  step: 1,
  occasion: 'navidad',
  recipient: '',
  sender: '',
  theme: 'nochebuena',
  customColors: ['#2b0918', '#c92a5a', '#f5c451'],
  wrap: 'sobre',
  daysPreset: 24,
  startDate: '2026-12-01',
  endDate: '2026-12-24'
};

function getSellerConfig() {
  try {
    const raw = localStorage.getItem(SELLER_CONFIG_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_SELLER_CONFIG,
        ...parsed,
        supportWhatsapp: parsed.supportWhatsapp || DEFAULT_SELLER_CONFIG.supportWhatsapp,
        paypalCheckoutUrlUsd: parsed.paypalCheckoutUrlUsd || DEFAULT_SELLER_CONFIG.paypalCheckoutUrlUsd
      };
    }
  } catch (e) {}
  return { ...DEFAULT_SELLER_CONFIG };
}

function saveSellerConfig(cfg) {
  try { localStorage.setItem(SELLER_CONFIG_KEY, JSON.stringify(cfg)); } catch (e) {}
}

function formatCop(num) {
  return '$' + Number(num || 0).toLocaleString('es-CO') + ' COP';
}

function shadeHex(hex, percent) {
  const clean = String(hex || '#380b17').replace('#', '');
  const num = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16) || 0;
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + Math.round(2.55 * percent)));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + Math.round(2.55 * percent)));
  const b = Math.min(255, Math.max(0, (num & 255) + Math.round(2.55 * percent)));
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

window.applyCustomThemeVars = function (themeId, colorsArr) {
  const s = document.body.style;
  if (themeId !== 'custom') {
    ['--bg-wine-dark', '--bg-wine', '--bg-wine-mid', '--red-gift', '--red-gift-dark', '--green-gift', '--blush', '--gold-light', '--gold', '--gold-deep']
      .forEach((v) => s.removeProperty(v));
    return;
  }
  const [bg, pri, acc] = Array.isArray(colorsArr) && colorsArr.length === 3 ? colorsArr : ['#2b0918', '#c92a5a', '#f5c451'];
  s.setProperty('--bg-wine-dark', shadeHex(bg, -12));
  s.setProperty('--bg-wine', bg);
  s.setProperty('--bg-wine-mid', shadeHex(bg, 14));
  s.setProperty('--red-gift', pri);
  s.setProperty('--red-gift-dark', shadeHex(pri, -18));
  s.setProperty('--green-gift', shadeHex(pri, -8));
  s.setProperty('--blush', shadeHex(pri, 42));
  s.setProperty('--gold', acc);
  s.setProperty('--gold-light', shadeHex(acc, 22));
  s.setProperty('--gold-deep', shadeHex(acc, -18));
};

function ensureOrderId() {
  if (!appData.orderId || !/^DET-[A-Z0-9]{4}$/.test(appData.orderId)) {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
    appData.orderId = `DET-${suffix}`;
    saveAppData();
  }
  return appData.orderId;
}

function isCalendarPaid() {
  if (isRecipientViewMode()) return true;
  return Boolean(appData && appData.paidCode && appData.paidVerified === true);
}

window.requireCommercialUnlock = function (intent) {
  if (isCalendarPaid()) return true;
  openPaywallModal(intent);
  return false;
};

window.syncCalendarToCloudIfAvailable = async function () {
  try {
    autoSaveCurrentForm();
    const payload = {
      recipient: appData.recipient,
      sender: appData.sender,
      occasion: appData.occasion,
      theme: appData.theme,
      customColors: appData.customColors,
      wrap: appData.wrap,
      startDate: appData.startDate,
      endDate: appData.endDate,
      doors: appData.doors
    };
    const res = await fetch('/api/calendar', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: appData.orderId,
        paidCode: appData.paidCode,
        slug: appData.cloudSlug || '',
        editToken: appData.editToken || '',
        calendar: payload
      })
    });
    const data = await res.json();
    if (res.status === 403 && data && data.error) {
      appData.paidVerified = false;
      appData.paidCode = '';
      saveAppData();
      updatePaidBadgeUI();
      document.getElementById('shareModal').classList.remove('open');
      openPaywallModal();
      showToast(data.error);
      return null;
    }
    if (data && data.ok && data.slug) {
      appData.cloudSlug = data.slug;
      appData.editToken = data.editToken || appData.editToken;
      saveAppData();
      return `${window.location.origin}${window.location.pathname}?g=${data.slug}`;
    }
  } catch (e) {}
  return null;
};

async function loadCloudCalendarIfPresent() {
  const params = new URLSearchParams(window.location.search);
  const slug = params.get('g');
  if (!slug) return;
  try {
    const res = await fetch(`/api/calendar?g=${encodeURIComponent(slug)}`);
    const data = await res.json();
    if (data && data.ok && data.calendar) {
      const def = createDefaultData();
      appData = {
        ...def,
        ...data.calendar,
        doors: { ...def.doors, ...(data.calendar.doors || {}) },
        openedDoors: loadOpenedDoors()
      };
      document.body.setAttribute('data-theme', appData.theme || 'nochebuena');
      document.body.setAttribute('data-occasion', appData.occasion || 'navidad');
      window.applyCustomThemeVars(appData.theme, appData.customColors);
      renderHeader();
      renderBentoGrid();
      if (!document.getElementById('unwrapOverlay').classList.contains('hidden')) {
        render3dWrapArt(appData.wrap || 'sobre', appData.recipient, appData.sender);
      }
    }
  } catch (e) {}
}

// ==================== MULTI-CALENDARIOS & BILLETERA PACK X2 ====================
function getUnusedCodes() {
  try {
    const arr = JSON.parse(localStorage.getItem(UNUSED_CODES_KEY) || '[]');
    return Array.isArray(arr) ? arr.filter(Boolean) : [];
  } catch (e) { return []; }
}

function addUnusedCode(code) {
  if (!code) return;
  const clean = String(code).trim().toUpperCase();
  const list = getUnusedCodes();
  if (!list.includes(clean)) {
    list.push(clean);
    try { localStorage.setItem(UNUSED_CODES_KEY, JSON.stringify(list)); } catch (e) {}
  }
}

function removeUnusedCode(code) {
  if (!code) return;
  const clean = String(code).trim().toUpperCase();
  const next = getUnusedCodes().filter((c) => c !== clean);
  try { localStorage.setItem(UNUSED_CODES_KEY, JSON.stringify(next)); } catch (e) {}
}

function getProjectsList() {
  try {
    const arr = JSON.parse(localStorage.getItem(PROJECTS_LIST_KEY) || '[]');
    return Array.isArray(arr) ? arr : [];
  } catch (e) { return []; }
}

function saveProjectsList(list) {
  try { localStorage.setItem(PROJECTS_LIST_KEY, JSON.stringify(list)); } catch (e) {}
}

function ensureProjectId(targetObj) {
  const ref = targetObj || appData;
  if (!ref.projectId) {
    ref.projectId = 'cal_' + Math.random().toString(36).slice(2, 9);
  }
  return ref.projectId;
}

function syncActiveProjectIntoList() {
  if (isRecipientViewMode() || !appData) return;
  ensureProjectId(appData);
  const list = getProjectsList();
  const snapshot = { ...appData, updatedAt: Date.now() };
  const idx = list.findIndex((p) => p && p.projectId === appData.projectId);
  if (idx >= 0) list[idx] = snapshot;
  else list.unshift(snapshot);
  saveProjectsList(list);
  updateProjectsCountersUI();
}

const _origSaveAppData = window.saveAppData || saveAppData;
saveAppData = window.saveAppData = function () {
  _origSaveAppData();
  syncActiveProjectIntoList();
};

const _origOpenShareModal = window.openShareModal || openShareModal;
openShareModal = window.openShareModal = async function () {
  await _origOpenShareModal();
  const packNext = document.getElementById('sharePack2NextBox');
  if (packNext) packNext.classList.toggle('hidden', getUnusedCodes().length === 0);
};

function updateProjectsCountersUI() {
  const list = getProjectsList();
  const count = list.length;
  const landCnt = document.getElementById('draftCountLabel');
  if (landCnt) landCnt.textContent = count || 1;
  const tbCnt = document.getElementById('toolbarCalCount');
  if (tbCnt) tbCnt.textContent = count || 1;
}

function switchToProject(projectId, openShareDirectly) {
  const list = getProjectsList();
  const found = list.find((p) => p && p.projectId === projectId);
  if (!found) return;
  const def = createDefaultData();
  appData = {
    ...def,
    ...found,
    doors: { ...def.doors, ...(found.doors || {}) },
    openedDoors: loadOpenedDoors()
  };
  _origSaveAppData();
  document.getElementById('myCalendarsModal').classList.remove('open');
  enterCreatorStudio(!openShareDirectly);
  if (openShareDirectly) setTimeout(() => openShareModal(), 150);
}

function deleteProjectById(projectId) {
  let list = getProjectsList().filter((p) => p && p.projectId !== projectId);
  saveProjectsList(list);
  if (appData && appData.projectId === projectId) {
    if (list.length > 0) {
      const next = list[0];
      const def = createDefaultData();
      appData = { ...def, ...next, doors: { ...def.doors, ...(next.doors || {}) } };
      _origSaveAppData();
    } else {
      try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
      appData = createDefaultData();
    }
  }
  updateProjectsCountersUI();
  renderMyCalendarsModal();
  if (!document.getElementById('landingView').classList.contains('hidden')) showLandingPage();
  else enterCreatorStudio(true);
}

window.renderMyCalendarsModal = function () {
  if (hasStartedCreatorDraft() && getProjectsList().length === 0) syncActiveProjectIntoList();
  const list = getProjectsList();
  const unused = getUnusedCodes();

  const unusedBox = document.getElementById('myCalsUnusedCodesBox');
  const unusedList = document.getElementById('myCalsUnusedCodesList');
  if (unusedBox && unusedList) {
    if (unused.length > 0) {
      unusedBox.classList.remove('hidden');
      unusedList.innerHTML = unused.map((c) =>
        `<button type="button" class="unused-code-chip" data-copycode="${c}" title="Copiar">${c} 📋</button>`
      ).join('');
      unusedList.querySelectorAll('[data-copycode]').forEach((b) => {
        b.addEventListener('click', () => {
          const code = b.getAttribute('data-copycode');
          if (navigator.clipboard) navigator.clipboard.writeText(code).catch(() => {});
          showToast(`📋 ${code}`);
        });
      });
    } else {
      unusedBox.classList.add('hidden');
    }
  }

  const box = document.getElementById('myCalendarsList');
  if (!box) return;
  if (list.length === 0) {
    box.innerHTML = `<div style="text-align:center;font-size:0.8rem;opacity:0.8;padding:12px;">0 calendarios creados aún.</div>`;
    return;
  }

  box.innerHTML = list.map((proj) => {
    const isCurrent = appData && appData.projectId === proj.projectId;
    const isPaid = Boolean(proj.paidCode && proj.paidVerified);
    const doorsCnt = getTotalDoors(proj);
    const occIcon = (getOccasionMeta(proj.occasion).shortLabel || '🎁').split(' ')[0];
    const badgeHtml = isPaid
      ? `<span class="paid-badge-pill" style="font-size:0.68rem;padding:2px 8px;">${tr('badgeActivated', '✓ Activado')}</span>`
      : `<span style="font-size:0.68rem;opacity:0.8;">${tr('myCalsDraftTag', '📝 Borrador')}</span>`;
    return `
      <div class="my-cal-card ${isCurrent ? 'active-project' : ''}">
        <div class="my-cal-meta">
          <strong>${occIcon} ${tr('forWord', 'Para')} ${proj.recipient || 'Valentina'}</strong>
          <span>${doorsCnt} fechas · ${badgeHtml}</span>
        </div>
        <div class="my-cal-actions">
          <button type="button" class="my-cal-btn primary" data-openproj="${proj.projectId}">${tr('myCalsOpen', '✏️ Abrir')}</button>
          ${isPaid ? `<button type="button" class="my-cal-btn" data-shareproj="${proj.projectId}" title="Link">🔗</button>` : ''}
          <button type="button" class="my-cal-btn" data-delproj="${proj.projectId}" title="Eliminar">🗑️</button>
        </div>
      </div>`;
  }).join('');

  box.querySelectorAll('[data-openproj]').forEach((b) => {
    b.addEventListener('click', () => switchToProject(b.getAttribute('data-openproj'), false));
  });
  box.querySelectorAll('[data-shareproj]').forEach((b) => {
    b.addEventListener('click', () => switchToProject(b.getAttribute('data-shareproj'), true));
  });
  box.querySelectorAll('[data-delproj]').forEach((b) => {
    b.addEventListener('click', () => deleteProjectById(b.getAttribute('data-delproj')));
  });
};

function openMyCalendarsModal() {
  playChristmasSfx('tab_switch');
  window.renderMyCalendarsModal();
  document.getElementById('myCalendarsModal').classList.add('open');
}

function hasStartedCreatorDraft() {
  try { return Boolean(localStorage.getItem(STORAGE_KEY)) || getProjectsList().length > 0; } catch (e) { return false; }
}

function openSupportWhatsApp() {
  const cfg = getSellerConfig();
  const phone = String(cfg.supportWhatsapp || '573189314978').replace(/\D/g, '');
  const msg = (typeof window.getLocalizedSupportMessage === 'function')
    ? window.getLocalizedSupportMessage()
    : '¡Hola! Necesito ayuda con mi calendario digital en UnDetallito 🎁';
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
}

function showLandingPage() {
  document.getElementById('landingView').classList.remove('hidden');
  document.getElementById('landingUrgencyBar').classList.remove('hidden');
  document.getElementById('landingStickyBottom').classList.remove('hidden');
  document.getElementById('topToolbar').classList.add('hidden');
  document.getElementById('mainAppContainer').classList.add('hidden');
  document.getElementById('bottomCreatorBar').classList.add('hidden');

  const resumeBar = document.getElementById('draftResumeBanner');
  if (resumeBar) {
    if (hasStartedCreatorDraft() || getUnusedCodes().length > 0) {
      if (hasStartedCreatorDraft() && getProjectsList().length === 0) syncActiveProjectIntoList();
      updateProjectsCountersUI();
      document.getElementById('draftRecipientName').textContent = appData.recipient || 'Valentina';
      resumeBar.classList.remove('hidden');
    } else resumeBar.classList.add('hidden');
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function enterCreatorStudio(openEditorTab) {
  document.getElementById('landingView').classList.add('hidden');
  document.getElementById('landingUrgencyBar').classList.add('hidden');
  document.getElementById('landingStickyBottom').classList.add('hidden');
  document.getElementById('topToolbar').classList.remove('hidden');
  document.getElementById('mainAppContainer').classList.remove('hidden');
  document.getElementById('bottomCreatorBar').classList.remove('hidden');

  ensureOrderId();
  syncEditorStyleControls();
  updatePaidBadgeUI();
  renderHeader();
  renderBentoGrid();
  initEditor();

  const btnViewMode = document.getElementById('btnViewMode');
  const btnEditMode = document.getElementById('btnEditMode');
  const calendarView = document.getElementById('calendarView');
  const editorView = document.getElementById('editorView');

  if (openEditorTab) {
    btnEditMode.classList.add('active'); btnViewMode.classList.remove('active');
    editorView.classList.remove('hidden'); calendarView.classList.add('hidden');
  } else {
    btnViewMode.classList.add('active'); btnEditMode.classList.remove('active');
    calendarView.classList.remove('hidden'); editorView.classList.add('hidden');
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function applyOccasionTemplateIfDefault(occKey) {
  const occ = getOccasionMeta(occKey);
  const total = getTotalDoors();
  if (appData.doors[1]) { appData.doors[1].title = occ.door1Title; appData.doors[1].body = occ.door1Body; }
  if (appData.doors[total]) { appData.doors[total].title = occ.finalTitle; appData.doors[total].body = occ.finalBody; }
}

function renderPalettePicker(containerId, activeTheme, customCols, onSelect) {
  const box = document.getElementById(containerId);
  if (!box) return;
  box.innerHTML = '';
  PALETTES.forEach((p) => {
    const cols = p.id === 'custom' && Array.isArray(customCols) ? customCols : p.colors;
    const label = p.nameKey ? tr(p.nameKey, p.name) : p.name;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `palette-swatch-btn ${p.id === activeTheme ? 'active' : ''}`;
    btn.innerHTML = `<div class="swatch-dots"><span style="background:${cols[0]}"></span><span style="background:${cols[1]}"></span><span style="background:${cols[2]}"></span></div><span>${label}</span>`;
    btn.addEventListener('click', () => { playChristmasSfx('pick_door'); onSelect(p.id); });
    box.appendChild(btn);
  });
}

function renderCommercialPricing() {
  const cfg = getSellerConfig();
  const isCop = currentCurrency === 'COP';
  const singleNow = isCop ? formatCop(cfg.priceCopSingle) : `$${cfg.priceUsdSingle} USD`;
  const singleOld = isCop ? formatCop(cfg.priceCopOld) : `$${cfg.priceUsdOld} USD`;
  const packNow = isCop ? formatCop(cfg.priceCopPack2) : `$${cfg.priceUsdPack2} USD`;
  const packOld = isCop ? formatCop(cfg.priceCopOld * 2) : '$17.98 USD';
  const noteText = isCop
    ? tr('priceNoteCop', 'Pago único · Nequi o Llave Bre-B (cualquier banco) · Hasta 31 fechas')
    : tr('priceNoteUsd', 'One-time payment via PayPal · Up to 31 dates');

  document.getElementById('heroGiantPrice').textContent = singleNow;
  document.getElementById('heroOldPrice').textContent = singleOld;
  document.getElementById('heroPriceSubnote').textContent = noteText;

  document.getElementById('planSinglePrice').textContent = singleNow;
  document.getElementById('planSingleOld').textContent = singleOld;
  document.getElementById('planPackPrice').textContent = packNow;
  document.getElementById('planPackOld').textContent = packOld;

  document.querySelectorAll('.curr-btn').forEach((b) => b.classList.toggle('active', b.getAttribute('data-curr') === currentCurrency));

  const pwIsPaypal = activePayMethod === 'paypal';
  const pwSingle = pwIsPaypal ? `$${cfg.priceUsdSingle} USD` : formatCop(cfg.priceCopSingle);
  const pwPack = pwIsPaypal ? `$${cfg.priceUsdPack2} USD` : formatCop(cfg.priceCopPack2);
  const activeTotal = selectedCheckoutPlan === 'pack2' ? pwPack : pwSingle;

  document.getElementById('pwPlanSinglePrice').textContent = pwSingle;
  document.getElementById('pwPlanPackPrice').textContent = pwPack;
  document.getElementById('pwActiveAmountText').textContent = activeTotal;
  document.getElementById('pwPaypalAmountText').textContent = activeTotal;
}

function openLandingDemoDoor(dayNum) {
  const sample = getLocalizedDemoSurprise(dayNum);
  const prevDoor = appData.doors[dayNum], prevSender = appData.sender, prevRecip = appData.recipient;
  appData.doors[dayNum] = sample; appData.sender = 'Sebastián'; appData.recipient = 'Valentina';
  openDoorModal(dayNum);
  appData.doors[dayNum] = prevDoor; appData.sender = prevSender; appData.recipient = prevRecip;
}

// ==================== WIZARD ====================
function openWizardModal(forceNewProject) {
  playChristmasSfx('tab_switch');
  const shouldCreateNew = Boolean(forceNewProject === true || hasStartedCreatorDraft());
  wizardState.isNewProject = shouldCreateNew;
  wizardState.step = 1;
  wizardState.occasion = shouldCreateNew ? 'navidad' : (appData.occasion || 'navidad');
  wizardState.theme = shouldCreateNew ? 'nochebuena' : (appData.theme || 'nochebuena');
  wizardState.customColors = Array.isArray(appData.customColors) ? [...appData.customColors] : ['#2b0918', '#c92a5a', '#f5c451'];
  wizardState.wrap = shouldCreateNew ? 'sobre' : (appData.wrap || 'sobre');
  wizardState.recipient = '';
  wizardState.sender = hasStartedCreatorDraft() ? (appData.sender || '') : '';
  wizardState.startDate = '2026-12-01';
  wizardState.endDate = '2026-12-24';
  renderWizardStep();
  document.getElementById('wizardModal').classList.add('open');
}

function updateWizardDaysCounter() {
  const sVal = document.getElementById('wizStartDate').value;
  const eVal = document.getElementById('wizEndDate').value;
  const lbl = document.getElementById('wizDaysCountBadge');
  if (!sVal || !eVal || !lbl) return;
  const diff = Math.round((parseLocalDateStr(eVal).getTime() - parseLocalDateStr(sVal).getTime()) / 86400000) + 1;
  if (diff < 1) lbl.textContent = tr('wizErrDatesOrder', '⚠️ La fecha final debe ser igual o posterior al inicio');
  else if (diff > 31) lbl.textContent = tr('wizErrMax31', '⚠️ Máximo permitido: 31 fechas');
  else lbl.textContent = tr('wizSelectedDates', `✅ ${diff} fechas seleccionadas (máx. 31)`, { n: diff });
}

function renderWizardStep() {
  const s = wizardState.step;
  [1, 2, 3].forEach((n) => {
    document.getElementById(`wizDot${n}`).classList.toggle('active', n === s);
    document.getElementById(`wizStep${n}`).classList.toggle('hidden', n !== s);
  });
  document.getElementById('wizErrorMsg1').classList.add('hidden');
  document.getElementById('wizErrorMsg3').classList.add('hidden');

  document.getElementById('wizInpRecipient').value = wizardState.recipient;
  document.getElementById('wizInpSender').value = wizardState.sender;
  document.querySelectorAll('#wizOccasionRow .occ-pill').forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-occ') === wizardState.occasion));

  renderPalettePicker('wizPaletteGrid', wizardState.theme, wizardState.customColors, (themeId) => {
    wizardState.theme = themeId;
    document.body.setAttribute('data-theme', themeId);
    window.applyCustomThemeVars(themeId, wizardState.customColors);
    renderWizardStep();
  });

  const wizCustomBox = document.getElementById('wizCustomPaletteBox');
  if (wizCustomBox) {
    wizCustomBox.classList.toggle('hidden', wizardState.theme !== 'custom');
    document.getElementById('wizColBg').value = wizardState.customColors[0];
    document.getElementById('wizColPri').value = wizardState.customColors[1];
    document.getElementById('wizColAcc').value = wizardState.customColors[2];
  }

  document.querySelectorAll('#wizWrapGrid .wrap-opt-btn').forEach((btn) => btn.classList.toggle('active', btn.getAttribute('data-wrap') === wizardState.wrap));
  document.getElementById('wizStartDate').value = wizardState.startDate;
  document.getElementById('wizEndDate').value = wizardState.endDate;
  updateWizardDaysCounter();
}

function applyDaysPreset(days) {
  wizardState.daysPreset = days;
  if (wizardState.occasion === 'navidad' && days === 24) {
    wizardState.startDate = '2026-12-01';
    wizardState.endDate = '2026-12-24';
  } else {
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const end = new Date(start.getTime());
    end.setDate(end.getDate() + (days - 1));
    wizardState.startDate = formatLocalDateStr(start);
    wizardState.endDate = formatLocalDateStr(end);
  }
  document.querySelectorAll('.dur-preset-btn').forEach((b) => b.classList.toggle('active', Number(b.getAttribute('data-days')) === days));
  document.getElementById('wizStartDate').value = wizardState.startDate;
  document.getElementById('wizEndDate').value = wizardState.endDate;
  updateWizardDaysCounter();
}

function finishWizardAndOpenStudio() {
  const sVal = document.getElementById('wizStartDate').value;
  const eVal = document.getElementById('wizEndDate').value;
  const err3 = document.getElementById('wizErrorMsg3');

  if (!sVal || !eVal) {
    err3.textContent = tr('wizErrMax31', '⚠️ Selecciona de 1 a 31 fechas.');
    err3.classList.remove('hidden');
    playChristmasSfx('locked');
    return;
  }
  const diffDays = Math.round((parseLocalDateStr(eVal).getTime() - parseLocalDateStr(sVal).getTime()) / 86400000) + 1;
  if (diffDays < 1 || diffDays > 31) {
    err3.textContent = diffDays < 1 ? tr('wizErrDatesOrder', '⚠️ Fecha inválida') : tr('wizErrMax31', '⚠️ Máximo 31 fechas');
    err3.classList.remove('hidden');
    playChristmasSfx('locked');
    return;
  }

  if (wizardState.isNewProject) {
    if (hasStartedCreatorDraft()) syncActiveProjectIntoList();
    appData = createDefaultData();
    ensureProjectId(appData);
  } else if (appData.cloudSlug && appData.recipient !== wizardState.recipient.trim()) {
    appData.cloudSlug = '';
    appData.editToken = '';
    appData.paidCode = '';
    appData.paidVerified = false;
    appData.orderId = '';
  }
  ensureProjectId(appData);

  appData.occasion = wizardState.occasion;
  appData.theme = wizardState.theme;
  appData.customColors = [...wizardState.customColors];
  appData.wrap = wizardState.wrap;
  appData.recipient = wizardState.recipient.trim();
  appData.sender = wizardState.sender.trim();
  appData.startDate = sVal;
  appData.endDate = eVal;

  window.applyCustomThemeVars(appData.theme, appData.customColors);
  applyOccasionTemplateIfDefault(appData.occasion);
  ensureOrderId();
  saveAppData();

  document.getElementById('wizardModal').classList.remove('open');
  playChristmasSfx('save');
  enterCreatorStudio(true);
}

// ==================== ENVOLTORIO 3D ====================
function render3dWrapArt(wrapId, recipientName, senderName) {
  const scene = document.getElementById('unwrap3dScene');
  scene.classList.remove('is-opening');
  const wrapObj = WRAPS.find((w) => w.id === wrapId) || WRAPS[0];
  const forWord = tr('forWord', 'Para');

  if (wrapObj.id === 'caja') {
    scene.innerHTML = `<div class="wrap-3d-caja"><div class="caja-glow"></div><div class="caja-bow"></div><div class="caja-lid"></div><div class="caja-body"><div class="caja-rib-v"></div><div class="caja-rib-h"></div></div></div>`;
  } else if (wrapObj.id === 'puerta') {
    scene.innerHTML = `<div class="wrap-3d-puerta"><div class="puerta-interior">✨🎁✨</div><div class="puerta-hoja"><span class="puerta-pomo"></span></div></div>`;
  } else {
    scene.innerHTML = `<div class="wrap-3d-sobre"><div class="sobre-back"></div><div class="sobre-letter"><span style="font-size:0.72rem;color:#8c1d35;">${forWord.toUpperCase()}</span><span>${recipientName} ♥</span></div><div class="sobre-pocket"></div><div class="sobre-flap"></div><div class="sobre-seal">♥</div></div>`;
  }

  document.getElementById('unwrapRecipient').textContent = tr('unwrapFor', `Para ${recipientName}`, { name: recipientName });
  document.getElementById('unwrapSender').textContent = tr('unwrapFrom', `Con mucho amor, ${senderName} ♥`, { name: senderName });
  const btn = document.getElementById('btnUnwrapOpen');
  btn.disabled = false;
  btn.textContent = tr(wrapObj.btnKey, wrapObj.btnText);
}

function openUnwrapOverlay(isPreview, overrideWrap) {
  render3dWrapArt(overrideWrap || appData.wrap || 'sobre', appData.recipient || 'Valentina', appData.sender || 'Sebastián');
  const overlay = document.getElementById('unwrapOverlay');
  overlay.setAttribute('data-preview', isPreview ? '1' : '0');
  overlay.classList.remove('hidden');
}

function triggerUnwrapOpeningSequence() {
  const scene = document.getElementById('unwrap3dScene');
  if (scene.classList.contains('is-opening')) return;
  scene.classList.add('is-opening');
  const btn = document.getElementById('btnUnwrapOpen');
  btn.disabled = true;
  btn.textContent = tr('unwrapOpening', '✨ Abriendo...');
  playChristmasSfx('open_grand_door');
  triggerChristmasAnimation(scene, true);

  setTimeout(() => {
    const overlay = document.getElementById('unwrapOverlay');
    const isPreview = overlay.getAttribute('data-preview') === '1';
    overlay.classList.add('hidden');
    scene.classList.remove('is-opening');
    if (!isPreview) {
      try { sessionStorage.setItem(UNWRAPPED_SESSION_KEY, '1'); } catch (e) {}
    }
  }, 900);
}

// ==================== PAYWALL: NEQUI / LLAVE BRE-B & PAYPAL ====================
function switchPayMethodTab(method) {
  activePayMethod = method;
  currentCurrency = method === 'paypal' ? 'USD' : 'COP';
  document.querySelectorAll('.pay-tab-btn').forEach((b) => b.classList.toggle('active', b.getAttribute('data-paytab') === method));
  document.getElementById('payTabNequi').classList.toggle('hidden', method !== 'nequi_daviplata');
  document.getElementById('payTabPaypal').classList.toggle('hidden', method !== 'paypal');
  renderCommercialPricing();
}

function refreshPaywallTexts() {
  const cfg = getSellerConfig();
  document.getElementById('pwGiftSummary').textContent = tr(
    'pwSummaryLine',
    `Para ${appData.recipient} · ${getTotalDoors()} fechas · Pedido #${appData.orderId}`,
    { r: appData.recipient, n: getTotalDoors(), id: appData.orderId }
  );
  document.getElementById('pwNequiInfoText').textContent = cfg.walletInfo;
}

function openPaywallModal() {
  autoSaveCurrentForm();
  ensureOrderId();
  playChristmasSfx('tab_switch');
  const cfg = getSellerConfig();

  refreshPaywallTexts();
  document.getElementById('generatedCodeBanner').classList.add('hidden');

  const savedCodes = getUnusedCodes();
  const savedBanner = document.getElementById('pwSavedCodeBanner');
  if (savedBanner) {
    if (savedCodes.length > 0) {
      const nextCode = savedCodes[0];
      document.getElementById('pwSavedCodeValue').textContent = nextCode;
      document.getElementById('btnRedeemSavedPackCode').onclick = async () => {
        document.getElementById('inpUnlockCode').value = nextCode;
        await verifyManualSingleUseCode();
      };
      savedBanner.classList.remove('hidden');
    } else {
      savedBanner.classList.add('hidden');
    }
  }

  const qrImg = document.getElementById('pwNequiQrImg');
  if (qrImg) {
    if (cfg.nequiQrDataUrl) { qrImg.src = cfg.nequiQrDataUrl; qrImg.classList.remove('hidden'); }
    else qrImg.classList.add('hidden');
  }

  const lang = typeof window.getActiveLang === 'function' ? window.getActiveLang() : 'es';
  switchPayMethodTab(lang !== 'es' || currentCurrency === 'USD' ? 'paypal' : 'nequi_daviplata');
  document.getElementById('paywallModal').classList.add('open');
}

function updatePaidBadgeUI() {
  const badge = document.getElementById('creatorPaidStatusBadge');
  if (badge) badge.classList.toggle('hidden', !isCalendarPaid());
}

function activateWithVerifiedSingleUseCode(codeStr) {
  const clean = codeStr.trim().toUpperCase();
  removeUnusedCode(clean);
  appData.paidCode = clean;
  appData.paidVerified = true;
  saveAppData();
  updatePaidBadgeUI();
  document.getElementById('paywallModal').classList.remove('open');
  playChristmasSfx('open_grand_door');
  showToast('🎉 OK!');
  setTimeout(() => openShareModal(), 220);
}

async function handleAutoVerifyReceipt() {
  const contactInp = document.getElementById('inpBuyerContact');
  const statusEl = document.getElementById('autoVerifyStatusText');
  const btn = document.getElementById('btnAutoVerifyReceipt');
  const contact = (contactInp ? contactInp.value : '').trim();

  if (!uploadedReceiptDataUrl) {
    statusEl.textContent = '⚠️ Adjunta primero la imagen del comprobante / Attach receipt image first.';
    playChristmasSfx('locked');
    return;
  }
  if (!contact || contact.length < 5) {
    contactInp.classList.add('input-error');
    statusEl.textContent = '⚠️ Ingresa tu WhatsApp o correo / Enter WhatsApp or email.';
    playChristmasSfx('locked');
    return;
  }
  contactInp.classList.remove('input-error');

  btn.disabled = true;
  btn.textContent = '⏳ ...';
  statusEl.textContent = '⏳ Verificando comprobante...';

  try {
    const res = await fetch('/api/verify-payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: appData.orderId,
        method: activePayMethod,
        plan: selectedCheckoutPlan,
        buyerContact: contact,
        buyerEmail: contact.includes('@') ? contact : '',
        recipientName: appData.recipient,
        receiptDataUrl: uploadedReceiptDataUrl
      })
    });
    const data = await res.json();
    btn.disabled = false;
    btn.textContent = tr('btnVerifyGen', '⚡ Verificar comprobante y generar código');

    if (data && data.ok && data.unlockCode) {
      statusEl.textContent = '';
      if (navigator.clipboard) navigator.clipboard.writeText(data.unlockCode).catch(() => {});

      const banner = document.getElementById('generatedCodeBanner');
      document.getElementById('lblGeneratedOneTimeCode').textContent = data.unlockCode;
      const bonusEl = document.getElementById('lblGeneratedBonusCode');
      if (data.bonusCode) {
        addUnusedCode(data.bonusCode);
        bonusEl.textContent = `🎁 2do código guardado en Mis calendarios: ${data.bonusCode}`;
        bonusEl.classList.remove('hidden');
      } else {
        bonusEl.classList.add('hidden');
      }
      banner.classList.remove('hidden');

      document.getElementById('btnUseGeneratedCodeNow').onclick = () => {
        activateWithVerifiedSingleUseCode(data.unlockCode);
      };
      document.getElementById('btnSendCodeToBuyerWa').onclick = () => {
        const cleanBuyerPhone = contact.replace(/\D/g, '');
        const fullPhone = cleanBuyerPhone.length === 10 ? `57${cleanBuyerPhone}` : cleanBuyerPhone;
        const txt = `🔑 UnDetallito Code: *${data.unlockCode}*${data.bonusCode ? `\n🎁 #2: *${data.bonusCode}*` : ''}`;
        window.open(fullPhone.length >= 10 ? `https://wa.me/${fullPhone}?text=${encodeURIComponent(txt)}` : `https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank', 'noopener');
      };

      playChristmasSfx('open_grand_door');
      return;
    }

    statusEl.textContent = (data && data.error) || '❌ No se pudo verificar el comprobante.';
    playChristmasSfx('locked');
  } catch (err) {
    btn.disabled = false;
    btn.textContent = tr('btnVerifyGen', '⚡ Verificar comprobante y generar código');
    statusEl.textContent = '⚠️ Error de conexión. Intenta nuevamente.';
  }
}

async function verifyManualSingleUseCode() {
  const inp = document.getElementById('inpUnlockCode');
  const entered = (inp ? inp.value : '').trim().toUpperCase();
  if (!entered) return;

  try {
    const res = await fetch('/api/verify-payment', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: entered })
    });
    const data = await res.json();
    if (res.ok && data && data.ok) {
      activateWithVerifiedSingleUseCode(entered);
    } else {
      playChristmasSfx('locked');
      showToast((data && data.error) || '❌ Código inválido o ya utilizado');
    }
  } catch (e) {
    showToast('⚠️ Error validando el código');
  }
}

function syncEditorStyleControls() {
  const occEl = document.getElementById('selEditorOccasion');
  const wrapEl = document.getElementById('selEditorWrap');
  if (occEl) occEl.value = appData.occasion || 'navidad';
  if (wrapEl) wrapEl.value = appData.wrap || 'sobre';
  if (!Array.isArray(appData.customColors)) appData.customColors = ['#2b0918', '#c92a5a', '#f5c451'];
  renderPalettePicker('editorPaletteGrid', appData.theme || 'nochebuena', appData.customColors, (themeId) => {
    appData.theme = themeId;
    document.body.setAttribute('data-theme', themeId);
    window.applyCustomThemeVars(themeId, appData.customColors);
    saveAppData();
    renderHeader();
    syncEditorStyleControls();
  });
  const edCustomBox = document.getElementById('editorCustomPaletteBox');
  if (edCustomBox) {
    edCustomBox.classList.toggle('hidden', appData.theme !== 'custom');
    document.getElementById('edColBg').value = appData.customColors[0];
    document.getElementById('edColPri').value = appData.customColors[1];
    document.getElementById('edColAcc').value = appData.customColors[2];
  }
}

function openSellerAdminPrompt() {
  const cfg = getSellerConfig();
  const pin = window.prompt('🔐 PIN de Administrador:');
  if (pin === null) return;
  if (pin.trim() !== String(cfg.sellerPin)) { showToast('❌ PIN incorrecto'); return; }
  openSellerAdminModal(pin.trim());
}

async function openSellerAdminModal(enteredPin) {
  const cfg = getSellerConfig();
  document.getElementById('admWaNumber').value = cfg.supportWhatsapp;
  document.getElementById('admNequiInfo').value = cfg.walletInfo;
  document.getElementById('admPriceCop').value = cfg.priceCopSingle;
  document.getElementById('admPriceCopPack').value = cfg.priceCopPack2;
  document.getElementById('admPriceUsd').value = cfg.priceUsdSingle;
  document.getElementById('admPaypalUsdUrl').value = cfg.paypalCheckoutUrlUsd;
  document.getElementById('admSellerPin').value = cfg.sellerPin;
  document.getElementById('sellerAdminModal').classList.add('open');

  const auditList = document.getElementById('admAuditList');
  if (auditList) {
    auditList.innerHTML = '<div style="font-size:0.75rem;opacity:0.75;">Cargando historial...</div>';
    try {
      const r = await fetch(`/api/verify-payment?pin=${encodeURIComponent(enteredPin || cfg.sellerPin)}`);
      const d = await r.json();
      if (d && d.ok && Array.isArray(d.items) && d.items.length > 0) {
        auditList.innerHTML = d.items.map((it) => `
          <div class="audit-item">
            ${it.receipt_thumb ? `<img src="${it.receipt_thumb}" onclick="window.open('${it.receipt_thumb}','_blank')" />` : ''}
            <div>
              <strong>#${it.order_id}</strong> · ${it.amount_detected} ${it.currency || ''} · Ref: <code>${it.reference_code}</code><br>
              <span>Contacto: ${it.buyer_contact || '-'} · Cód: <strong>${it.unlock_code}</strong></span>
            </div>
          </div>`).join('');
      } else {
        auditList.innerHTML = '<div style="font-size:0.74rem;opacity:0.75;">Sin comprobantes registrados aún.</div>';
      }
    } catch (e) {
      auditList.innerHTML = '<div style="font-size:0.74rem;opacity:0.75;">Error consultando historial.</div>';
    }
  }
}

function compressReceiptImage(file, cb) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 920;
      let w = img.width, h = img.height;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
        else { w = Math.round((w * maxDim) / h); h = maxDim; }
      }
      const canvas = document.createElement('canvas');
      canvas.width = w; canvas.height = h;
      canvas.getContext('2d').drawImage(img, 0, 0, w, h);
      cb(canvas.toDataURL('image/jpeg', 0.8));
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

window.refreshLandingPaletteI18n = function () {
  renderPalettePicker('landingPaletteGrid', appData.theme || 'nochebuena', appData.customColors, (themeId) => {
    appData.theme = themeId;
    document.body.setAttribute('data-theme', themeId);
    window.applyCustomThemeVars(themeId, appData.customColors);
    window.refreshLandingPaletteI18n();
    const lCustom = document.getElementById('landingCustomPaletteBox');
    if (lCustom) lCustom.classList.toggle('hidden', themeId !== 'custom');
  });
};

document.addEventListener('DOMContentLoaded', () => {
  document.body.setAttribute('data-theme', (appData && appData.theme) || 'nochebuena');
  document.body.setAttribute('data-occasion', (appData && appData.occasion) || 'navidad');
  window.applyCustomThemeVars(appData.theme, appData.customColors);

  if (isRecipientViewMode()) {
    document.getElementById('landingView').classList.add('hidden');
    document.getElementById('landingUrgencyBar').classList.add('hidden');
    document.getElementById('landingStickyBottom').classList.add('hidden');
    document.getElementById('mainAppContainer').classList.remove('hidden');

    let alreadyUnwrapped = false;
    try { alreadyUnwrapped = sessionStorage.getItem(UNWRAPPED_SESSION_KEY) === '1'; } catch (e) {}
    if (!alreadyUnwrapped) openUnwrapOverlay(false);
    loadCloudCalendarIfPresent();
  } else {
    showLandingPage();
  }

  window.refreshLandingPaletteI18n();
  renderCommercialPricing();

  [
    { ids: ['landColBg', 'landColPri', 'landColAcc'], target: 'app' },
    { ids: ['wizColBg', 'wizColPri', 'wizColAcc'], target: 'wiz' },
    { ids: ['edColBg', 'edColPri', 'edColAcc'], target: 'ed' }
  ].forEach((grp) => {
    grp.ids.forEach((id, idx) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', (e) => {
        if (grp.target === 'wiz') {
          wizardState.customColors[idx] = e.target.value;
          wizardState.theme = 'custom';
          document.body.setAttribute('data-theme', 'custom');
          window.applyCustomThemeVars('custom', wizardState.customColors);
          renderPalettePicker('wizPaletteGrid', 'custom', wizardState.customColors, (tid) => { wizardState.theme = tid; renderWizardStep(); });
        } else {
          if (!Array.isArray(appData.customColors)) appData.customColors = ['#2b0918', '#c92a5a', '#f5c451'];
          appData.customColors[idx] = e.target.value;
          appData.theme = 'custom';
          document.body.setAttribute('data-theme', 'custom');
          window.applyCustomThemeVars('custom', appData.customColors);
          saveAppData();
          renderHeader();
          if (grp.target === 'ed') syncEditorStyleControls();
          else window.refreshLandingPaletteI18n();
        }
      });
    });
  });

  document.querySelectorAll('#landingOccasionPills .occ-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      playChristmasSfx('pick_door');
      const occKey = pill.getAttribute('data-occ');
      const occ = getOccasionMeta(occKey);
      document.querySelectorAll('#landingOccasionPills .occ-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      appData.occasion = occKey;
      appData.theme = occ.defaultTheme;
      document.body.setAttribute('data-occasion', occKey);
      document.body.setAttribute('data-theme', occ.defaultTheme);
      window.applyCustomThemeVars(occ.defaultTheme, appData.customColors);
      window.refreshLandingPaletteI18n();
    });
  });

  document.querySelectorAll('.curr-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentCurrency = btn.getAttribute('data-curr');
      renderCommercialPricing();
    });
  });

  ['btnHeroStartWizard', 'btnPricingStartWizard', 'btnStickyStartWizard'].forEach((id) => {
    document.getElementById(id).addEventListener('click', () => openWizardModal(hasStartedCreatorDraft()));
  });
  document.getElementById('btnResumeDraft').addEventListener('click', () => enterCreatorStudio(true));
  document.getElementById('btnBackToLanding').addEventListener('click', showLandingPage);
  document.getElementById('btnOpenMyCalendarsLanding').addEventListener('click', openMyCalendarsModal);
  document.getElementById('btnOpenMyCalendarsToolbar').addEventListener('click', openMyCalendarsModal);
  document.getElementById('btnCloseMyCalendars').addEventListener('click', () => document.getElementById('myCalendarsModal').classList.remove('open'));
  document.getElementById('btnCreateNewCalInModal').addEventListener('click', () => {
    document.getElementById('myCalendarsModal').classList.remove('open');
    openWizardModal(true);
  });
  document.getElementById('btnCreateSecondCalFromShare').addEventListener('click', () => {
    document.getElementById('shareModal').classList.remove('open');
    openWizardModal(true);
  });

  document.querySelectorAll('.demo-door-btn').forEach((btn) => {
    btn.addEventListener('click', () => openLandingDemoDoor(Number(btn.getAttribute('data-demo-day'))));
  });
  document.querySelectorAll('.demo-wrap-btn').forEach((btn) => {
    btn.addEventListener('click', () => openUnwrapOverlay(true, btn.getAttribute('data-demo-wrap')));
  });
  document.getElementById('btnUnwrapOpen').addEventListener('click', triggerUnwrapOpeningSequence);
  document.getElementById('unwrap3dScene').addEventListener('click', triggerUnwrapOpeningSequence);

  document.getElementById('btnWizNext1').addEventListener('click', () => {
    const recInp = document.getElementById('wizInpRecipient');
    const sndInp = document.getElementById('wizInpSender');
    const recVal = recInp.value.trim();
    const sndVal = sndInp.value.trim();
    const err1 = document.getElementById('wizErrorMsg1');
    recInp.classList.toggle('input-error', !recVal);
    sndInp.classList.toggle('input-error', !sndVal);
    if (!recVal || !sndVal) {
      err1.textContent = tr('wizErrNames', '✍️ Escribe obligatoriamente ambos nombres para continuar.');
      err1.classList.remove('hidden');
      playChristmasSfx('locked');
      return;
    }
    err1.classList.add('hidden');
    wizardState.recipient = recVal;
    wizardState.sender = sndVal;
    wizardState.step = 2;
    playChristmasSfx('tab_switch');
    renderWizardStep();
  });

  document.querySelectorAll('#wizOccasionRow .occ-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      const occKey = btn.getAttribute('data-occ');
      wizardState.occasion = occKey;
      wizardState.theme = getOccasionMeta(occKey).defaultTheme;
      document.body.setAttribute('data-occasion', occKey);
      document.body.setAttribute('data-theme', wizardState.theme);
      window.applyCustomThemeVars(wizardState.theme, wizardState.customColors);
      applyDaysPreset(occKey === 'navidad' ? 24 : 7);
      renderWizardStep();
    });
  });

  document.querySelectorAll('#wizWrapGrid .wrap-opt-btn').forEach((btn) => {
    btn.addEventListener('click', () => { wizardState.wrap = btn.getAttribute('data-wrap'); renderWizardStep(); });
  });
  document.getElementById('btnWizPreviewWrap').addEventListener('click', () => {
    appData.recipient = wizardState.recipient || 'Valentina';
    appData.sender = wizardState.sender || 'Sebastián';
    openUnwrapOverlay(true, wizardState.wrap);
  });
  document.querySelectorAll('.dur-preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyDaysPreset(Number(btn.getAttribute('data-days'))));
  });
  ['wizStartDate', 'wizEndDate'].forEach((id) => document.getElementById(id).addEventListener('change', updateWizardDaysCounter));

  document.getElementById('btnWizBack2').addEventListener('click', () => { wizardState.step = 1; renderWizardStep(); });
  document.getElementById('btnWizNext2').addEventListener('click', () => { wizardState.step = 3; playChristmasSfx('tab_switch'); renderWizardStep(); });
  document.getElementById('btnWizBack3').addEventListener('click', () => { wizardState.step = 2; renderWizardStep(); });
  document.getElementById('btnWizFinish').addEventListener('click', finishWizardAndOpenStudio);
  document.getElementById('btnCloseWizard').addEventListener('click', () => document.getElementById('wizardModal').classList.remove('open'));

  document.getElementById('selEditorOccasion').addEventListener('change', (e) => {
    appData.occasion = e.target.value;
    applyOccasionTemplateIfDefault(appData.occasion);
    saveAppData(); renderHeader(); renderBentoGrid(); loadDoorIntoForm(selectedEditDoor);
  });
  document.getElementById('selEditorWrap').addEventListener('change', (e) => { appData.wrap = e.target.value; saveAppData(); });
  document.getElementById('btnPreviewUnwrapInEditor').addEventListener('click', () => openUnwrapOverlay(true, appData.wrap));

  document.querySelectorAll('.plan-pill-radio').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedCheckoutPlan = btn.getAttribute('data-plan');
      document.querySelectorAll('.plan-pill-radio').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderCommercialPricing();
    });
  });

  document.querySelectorAll('.pay-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchPayMethodTab(btn.getAttribute('data-paytab')));
  });

  document.getElementById('btnCopyNequi').addEventListener('click', () => {
    const cfg = getSellerConfig();
    if (navigator.clipboard) navigator.clipboard.writeText(cfg.walletPhoneRaw || '3173104097').catch(() => {});
    showToast('📋 Llave Bre-B / Nequi 3173104097 copiada');
  });

  document.getElementById('btnPayPaypalLink').addEventListener('click', () => {
    const cfg = getSellerConfig();
    const baseUrl = (cfg.paypalCheckoutUrlUsd || 'https://paypal.me/UnDetallitoRegalo').replace(/\/+$/, '');
    const usdAmt = selectedCheckoutPlan === 'pack2' ? cfg.priceUsdPack2 : cfg.priceUsdSingle;
    const finalUrl = baseUrl.includes('paypal.me/') ? `${baseUrl}/${usdAmt}USD` : baseUrl;
    window.open(finalUrl, '_blank', 'noopener');
  });

  document.getElementById('inpReceiptFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    compressReceiptImage(file, (dataUrl) => {
      uploadedReceiptDataUrl = dataUrl;
      document.getElementById('autoVerifyStatusText').textContent = `✓ ${file.name}`;
    });
  });

  document.getElementById('btnAutoVerifyReceipt').addEventListener('click', handleAutoVerifyReceipt);
  document.getElementById('btnVerifyUnlockCode').addEventListener('click', verifyManualSingleUseCode);
  document.getElementById('btnWaManualSupport').addEventListener('click', openSupportWhatsApp);
  document.getElementById('btnClosePaywall').addEventListener('click', () => document.getElementById('paywallModal').classList.remove('open'));

  document.getElementById('btnOpenSellerAdmin').addEventListener('click', openSellerAdminPrompt);
  if (window.location.search.includes('vendedor=1')) setTimeout(openSellerAdminPrompt, 350);

  document.getElementById('admQrFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    compressReceiptImage(file, (dataUrl) => {
      const cfg = getSellerConfig();
      cfg.nequiQrDataUrl = dataUrl;
      saveSellerConfig(cfg);
      showToast('✅ Imagen QR guardada');
    });
  });

  document.getElementById('btnAdmGenCode').addEventListener('click', async () => {
    const cfg = getSellerConfig();
    const ord = document.getElementById('admOrderInput').value.trim().toUpperCase() || 'MANUAL';
    try {
      const r = await fetch('/api/verify-payment', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'seller_generate', pin: cfg.sellerPin, orderId: ord })
      });
      const d = await r.json();
      if (d && d.ok && d.code) {
        document.getElementById('admGeneratedCode').textContent = d.code;
        if (navigator.clipboard) navigator.clipboard.writeText(d.code).catch(() => {});
        showToast(`🔑 Código de 1 uso ${d.code} creado`);
      }
    } catch (e) {
      showToast('⚠️ Error generando código');
    }
  });

  document.getElementById('btnAdmSaveConfig').addEventListener('click', () => {
    saveSellerConfig({
      ...getSellerConfig(),
      supportWhatsapp: document.getElementById('admWaNumber').value.trim() || '573189314978',
      walletInfo: document.getElementById('admNequiInfo').value.trim() || DEFAULT_SELLER_CONFIG.walletInfo,
      priceCopSingle: Number(document.getElementById('admPriceCop').value) || 10000,
      priceCopPack2: Number(document.getElementById('admPriceCopPack').value) || 16900,
      priceUsdSingle: document.getElementById('admPriceUsd').value.trim() || '4.00',
      paypalCheckoutUrlUsd: document.getElementById('admPaypalUsdUrl').value.trim() || 'https://paypal.me/UnDetallitoRegalo',
      sellerPin: document.getElementById('admSellerPin').value.trim() || '2026'
    });
    renderCommercialPricing();
    showToast('✅ Configuración guardada');
  });

  document.getElementById('btnCloseSellerAdmin').addEventListener('click', () => document.getElementById('sellerAdminModal').classList.remove('open'));
});
