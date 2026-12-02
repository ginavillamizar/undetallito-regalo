// Application State
let appData = loadAppData();
let selectedEditDoor = 9;
let activeAudioCtx = null;
let isPlayingAudio = false;
let mediaRecorder = null;
let recordedChunks = [];

const OPENED_STORAGE_KEY = 'un_detallito_negocio_opened_v1';

function loadOpenedDoors() {
  try {
    const raw = localStorage.getItem(OPENED_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch (e) {}
  return [];
}

function saveOpenedDoors(openedArr) {
  try {
    localStorage.setItem(OPENED_STORAGE_KEY, JSON.stringify(openedArr));
  } catch (e) {}
}

// Decode URL-safe or standard Base64 UTF-8 JSON
function decodeSharePayload(encodedStr) {
  let b64 = encodedStr.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4 !== 0) {
    b64 += '=';
  }
  return JSON.parse(decodeURIComponent(escape(atob(b64))));
}

function isRecipientViewMode() {
  if (window.__BAKED_CALENDAR_DATA__) return true;
  if (window.location.hash && window.location.hash.startsWith('#cal=')) return true;
  const params = new URLSearchParams(window.location.search);
  return params.has('cal') || params.has('g');
}

function getEncodedCalFromLocation() {
  if (window.location.hash && window.location.hash.startsWith('#cal=')) {
    return window.location.hash.replace('#cal=', '');
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('cal') || '';
}

function loadAppData() {
  const savedOpened = loadOpenedDoors();

  // Check if this is an exported self-contained recipient calendar
  if (window.__BAKED_CALENDAR_DATA__) {
    const def = createDefaultData();
    const mergedDoors = { ...def.doors };
    const incomingDoors = window.__BAKED_CALENDAR_DATA__.doors || {};
    Object.keys(incomingDoors).forEach((k) => {
      mergedDoors[k] = { ...(def.doors[k] || {}), ...incomingDoors[k] };
    });
    return {
      ...def,
      ...window.__BAKED_CALENDAR_DATA__,
      doors: mergedDoors,
      openedDoors: savedOpened
    };
  }

  // Check URL hash (#cal=...) or query param (?cal=...) for shared recipient calendars
  const encodedCal = getEncodedCalFromLocation();
  if (encodedCal) {
    try {
      const decoded = decodeSharePayload(encodedCal);
      if (decoded && (decoded.recipient || decoded.r)) {
        const def = createDefaultData();
        const mergedDoors = { ...def.doors };
        const incomingDoors = decoded.doors || decoded.d || {};
        Object.keys(incomingDoors).forEach((k) => {
          const item = incomingDoors[k];
          mergedDoors[k] = {
            ...(def.doors[k] || {}),
            type: item.type || item.t || (def.doors[k] && def.doors[k].type) || 'letter',
            title: item.title !== undefined ? item.title : (item.ti !== undefined ? item.ti : (def.doors[k] && def.doors[k].title)),
            body: item.body !== undefined ? item.body : (item.b !== undefined ? item.b : (def.doors[k] && def.doors[k].body)),
            spotifyUrl: item.spotifyUrl || item.sp || (def.doors[k] && def.doors[k].spotifyUrl),
            videoUrl: item.videoUrl || item.vi || (def.doors[k] && def.doors[k].videoUrl)
          };
        });
        return {
          ...def,
          recipient: decoded.recipient || decoded.r || def.recipient,
          sender: decoded.sender || decoded.s || def.sender,
          occasion: decoded.occasion || decoded.oc || def.occasion,
          theme: decoded.theme || decoded.th || def.theme,
          customColors: decoded.customColors || decoded.cp || def.customColors,
          wrap: decoded.wrap || decoded.wr || def.wrap,
          startDate: decoded.startDate || decoded.st || def.startDate,
          endDate: decoded.endDate || decoded.en || def.endDate,
          doors: mergedDoors,
          openedDoors: savedOpened
        };
      }
    } catch (err) {
      console.warn('No se pudo decodificar el enlace compartido, usando datos por defecto.');
    }
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const def = createDefaultData();
      return {
        ...def,
        ...parsed,
        startDate: parsed.startDate || def.startDate,
        endDate: parsed.endDate || def.endDate,
        doors: { ...def.doors, ...(parsed.doors || {}) },
        openedDoors: savedOpened
      };
    }
  } catch (e) {
    console.warn('Error leyendo localStorage:', e);
  }
  return { ...createDefaultData(), openedDoors: savedOpened };
}

function saveAppData() {
  try {
    saveOpenedDoors(appData.openedDoors || []);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (e) {
    console.warn('No se pudo guardar en localStorage (posible imagen grande):', e);
  }
}

function isDoorUnlocked(dayNum) {
  const unlockAllCheckbox = document.getElementById('chkUnlockAll');
  if (unlockAllCheckbox && unlockAllCheckbox.checked) {
    return true;
  }
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0).getTime();
  const doorMidnight = getDoorDateObj(dayNum).getTime();
  return todayMidnight >= doorMidnight;
}

// Render Festive Hero Header
function renderHeader() {
  const totalDoors = getTotalDoors();
  const occ = getOccasionMeta();
  if (appData && appData.theme) {
    document.body.setAttribute('data-theme', appData.theme);
    if (typeof window.applyCustomThemeVars === 'function') {
      window.applyCustomThemeVars(appData.theme, appData.customColors);
    }
  }
  if (appData && appData.occasion) {
    document.body.setAttribute('data-occasion', appData.occasion);
  }
  const crestEl = document.getElementById('heroCrest');
  if (crestEl) crestEl.textContent = occ.crest;
  const eyebrowEl = document.getElementById('heroEyebrowPill');
  if (eyebrowEl) eyebrowEl.textContent = occ.eyebrow;
  const modalCrownEl = document.getElementById('modalXmasCrown');
  if (modalCrownEl) modalCrownEl.textContent = occ.crest;

  const recipientEl = document.getElementById('recipientHeading');
  if (recipientEl) recipientEl.textContent = appData.recipient;

  const editBtnEl = document.getElementById('btnEditMode');
  if (editBtnEl) {
    editBtnEl.textContent = typeof window.t === 'function'
      ? window.t('tabCustomizeN', { n: totalDoors })
      : `✏️ Personalizar (${totalDoors})`;
  }

  const senderEl = document.getElementById('senderSubheading');
  if (senderEl) {
    const rangeText = `${getDecDateLabel(1)} - ${getDecDateLabel(totalDoors)}`;
    senderEl.innerHTML = typeof window.t === 'function'
      ? window.t('senderLine', { n: totalDoors, sender: appData.sender, range: rangeText })
      : `${totalDoors} sorpresas preparadas con amor por <strong>${appData.sender}</strong> · 1 cada día (${rangeText})`;
  }

  const progressEl = document.getElementById('heroProgressPill');
  if (progressEl) {
    const openedCount = (appData.openedDoors || []).filter((d) => d <= totalDoors && isDoorUnlocked(d)).length;
    progressEl.textContent = typeof window.t === 'function'
      ? window.t('progressLine', { o: openedCount, n: totalDoors })
      : `🎁 ${openedCount} de ${totalDoors} sorpresas abiertas`;
  }

  // Catch-up banner: doors already unlocked (today or earlier) that are still unopened
  const catchupEl = document.getElementById('heroCatchupBanner');
  if (catchupEl) {
    let pending = 0;
    for (let d = 1; d <= totalDoors; d++) {
      if (isDoorUnlocked(d) && !(appData.openedDoors || []).includes(d)) pending++;
    }
    const unlockAll = document.getElementById('chkUnlockAll');
    const testMode = unlockAll && unlockAll.checked;
    if (pending > 0 && !testMode) {
      catchupEl.textContent = pending === 1
        ? '✨ ¡Tienes 1 sorpresa lista para abrir!'
        : `✨ ¡Tienes ${pending} sorpresas listas! Las de días anteriores siguen disponibles para ti.`;
      catchupEl.classList.remove('hidden');
    } else {
      catchupEl.classList.add('hidden');
    }
  }
}

// Render Dynamic Bento Doors (1 to totalDoors, up to 31)
function renderBentoGrid() {
  const grid = document.getElementById('bentoGrid');
  grid.innerHTML = '';
  const totalDoors = getTotalDoors();

  for (let day = 1; day <= totalDoors; day++) {
    const layout = getBentoLayoutForDoor(day, totalDoors);
    const doorData = appData.doors[day] || { type: 'letter', title: `Sorpresa ${day}`, body: '' };
    const isOpened = appData.openedDoors.includes(day) && isDoorUnlocked(day);

    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = `door-tile ${layout.span} ${layout.theme} ${isOpened ? 'is-opened' : ''}`;
    tile.setAttribute('data-day', day);

    const occ = getOccasionMeta();
    const icon = TYPE_ICONS[doorData.type] || '🎁';
    const CUTE_EMOJIS = occ.doorEmojis || ['🎀', '✨', '💝', '🎄', '🌟', '🎁'];
    const cuteEmoji = CUTE_EMOJIS[(day - 1) % CUTE_EMOJIS.length];
    const grandLabel = day === totalDoors ? `<span class="door-grand-label">${occ.grandLabel || 'EL GRAN DÍA'}</span>` : '';
    const openLbl = typeof window.t === 'function' ? window.t('doorOpenWord') : 'Abrir';
    const openedLbl = typeof window.t === 'function' ? window.t('doorOpenedWord') : 'Abierta';
    const statusText = isOpened ? `${icon} ${openedLbl}` : `${cuteEmoji} ${openLbl}`;

    tile.innerHTML = `
      <span class="ribbon-v"></span>
      <span class="ribbon-h"></span>
      <div class="door-inner">
        ${grandLabel}
        <span class="door-number">${day}</span>
        <span class="door-date-sub">${getDecDateLabel(day)}</span>
        <span class="door-badge">${statusText}</span>
      </div>
    `;

    tile.addEventListener('click', (ev) => handleDoorClick(day, tile, ev));
    grid.appendChild(tile);
  }
}

// Festive Christmas Particle & Gift Box Wiggle Effect
function triggerChristmasAnimation(tileEl, isOpening) {
  if (tileEl) {
    tileEl.classList.remove('wiggle-christmas');
    void tileEl.offsetWidth; // trigger reflow
    tileEl.classList.add('wiggle-christmas');
    setTimeout(() => tileEl.classList.remove('wiggle-christmas'), 700);
  }

  const rect = tileEl
    ? tileEl.getBoundingClientRect()
    : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  const occ = getOccasionMeta();
  const emojis = isOpening
    ? (occ.particles || ['🎄', '✨', '❄️', '🌟', '🎁', '💝', '🔔', '🎅'])
    : (occ.doorEmojis || ['❄️', '✨', '🎄', '🎀', '🌟', '🔔']);
  const count = isOpening ? 10 : 6;

  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.className = 'xmas-particle';
    p.textContent = emojis[i % emojis.length];
    const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.4 - 0.2);
    const dist = (isOpening ? 95 : 70) + Math.random() * 75;
    const dx = Math.round(Math.cos(angle) * dist) + 'px';
    const dy = Math.round(Math.sin(angle) * dist - 25) + 'px';
    const rot = Math.round(Math.random() * 260 - 130) + 'deg';

    p.style.left = `${originX}px`;
    p.style.top = `${originY}px`;
    p.style.setProperty('--dx', dx);
    p.style.setProperty('--dy', dy);
    p.style.setProperty('--rot', rot);

    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

// ==========================================================================
// Christmas Sound Effects Engine (Action-Specific Web Audio Synthesizer)
// ==========================================================================
let sfxEnabled = true;
let sharedSfxCtx = null;

function getSfxContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return null;
  if (!sharedSfxCtx || sharedSfxCtx.state === 'closed') {
    sharedSfxCtx = new AudioContext();
  }
  if (sharedSfxCtx.state === 'suspended') {
    sharedSfxCtx.resume().catch(() => {});
  }
  return sharedSfxCtx;
}

