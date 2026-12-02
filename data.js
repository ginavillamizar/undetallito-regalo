/* ==========================================================================
   Calendario de Adviento Digital - Lógica Completa (24 Puertas + Editor)
   ========================================================================== */

const STORAGE_KEY = 'un_detallito_negocio_data_v1';

const OCCASION_META = {
  navidad: {
    key: 'navidad',
    label: '🎄 Navidad / Adviento',
    shortLabel: '🎄 Navidad',
    crest: '🎄 ✨ 🎁 ✨ 🎄',
    eyebrow: '✨ CALENDARIO DE ADVIENTO · DICIEMBRE ✨',
    doorEmojis: ['🎀', '✨', '💝', '🎄', '🌟', '🎁'],
    particles: ['🎄', '✨', '❄️', '🌟', '🎁', '💝', '🔔', '🎅'],
    snowFlakes: ['❄️', '✨', '🎄', '🌟', '🔔', '❄️', '💝'],
    grandLabel: 'NOCHEBUENA · GRAN DÍA',
    urgencyText: '🎄 ¡Diciembre empieza ya! Créalo gratis en 5 minutos',
    defaultTheme: 'nochebuena',
    door1Title: 'Empieza nuestra cuenta atrás ♥',
    door1Body: 'He preparado pequeñas sorpresas para ti, una para cada mañana de diciembre hasta Nochebuena.\n\nCada puerta guarda un recuerdo nuestro, un vale o una nota de voz. Te quiero muchísimo.',
    finalTitle: '¡FELIZ NAVIDAD! Escapada sorpresa para los dos 🎁✈️',
    finalBody: 'El Gran Día: Haz la maleta porque nos vamos a celebrar juntos. Eres mi mejor regalo ♥',
    waIntro: '🎄✨ ¡Hola {recipient}! Te preparé un Calendario de Adviento digital muy especial...'
  },
  aniversario: {
    key: 'aniversario',
    label: '❤️ Aniversario / Pareja',
    shortLabel: '❤️ Aniversario',
    crest: '💖 ✨ 🌹 ✨ 💖',
    eyebrow: '✨ NUESTRA HISTORIA · CUENTA REGRESIVA ✨',
    doorEmojis: ['💌', '✨', '💖', '🌹', '🥂', '💝'],
    particles: ['💖', '✨', '🌹', '💌', '🥂', '💝', '🌟', '🥰'],
    snowFlakes: ['💖', '✨', '🌹', '💌', '🌟', '💝'],
    grandLabel: 'NUESTRO GRAN DÍA ♥',
    urgencyText: '❤️ Sorprende a tu pareja cada mañana · Pruébalo gratis en 5 min',
    defaultTheme: 'romance',
    door1Title: 'Empieza nuestra cuenta regresiva de amor ♥',
    door1Body: 'Preparé una sorpresa diaria para celebrar nuestra historia juntos.\n\nCada mañana podrás abrir un recuerdo nuestro, una canción o un vale especial. Te amo con todo mi corazón.',
    finalTitle: '¡FELIZ ANIVERSARIO, MI AMOR! Cena y noche sorpresa 🥂🌹',
    finalBody: 'El Gran Día: Gracias por ser mi lugar favorito en el mundo. Por mil aventuras más juntos ♥',
    waIntro: '💖✨ ¡Hola {recipient}! Te preparé una sorpresa interactiva muy especial para nosotros...'
  },
  cumpleanos: {
    key: 'cumpleanos',
    label: '🎂 Cumpleaños',
    shortLabel: '🎂 Cumpleaños',
    crest: '🎂 ✨ 🎈 ✨ 🥂',
    eyebrow: '✨ CUENTA REGRESIVA DE CUMPLEAÑOS ✨',
    doorEmojis: ['🎈', '✨', '🎂', '🎁', '🥳', '🌟'],
    particles: ['🎂', '🎉', '✨', '🎈', '🥂', '🎁', '🥳', '🌟'],
    snowFlakes: ['🎉', '✨', '🎈', '🌟', '🎂', '🥂'],
    grandLabel: '¡FELIZ CUMPLEAÑOS! 🎂',
    urgencyText: '🎂 Haz que su cumpleaños se sienta mágico durante varios días',
    defaultTheme: 'fiesta',
    door1Title: '¡Empieza la cuenta atrás para tu cumpleaños! 🎂✨',
    door1Body: 'Un solo día no alcanza para celebrar lo increíble que eres, así que tienes una sorpresa cada mañana hasta tu gran día ♥',
    finalTitle: '¡FELIZ CUMPLEAÑOS! Regalo y celebración sorpresa 🎉🥂',
    finalBody: '¡Llegó tu día! Pide un deseo gigante porque hoy celebramos tu vida por todo lo alto ♥',
    waIntro: '🎂✨ ¡Hola {recipient}! Un solo día no alcanzaba para celebrarte, así que te hice esto...'
  },
  amor: {
    key: 'amor',
    label: '💘 Amor y Amistad / Detalle',
    shortLabel: '💘 Detallito',
    crest: '💘 ✨ 💌 ✨ 💘',
    eyebrow: '✨ UN DETALLITO CADA MAÑANA ✨',
    doorEmojis: ['💘', '✨', '💌', '🎀', '💝', '🌸'],
    particles: ['💘', '✨', '💌', '🌸', '💝', '🎀', '🥰', '🌟'],
    snowFlakes: ['💘', '✨', '🌸', '💌', '💝', '🌟'],
    grandLabel: 'SORPRESA FINAL 💘',
    urgencyText: '💘 El regalo digital más viral · Créalo gratis y paga solo al enviar',
    defaultTheme: 'rubi',
    door1Title: 'Un detallito cada mañana solo para ti 💘',
    door1Body: 'Quería sacarte una sonrisa todos los días con nuestros mejores recuerdos, canciones y vales para canjear juntos ♥',
    finalTitle: '¡Sorpresa Final! Cita inolvidable para los dos 💘🥂',
    finalBody: 'Llegamos a la última puerta y tengo todo listo para verte sonreír en persona ♥',
    waIntro: '💘✨ ¡Hola {recipient}! Te preparé una sorpresa digital para sacarte una sonrisa cada día...'
  }
};

