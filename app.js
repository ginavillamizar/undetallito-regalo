// Open Door Reveal Modal
function openDoorModal(day) {
  stopActiveAudio();
  const toastEl = document.getElementById('toastMsg');
  if (toastEl) toastEl.classList.add('hidden');
  launchChristmasOpenCelebration(day);
  const door = appData.doors[day] || { type: 'letter', title: `Puerta ${day}`, body: '' };
  const dateLabel = getDecDateLabel(day);

  const i18nTr = (k, fb, v) => (typeof window.t === 'function' ? window.t(k, v) : fb);
  document.getElementById('modalDoorHeaderPill').textContent = i18nTr('doorHeaderWord', `PUERTA ${day} · ${dateLabel}`, { d: day, date: dateLabel });
  const container = document.getElementById('modalCardContainer');
  container.innerHTML = '';

  if (door.type === 'voice') {
    const card = document.createElement('div');
    card.className = 'card-voice';
    card.innerHTML = `
      <div class="voice-player-box">
        <button type="button" class="play-circle-btn" id="btnModalPlayVoice">▶</button>
        <div class="waveform-meta">
          <div class="voice-title">${i18nTr('voiceFrom', `Nota de voz de ${appData.sender}`, { s: appData.sender })}</div>
          <div class="waveform-bars" id="modalWaveform">
            <span style="height:40%"></span><span style="height:75%"></span><span style="height:55%"></span>
            <span style="height:95%"></span><span style="height:60%"></span><span style="height:85%"></span>
            <span style="height:45%"></span><span style="height:90%"></span><span style="height:70%"></span>
            <span style="height:50%"></span><span style="height:80%"></span><span style="height:60%"></span>
            <span style="height:95%"></span><span style="height:50%"></span><span style="height:35%"></span>
          </div>
          <div class="voice-duration">
            <span>🎙️</span>
            <span>0:07</span>
          </div>
        </div>
      </div>
      <div class="voice-quote-card">${door.title}</div>
      ${door.body ? `<p style="font-size:0.83rem; color:#5a3b42; text-align:center; margin-top:10px;">${door.body}</p>` : ''}
    `;
    container.appendChild(card);

    const playBtn = card.querySelector('#btnModalPlayVoice');
    const wave = card.querySelector('#modalWaveform');
    playBtn.addEventListener('click', () => {
      if (isPlayingAudio) {
        stopActiveAudio();
        playBtn.textContent = '▶';
        wave.classList.remove('playing');
      } else {
        togglePlayRomanticAudio('voice', door.audioUrl, (playing) => {
          playBtn.textContent = playing ? '⏸' : '▶';
          wave.classList.toggle('playing', playing);
        });
      }
    });
  } else if (door.type === 'song') {
    const spotifyEmbedUrl = extractSpotifyEmbedUrl(door.spotifyUrl);
    const playLbl = i18nTr('playMelodyBtn', '▶ Escuchar melodía aquí mismo');
    const card = document.createElement('div');
    card.className = 'card-song';
    card.innerHTML = `
      <div class="vinyl-disc ${spotifyEmbedUrl ? 'spinning' : ''}" id="modalVinylDisc" style="width:115px;height:115px;margin-bottom:12px;">
        <span style="font-size:1.25rem;">🎵</span>
      </div>
      <div class="song-label">${i18nTr('songEyebrow', 'NUESTRA CANCIÓN')}</div>
      <h3 class="song-title">${door.title}</h3>
      <p class="song-artist">${door.body || appData.sender}</p>
      ${
        spotifyEmbedUrl
          ? `<div class="spotify-embed-container">
               <iframe
                 src="${spotifyEmbedUrl}"
                 height="152"
                 allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                 loading="lazy"
                 title="Spotify">
               </iframe>
             </div>`
          : `<div class="song-progress-wrap">
               <div class="song-progress-fill" id="songProgressFill"></div>
             </div>`
      }
      <button type="button" class="btn-primary-gold" id="btnModalPlaySong" style="width:100%; margin-top:12px;">
        ${playLbl}
      </button>
    `;
    container.appendChild(card);

    const disc = card.querySelector('#modalVinylDisc');
    const playSongBtn = card.querySelector('#btnModalPlaySong');
    const progressFill = card.querySelector('#songProgressFill');
    playSongBtn.addEventListener('click', () => {
      if (isPlayingAudio) {
        stopActiveAudio();
        disc.classList.remove('spinning');
        playSongBtn.textContent = playLbl;
        if (progressFill) progressFill.style.width = '45%';
      } else {
        if (progressFill) progressFill.style.width = '100%';
        togglePlayRomanticAudio('song', door.audioUrl, (playing) => {
          disc.classList.toggle('spinning', playing);
          playSongBtn.textContent = playing ? '⏸' : playLbl;
          if (!playing && progressFill) progressFill.style.width = '45%';
        });
      }
    });
  } else if (door.type === 'voucher') {
    const card = document.createElement('div');
    card.className = 'card-voucher';
    card.innerHTML = `
      <div class="voucher-icon">🎟️</div>
      <div class="voucher-eyebrow">${i18nTr('voucherEyebrow', 'VALE POR')}</div>
      <h3 class="voucher-title">«${door.title}»</h3>
      <p class="voucher-note">${door.body || ''}</p>
      <div class="stamp-prometido" id="stampPrometido">
        ${i18nTr('promisedStamp', '¡PROMETIDO!')}
      </div>
      <div class="voucher-actions">
        <button type="button" class="btn-download-voucher" id="btnDownloadVoucher">
          ${i18nTr('downloadVoucherBtn', '📥 Descargar Vale como Imagen')}
        </button>
      </div>
    `;
    container.appendChild(card);

    card.querySelector('#stampPrometido').addEventListener('click', (ev) => {
      playChristmasSfx('voucher_stamp');
      triggerChristmasAnimation(ev.currentTarget, true);
      showToast(`🎟️ ¡Vale "${door.title}" listo para reclamar a ${appData.sender}!`);
    });

    card.querySelector('#btnDownloadVoucher').addEventListener('click', () => {
      downloadVoucherAsImage(day, door);
    });
  } else if (door.type === 'video') {
    const videoSrc = door.videoDataUrl || door.videoUrl || '';
    const ytEmbed = extractYouTubeEmbedUrl(videoSrc);
    const card = document.createElement('div');
    card.className = 'card-video';

    let mediaMarkup = '';
    if (ytEmbed) {
      mediaMarkup = `
        <div class="video-player-frame">
          <iframe src="${ytEmbed}" height="240" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>
        </div>`;
    } else if (videoSrc) {
      mediaMarkup = `
        <div class="video-player-frame">
          <video src="${videoSrc}" controls playsinline autoplay></video>
        </div>`;
    } else {
      // Built-in animated festive video canvas preview when no file is uploaded yet
      mediaMarkup = `
        <div class="video-player-frame" style="padding:28px 16px; background:radial-gradient(circle, #5e1528, #1a0409);">
          <div style="font-size:3.2rem; margin-bottom:8px;">🎬💑✨</div>
          <p style="font-size:0.84rem; color:var(--gold-light);">
            Sube tu video desde «✏️ Personalizar (24)» en la Puerta ${day} para reproducirlo aquí.
          </p>
        </div>`;
    }

    card.innerHTML = `
      ${mediaMarkup}
      <h3 class="card-video-title">${door.title}</h3>
      ${door.body ? `<p class="card-video-sub">${door.body}</p>` : ''}
    `;
    container.appendChild(card);
  } else if (door.type === 'photo') {
    const imgSrc = door.imageUrl || createCoupleSvgDataUrl('#c94b4b', '#4b134f', '📸♥', door.title);
    const card = document.createElement('div');
    card.className = 'card-photo';
    card.innerHTML = `
      <img src="${imgSrc}" alt="${door.title}" />
      <div class="card-photo-caption">${door.title}</div>
      ${door.body ? `<p class="card-photo-sub">${door.body}</p>` : ''}
    `;
    container.appendChild(card);
  } else {
    // Letter type
    const card = document.createElement('div');
    card.className = 'card-letter';
    card.innerHTML = `
      <h3 class="letter-heading">${door.title}</h3>
      <div class="letter-body">${door.body}</div>
      <div class="letter-sign">${i18nTr('withLoveSign', `Con amor, ${appData.sender} ♥`, { s: appData.sender })}</div>
    `;
    container.appendChild(card);
  }

  document.getElementById('doorModal').classList.add('open');
}