// Helper to play a warm Christmas bell / celesta note with shimmer overtone
function playBellTone(ctx, freq, startOffset, duration, volume = 0.11, wave = 'sine') {
  const t0 = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();
  const harmGain = ctx.createGain();

  osc.type = wave;
  osc.frequency.setValueAtTime(freq, t0);

  // Celesta / Christmas chime 3x harmonic overtone
  harmonic.type = 'sine';
  harmonic.frequency.setValueAtTime(freq * 2.99, t0);

  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

  harmGain.gain.setValueAtTime(0.0001, t0);
  harmGain.gain.exponentialRampToValueAtTime(volume * 0.28, t0 + 0.01);
  harmGain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration * 0.45);

  osc.connect(gain);
  harmonic.connect(harmGain);
  gain.connect(ctx.destination);
  harmGain.connect(ctx.destination);

  osc.start(t0);
  harmonic.start(t0);
  osc.stop(t0 + duration + 0.02);
  harmonic.stop(t0 + duration * 0.5 + 0.02);
}

// Helper to synthesize a crisp metallic Sleigh Bell ("Cascabel") jingle
function playSleighBellBurst(ctx, startOffset, duration = 0.11, volume = 0.05) {
  const t0 = ctx.currentTime + startOffset;
  const bellFreqs = [2637, 3136, 4186, 4978];
  bellFreqs.forEach((f, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f + (idx * 37), t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume / bellFreqs.length, t0 + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.01);
  });
}