function getOccasionMeta(occKey) {
  const key = occKey || (typeof appData !== 'undefined' && appData && appData.occasion) || 'navidad';
  return OCCASION_META[key] || OCCASION_META.navidad;
}

// Helper to create romantic SVG Polaroid illustration Data URLs
function createCoupleSvgDataUrl(bg1, bg2, captionEmoji, titleText) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="450" viewBox="0 0 600 450">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="600" height="450" fill="url(#g)"/>
    <circle cx="480" cy="110" r="55" fill="rgba(255,235,170,0.4)"/>
    <path d="M0 340 Q180 280 340 340 T600 320 L600 450 L0 450 Z" fill="rgba(30,8,15,0.45)"/>
    <text x="300" y="210" font-size="88" text-anchor="middle">${captionEmoji}</text>
    <text x="300" y="285" font-family="Georgia, serif" font-size="28" fill="#fff8eb" text-anchor="middle" font-weight="bold">${titleText}</text>
  </svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

const DEC_DAY_NAMES = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const MONTH_SHORT_NAMES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DEFAULT_START_DATE = '2026-12-01';
const DEFAULT_END_DATE = '2026-12-24';

function parseLocalDateStr(ymd) {
  if (!ymd || typeof ymd !== 'string') return new Date(2026, 11, 1);
  const parts = ymd.split('-').map(Number);
  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) return new Date(2026, 11, 1);
  return new Date(parts[0], parts[1] - 1, parts[2], 0, 0, 0, 0);
}

function formatLocalDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getTotalDoors(dataRef) {
  const ref = dataRef || (typeof appData !== 'undefined' ? appData : null);
  const sStr = (ref && ref.startDate) || DEFAULT_START_DATE;
  const eStr = (ref && ref.endDate) || DEFAULT_END_DATE;
  const sDate = parseLocalDateStr(sStr);
  const eDate = parseLocalDateStr(eStr);
  const diffDays = Math.round((eDate.getTime() - sDate.getTime()) / 86400000) + 1;
  return Math.max(1, Math.min(31, isNaN(diffDays) ? 24 : diffDays));
}

function getDoorDateObj(dayNum, dataRef) {
  const ref = dataRef || (typeof appData !== 'undefined' ? appData : null);
  const sStr = (ref && ref.startDate) || DEFAULT_START_DATE;
  const sDate = parseLocalDateStr(sStr);
  sDate.setDate(sDate.getDate() + (Number(dayNum) - 1));
  return sDate;
}