function closeDoorModal() {
  stopActiveAudio();
  playChristmasSfx('close_modal');
  document.getElementById('doorModal').classList.remove('open');
  const container = document.getElementById('modalCardContainer');
  if (container) container.innerHTML = '';
}

// ==========================================================================
// Creator Studio / Editor Flow (Auto-Save + Date Range 1-31 Days + Final Save)
// ==========================================================================
function syncDateRangeSummaryUI() {
  const totalDoors = getTotalDoors();
  const summaryBadge = document.getElementById('dateRangeSummaryBadge');
  if (summaryBadge) {
    summaryBadge.textContent = `${totalDoors} (${getDecDateLabel(1)} → ${getDecDateLabel(totalDoors)})`;
  }
  const selectorLbl = document.getElementById('lblDoorSelector');
  if (selectorLbl) {
    selectorLbl.textContent = typeof window.t === 'function'
      ? window.t('edPickDoorLbl', { n: totalDoors })
      : `Elige la puerta que quieres editar (1 al ${totalDoors})`;
  }
}

function handleDateRangeInputsChange(changedId) {
  const startInp = document.getElementById('inpStartDate');
  const endInp = document.getElementById('inpEndDate');
  if (!startInp || !endInp) return;

  let sVal = startInp.value || DEFAULT_START_DATE;
  let eVal = endInp.value || DEFAULT_END_DATE;
  let sDate = parseLocalDateStr(sVal);
  let eDate = parseLocalDateStr(eVal);

  if (eDate.getTime() < sDate.getTime()) {
    if (changedId === 'inpStartDate') {
      eDate = new Date(sDate.getTime());
      eVal = formatLocalDateStr(eDate);
      endInp.value = eVal;
    } else {
      sDate = new Date(eDate.getTime());
      sVal = formatLocalDateStr(sDate);
      startInp.value = sVal;
    }
  }

  const rawDays = Math.round((eDate.getTime() - sDate.getTime()) / 86400000) + 1;
  if (rawDays > 31) {
    const cappedEnd = new Date(sDate.getTime());
    cappedEnd.setDate(cappedEnd.getDate() + 30);
    eVal = formatLocalDateStr(cappedEnd);
    endInp.value = eVal;
    showToast('📅 El máximo es de 31 días (ajustado automáticamente a 31 puertas)');
  }

  appData.startDate = sVal;
  appData.endDate = eVal;

  const totalDoors = getTotalDoors();
  if (selectedEditDoor > totalDoors) {
    selectedEditDoor = totalDoors;
  }

  saveAppData();
  renderHeader();
  renderBentoGrid();
  initEditor();
}