function playChristmasSfx(action) {
  if (!sfxEnabled) return;
  try {
    const ctx = getSfxContext();
    if (!ctx) return;

    switch (action) {
      case 'locked':
        // Cascabeles sacudiendo el regalo + 2 notas juguetonas de caja de música ("¡Aún no!")
        playSleighBellBurst(ctx, 0.0, 0.09, 0.07);
        playSleighBellBurst(ctx, 0.11, 0.09, 0.07);
        playSleighBellBurst(ctx, 0.22, 0.12, 0.08);
        playBellTone(ctx, 659.25, 0.05, 0.22, 0.09, 'triangle'); // E5
        playBellTone(ctx, 523.25, 0.19, 0.32, 0.09, 'triangle'); // C5
        break;

      case 'open_door':
        // Melodía navideña "Jingle Bells" en celesta mágica + cascabeles
        playSleighBellBurst(ctx, 0.0, 0.14, 0.06);
        playSleighBellBurst(ctx, 0.24, 0.16, 0.06);
        [
          { f: 659.25, t: 0.00, d: 0.22 }, // E5
          { f: 659.25, t: 0.13, d: 0.22 }, // E5
          { f: 659.25, t: 0.26, d: 0.35 }, // E5
          { f: 783.99, t: 0.44, d: 0.24 }, // G5
          { f: 1046.50, t: 0.58, d: 0.55 } // C6
        ].forEach((n) => playBellTone(ctx, n.f, n.t, n.d, 0.11, 'sine'));
        break;

      case 'open_grand_door':
        // Puerta 24 (El Gran Día): Fanfarria "We Wish You a Merry Christmas" + cascabeles
        playSleighBellBurst(ctx, 0.0, 0.15, 0.08);
        playSleighBellBurst(ctx, 0.35, 0.15, 0.08);
        playSleighBellBurst(ctx, 0.70, 0.20, 0.09);
        [
          { f: 587.33, t: 0.00, d: 0.25 }, // D5
          { f: 783.99, t: 0.16, d: 0.25 }, // G5
          { f: 783.99, t: 0.32, d: 0.18 }, // G5
          { f: 880.00, t: 0.44, d: 0.18 }, // A5
          { f: 783.99, t: 0.56, d: 0.18 }, // G5
          { f: 739.99, t: 0.68, d: 0.22 }, // F#5
          { f: 659.25, t: 0.82, d: 0.48 }, // E5
          { f: 1174.66, t: 0.82, d: 0.55 } // D6 shimmer
        ].forEach((n) => playBellTone(ctx, n.f, n.t, n.d, 0.12, 'sine'));
        break;

      case 'voucher_stamp':
        // Sello "¡PROMETIDO!": Campanada dorada brillante de promesa
        playSleighBellBurst(ctx, 0.0, 0.14, 0.07);
        playBellTone(ctx, 523.25, 0.00, 0.25, 0.11, 'triangle'); // C5
        playBellTone(ctx, 783.99, 0.08, 0.30, 0.11, 'sine');     // G5
        playBellTone(ctx, 1046.50, 0.16, 0.55, 0.13, 'sine');    // C6
        playBellTone(ctx, 1318.51, 0.24, 0.60, 0.11, 'sine');    // E6
        break;

      case 'keepsake':
        // Tocar Polaroid, Entrada de Cine o Post-it en el corcho: Destello de estrella
        playBellTone(ctx, 1046.50, 0.00, 0.24, 0.08, 'sine'); // C6
        playBellTone(ctx, 1318.51, 0.08, 0.28, 0.08, 'sine'); // E6
        playBellTone(ctx, 1567.98, 0.16, 0.42, 0.09, 'sine'); // G6
        break;

      case 'tab_switch':
      case 'pick_door':
        // Tintineo suave al cambiar de pestaña o elegir puerta
        playBellTone(ctx, 880.00, 0.00, 0.18, 0.06, 'sine');  // A5
        playBellTone(ctx, 1174.66, 0.06, 0.24, 0.07, 'sine'); // D6
        break;

      case 'save':
      case 'share':
        // Arpegio navideño ascendente al guardar o compartir por WhatsApp
        playSleighBellBurst(ctx, 0.05, 0.15, 0.06);
        [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
          playBellTone(ctx, f, i * 0.08, 0.38, 0.10, 'sine');
        });
        break;

      case 'close_modal':
        // Cierre suave de caja de música
        playBellTone(ctx, 783.99, 0.00, 0.18, 0.07, 'sine'); // G5
        playBellTone(ctx, 523.25, 0.09, 0.26, 0.07, 'sine'); // C5
        break;

      default:
        playBellTone(ctx, 1046.50, 0.00, 0.2, 0.06, 'sine');
        break;
    }
  } catch (e) {}
}