function getDecDateLabel(dayNum) {
  const dObj = getDoorDateObj(dayNum);
  const dayName = DEC_DAY_NAMES[dObj.getDay()];
  const monthName = MONTH_SHORT_NAMES[dObj.getMonth()];
  return `${dayName} ${dObj.getDate()} ${monthName}`;
}

// Bento Layout config for up to 31 doors
const BENTO_LAYOUT = {
  1:  { span: 'span-1x1', theme: 'theme-red' },
  2:  { span: 'span-1x1', theme: 'theme-cream' },
  3:  { span: 'span-1x2', theme: 'theme-wine' },
  4:  { span: 'span-2x1', theme: 'theme-green' },
  5:  { span: 'span-1x1', theme: 'theme-blush' },
  6:  { span: 'span-1x1', theme: 'theme-red' },
  7:  { span: 'span-1x1', theme: 'theme-cream' },
  8:  { span: 'span-1x1', theme: 'theme-wine' },
  9:  { span: 'span-2x1', theme: 'theme-red' },
  10: { span: 'span-1x1', theme: 'theme-green' },
  11: { span: 'span-1x1', theme: 'theme-blush' },
  12: { span: 'span-1x2', theme: 'theme-cream' },
  13: { span: 'span-1x1', theme: 'theme-red' },
  14: { span: 'span-1x1', theme: 'theme-wine' },
  15: { span: 'span-2x1', theme: 'theme-wine' },
  16: { span: 'span-1x1', theme: 'theme-blush' },
  17: { span: 'span-1x1', theme: 'theme-green' },
  18: { span: 'span-1x1', theme: 'theme-cream' },
  19: { span: 'span-1x1', theme: 'theme-red' },
  20: { span: 'span-1x1', theme: 'theme-wine' },
  21: { span: 'span-2x1', theme: 'theme-cream' },
  22: { span: 'span-1x1', theme: 'theme-green' },
  23: { span: 'span-1x1', theme: 'theme-blush' },
  24: { span: 'span-1x1', theme: 'theme-red' },
  25: { span: 'span-2x1', theme: 'theme-green' },
  26: { span: 'span-1x1', theme: 'theme-cream' },
  27: { span: 'span-1x1', theme: 'theme-wine' },
  28: { span: 'span-1x2', theme: 'theme-blush' },
  29: { span: 'span-1x1', theme: 'theme-red' },
  30: { span: 'span-1x1', theme: 'theme-green' },
  31: { span: 'span-2x2', theme: 'theme-grand' }
};

function getBentoLayoutForDoor(dayNum, totalDoors) {
  if (dayNum === totalDoors) {
    return { span: 'span-2x2', theme: 'theme-grand' };
  }
  return BENTO_LAYOUT[dayNum] || { span: 'span-1x1', theme: 'theme-red' };
}

const TYPE_ICONS = {
  voice: '🎙️',
  song: '🎵',
  voucher: '🎟️',
  photo: '📸',
  video: '🎬',
  letter: '💌'
};

// Parse any Spotify Track / Album / Playlist URL into an official Spotify Embed URL
function extractSpotifyEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  // Match spotify:track:ID
  const uriMatch = trimmed.match(/spotify:(track|album|playlist|episode):([a-zA-Z0-9]+)/i);
  if (uriMatch) {
    return `https://open.spotify.com/embed/${uriMatch[1].toLowerCase()}/${uriMatch[2]}?utm_source=generator&theme=0`;
  }

  // Match https://open.spotify.com/(intl-xx/)?(embed/)?(track|album|playlist|episode)/ID
  const webMatch = trimmed.match(/open\.spotify\.com\/(?:intl-[a-zA-Z-]+\/)?(?:embed\/)?(track|album|playlist|episode)\/([a-zA-Z0-9]+)/i);
  if (webMatch) {
    return `https://open.spotify.com/embed/${webMatch[1].toLowerCase()}/${webMatch[2]}?utm_source=generator&theme=0`;
  }

  return null;
}

// Parse YouTube URL into embed if user pasted a YouTube link for video
function extractYouTubeEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  const ytMatch = trimmed.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (ytMatch) {
    return `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`;
  }
  return null;
}