function autoSaveCurrentForm() {
  const recInput = document.getElementById('inpRecipient');
  const sndInput = document.getElementById('inpSender');
  const startInp = document.getElementById('inpStartDate');
  const endInp = document.getElementById('inpEndDate');
  const typeSelect = document.getElementById('selDoorType');
  const titleInput = document.getElementById('inpDoorTitle');
  const bodyInput = document.getElementById('inpDoorBody');
  const spotifyInput = document.getElementById('inpSpotifyUrl');
  const videoUrlInput = document.getElementById('inpVideoUrl');

  if (!recInput || !typeSelect) return;

  if (recInput.value.trim()) appData.recipient = recInput.value.trim();
  if (sndInput.value.trim()) appData.sender = sndInput.value.trim();
  recInput.classList.toggle('input-error', !recInput.value.trim());
  sndInput.classList.toggle('input-error', !sndInput.value.trim());
  if (startInp && startInp.value) appData.startDate = startInp.value;
  if (endInp && endInp.value) appData.endDate = endInp.value;

  const existing = appData.doors[selectedEditDoor] || {};
  appData.doors[selectedEditDoor] = {
    ...existing,
    type: typeSelect.value,
    title: titleInput.value.trim() || `Sorpresa ${selectedEditDoor}`,
    body: bodyInput.value.trim(),
    spotifyUrl: spotifyInput ? spotifyInput.value.trim() : existing.spotifyUrl,
    videoUrl: videoUrlInput ? videoUrlInput.value.trim() : existing.videoUrl
  };

  saveAppData();
  renderHeader();
  renderBentoGrid();
  syncDateRangeSummaryUI();

  const badge = document.getElementById('autosaveBadge');
  if (badge) {
    badge.textContent = `✓ Puerta ${selectedEditDoor} guardada`;
  }
}

function initEditor() {
  document.getElementById('inpRecipient').value = appData.recipient;
  document.getElementById('inpSender').value = appData.sender;

  const startInp = document.getElementById('inpStartDate');
  const endInp = document.getElementById('inpEndDate');
  if (startInp) startInp.value = appData.startDate || DEFAULT_START_DATE;
  if (endInp) endInp.value = appData.endDate || DEFAULT_END_DATE;

  const totalDoors = getTotalDoors();
  if (selectedEditDoor > totalDoors) {
    selectedEditDoor = totalDoors;
  }

  syncDateRangeSummaryUI();

  const selectorGrid = document.getElementById('doorSelectorGrid');
  selectorGrid.innerHTML = '';

  for (let d = 1; d <= totalDoors; d++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `door-pick-btn ${d === selectedEditDoor ? 'active' : ''}`;
    btn.textContent = d;
    btn.addEventListener('click', () => {
      // Auto-save current door before switching to the new door
      autoSaveCurrentForm();
      playChristmasSfx('pick_door');
      selectedEditDoor = d;
      initEditor();
    });
    selectorGrid.appendChild(btn);
  }

  loadDoorIntoForm(selectedEditDoor);
}