function handleDoorClick(day, tileEl) {
  if (!isDoorUnlocked(day)) {
    playChristmasSfx('locked');
    triggerChristmasAnimation(tileEl, false);
    const lockMsg = typeof window.t === 'function'
      ? window.t('doorLockedToast', { d: day, date: getDecDateLabel(day) })
      : `🎄 ¡Aún es sorpresa! Podrás abrir la puerta ${day} el ${getDecDateLabel(day)} ✨`;
    showToast(lockMsg);
    return;
  }

  triggerChristmasAnimation(tileEl, true);

  if (!appData.openedDoors.includes(day)) {
    appData.openedDoors.push(day);
    saveAppData();
    renderHeader();
    renderBentoGrid();
  }

  openDoorModal(day);
}

// Web Audio Romantic Chime / Melody Player for Voice Notes & Vinyl Songs
function togglePlayRomanticAudio(type, customAudioUrl, onStateChange) {
  stopActiveAudio();

  if (customAudioUrl) {
    const audioEl = new Audio(customAudioUrl);
    activeAudioCtx = { type: 'html5', el: audioEl };
    isPlayingAudio = true;
    onStateChange(true);
    audioEl.play();
    audioEl.onended = () => {
      isPlayingAudio = false;
      onStateChange(false);
    };
    return;
  }

  // Synthesize gentle warm music box / voice note chime with Web Audio API
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  const ctx = new AudioContext();
  activeAudioCtx = { type: 'webaudio', ctx };
  isPlayingAudio = true;
  onStateChange(true);

  const notes = type === 'song'
    ? [261.63, 329.63, 392.00, 523.25, 493.88, 392.00, 329.63, 293.66, 349.23, 440.00, 392.00]
    : [392.00, 440.00, 523.25, 659.25, 587.33, 523.25];

  const step = type === 'song' ? 0.38 : 0.32;
  notes.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type === 'song' ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * step);

    gain.gain.setValueAtTime(0.001, ctx.currentTime + idx * step);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + idx * step + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + (idx + 1) * step);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(ctx.currentTime + idx * step);
    osc.stop(ctx.currentTime + (idx + 1) * step);
  });

  const totalMs = notes.length * step * 1000;
  activeAudioCtx.timer = setTimeout(() => {
    isPlayingAudio = false;
    onStateChange(false);
  }, totalMs);
}