// High-resolution Canvas Voucher Image Generator & Downloader
function downloadVoucherAsImage(day, door) {
  playChristmasSfx('voucher_stamp');
  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1280;
  const ctx = canvas.getContext('2d');

  // 1. Deep Wine Festive Background
  const bgGrad = ctx.createRadialGradient(540, 220, 80, 540, 640, 820);
  bgGrad.addColorStop(0, '#5a1627');
  bgGrad.addColorStop(0.55, '#360b16');
  bgGrad.addColorStop(1, '#1d050b');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Decorative Golden Frame
  ctx.strokeStyle = 'rgba(236, 194, 92, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, canvas.width - 84, canvas.height - 84);

  // Top Header Text
  ctx.fillStyle = '#ffe79a';
  ctx.textAlign = 'center';
  ctx.font = 'bold 28px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`🎄 CALENDARIO DE ADVIENTO · PUERTA ${day} (${getDecDateLabel(day).toUpperCase()}) ✨`, 540, 125);

  // 2. Cream Ticket Card Body
  const cardX = 95;
  const cardY = 175;
  const cardW = 890;
  const cardH = 880;
  const radius = 36;

  ctx.save();
  ctx.fillStyle = '#fcf5e8';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 18;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, radius);
  ctx.fill();
  ctx.restore();

  // Perforated Ticket Notches on Left & Right
  ctx.fillStyle = '#360b16';
  ctx.beginPath();
  ctx.arc(cardX, cardY + cardH / 2, 34, 0, Math.PI * 2);
  ctx.arc(cardX + cardW, cardY + cardH / 2, 34, 0, Math.PI * 2);
  ctx.fill();

  // Dashed Red Inner Border
  ctx.save();
  ctx.strokeStyle = '#b71c2b';
  ctx.lineWidth = 5;
  ctx.setLineDash([18, 14]);
  ctx.beginPath();
  ctx.roundRect(cardX + 34, cardY + 34, cardW - 68, cardH - 68, 22);
  ctx.stroke();
  ctx.restore();

  // Ticket Icon & VALE POR Eyebrow
  ctx.textAlign = 'center';
  ctx.font = '78px sans-serif';
  ctx.fillText('🎟️', 540, cardY + 145);

  ctx.fillStyle = '#b71c2b';
  ctx.font = '800 32px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('V A L E   E S P E C I A L   P O R', 540, cardY + 215);

  // Wrapped Title
  ctx.fillStyle = '#2b0d13';
  ctx.font = 'bold 56px Georgia, serif';
  const titleLines = wrapCanvasText(ctx, `«${door.title}»`, 720);
  let currentY = cardY + 315;
  titleLines.forEach((line) => {
    ctx.fillText(line, 540, currentY);
    currentY += 68;
  });

  // Divider Line
  ctx.strokeStyle = 'rgba(183, 28, 43, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(260, currentY + 10);
  ctx.lineTo(820, currentY + 10);
  ctx.stroke();

  // Body / Details Text
  currentY += 65;
  ctx.fillStyle = '#5f4248';
  ctx.font = '500 34px "Plus Jakarta Sans", sans-serif';
  const noteText = door.body || `Válido para ${appData.recipient} cuando tú quieras.`;
  const bodyLines = wrapCanvasText(ctx, noteText, 700);
  bodyLines.forEach((line) => {
    ctx.fillText(line, 540, currentY);
    currentY += 48;
  });

  // Recipient & Sender Footer inside Ticket
  ctx.fillStyle = '#3c171f';
  ctx.font = 'bold 32px Georgia, serif';
  ctx.fillText(`Para: ${appData.recipient}   ♥   De parte de: ${appData.sender}`, 540, cardY + cardH - 190);

  // Green Rotated "¡PROMETIDO!" Stamp
  ctx.save();
  ctx.translate(540, cardY + cardH - 100);
  ctx.rotate(-0.09);
  ctx.strokeStyle = '#1f7a4c';
  ctx.lineWidth = 7;
  ctx.fillStyle = 'rgba(31, 122, 76, 0.1)';
  ctx.beginPath();
  ctx.roundRect(-185, -42, 370, 84, 16);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#1f7a4c';
  ctx.font = '900 38px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('¡ P R O M E T I D O !', 0, 14);
  ctx.restore();

  // Bottom Watermark
  ctx.fillStyle = 'rgba(255, 231, 154, 0.78)';
  ctx.font = '600 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText('Guarda esta imagen y envíala por WhatsApp para canjear tu vale ♥', 540, 1145);

  // Trigger PNG Download
  const dataUrl = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.download = `vale-puerta-${day}-${(appData.recipient || 'regalo').toLowerCase()}.png`;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  link.remove();

  showToast(`📥 ¡Imagen del Vale (Puerta ${day}) descargada!`);
}