function loadDoorIntoForm(day) {
  const door = appData.doors[day] || { type: 'letter', title: '', body: '' };
  document.getElementById('selDoorType').value = door.type;
  const dateBadge = document.getElementById('inpDoorDateLabel');
  if (dateBadge) {
    dateBadge.textContent = typeof window.t === 'function'
      ? window.t('doorHeaderWord', { d: day, date: getDecDateLabel(day) })
      : `Puerta ${day} · ${getDecDateLabel(day)}`;
  }
  document.getElementById('inpDoorTitle').value = door.title || '';
  document.getElementById('inpDoorBody').value = door.body || '';

  const spotifyInput = document.getElementById('inpSpotifyUrl');
  if (spotifyInput) spotifyInput.value = door.spotifyUrl || '';

  const videoUrlInput = document.getElementById('inpVideoUrl');
  if (videoUrlInput) videoUrlInput.value = door.videoUrl || '';

  updateFormFieldsByType(door.type);
}

function updateFormFieldsByType(type) {
  const photoGroup = document.getElementById('photoUploadGroup');
  const videoGroup = document.getElementById('videoUploadGroup');
  const spotifyGroup = document.getElementById('spotifyLinkGroup');
  const audioGroup = document.getElementById('audioRecordGroup');
  const lblTitle = document.getElementById('lblDoorTitle');
  const lblBody = document.getElementById('lblDoorBody');

  if (photoGroup) photoGroup.classList.toggle('hidden', type !== 'photo');
  if (videoGroup) videoGroup.classList.toggle('hidden', type !== 'video');
  if (spotifyGroup) spotifyGroup.classList.toggle('hidden', type !== 'song');
  if (audioGroup) audioGroup.classList.toggle('hidden', type !== 'voice' && type !== 'song');

  const curLang = typeof window.getActiveLang === 'function' ? window.getActiveLang() : 'es';
  if (curLang !== 'es' && typeof window.t === 'function') {
    lblTitle.textContent = window.t('edFieldTitle');
    lblBody.textContent = window.t('edFieldBody');
    return;
  }

  if (type === 'voice') {
    lblTitle.textContent = 'Frase entre comillas de la nota de voz';
    lblBody.textContent = 'Duración y subtítulo';
  } else if (type === 'song') {
    lblTitle.textContent = 'Título de vuestra canción';
    lblBody.textContent = 'Artista o historia de la canción';
  } else if (type === 'voucher') {
    lblTitle.textContent = 'VALE POR... (Ej. Una cena donde tú elijas ♥)';
    lblBody.textContent = 'Condiciones o dedicatoria del vale';
  } else if (type === 'photo') {
    lblTitle.textContent = 'Pie de foto Polaroid';
    lblBody.textContent = 'Historia detrás de esa foto';
  } else if (type === 'video') {
    lblTitle.textContent = 'Título del video especial';
    lblBody.textContent = 'Dedicatoria o recuerdo del video';
  } else {
    lblTitle.textContent = 'Título de la carta';
    lblBody.textContent = 'Mensaje completo';
  }
}

// Toast Notification
function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

// Build Ultra-Compact URL-Safe Recipient Share Link
function buildRecipientShareUrl() {
  autoSaveCurrentForm();
  const def = createDefaultData();
  const totalDoors = getTotalDoors();
  const diffDoors = {};

  for (let d = 1; d <= totalDoors; d++) {
    const cur = appData.doors[d];
    const base = def.doors[d] || {};
    if (!cur) continue;

    const changedType = cur.type !== base.type;
    const changedTitle = cur.title !== base.title;
    const changedBody = (cur.body || '') !== (base.body || '');
    const changedSp = (cur.spotifyUrl || '') !== (base.spotifyUrl || '');
    const changedVi = (cur.videoUrl || '') !== (base.videoUrl || '');

    if (changedType || changedTitle || changedBody || changedSp || changedVi) {
      const entry = {};
      if (changedType) entry.t = cur.type;
      if (changedTitle) entry.ti = cur.title;
      if (changedBody) entry.b = cur.body;
      if (changedSp) entry.sp = cur.spotifyUrl;
      if (changedVi) entry.vi = cur.videoUrl;
      diffDoors[d] = entry;
    }
  }

  const compactPayload = {
    r: appData.recipient,
    s: appData.sender
  };
  if (appData.occasion && appData.occasion !== 'navidad') {
    compactPayload.oc = appData.occasion;
  }
  if (appData.theme && appData.theme !== 'nochebuena') {
    compactPayload.th = appData.theme;
  }
  if (appData.theme === 'custom' && Array.isArray(appData.customColors)) {
    compactPayload.cp = appData.customColors;
  }
  if (appData.wrap && appData.wrap !== 'sobre') {
    compactPayload.wr = appData.wrap;
  }
  if (appData.startDate && appData.startDate !== DEFAULT_START_DATE) {
    compactPayload.st = appData.startDate;
  }
  if (appData.endDate && appData.endDate !== DEFAULT_END_DATE) {
    compactPayload.en = appData.endDate;
  }
  if (Object.keys(diffDoors).length > 0) {
    compactPayload.d = diffDoors;
  }

  const baseUrl = window.location.origin + window.location.pathname;
  try {
    const rawB64 = btoa(unescape(encodeURIComponent(JSON.stringify(compactPayload))));
    const urlSafeB64 = rawB64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return `${baseUrl}#cal=${urlSafeB64}`;
  } catch (e) {
    return `${baseUrl}#cal=1`;
  }
}