function stopActiveAudio() {
  if (!activeAudioCtx) return;
  try {
    if (activeAudioCtx.type === 'html5' && activeAudioCtx.el) {
      activeAudioCtx.el.pause();
    } else if (activeAudioCtx.type === 'webaudio') {
      clearTimeout(activeAudioCtx.timer);
      activeAudioCtx.ctx.close();
    }
  } catch (e) {}
  activeAudioCtx = null;
  isPlayingAudio = false;
}

// Gentle Christmas Snow & Sparkle Shower + Chime when Opening a Door
function launchChristmasOpenCelebration(day) {
  const occ = getOccasionMeta();
  const symbols = occ.snowFlakes || ['❄️', '✨', '🎄', '🌟', '🔔', '❄️', '💝'];
  for (let i = 0; i < 8; i++) {
    const flake = document.createElement('span');
    flake.className = 'modal-snow-flake';
    flake.textContent = symbols[i % symbols.length];
    flake.style.left = `${8 + Math.random() * 84}vw`;
    flake.style.fontSize = `${1 + Math.random() * 0.65}rem`;
    flake.style.animationDuration = `${2.2 + Math.random() * 1.6}s`;
    flake.style.animationDelay = `${Math.random() * 0.45}s`;
    flake.style.setProperty('--sway', `${Math.round(Math.random() * 70 - 35)}px`);
    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), 4200);
  }

  // Play action-specific Christmas melody (Grand Final Day vs Regular Door)
  playChristmasSfx(day === getTotalDoors() ? 'open_grand_door' : 'open_door');
}