function wrapCanvasText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let current = '';
  words.forEach((w) => {
    const test = current ? `${current} ${w}` : w;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);
  return lines.slice(0, 4);
}

// Default 24 doors pre-loaded with the exact Reel content + romantic surprises
function createDefaultData() {
  return {
    recipient: 'Valentina',
    sender: 'Sebastián',
    occasion: 'navidad',
    theme: 'nochebuena',
    customColors: ['#2b0918', '#c92a5a', '#f5c451'],
    wrap: 'sobre',
    orderId: '',
    paidCode: '',
    cloudSlug: '',
    editToken: '',
    startDate: DEFAULT_START_DATE,
    endDate: DEFAULT_END_DATE,
    stickyText: 'te quiero ♥',
    ticketTitle: 'CINE · FILA 7',
    ticketSub: '2 entradas · 21:30',
    headerPhoto: createCoupleSvgDataUrl('#c94b4b', '#4b134f', '🌅💑', 'Atardecer juntos'),
    openedDoors: [],
    doors: {
      1: {
        type: 'letter',
        title: 'Empieza la cuenta atrás ♥',
        body: 'He preparado 24 pequeñas sorpresas para ti, una para cada mañana de diciembre hasta Nochebuena.\n\nCada puerta guarda un recuerdo nuestro, un vale o una nota de voz. Te quiero muchísimo.'
      },
      2: {
        type: 'voucher',
        title: 'Desayuno en la cama el domingo ♥',
        body: 'Con café recién hecho, croissants calientes y prohibido madrugar.'
      },
      3: {
        type: 'photo',
        title: 'Nuestra primera escapada juntos ✨',
        body: 'Ese fin de semana supe que quería viajar contigo a todas partes.',
        imageUrl: createCoupleSvgDataUrl('#d38312', '#a83279', '✈️🌍', 'Nuestra primera escapada')
      },
      4: {
        type: 'photo',
        title: 'Aquel atardecer inolvidable 🌅',
        body: 'Perdimos la noción del tiempo hablando durante horas.',
        imageUrl: createCoupleSvgDataUrl('#ff6e7f', '#552586', '🌅✨', 'Nuestro rincón favorito')
      },
      5: {
        type: 'voucher',
        title: 'Masaje de espalda de 30 minutos',
        body: 'Canjeable después de un día largo sin derecho a quejas.'
      },
      6: {
        type: 'letter',
        title: '3 cosas que me encantan de ti',
        body: '1. Cómo te ríes cuando intentas contar un chiste y no puedes terminar.\n2. Tu abrazo cuando llegamos a casa.\n3. La paz que me das todos los días.'
      },
      7: {
        type: 'song',
        title: 'Canción de carretera',
        body: 'La que siempre cantamos a gritos en el coche 🚗🎶',
        spotifyUrl: 'https://open.spotify.com/track/1dGr1c8CrMLDpV6mPbImSI'
      },
      8: {
        type: 'voucher',
        title: 'Tú eliges la peli esta noche 🍿',
        body: 'Incluye palomitas, manta y cero protestas por mi parte.'
      },
      9: {
        type: 'voice',
        title: '«¡Buenos días, dormilona! ☀️»',
        body: '0:07 · Que tengas el día más bonito del mundo, nos vemos esta noche.'
      },
      10: {
        type: 'photo',
        title: 'Cuando no podíamos parar de reír 📸',
        body: 'Mi foto favorita de tu sonrisa.',
        imageUrl: createCoupleSvgDataUrl('#833ab4', '#fd1d1d', '🥰📸', 'Tu sonrisa favorita')
      },
      11: {
        type: 'voucher',
        title: 'Tarde de café y postre favorito ☕🍰',
        body: 'Invito yo en tu cafetería preferida.'
      },
      12: {
        type: 'video',
        title: 'Nuestro video favorito juntos 🎬♥',
        body: 'Un pedacito en movimiento de todo lo que hemos vivido este año.'
      },
      13: {
        type: 'voice',
        title: '«Solo pasaba a recordarte que te quiero ♥»',
        body: '0:09 · Escúchalo cuando tengas un momento de estrés hoy.'
      },
      14: {
        type: 'photo',
        title: 'La primera entrada de cine 🎟️',
        body: 'Fila 7, 21:30. Ni me acuerdo de la película, solo de que me diste la mano.',
        imageUrl: createCoupleSvgDataUrl('#b21f1f', '#1a2a6c', '🎬🍿', 'Cine · Fila 7')
      },
      15: {
        type: 'song',
        title: 'Nuestra canción',
        body: 'La primera canción que bailamos juntos ♥',
        spotifyUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v'
      },
      16: {
        type: 'voucher',
        title: 'Pase libre de cocinar hoy 👨‍🍳',
        body: 'Hoy cocino yo tu plato favorito de principio a fin.'
      },
      17: {
        type: 'letter',
        title: 'Un recuerdo que guardo siempre',
        body: 'La primera vez que nos vimos y me puse nervioso intentando disimular. Menos mal que dijiste que sí a aquel café.'
      },
      18: {
        type: 'photo',
        title: 'Noche de verano bajo las estrellas ✨',
        body: 'Brindando por todo lo que nos queda por vivir.',
        imageUrl: createCoupleSvgDataUrl('#2c3e50', '#fd746c', '🥂🌙', 'Bajo las estrellas')
      },
      19: {
        type: 'voice',
        title: '«Quedan 5 días para Nochebuena... 🎄»',
        body: '0:08 · Tengo muchas ganas de nuestras vacaciones juntos.'
      },
      20: {
        type: 'voucher',
        title: 'Helado o chocolate caliente a medianoche 🍫',
        body: 'Válido a cualquier hora, sin importar el frío que haga.'
      },
      21: {
        type: 'voucher',
        title: 'Una cena donde tú elijas ♥',
        body: 'Ponte guapa, reserva mesa en tu sitio soñado que invito yo.'
      },
      22: {
        type: 'song',
        title: 'Canción de Navidad juntos',
        body: 'Para ir poniendo la casa en modo Nochebuena ✨',
        spotifyUrl: 'https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn'
      },
      23: {
        type: 'letter',
        title: 'La noche antes de Nochebuena',
        body: 'Mañana se abre la puerta 24. Gracias por hacer que este año haya sido el más especial de mi vida.'
      },
      24: {
        type: 'voucher',
        title: '¡FELIZ NAVIDAD! Escapada sorpresa para los dos 🎁✈️',
        body: 'El Gran Día: Haz la maleta porque nos vamos de viaje juntos. Te quiero con todo mi corazón ♥'
      },
      25: {
        type: 'letter',
        title: 'Día de Navidad juntos 🎄♥',
        body: 'El mejor regalo de hoy es despertarme a tu lado.'
      },
      26: {
        type: 'voucher',
        title: 'Tarde de sofá, manta y maratón de pelis 🍿',
        body: 'Sin horarios y con tu comida favorita a domicilio.'
      },
      27: {
        type: 'photo',
        title: 'Uno de mis momentos favoritos del año ✨',
        body: 'Por mil aventuras más así contigo.',
        imageUrl: createCoupleSvgDataUrl('#4b134f', '#c94b4b', '🥂✨', 'Momentos inolvidables')
      },
      28: {
        type: 'voice',
        title: '«Gracias por cada risa de este año ☀️»',
        body: '0:08 · Eres mi persona favorita en el mundo.'
      },
      29: {
        type: 'voucher',
        title: 'Cita sorpresa planeada 100% por mí 🌹',
        body: 'Tú solo elige qué ponerte, yo me encargo del resto.'
      },
      30: {
        type: 'song',
        title: 'La canción para despedir el año 🎶',
        body: 'Para bailarla juntos antes de que termine el año ♥',
        spotifyUrl: 'https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v'
      },
      31: {
        type: 'voucher',
        title: '¡GRAN FINAL! Brindis y deseo de Año Nuevo para los dos 🥂🎆',
        body: 'El Gran Día: Por un nuevo año lleno de viajes, abrazos y sueños cumplidos juntos ♥'
      }
    }
  };
}