function getDefaultWhatsAppMessage() {
  const totalDoors = getTotalDoors();
  const occ = getOccasionMeta();
  const rangeText = `${getDecDateLabel(1)} al ${getDecDateLabel(totalDoors)}`;
  const intro = (occ.waIntro || '🎁✨ ¡Hola {recipient}! Te preparé una sorpresa muy especial...').replace('{recipient}', appData.recipient);
  return (
    `${intro}\n\n` +
    `Tiene ${totalDoors} puertas personalizadas hechas por mí para ti (con nuestras canciones, vales para canjear juntos y recuerdos especiales ♥).\n\n` +
    `Cada día (${rangeText}) podrás tocar y abrir tu sorpresa correspondiente. Ábrelo aquí:`
  );
}

// Open Share & Copy Link Modal (Gated by Commercial Paywall until unlocked, syncs with Cloud DB if available)
async function openShareModal() {
  if (typeof window.requireCommercialUnlock === 'function' && !window.requireCommercialUnlock('share')) {
    return;
  }
  playChristmasSfx('tab_switch');
  const urlInput = document.getElementById('inpGeneratedShareUrl');
  const msgInput = document.getElementById('inpCustomWaMessage');
  if (urlInput) urlInput.value = 'Generando enlace permanente...';
  document.getElementById('shareModal').classList.add('open');

  let shareUrl = buildRecipientShareUrl();
  if (typeof window.syncCalendarToCloudIfAvailable === 'function') {
    const cloudUrl = await window.syncCalendarToCloudIfAvailable();
    if (cloudUrl) shareUrl = cloudUrl;
  }

  if (urlInput) {
    urlInput.value = shareUrl;
  }
  if (msgInput) {
    if (!appData.customWaMessage || appData.customWaMessage.includes('Te preparé una sorpresa')) {
      msgInput.value = getDefaultWhatsAppMessage();
    } else {
      msgInput.value = appData.customWaMessage;
    }
  }
}

function closeShareModal() {
  playChristmasSfx('close_modal');
  document.getElementById('shareModal').classList.remove('open');
}

function copyOnlyShareLink() {
  const urlInput = document.getElementById('inpGeneratedShareUrl');
  const shareUrl = (urlInput && urlInput.value && urlInput.value.startsWith('http')) ? urlInput.value : buildRecipientShareUrl();
  if (urlInput) {
    urlInput.value = shareUrl;
    urlInput.select();
    urlInput.setSelectionRange(0, 99999);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).catch(() => {});
  }
  playChristmasSfx('save');
  showToast('🔗 ¡Link del calendario copiado al portapapeles!');
}

function sendCustomWhatsAppMessage() {
  const urlInput = document.getElementById('inpGeneratedShareUrl');
  const shareUrl = (urlInput && urlInput.value && urlInput.value.startsWith('http')) ? urlInput.value : buildRecipientShareUrl();
  const msgInput = document.getElementById('inpCustomWaMessage');
  const customMsg = (msgInput && msgInput.value.trim()) ? msgInput.value.trim() : getDefaultWhatsAppMessage();
  appData.customWaMessage = customMsg;
  saveAppData();

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(shareUrl).catch(() => {});
  }

  playChristmasSfx('share');
  showToast('📲 Abriendo WhatsApp con tu mensaje personalizado...');
  const fullText = `${customMsg}\n\n👉 ${shareUrl}`;
  const waUrl = `https://wa.me/?text=${encodeURIComponent(fullText)}`;
  window.open(waUrl, '_blank', 'noopener');
}

function updateCurrentDatePill() {
  const pillText = document.getElementById('currentDatePillText');
  if (!pillText) return;
  const now = new Date();
  const months = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const dayName = DEC_DAY_NAMES[now.getDay()];
  pillText.textContent = `☀️ ${dayName} ${now.getDate()} ${months[now.getMonth()]}`;

  // If opened via shared link (#cal=... or ?cal=...) or exported recipient file, hide creator controls so recipient sees a clean gift UI
  if (isRecipientViewMode()) {
    const toolbar = document.getElementById('topToolbar');
    const quickShare = document.getElementById('btnQuickShare');
    const unlockChk = document.getElementById('chkUnlockAll');
    if (unlockChk) unlockChk.checked = false;
    if (toolbar) toolbar.classList.add('hidden');
    if (quickShare) quickShare.classList.add('hidden');
  }
}

// Daily Reminders (browser notification, phone calendar alarm, Google Calendar)
// ==========================================================================
const REMINDER_TIME_KEY = 'un_detallito_negocio_reminder_time';
const REMINDER_LAST_KEY = 'un_detallito_negocio_reminder_last';

function getReminderTime() {
  const input = document.getElementById('inpReminderTime');
  const value = (input && input.value) || localStorage.getItem(REMINDER_TIME_KEY) || '08:30';
  try { localStorage.setItem(REMINDER_TIME_KEY, value); } catch (e) {}
  return value;
}

function setReminderStatus(msg) {
  const el = document.getElementById('reminderStatusMsg');
  if (el) el.textContent = msg;
}

function pendingDoorsCount() {
  const totalDoors = getTotalDoors();
  let pending = 0;
  for (let d = 1; d <= totalDoors; d++) {
    if (isDoorUnlocked(d) && !(appData.openedDoors || []).includes(d)) pending++;
  }
  return pending;
}

function showDailyNotificationIfDue() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date();
  const [hh, mm] = getReminderTime().split(':').map(Number);
  const dueMinutes = hh * 60 + mm;
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const todayKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}`;
  if (nowMinutes < dueMinutes || localStorage.getItem(REMINDER_LAST_KEY) === todayKey) return;
  if (pendingDoorsCount() === 0) return;
  try {
    new Notification('🎄 Tu calendario de Adviento', {
      body: `¡Hay una sorpresa esperándote en tu calendario de ${appData.sender}! ✨`
    });
    localStorage.setItem(REMINDER_LAST_KEY, todayKey);
  } catch (e) {}
}

async function enableWebNotifications() {
  if (!('Notification' in window)) {
    setReminderStatus('⚠️ Este navegador no admite notificaciones. Usa la alarma del celular o Google Calendar.');
    return;
  }
  const permission = await Notification.requestPermission();
  if (permission === 'granted') {
    getReminderTime();
    showDailyNotificationIfDue();
    setReminderStatus('✅ Activada. Ojo: este aviso solo aparece cuando la página está abierta. Para un aviso que llegue siempre, usa también la alarma del celular o Google Calendar.');
    playChristmasSfx('save');
  } else {
    setReminderStatus('⚠️ No diste permiso de notificaciones. Usa la alarma del celular o Google Calendar.');
  }
}

function downloadPhoneAlarmFile() {
  const [hh, mm] = getReminderTime().split(':').map(Number);
  const totalDoors = getTotalDoors();
  const sDate = parseLocalDateStr(appData.startDate || DEFAULT_START_DATE);
  const pad = (n) => String(n).padStart(2, '0');
  const ymdCompact = `${sDate.getFullYear()}${pad(sDate.getMonth() + 1)}${pad(sDate.getDate())}`;
  const start = `${ymdCompact}T${pad(hh)}${pad(mm)}00`;
  const siteUrl = window.location.origin + window.location.pathname + window.location.hash;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Calendario de Adviento//ES',
    'BEGIN:VEVENT',
    `UID:adviento-${ymdCompact}@calendario-adviento`,
    `DTSTAMP:${ymdCompact}T000000Z`,
    `DTSTART:${start}`,
    'DURATION:PT15M',
    `RRULE:FREQ=DAILY;COUNT=${totalDoors}`,
    'SUMMARY:🎄 Abre tu puerta del Calendario de Adviento',
    `DESCRIPTION:Hay una sorpresa esperándote: ${siteUrl}`,
    `URL:${siteUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:PT0M',
    'ACTION:DISPLAY',
    'DESCRIPTION:🎄 Tu sorpresa de hoy te espera',
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'recordatorio-adviento.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  playChristmasSfx('save');
  setReminderStatus(`📱 Descargado. Ábrelo y elige «Añadir al calendario»: sonará los ${totalDoors} días (${getDecDateLabel(1)} al ${getDecDateLabel(totalDoors)}).`);
}

function openGoogleCalendarReminder() {
  const [hh, mm] = getReminderTime().split(':').map(Number);
  const totalDoors = getTotalDoors();
  const sDate = parseLocalDateStr(appData.startDate || DEFAULT_START_DATE);
  const pad = (n) => String(n).padStart(2, '0');
  const ymdCompact = `${sDate.getFullYear()}${pad(sDate.getMonth() + 1)}${pad(sDate.getDate())}`;
  const start = `${ymdCompact}T${pad(hh)}${pad(mm)}00`;
  const end = `${ymdCompact}T${pad(hh)}${pad(Math.min(mm + 15, 59))}00`;
  const siteUrl = window.location.origin + window.location.pathname + window.location.hash;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: '🎄 Abre tu puerta del Calendario de Adviento',
    dates: `${start}/${end}`,
    details: `Hay una sorpresa esperándote: ${siteUrl}`,
    recur: `RRULE:FREQ=DAILY;COUNT=${totalDoors}`
  });
  window.open(`https://calendar.google.com/calendar/render?${params.toString()}`, '_blank', 'noopener');
}

// Wire Up All Event Listeners
document.addEventListener('DOMContentLoaded', () => {
  updateCurrentDatePill();
  renderHeader();
  renderBentoGrid();
  initEditor();

  // Reminder modal wiring
  const reminderModal = document.getElementById('reminderModal');
  const savedReminderTime = localStorage.getItem(REMINDER_TIME_KEY);
  const reminderTimeInput = document.getElementById('inpReminderTime');
  if (reminderTimeInput && savedReminderTime) reminderTimeInput.value = savedReminderTime;
  const btnOpenReminder = document.getElementById('btnOpenReminderModal');
  if (btnOpenReminder) {
    btnOpenReminder.addEventListener('click', () => {
      playChristmasSfx('tab_switch');
      reminderModal.classList.add('open');
    });
  }
  const btnCloseReminder = document.getElementById('btnCloseReminderModal');
  if (btnCloseReminder) {
    btnCloseReminder.addEventListener('click', () => reminderModal.classList.remove('open'));
  }
  if (reminderModal) {
    reminderModal.addEventListener('click', (e) => {
      if (e.target.id === 'reminderModal') reminderModal.classList.remove('open');
    });
  }
  const btnWebNotif = document.getElementById('btnEnableWebNotif');
  if (btnWebNotif) btnWebNotif.addEventListener('click', enableWebNotifications);
  const btnPhoneAlarm = document.getElementById('btnAddPhoneAlarm');
  if (btnPhoneAlarm) btnPhoneAlarm.addEventListener('click', downloadPhoneAlarmFile);
  const btnGoogleCal = document.getElementById('btnAddGoogleCal');
  if (btnGoogleCal) btnGoogleCal.addEventListener('click', openGoogleCalendarReminder);
  showDailyNotificationIfDue();

  // Corkboard Keepsakes Click (Polaroid, Ticket Stub, Sticky Note)
  document.querySelectorAll('.polaroid-mini, .ticket-stub, .sticky-note').forEach((el) => {
    el.addEventListener('click', () => {
      playChristmasSfx('keepsake');
      triggerChristmasAnimation(el, false);
    });
  });

  // Sound Mute / Unmute Toggle Button
  const btnToggleSound = document.getElementById('btnToggleSound');
  if (btnToggleSound) {
    btnToggleSound.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      btnToggleSound.textContent = sfxEnabled ? '🔔' : '🔕';
      if (sfxEnabled) {
        playChristmasSfx('keepsake');
        showToast('🔔 Sonidos navideños activados');
      } else {
        showToast('🔕 Sonidos navideños silenciados');
      }
    });
  }

  // Mode Switching
  const btnViewMode = document.getElementById('btnViewMode');
  const btnEditMode = document.getElementById('btnEditMode');
  const calendarView = document.getElementById('calendarView');
  const editorView = document.getElementById('editorView');

  btnViewMode.addEventListener('click', () => {
    playChristmasSfx('tab_switch');
    btnViewMode.classList.add('active');
    btnEditMode.classList.remove('active');
    calendarView.classList.remove('hidden');
    editorView.classList.add('hidden');
  });

  btnEditMode.addEventListener('click', () => {
    playChristmasSfx('tab_switch');
    btnEditMode.classList.add('active');
    btnViewMode.classList.remove('active');
    editorView.classList.remove('hidden');
    calendarView.classList.add('hidden');
    initEditor();
  });

  // Demo Unlock Toggle
  document.getElementById('chkUnlockAll').addEventListener('change', (e) => {
    playChristmasSfx(e.target.checked ? 'save' : 'tab_switch');
    renderHeader();
    renderBentoGrid();
    showToast(e.target.checked
      ? `🔓 Modo Prueba: Todas las ${getTotalDoors()} puertas desbloqueadas`
      : '🔒 Modo Real: Las puertas se abren según su fecha asignada');
  });

  // Date Range Inputs (Start Date -> End Date, max 31 days)
  ['inpStartDate', 'inpEndDate'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('change', () => {
        playChristmasSfx('pick_door');
        handleDateRangeInputsChange(id);
      });
    }
  });

  // Modal Close
  document.getElementById('btnCloseModal').addEventListener('click', closeDoorModal);
  document.getElementById('doorModal').addEventListener('click', (e) => {
    if (e.target.id === 'doorModal') closeDoorModal();
  });

  // Editor Type Selector + Auto-Save on any input change
  document.getElementById('selDoorType').addEventListener('change', (e) => {
    playChristmasSfx('pick_door');
    updateFormFieldsByType(e.target.value);
    autoSaveCurrentForm();
  });

  ['inpRecipient', 'inpSender', 'inpDoorTitle', 'inpDoorBody', 'inpSpotifyUrl', 'inpVideoUrl'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => autoSaveCurrentForm());
    }
  });

  // Video File Upload Handler
  const inpVideoFile = document.getElementById('inpVideoFile');
  if (inpVideoFile) {
    inpVideoFile.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      appData.doors[selectedEditDoor].videoDataUrl = objUrl;
      const statusEl = document.getElementById('videoStatusText');
      if (statusEl) statusEl.textContent = `✓ Video cargado: ${file.name}`;
      saveAppData();
      playChristmasSfx('save');
      showToast(`🎬 Video "${file.name}" cargado en la Puerta ${selectedEditDoor}`);
    });
  }

  // Photo Upload Handler (Auto-compresses to ~45KB WebP/JPEG for fast cloud & mobile loading)
  document.getElementById('inpPhotoFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 820;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        appData.doors[selectedEditDoor].imageUrl = canvas.toDataURL('image/jpeg', 0.78);
        saveAppData();
        showToast(`📸 Foto optimizada y guardada en Puerta ${selectedEditDoor}`);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });

  // Audio File Upload Handler
  document.getElementById('inpAudioFile').addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      appData.doors[selectedEditDoor].audioUrl = reader.result;
      document.getElementById('recordStatusText').textContent = `Audio cargado: ${file.name}`;
      saveAppData();
      showToast(`🎵 Audio cargado en la Puerta ${selectedEditDoor}`);
    };
    reader.readAsDataURL(file);
  });

  // Live Microphone Voice Note Recording
  const btnRecordVoice = document.getElementById('btnRecordVoice');
  btnRecordVoice.addEventListener('click', async () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      btnRecordVoice.classList.remove('recording');
      btnRecordVoice.textContent = '🎙️ Grabar nota de voz';
      return;
    }

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast('⚠️ Tu navegador no permite grabar micrófono directo; sube un archivo de audio');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recordedChunks = [];
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) recordedChunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunks, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onload = () => {
          appData.doors[selectedEditDoor].audioUrl = reader.result;
          document.getElementById('recordStatusText').textContent = '¡Nota de voz grabada! ✔';
          saveAppData();
          showToast(`🎙️ Nota de voz guardada en Puerta ${selectedEditDoor}`);
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorder.start();
      btnRecordVoice.classList.add('recording');
      btnRecordVoice.textContent = '⏹ Detener grabación...';
      document.getElementById('recordStatusText').textContent = 'Grabando tu voz...';
    } catch (err) {
      showToast('⚠️ Permiso de micrófono denegado');
    }
  });

  // Save All Changes & Return to Calendar View
  document.getElementById('btnSaveDoor').addEventListener('click', () => {
    autoSaveCurrentForm();
    playChristmasSfx('save');
    btnViewMode.classList.add('active');
    btnEditMode.classList.remove('active');
    calendarView.classList.remove('hidden');
    editorView.classList.add('hidden');
    showToast('✨ ¡Todos los cambios fueron guardados con éxito!');
  });

  // WhatsApp Share Modal Buttons
  document.getElementById('btnShareWhatsApp').addEventListener('click', openShareModal);
  document.getElementById('btnQuickShare').addEventListener('click', openShareModal);

  const btnCloseShare = document.getElementById('btnCloseShareModal');
  if (btnCloseShare) {
    btnCloseShare.addEventListener('click', closeShareModal);
  }
  const shareModalEl = document.getElementById('shareModal');
  if (shareModalEl) {
    shareModalEl.addEventListener('click', (e) => {
      if (e.target.id === 'shareModal') closeShareModal();
    });
  }

  const btnCopyOnly = document.getElementById('btnCopyOnlyLink');
  if (btnCopyOnly) {
    btnCopyOnly.addEventListener('click', copyOnlyShareLink);
  }

  const btnSendWa = document.getElementById('btnSendCustomWa');
  if (btnSendWa) {
    btnSendWa.addEventListener('click', sendCustomWhatsAppMessage);
  }

  const btnPreviewRecipient = document.getElementById('btnPreviewRecipientLink');
  if (btnPreviewRecipient) {
    btnPreviewRecipient.addEventListener('click', () => {
      const urlInput = document.getElementById('inpGeneratedShareUrl');
      const shareUrl = (urlInput && urlInput.value && urlInput.value.startsWith('http')) ? urlInput.value : buildRecipientShareUrl();
      window.open(shareUrl, '_blank', 'noopener');
    });
  }

  // Handle dynamic hash change if user navigates to #cal=... in the same tab
  window.addEventListener('hashchange', () => {
    appData = loadAppData();
    updateCurrentDatePill();
    renderHeader();
    renderBentoGrid();
  });
});
