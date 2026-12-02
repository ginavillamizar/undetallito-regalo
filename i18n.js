/* ==========================================================================
   Full App & Modals Multi-Language Engine (es, en, pt, fr, de, zh, hi, ar)
   ========================================================================== */

const LANG_STORAGE_KEY = 'un_detallito_lang_v3';
const LANG_ORDER = ['es', 'en', 'pt', 'fr', 'de', 'zh', 'hi', 'ar'];

// Compact tuple format: [es, en, pt, fr, de, zh, hi, ar]
const TUPLE_DICT = {
  urgency: [
    '✨ De 1 a 31 fechas de sorpresas · Créalo gratis en 5 min',
    '✨ 1 to 31 surprise dates · Create for free in 5 min',
    '✨ De 1 a 31 datas surpresa · Crie grátis em 5 min',
    '✨ 1 à 31 dates surprises · Créez gratuitement en 5 min',
    '✨ 1 bis 31 Überraschungstage · Kostenlos in 5 Min erstellen',
    '✨ 1 到 31 个惊喜日期 · 5 分钟免费创建',
    '✨ 1 से 31 सरप्राइज डेट्स · 5 मिनट में फ्री बनाएं',
    '✨ من 1 إلى 31 موعدًا مفاجئًا · أنشئه مجانًا في 5 دقائق'
  ],
  occNavidad: ['🎄 Navidad', '🎄 Christmas', '🎄 Natal', '🎄 Noël', '🎄 Weihnachten', '🎄 圣诞节', '🎄 क्रिसमस', '🎄 عيد الميلاد'],
  occAniv: ['❤️ Aniversario', '❤️ Anniversary', '❤️ Namoro', '❤️ Anniversaire', '❤️ Jahrestag', '❤️ 纪念日', '❤️ सालगिरह', '❤️ ذكرى سنوية'],
  occCumple: ['🎂 Cumpleaños', '🎂 Birthday', '🎂 Aniversário', '🎂 Fête', '🎂 Geburtstag', '🎂 生日', '🎂 जन्मदिन', '🎂 عيد ميلاد'],
  occAmor: ['💘 Detallito', '💘 Love Gift', '💘 Surpresa', '💘 Amour', '💘 Liebesgeschenk', '💘 爱的礼物', '💘 प्यार का तोहफा', '💘 هدية حب'],
  heroH1: [
    'Un regalo digital que <em>nunca va a olvidar</em>',
    'A digital gift they will <em>never forget</em>',
    'Um presente digital <em>inesquecível</em>',
    'Un cadeau numérique <em>inoubliable</em>',
    'Ein digitales Geschenk, das man <em>nie vergisst</em>',
    '一份<em>永生难忘</em>的数字礼物',
    'एक ऐसा डिजिटल तोहफा जो <em>हमेशा याद रहेगा</em>',
    'هدية رقمية <em>لا تُنسى أبدًا</em>'
  ],
  heroSub: [
    'Personaliza <strong>de 1 a 31 puertas</strong> con tus fotos, audios, canciones de Spotify, cartas y vales. Se abre 1 puerta cada día en su celular.',
    'Customize <strong>1 to 31 doors</strong> with your photos, voice notes, Spotify songs, letters & vouchers. One door unlocks each morning.',
    'Personalize <strong>1 a 31 portas</strong> com suas fotos, áudios, Spotify, cartas e vales. Uma porta abre por dia no celular.',
    'Personnalisez <strong>1 à 31 portes</strong> avec vos photos, vocaux, Spotify, lettres et bons. Une porte s’ouvre chaque matin.',
    'Gestalte <strong>1 bis 31 Türchen</strong> mit Fotos, Sprachnotizen, Spotify, Briefen & Gutscheinen. Jeden Tag öffnet sich ein Türchen.',
    '自定义 <strong>1 到 31 扇门</strong>，放入照片、语音、Spotify 歌曲、信件和礼券。每天解锁一扇门。',
    'अपनी फोटो, ऑडियो, Spotify गानों, चिट्ठियों और वाउचर के साथ <strong>1 से 31 दरवाजे</strong> सजाएं।',
    'خصّص <strong>من 1 إلى 31 بابًا</strong> بصورك، رسائلك الصوتية، أغاني Spotify والقسائم. يفتح باب كل يوم.'
  ],
  launchBadge: ['🔥 OFERTA LANZAMIENTO · 60% OFF', '🔥 LAUNCH OFFER · 55% OFF', '🔥 OFERTA DE LANÇAMENTO · 55% OFF', '🔥 OFFRE DE LANCEMENT · -55%', '🔥 STARTSANGEBOT · 55% RABATT', '🔥 首发特惠 · 立省 55%', '🔥 लॉन्च ऑफर · 55% छूट', '🔥 عرض الإطلاق · خصم 55%'],
  priceNoteCop: [
    'Pago único · Nequi o Llave Bre-B (cualquier banco) · Hasta 31 fechas',
    'One-time payment · Nequi / Bre-B Key (Colombia) · Up to 31 dates',
    'Pagamento único · Nequi / Chave Bre-B · Até 31 datas',
    'Paiement unique · Nequi / Clé Bre-B · Jusqu’à 31 dates',
    'Einmalzahlung · Nequi / Bre-B · Bis zu 31 Tage',
    '一次性付款 · Nequi / Bre-B · 最多 31 个日期',
    'एक बार भुगतान · Nequi / Bre-B · 31 तारीखों तक',
    'دفعة واحدة · Nequi / Bre-B · حتى 31 تاريخًا'
  ],
  priceNoteUsd: [
    'Pago único por PayPal · Hasta 31 fechas',
    'One-time payment via PayPal · Up to 31 dates',
    'Pagamento único via PayPal · Até 31 datas',
    'Paiement unique via PayPal · Jusqu’à 31 dates',
    'Einmalzahlung per PayPal · Bis zu 31 Tage',
    'PayPal 一次性付款 · 最多 31 个日期',
    'PayPal द्वारा एक बार भुगतान · 31 तारीखों तक',
    'دفعة واحدة عبر PayPal · حتى 31 تاريخًا'
  ],
  ctaCreate: ['🎁 Crear calendario gratis', '🎁 Create calendar for free', '🎁 Criar calendário grátis', '🎁 Créer gratuitement', '🎁 Kostenlos erstellen', '🎁 免费创建日历', '🎁 फ्री में कैलेंडर बनाएं', '🎁 أنشئ التقويم مجانًا'],
  microcopy: ['Pruébalo gratis · Solo pagas al final si decides enviarlo', 'Try for free · Pay only at the end when ready to send', 'Teste grátis · Pague só no final se decidir enviar', 'Essai gratuit · Payez uniquement à la fin pour l’envoyer', 'Kostenlos testen · Erst am Ende beim Senden bezahlen', '免费试用 · 决定发送时再付款', 'फ्री में बनाएं · केवल भेजते समय भुगतान करें', 'جرّبه مجانًا · ادفع فقط عند الإرسال'],
  draftFor: ['Último:', 'Latest:', 'Último:', 'Dernier :', 'Zuletzt:', '最近：', 'नवीनतम:', 'الأخير:'],
  draftContinue: ['Continuar →', 'Continue →', 'Continuar →', 'Continuer →', 'Weiter →', '继续 →', 'जारी रखें →', 'متابعة ←'],
  myCalsBtn: ['📚 Mis calendarios', '📚 My calendars', '📚 Meus calendários', '📚 Mes calendriers', '📚 Meine Kalender', '📚 我的日历', '📚 मेरे कैलेंडर', '📚 تقاويمي'],
  myCalsTitle: ['📚 Mis calendarios creados', '📚 My Created Calendars', '📚 Meus Calendários Criados', '📚 Mes Calendriers Créés', '📚 Meine erstellten Kalender', '📚 我创建的日历', '📚 मेरे बनाए गए कैलेंडर', '📚 التقاويم التي أنشأتها'],
  myCalsSub: ['Crea, edita o comparte varios calendarios independientes desde aquí.', 'Create, edit, or share multiple independent calendars right here.', 'Crie, edite ou compartilhe vários calendários independentes por aqui.', 'Créez, modifiez ou partagez plusieurs calendriers indépendants ici.', 'Erstelle, bearbeite oder teile hier mehrere unabhängige Kalender.', '在此创建、编辑或分享多个独立的专属日历。', 'यहाँ से कई अलग-अलग कैलेंडर बनाएं, एडिट करें या शेयर करें।', 'أنشئ أو عدّل أو شارك عدة تقاويم مستقلة من هنا.'],
  myCalsUnusedLbl: ['🎟️ Códigos disponibles (Pack x2):', '🎟️ Available 2-Pack Codes:', '🎟️ Códigos disponíveis (Pack x2):', '🎟️ Codes disponibles (Pack x2) :', '🎟️ Verfügbare Codes (2er-Paket):', '🎟️ 可用激活码（双份装）：', '🎟️ उपलब्ध कोड (पैक x2):', '🎟️ الرموز المتاحة (باقة 2):'],
  myCalsNewBtn: ['➕ Crear otro calendario nuevo', '➕ Create another calendar', '➕ Criar outro calendário novo', '➕ Créer un autre calendrier', '➕ Weiteren Kalender erstellen', '➕ 创建另一个新日历', '➕ एक और नया कैलेंडर बनाएं', '➕ إنشاء تقويم جديد آخر'],
  myCalsOpen: ['✏️ Abrir', '✏️ Open', '✏️ Abrir', '✏️ Ouvrir', '✏️ Öffnen', '✏️ 打开', '✏️ खोलें', '✏️ فتح'],
  myCalsDraftTag: ['📝 Borrador', '📝 Draft', '📝 Rascunho', '📝 Brouillon', '📝 Entwurf', '📝 草稿', '📝 ड्राफ्ट', '📝 مسودة'],
  pwSavedCodeTag: ['💝 ¡TIENES UN CÓDIGO DISPONIBLE DE TU PACK X2!', '💝 YOU HAVE AN AVAILABLE CODE FROM YOUR 2-PACK!', '💝 VOCÊ TEM UM CÓDIGO DISPONÍVEL DO SEU PACK X2!', '💝 VOUS AVEZ UN CODE DISPONIBLE DE VOTRE PACK X2 !', '💝 DU HAST EINEN VERFÜGBAREN CODE AUS DEINEM 2ER-PAKET!', '💝 您有 1 个来自双份装的可用激活码！', '💝 आपके पास पैक x2 का 1 उपलब्ध कोड है!', '💝 لديك رمز متاح من باقة التقويمين!'],
  pwUseSavedCodeBtn: ['🔓 Activar este calendario gratis con mi código', '🔓 Activate this calendar free with my code', '🔓 Ativar este calendário grátis com meu código', '🔓 Activer gratuitement avec mon code', '🔓 Diesen Kalender kostenlos mit meinem Code aktivieren', '🔓 使用我的激活码免费激活此日历', '🔓 मेरे कोड से इसे मुफ्त एक्टिवेट करें', '🔓 تفعيل هذا التقويم مجانًا برمزي'],
  sharePack2Left: ['💝 ¡Tienes un código libre guardado de tu Pack x2!', '💝 You have 1 unused code saved from your 2-Pack!', '💝 Você tem 1 código livre salvo do seu Pack x2!', '💝 Il vous reste 1 code libre de votre Pack x2 !', '💝 Du hast noch 1 freien Code aus deinem 2er-Paket!', '💝 您的双份装还剩 1 个未使用的激活码！', '💝 आपके पैक x2 का 1 कोड अभी बाकी है!', '💝 لديك رمز إضافي متبقٍ من باقة التقويمين!'],
  shareCreateSecondBtn: ['➕ Crear mi 2do calendario independiente ahora', '➕ Create my 2nd independent calendar now', '➕ Criar meu 2º calendário independente agora', '➕ Créer mon 2e calendrier indépendant', '➕ Jetzt meinen 2. Kalender erstellen', '➕ 立即创建我的第 2 个独立日历', '➕ अभी मेरा दूसरा कैलेंडर बनाएं', '➕ إنشاء تقويمي الثاني المستقل الآن'],

  // Demo section
  demoEyebrow: ['👆 Toca una puerta para probarlo en vivo', '👆 Tap any door to try it live', '👆 Toque em uma porta para testar ao vivo', '👆 Touchez une porte pour tester en direct', '👆 Tippe auf ein Türchen zum Live-Testen', '👆 点击任意门实时体验', '👆 लाइव देखने के लिए किसी दरवाजे पर टैप करें', '👆 اضغط على أي باب للتجربة المباشرة'],
  demoForName: ['Para Valentina ♥', 'For Valentina ♥', 'Para Valentina ♥', 'Pour Valentina ♥', 'Für Valentina ♥', '致 Valentina ♥', 'Valentina के लिए ♥', 'إلى Valentina ♥'],
  demoSub: ['Ejemplo interactivo · Toca para abrir sorpresas y envoltorios 3D:', 'Interactive preview · Tap to open surprises & 3D gift wraps:', 'Exemplo interativo · Toque para abrir surpresas e embrulhos 3D:', 'Aperçu interactif · Touchez pour ouvrir surprises et emballages 3D :', 'Interaktive Vorschau · Tippe für Überraschungen & 3D-Verpackung:', '互动演示 · 点击打开惊喜与 3D 礼盒包装：', 'इंटरैक्टिव डेमो · सरप्राइज और 3D रैप खोलने के लिए टैप करें:', 'عرض تفاعلي · اضغط لفتح المفاجآت والتغليف ثلاثي الأبعاد:'],
  demoDoor1: ['💌 Carta', '💌 Letter', '💌 Carta', '💌 Lettre', '💌 Brief', '💌 信件', '💌 पत्र', '💌 رسالة'],
  demoDoor9: ['🎵 Spotify', '🎵 Spotify', '🎵 Spotify', '🎵 Spotify', '🎵 Spotify', '🎵 Spotify', '🎵 Spotify', '🎵 Spotify'],
  demoDoor14: ['🎟️ Vale', '🎟️ Voucher', '🎟️ Vale', '🎟️ Bon', '🎟️ Gutschein', '🎟️ 礼券', '🎟️ वाउचर', '🎟️ قسيمة'],
  demoDoor24: ['✨ Gran Día', '✨ Big Day', '✨ Grande Dia', '✨ Grand Jour', '✨ Großer Tag', '✨ 重要日子', '✨ बड़ा दिन', '✨ اليوم الكبير'],
  demoWrapSobre: ['💌 Abrir Sobre', '💌 Open Envelope', '💌 Abrir Envelope', '💌 Ouvrir Enveloppe', '💌 Umschlag öffnen', '💌 打开信封', '💌 लिफाफा खोलें', '💌 فتح الظرف'],
  demoWrapCaja: ['🎁 Abrir Caja', '🎁 Open Box', '🎁 Abrir Caixa', '🎁 Ouvrir Boîte', '🎁 Geschenkbox öffnen', '🎁 打开礼盒', '🎁 बॉक्स खोलें', '🎁 فتح الصندوق'],
  demoWrapPuerta: ['🚪 Abrir Puerta', '🚪 Open Door', '🚪 Abrir Porta', '🚪 Ouvrir Porte', '🚪 Magische Tür', '🚪 打开魔法门', '🚪 दरवाजा खोलें', '🚪 فتح الباب'],

  // Demo modal content
  demo1T: ['Empieza tu sorpresa diaria ♥', 'Your daily surprise begins ♥', 'Começa sua surpresa diária ♥', 'Ta surprise quotidienne commence ♥', 'Deine tägliche Überraschung beginnt ♥', '开启你的每日惊喜 ♥', 'आपका रोज़ का सरप्राइज शुरू ♥', 'تبدأ مفاجأتك اليومية ♥'],
  demo1B: ['Preparé este calendario digital solo para ti. Cada mañana podrás abrir un recuerdo nuestro, una canción o un vale especial.', 'I made this digital calendar just for you. Every morning you can unlock a memory, a song, or a special love voucher.', 'Preparei este calendário digital só para você. Toda manhã você poderá abrir uma lembrança, música ou vale especial.', 'J’ai préparé ce calendrier numérique juste pour toi. Chaque matin, découvre un souvenir, une chanson ou un bon spécial.', 'Ich habe diesen digitalen Kalender nur für dich gemacht. Jeden Morgen wartet eine Erinnerung, ein Song oder ein Gutschein.', '我为你准备了这份专属数字日历。每天早晨你都能打开一段回忆、一首歌或一张专属礼券。', 'मैंने यह डिजिटल कैलेंडर सिर्फ आपके लिए बनाया है। हर सुबह एक खास याद, गाना या वाउचर खोलें।', 'أعددت هذا التقويم الرقمي خصيصًا لك. كل صباح يمكنك فتح ذكرى أو أغنية أو قسيمة خاصة.'],
  demo9T: ['Nuestra canción favorita 🎶', 'Our favorite song 🎶', 'Nossa música favorita 🎶', 'Notre chanson préférée 🎶', 'Unser Lieblingssong 🎶', '我们最爱的歌 🎶', 'हमारा पसंदीदा गाना 🎶', 'أغنيتنا المفضلة 🎶'],
  demo9B: ['Dale play mientras lees esto: cada vez que suena me acuerdo de ti ♥', 'Press play while reading this: every time it plays, I think of you ♥', 'Dê play enquanto lê: toda vez que toca eu lembro de você ♥', 'Appuie sur lecture : chaque fois qu’elle passe, je pense à toi ♥', 'Drück auf Play: Jedes Mal, wenn dieses Lied läuft, denke ich an dich ♥', '边听边读吧：每次听到这首歌我都会想起你 ♥', 'इसे सुनते हुए पढ़ें: हर बार यह गाना मुझे आपकी याद दिलाता है ♥', 'شغّل الأغنية أثناء القراءة: كلما سمعتها أتذكرك ♥'],
  demo14T: ['Cena o plan favorito invitado 100% por mí 🍕🥂', 'Your favorite dinner date — 100% my treat 🍕🥂', 'Jantar especial 100% por minha conta 🍕🥂', 'Ton dîner préféré 100% offert par moi 🍕🥂', 'Dein Lieblingsessen – geht zu 100% auf mich 🍕🥂', '请你吃最爱的晚餐（全包！）🍕🥂', 'आपकी पसंदीदा डिनर डेट — मेरी तरफ से 🍕🥂', 'عشاؤك المفضل على حسابي بالكامل 🍕🥂'],
  demo14B: ['Válido cualquier día sin excusas ♥', 'Valid any day you choose, no excuses ♥', 'Válido em qualquer dia que você escolher ♥', 'Valable le jour de ton choix, sans excuse ♥', 'Jederzeit einlösbar, ohne Ausreden ♥', '随时有效，绝不推辞 ♥', 'किसी भी दिन मान्य ♥', 'صالح في أي يوم تختاره ♥'],
  demo24T: ['El Gran Día · Escapada juntos ✨🥂', 'The Big Day · Surprise Getaway ✨🥂', 'O Grande Dia · Viagem Surpresa ✨🥂', 'Le Grand Jour · Escapade Surprise ✨🥂', 'Der Große Tag · Überraschungstrip ✨🥂', '惊喜大日子 · 双人浪漫之旅 ✨🥂', 'बड़ा दिन · सरप्राइज ट्रिप ✨🥂', 'اليوم الكبير · رحلة مفاجئة معًا ✨🥂'],
  demo24B: ['Haz una maleta pequeña porque el plan corre por mi cuenta ♥', 'Pack a small bag because everything is planned for us ♥', 'Faça uma mala pequena porque o plano é todo meu ♥', 'Prépare une petite valise, je m’occupe de tout ♥', 'Pack eine kleine Tasche, ich habe alles für uns geplant ♥', '收拾好小行李吧，一切都已为你安排妥当 ♥', 'छोटा बैग पैक कर लें, सब कुछ प्लान हो चुका है ♥', 'جهّز حقيبة صغيرة، فقد رتبت كل شيء لنا ♥'],

  // Steps & Palettes & Pricing & FAQ
  howTitle: ['¿Cómo funciona?', 'How does it work?', 'Como funciona?', 'Comment ça marche ?', 'Wie funktioniert es?', '如何使用？', 'यह कैसे काम करता है?', 'كيف يعمل؟'],
  step1H: ['Elige nombres, estilo y de 1 a 31 fechas', 'Pick names, style & 1 to 31 dates', 'Escolha nomes, estilo e 1 a 31 datas', 'Choisissez noms, style et 1 à 31 dates', 'Namen, Stil & 1 bis 31 Tage wählen', '选择姓名、风格和 1 至 31 个日期', 'नाम, स्टाइल और 1 से 31 तारीखें चुनें', 'اختر الأسماء والنمط ومن 1 إلى 31 تاريخًا'],
  step1P: ['Navidad, aniversario, cumpleaños o cuenta regresiva.', 'Christmas, anniversary, birthday, or special countdown.', 'Natal, aniversário, namoro ou contagem regressiva.', 'Noël, anniversaire, couple ou compte à rebours.', 'Weihnachten, Jahrestag, Geburtstag oder Countdown.', '圣诞、纪念日、生日或专属倒计时。', 'क्रिसमस, सालगिरह, जन्मदिन या काउंटडाउन।', 'عيد الميلاد، الذكرى السنوية، عيد الميلاد أو العد التنازلي.'],
  step2H: ['Personaliza gratis tus sorpresas', 'Customize your surprises for free', 'Personalize grátis suas surpresas', 'Personnalisez gratuitement vos surprises', 'Überraschungen kostenlos gestalten', '免费自定义每一扇门的惊喜', 'फ्री में अपने सरप्राइज सजाएं', 'خصّص مفاجآتك مجانًا'],
  step2P: ['Fotos, notas de voz, Spotify, videos, cartas y vales.', 'Photos, voice notes, Spotify songs, videos, letters & vouchers.', 'Fotos, notas de voz, Spotify, vídeos, cartas e vales.', 'Photos, vocaux, Spotify, vidéos, lettres et bons.', 'Fotos, Sprachnotizen, Spotify, Videos, Briefe & Gutscheine.', '照片、语音、Spotify 音乐、视频、信件和礼券。', 'फोटो, वॉयस नोट्स, Spotify, वीडियो, पत्र और वाउचर।', 'صور، ملاحظات صوتية، Spotify، فيديو، رسائل وقسائم.'],
  step3H: ['Actívalo al instante y envíalo por link', 'Activate instantly & share by link', 'Ative na hora e envie por link', 'Activez instantanément et envoyez par lien', 'Sofort aktivieren & per Link teilen', '即时激活并通过链接发送', 'तुरंत एक्टिवेट करें और लिंक भेजें', 'فعّله فورًا وأرسله عبر الرابط'],
  step3P: ['Subes tu comprobante, recibes tu código único en pantalla y lo envías.', 'Upload receipt, get your single-use code right on screen & share.', 'Envie o comprovante, receba seu código único na tela e compartilhe.', 'Importez le reçu, obtenez votre code unique à l’écran et envoyez.', 'Beleg hochladen, Einmalcode sofort auf dem Bildschirm erhalten & teilen.', '上传付款截图，屏幕立即生成一次性激活码即可发送。', 'रसीद अपलोड करें, स्क्रीन पर तुरंत अपना कोड पाएं और भेजें।', 'ارفع الإيصال، واحصل على رمز التفعيل فورًا على الشاشة وأرسله.'],

  paletteTitle: ['Elige un estilo o crea tu paleta', 'Pick a style or create your palette', 'Escolha um estilo ou crie sua paleta', 'Choisissez un style ou créez votre palette', 'Wähle einen Stil oder eigene Farben', '选择主题或自定义配色', 'स्टाइल चुनें या अपना पैलेट बनाएं', 'اختر نمطًا أو أنشئ ألوانك'],
  palCustom: ['🎨 Crear paleta', '🎨 Custom Palette', '🎨 Criar paleta', '🎨 Palette perso', '🎨 Eigene Farben', '🎨 自定义配色', '🎨 कस्टम पैलेट', '🎨 ألوان مخصصة'],
  colBg: ['Fondo', 'Background', 'Fundo', 'Fond', 'Hintergrund', '背景', 'बैकग्राउंड', 'الخلفية'],
  colDoors: ['Puertas', 'Doors', 'Portas', 'Portes', 'Türchen', '门卡', 'दरवाजे', 'الأبواب'],
  colAcc: ['Acentos', 'Accents', 'Detalhes', 'Accents', 'Akzente', '点缀', 'एक्सेंट', 'اللمسات'],

  pricingTitle: ['Precios claros · Pago único', 'Simple One-Time Pricing', 'Preço único sem assinatura', 'Tarif unique sans abonnement', 'Einmaliger Preis ohne Abo', '透明一口价 · 无需订阅', 'सरल एकमुश्त कीमत', 'سعر واضح · دفعة واحدة'],
  planMostChosen: ['MÁS ELEGIDO', 'MOST POPULAR', 'MAIS ESCOLHIDO', 'LE PLUS CHOISI', 'BELIEBTESTE WAHL', '最受欢迎', 'सबसे लोकप्रिय', 'الأكثر اختيارًا'],
  plan1Title: ['🎁 1 Calendario (1 a 31 fechas)', '🎁 1 Calendar (1 to 31 dates)', '🎁 1 Calendário (1 a 31 datas)', '🎁 1 Calendrier (1 à 31 dates)', '🎁 1 Kalender (1 bis 31 Tage)', '🎁 1 个日历（1 至 31 个日期）', '🎁 1 कैलेंडर (1 से 31 तारीखें)', '🎁 تقويم واحد (1 إلى 31 تاريخًا)'],
  plan1Desc: ['Envoltorio 3D + Fotos, Voz, Spotify y Vales + Código automático 24/7', '3D Gift Wrap + Photos, Voice, Spotify & Vouchers + Instant 24/7 Code', 'Embrulho 3D + Fotos, Voz, Spotify e Vales + Código automático 24/7', 'Emballage 3D + Photos, Voix, Spotify et Bons + Code auto 24/7', '3D-Verpackung + Fotos, Audio, Spotify & Gutscheine + Sofortcode 24/7', '3D 包装 + 照片/语音/Spotify/礼券 + 24/7 自动发码', '3D रैप + फोटो, वॉयस, Spotify और वाउचर + तुरंत ऑटो कोड', 'تغليف 3D + صور وصوت وSpotify وقسائم + رمز فوري 24/7'],
  planPackRibbon: ['PACK X2 AHORRO', '2-PACK BUNDLE', 'PACOTE X2 ECONOMIA', 'PACK X2 ÉCONOMIE', '2ER-SPARPAKET', '双份特惠装', 'पैक X2 बचत', 'باقة تقويمين أوفر'],
  plan2Title: ['💝 2 Calendarios Independientes', '💝 2 Independent Calendars', '💝 2 Calendários Independentes', '💝 2 Calendriers Indépendants', '💝 2 Unabhängige Kalender', '💝 2 个独立日历', '💝 2 अलग-अलग कैलेंडर', '💝 تقويمان مستقلان'],
  plan2Desc: ['Recibes 2 códigos únicos de activación al instante.', 'You get 2 single-use activation codes instantly.', 'Você recebe 2 códigos únicos de ativação na hora.', 'Vous recevez 2 codes uniques d’activation instantanément.', 'Du erhältst sofort 2 einmalige Aktivierungscodes.', '立即获得 2 个独立一次性激活码。', 'तुरंत 2 सिंगल-यूज़ एक्टिवेशन कोड पाएं।', 'تحصل على رمزي تفعيل فوريين لمرة واحدة.'],
  btnStartFree: ['✨ Empezar gratis ahora', '✨ Start for free now', '✨ Começar grátis agora', '✨ Commencer gratuitement', '✨ Jetzt kostenlos starten', '✨ 立即免费开始', '✨ अभी फ्री शुरू करें', '✨ ابدأ مجانًا الآن'],

  faqTitle: ['Dudas rápidas', 'Quick FAQ', 'Dúvidas rápidas', 'Questions rapides', 'Häufige Fragen', '常见问题', 'सामान्य प्रश्न', 'أسئلة سريعة'],
  faq1Q: ['¿Cómo recibo mi código al pagar?', 'How do I get my code after paying?', 'Como recebo meu código após pagar?', 'Comment recevoir mon code après paiement ?', 'Wie erhalte ich meinen Code nach der Zahlung?', '付款后如何获取激活码？', 'भुगतान के बाद कोड कैसे मिलेगा?', 'كيف أحصل على الرمز بعد الدفع؟'],
  faq1A: ['Pagas por Nequi / Llave Bre-B (desde cualquier banco) o PayPal, adjuntas la captura ahí mismo y el sistema te entrega tu código único al instante en pantalla.', 'Pay via PayPal (or Nequi / Bre-B in Colombia), upload your receipt screenshot right inside the app, and get your single-use code on screen in seconds.', 'Pague via PayPal (ou Nequi / Bre-B), anexe o comprovante na mesma tela e o sistema gera seu código único instantaneamente.', 'Payez via PayPal, joignez la capture du reçu et recevez immédiatement votre code à usage unique à l’écran.', 'Zahle per PayPal, lade den Screenshot hoch und dein einmaliger Code erscheint sofort auf dem Bildschirm.', '通过 PayPal 付款后上传截图，系统会在几秒内直接在屏幕上生成您的一次性激活码。', 'PayPal से भुगतान करें, स्क्रीनशॉट अपलोड करें और तुरंत स्क्रीन पर अपना यूनिक कोड पाएं।', 'ادفع عبر PayPal، ارفع لقطة الإيصال وسيظهر رمز التفعيل الفريد فورًا على الشاشة.'],
  faq2Q: ['¿Cuántas fechas puedo poner y necesita app?', 'How many dates can I pick & is an app needed?', 'Quantas datas posso colocar e precisa de app?', 'Combien de dates choisir et faut-il une appli ?', 'Wie viele Tage sind möglich & braucht man eine App?', '可以设置多少天？需要下载 App 吗？', 'कितनी तारीखें चुन सकते हैं और क्या ऐप चाहिए?', 'كم تاريخًا يمكنني اختياره وهل يحتاج تطبيقًا؟'],
  faq2A: ['De 1 hasta 31 fechas en cualquier mes. No requiere instalar nada: abre directo desde el enlace en iPhone y Android.', 'From 1 up to 31 dates in any month. No app download needed: opens directly from the link on iPhone & Android.', 'De 1 até 31 datas em qualquer mês. Não precisa instalar nada: abre direto pelo link no iPhone e Android.', 'De 1 à 31 dates dans n’importe quel mois. Aucune application requise : s’ouvre directement sur iPhone et Android.', 'Von 1 bis 31 Tage in jedem Monat. Keine App nötig: öffnet direkt im Browser auf iPhone & Android.', '任意月份 1 至 31 天均可。无需下载 App，iPhone 和安卓点击链接即可打开。', 'किसी भी महीने में 1 से 31 तारीखें। कोई ऐप डाउनलोड नहीं करना पड़ता।', 'من 1 إلى 31 تاريخًا في أي شهر. لا حاجة لتثبيت أي تطبيق.'],
  faq3Q: ['¿Puede abrir puertas antes de tiempo?', 'Can they open doors early?', 'Pode abrir portas antes do dia?', 'Peut-on ouvrir les portes à l’avance ?', 'Kann man Türchen vorzeitig öffnen?', '对方能提前打开未来的门吗？', 'क्या समय से पहले दरवाजे खुल सकते हैं?', 'هل يمكن فتح الأبواب قبل موعدها؟'],
  faq3A: ['No. Cada puerta se desbloquea únicamente al llegar su fecha a las 12:00 a.m.', 'No! Each door unlocks strictly on its assigned date at midnight.', 'Não. Cada porta só desbloqueia quando chega a data correspondente à meia-noite.', 'Non. Chaque porte se déverrouille uniquement à sa date à minuit.', 'Nein. Jedes Türchen öffnet sich erst am jeweiligen Tag um Mitternacht.', '不能。每扇门只会在对应日期的午夜 00:00 准时解锁。', 'नहीं, हर दरवाजा केवल अपनी तय तारीख को रात 12 बजे खुलता है।', 'لا، يُفتح كل باب فقط عند حلول تاريخه المحدد عند منتصف الليل.'],

  footerTag: ['UnDetallito · Regalos digitales personalizados', 'UnDetallito · Personalized Digital Gifts', 'UnDetallito · Presentes digitais personalizados', 'UnDetallito · Cadeaux numériques personnalisés', 'UnDetallito · Personalisierte digitale Geschenke', 'UnDetallito · 个性化数字礼物', 'UnDetallito · पर्सनलाइज्ड डिजिटल गिफ्ट्स', 'UnDetallito · هدايا رقمية مخصصة'],
  stickyCta: ['🎁 Crear calendario gratis · Hasta 31 fechas', '🎁 Create free calendar · Up to 31 dates', '🎁 Criar calendário grátis · Até 31 datas', '🎁 Créer gratuitement · Jusqu’à 31 dates', '🎁 Kostenlos erstellen · Bis 31 Tage', '🎁 免费创建日历 · 最多 31 天', '🎁 फ्री कैलेंडर बनाएं · 31 तारीखों तक', '🎁 أنشئ التقويم مجانًا · حتى 31 تاريخًا'],
  supportBtn: ['💬 ¿Necesitas ayuda? Escríbele a soporte', '💬 Need help? Chat with support', '💬 Precisa de ajuda? Fale com o suporte', '💬 Besoin d’aide ? Contacter le support', '💬 Hilfe nötig? Support schreiben', '💬 需要帮助？联系在线客服', '💬 मदद चाहिए? सपोर्ट से चैट करें', '💬 هل تحتاج مساعدة؟ راسل الدعم'],
  supportWaMsg: [
    '¡Hola! Necesito ayuda con mi calendario digital en UnDetallito 🎁',
    'Hi! I need help with my digital calendar on UnDetallito 🎁',
    'Olá! Preciso de ajuda com meu calendário digital no UnDetallito 🎁',
    'Bonjour ! J’ai besoin d’aide avec mon calendrier numérique UnDetallito 🎁',
    'Hallo! Ich brauche Hilfe bei meinem Kalender auf UnDetallito 🎁',
    '你好！我在 UnDetallito 创建日历时需要帮助 🎁',
    'नमस्ते! मुझे UnDetallito कैलेंडर के लिए मदद चाहिए 🎁',
    'مرحبًا! أحتاج إلى مساعدة بخصوص تقويمي الرقمي 🎁'
  ],

  // Wizard Modal
  wizDot1: ['1 · Nombres', '1 · Names', '1 · Nomes', '1 · Noms', '1 · Namen', '1 · 姓名', '1 · नाम', '1 · الأسماء'],
  wizDot2: ['2 · Estilo', '2 · Style', '2 · Estilo', '2 · Style', '2 · Stil', '2 · 风格', '2 · स्टाइल', '2 · النمط'],
  wizDot3: ['3 · Fechas', '3 · Dates', '3 · Datas', '3 · Dates', '3 · Daten', '3 · 日期', '3 · तारीखें', '3 · التواريخ'],
  wiz1H: ['¿Para quién es el regalo?', 'Who is this gift for?', 'Para quem é o presente?', 'Pour qui est ce cadeau ?', 'Für wen ist das Geschenk?', '这份礼物送给谁？', 'यह तोहफा किसके लिए है?', 'لمن هذه الهدية؟'],
  wiz1Sub: ['Ambos nombres son obligatorios.', 'Both names are required.', 'Ambos os nomes são obrigatórios.', 'Les deux prénoms sont obligatoires.', 'Beide Namen sind erforderlich.', '收礼人和您的署名均为必填。', 'दोनों नाम भरना अनिवार्य है।', 'كلا الاسمين مطلوبان.'],
  wizRecLbl: ['Nombre de quien recibe *', 'Recipient’s name *', 'Nome de quem recebe *', 'Prénom du destinataire *', 'Name des Empfängers *', '收礼人姓名 *', 'पाने वाले का नाम *', 'اسم المستلم *'],
  wizSndLbl: ['Tu nombre o firma *', 'Your name or signature *', 'Seu nome ou assinatura *', 'Votre prénom ou signature *', 'Dein Name / Signatur *', '您的姓名或署名 *', 'आपका नाम *', 'اسمك أو توقيعك *'],
  phTheirName: ['Escribe su nombre...', 'Enter their name...', 'Digite o nome...', 'Son prénom...', 'Name eingeben...', '输入对方姓名...', 'उनका नाम लिखें...', 'اكتب اسمه...'],
  phYourName: ['Escribe tu nombre...', 'Enter your name...', 'Digite seu nome...', 'Votre prénom...', 'Dein Name...', '输入您的名字...', 'अपना नाम लिखें...', 'اكتب اسمك...'],
  wizErrNames: ['✍️ Escribe obligatoriamente ambos nombres para continuar.', '✍️ Please enter both names to continue.', '✍️ Preencha os dois nomes para continuar.', '✍️ Veuillez saisir les deux prénoms pour continuer.', '✍️ Bitte gib beide Namen ein, um fortzufahren.', '✍️ 请填写双方姓名以继续。', '✍️ आगे बढ़ने के लिए दोनों नाम लिखें।', '✍️ يرجى كتابة الاسمين للمتابعة.'],
  btnNext: ['Siguiente →', 'Next →', 'Próximo →', 'Suivant →', 'Weiter →', '下一步 →', 'आगे →', 'التالي ←'],
  btnBack: ['← Atrás', '← Back', '← Voltar', '← Retour', '← Zurück', '← 返回', '← पीछे', '→ رجوع'],
  wiz2H: ['Colores y envoltorio 3D', 'Colors & 3D Gift Wrap', 'Cores e embrulho 3D', 'Couleurs et emballage 3D', 'Farben & 3D-Verpackung', '主题配色与 3D 包装', 'रंग और 3D गिफ्ट रैप', 'الألوان والتغليف ثلاثي الأبعاد'],
  wizWrapSobre: ['💌<br>Sobre', '💌<br>Envelope', '💌<br>Envelope', '💌<br>Enveloppe', '💌<br>Umschlag', '💌<br>火漆信封', '💌<br>लिफाफा', '💌<br>ظرف'],
  wizWrapCaja: ['🎁<br>Caja', '🎁<br>Gift Box', '🎁<br>Caixa', '🎁<br>Boîte', '🎁<br>Box', '🎁<br>蝴蝶结礼盒', '🎁<br>बॉक्स', '🎁<br>صندوق'],
  wizWrapPuerta: ['🚪<br>Puerta', '🚪<br>Magic Door', '🚪<br>Porta', '🚪<br>Porte', '🚪<br>Tür', '🚪<br>魔法门', '🚪<br>दरवाजा', '🚪<br>باب سحري'],
  btnTestAnim: ['✨ Probar animación', '✨ Preview animation', '✨ Testar animação', '✨ Tester l’animation', '✨ Animation testen', '✨ 预览开箱动画', '✨ एनिमेशन देखें', '✨ تجربة الحركة'],
  btnDatesNext: ['Fechas →', 'Dates →', 'Datas →', 'Dates →', 'Daten →', '选择日期 →', 'तारीखें →', 'التواريخ ←'],
  wiz3H: ['Fechas (De 1 hasta 31 días)', 'Dates (1 up to 31 days)', 'Datas (De 1 até 31 dias)', 'Dates (De 1 à 31 jours)', 'Zeitraum (1 bis 31 Tage)', '选择日期（1 至 31 天）', 'तारीखें (1 से 31 दिन)', 'التواريخ (من 1 إلى 31 يومًا)'],
  wiz3Sub: ['Selecciona libremente hasta 31 fechas seguidas.', 'Pick any consecutive range up to 31 dates.', 'Selecione livremente até 31 datas seguidas.', 'Choisissez librement jusqu’à 31 jours consécutifs.', 'Wähle frei bis zu 31 aufeinanderfolgende Tage.', '自由选择最多连续 31 个惊喜日期。', 'लगातार 31 तारीखों तक चुनें।', 'اختر بحرية حتى 31 يومًا متتاليًا.'],
  days7: ['7 días', '7 days', '7 dias', '7 jours', '7 Tage', '7 天', '7 दिन', '7 أيام'],
  days14: ['14 días', '14 days', '14 dias', '14 jours', '14 Tage', '14 天', '14 दिन', '14 يومًا'],
  days24: ['24 días', '24 days', '24 dias', '24 jours', '24 Tage', '24 天', '24 दिन', '24 يومًا'],
  days31: ['31 días', '31 days', '31 dias', '31 jours', '31 Tage', '31 天', '31 दिन', '31 يومًا'],
  lblStart: ['Inicio *', 'Start *', 'Início *', 'Début *', 'Start *', '开始日期 *', 'शुरुआत *', 'البداية *'],
  lblEnd: ['Fin *', 'End *', 'Fim *', 'Fin *', 'Ende *', '结束日期 *', 'अंत *', 'النهاية *'],
  wizSelectedDates: ['✅ {n} fechas seleccionadas (máx. 31)', '✅ {n} dates selected (max 31)', '✅ {n} datas selecionadas (máx. 31)', '✅ {n} dates sélectionnées (max 31)', '✅ {n} Tage ausgewählt (max. 31)', '✅ 已选 {n} 个日期（最多 31）', '✅ {n} तारीखें चुनी गईं (अधिकतम 31)', '✅ تم اختيار {n} تاريخًا (الحد 31)'],
  wizErrDatesOrder: ['⚠️ La fecha final debe ser igual o posterior al inicio', '⚠️ End date must be on or after start date', '⚠️ A data final deve ser igual ou posterior ao início', '⚠️ La date de fin doit être après le début', '⚠️ Enddatum muss nach dem Startdatum liegen', '⚠️ 结束日期不能早于开始日期', '⚠️ समाप्ति तिथि प्रारंभ के बाद होनी चाहिए', '⚠️ يجب أن يكون تاريخ النهاية بعد البداية'],
  wizErrMax31: ['⚠️ Máximo permitido: 31 fechas', '⚠️ Maximum allowed: 31 dates', '⚠️ Máximo permitido: 31 datas', '⚠️ Maximum autorisé : 31 dates', '⚠️ Maximal 31 Tage erlaubt', '⚠️ 最多允许选择 31 天', '⚠️ अधिकतम 31 तारीखें अनुमत हैं', '⚠️ الحد الأقصى المسموح به: 31 تاريخًا'],
  btnCreateFinish: ['✨ Crear calendario', '✨ Create calendar', '✨ Criar calendário', '✨ Créer le calendrier', '✨ Kalender erstellen', '✨ 创建日历', '✨ कैलेंडर बनाएं', '✨ إنشاء التقويم'],
  btnClose: ['Cerrar ✕', 'Close ✕', 'Fechar ✕', 'Fermer ✕', 'Schließen ✕', '关闭 ✕', 'बंद करें ✕', 'إغلاق ✕'],
  btnBackClose: ['Volver ✕', 'Back ✕', 'Voltar ✕', 'Retour ✕', 'Zurück ✕', '返回 ✕', 'वापस ✕', 'رجوع ✕'],
  btnCloseDoor: ['Cerrar puerta ✕', 'Close door ✕', 'Fechar porta ✕', 'Fermer la porte ✕', 'Türchen schließen ✕', '关闭门卡 ✕', 'दरवाजा बंद करें ✕', 'إغلاق الباب ✕'],

  // Unwrap 3D
  unwrapEyebrow: ['✨ Alguien preparó algo mágico para ti ✨', '✨ Someone made something magical for you ✨', '✨ Alguém preparou algo mágico para você ✨', '✨ Quelqu’un a préparé quelque chose de magique pour toi ✨', '✨ Jemand hat etwas Magisches für dich vorbereitet ✨', '✨ 有人为你准备了一份魔法惊喜 ✨', '✨ किसी ने आपके लिए कुछ जादुई तैयार किया है ✨', '✨ أعدّ لك شخص ما مفاجأة ساحرة ✨'],
  unwrapFor: ['Para {name}', 'For {name}', 'Para {name}', 'Pour {name}', 'Für {name}', '致 {name}', '{name} के लिए', 'إلى {name}'],
  unwrapFrom: ['Con mucho amor, {name} ♥', 'With all my love, {name} ♥', 'Com muito amor, {name} ♥', 'Avec tout mon amour, {name} ♥', 'Mit ganz viel Liebe, {name} ♥', '深爱你的，{name} ♥', 'ढेर सारे प्यार के साथ, {name} ♥', 'بكل حبي، {name} ♥'],
  unwrapBtnSobre: ['💌 Romper sello y abrir sobre', '💌 Break wax seal & open envelope', '💌 Quebrar selo e abrir envelope', '💌 Briser le sceau et ouvrir', '💌 Siegel brechen & öffnen', '💌 拆开火漆印章打开信封', '💌 सील तोड़ें और लिफाफा खोलें', '💌 فضّ الختم وافتح الظرف'],
  unwrapBtnCaja: ['🎁 Desatar lazo y abrir caja', '🎁 Untie ribbon & open box', '🎁 Desamarrar laço e abrir caixa', '🎁 Défaire le ruban et ouvrir', '🎁 Schleife lösen & Box öffnen', '🎁 解开丝带打开礼盒', '🎁 रिबन खोलें और बॉक्स खोलें', '🎁 فك الشريط وافتح الصندوق'],
  unwrapBtnPuerta: ['🚪 Girar pomo y abrir puerta', '🚪 Turn handle & open magic door', '🚪 Girar maçaneta e abrir porta', '🚪 Tourner la poignée et ouvrir', '🚪 Knauf drehen & Tür öffnen', '🚪 转动把手打开魔法门', '🚪 दरवाजा खोलें', '🚪 أدر المقبض وافتح الباب'],
  unwrapOpening: ['✨ Abriendo...', '✨ Opening...', '✨ Abrindo...', '✨ Ouverture...', '✨ Öffnet...', '✨ 正在打开...', '✨ खुल रहा है...', '✨ جارٍ الفتح...'],

  // Studio & Calendar View & Door Modal
  tabView: ['🎁 Vista', '🎁 Preview', '🎁 Visão', '🎁 Aperçu', '🎁 Ansicht', '🎁 预览', '🎁 दृश्य', '🎁 معاينة'],
  tabCustomizeN: ['✏️ Personalizar ({n})', '✏️ Customize ({n})', '✏️ Personalizar ({n})', '✏️ Personnaliser ({n})', '✏️ Bearbeiten ({n})', '✏️ 编辑 ({n})', '✏️ कस्टमाइज़ ({n})', '✏️ تخصيص ({n})'],
  badgeActivated: ['✓ Activado', '✓ Activated', '✓ Ativado', '✓ Activé', '✓ Aktiviert', '✓ 已激活', '✓ एक्टिवेटेड', '✓ مفعّل'],
  testModeLbl: ['Modo Prueba', 'Test Mode', 'Modo Teste', 'Mode Test', 'Testmodus', '测试模式', 'टेस्ट मोड', 'وضع التجربة'],
  forWord: ['Para', 'For', 'Para', 'Pour', 'Für', '致', 'के लिए', 'إلى'],
  senderLine: [
    '{n} sorpresas preparadas con amor por <strong>{sender}</strong> · 1 cada día ({range})',
    '{n} surprises lovingly prepared by <strong>{sender}</strong> · 1 per day ({range})',
    '{n} surpresas preparadas com amor por <strong>{sender}</strong> · 1 por dia ({range})',
    '{n} surprises préparées avec amour par <strong>{sender}</strong> · 1 par jour ({range})',
    '{n} Überraschungen liebevoll vorbereitet von <strong>{sender}</strong> · 1 pro Tag ({range})',
    '由 <strong>{sender}</strong> 用心准备的 {n} 份惊喜 · 每天解锁 1 份（{range}）',
    '<strong>{sender}</strong> द्वारा प्यार से तैयार {n} सरप्राइज · हर दिन 1 ({range})',
    '{n} مفاجأة أعدها بحب <strong>{sender}</strong> · واحدة كل يوم ({range})'
  ],
  progressLine: ['🎁 {o} de {n} sorpresas abiertas', '🎁 {o} of {n} surprises opened', '🎁 {o} de {n} surpresas abertas', '🎁 {o} sur {n} surprises ouvertes', '🎁 {o} von {n} geöffnet', '🎁 已打开 {o} / {n} 份惊喜', '🎁 {n} में से {o} खुले', '🎁 فُتحت {o} من أصل {n}'],
  dailyReminderBtn: ['⏰ Recordatorio diario', '⏰ Daily reminder', '⏰ Lembrete diário', '⏰ Rappel quotidien', '⏰ Tägliche Erinnerung', '⏰ 每日提醒', '⏰ दैनिक रिमाइंडर', '⏰ تذكير يومي'],
  doorOpenWord: ['Abrir', 'Open', 'Abrir', 'Ouvrir', 'Öffnen', '打开', 'खोलें', 'افتح'],
  doorOpenedWord: ['Abierta', 'Opened', 'Aberta', 'Ouverte', 'Geöffnet', '已开', 'खुला', 'مفتوح'],
  doorLockedToast: [
    '🎄 ¡Aún es sorpresa! Podrás abrir la puerta {d} el {date} ✨',
    '🎄 Still a surprise! Door {d} unlocks on {date} ✨',
    '🎄 Ainda é surpresa! A porta {d} abre em {date} ✨',
    '🎄 Encore une surprise ! La porte {d} s’ouvre le {date} ✨',
    '🎄 Noch geheim! Türchen {d} öffnet am {date} ✨',
    '🎄 还是秘密哦！第 {d} 扇门将在 {date} 解锁 ✨',
    '🎄 अभी सरप्राइज है! दरवाजा {d} {date} को खुलेगा ✨',
    '🎄 لا تزال مفاجأة! يُفتح الباب {d} يوم {date} ✨'
  ],
  doorHeaderWord: ['PUERTA {d} · {date}', 'DOOR {d} · {date}', 'PORTA {d} · {date}', 'PORTE {d} · {date}', 'TÜRCHEN {d} · {date}', '第 {d} 扇门 · {date}', 'दरवाजा {d} · {date}', 'الباب {d} · {date}'],
  voiceFrom: ['Nota de voz de {s}', 'Voice note from {s}', 'Nota de voz de {s}', 'Note vocale de {s}', 'Sprachnotiz von {s}', '来自 {s} 的语音留言', '{s} का वॉयस नोट', 'رسالة صوتية من {s}'],
  songEyebrow: ['NUESTRA CANCIÓN', 'OUR SONG', 'NOSSA MÚSICA', 'NOTRE CHANSON', 'UNSER LIED', '我们的歌', 'हमारा गाना', 'أغنيتنا'],
  playMelodyBtn: ['▶ Escuchar melodía aquí mismo', '▶ Play melody right here', '▶ Ouvir melodia aqui mesmo', '▶ Écouter la mélodie ici', '▶ Melodie hier abspielen', '▶ 在此播放旋律', '▶ यहीं धुन सुनें', '▶ تشغيل اللحن هنا'],
  voucherEyebrow: ['VALE POR', 'VOUCHER FOR', 'VALE PARA', 'BON POUR', 'GUTSCHEIN FÜR', '专属礼券', 'वाउचर', 'قسيمة لـ'],
  promisedStamp: ['¡PROMETIDO!', 'PROMISED!', 'PROMETIDO!', 'PROMIS !', 'VERSPROCHEN!', '说到做到！', 'वादा रहा!', 'وعد!'],
  downloadVoucherBtn: ['📥 Descargar Vale como Imagen', '📥 Download Voucher Image', '📥 Baixar Vale como Imagem', '📥 Télécharger le Bon en Image', '📥 Gutschein als Bild laden', '📥 下载礼券图片', '📥 वाउचर इमेज डाउनलोड करें', '📥 تنزيل القسيمة كصورة'],
  withLoveSign: ['Con amor, {s} ♥', 'With love, {s} ♥', 'Com amor, {s} ♥', 'Avec amour, {s} ♥', 'In Liebe, {s} ♥', '爱你的，{s} ♥', 'प्यार सहित, {s} ♥', 'مع حبي، {s} ♥'],
  btnSendGiftShort: ['🎁 Enviar Regalo', '🎁 Send Gift', '🎁 Enviar Presente', '🎁 Envoyer Cadeau', '🎁 Geschenk senden', '🎁 发送礼物', '🎁 तोहफा भेजें', '🎁 إرسال الهدية'],

  // Editor
  edTitle: ['Personaliza tu Regalo', 'Customize Your Gift', 'Personalize seu Presente', 'Personnalisez votre Cadeau', 'Geschenk gestalten', '自定义你的礼物', 'अपना तोहफा सजाएं', 'خصّص هديتك'],
  edDesc: ['Autoguardado activo · De 1 hasta 31 fechas.', 'Autosave active · From 1 up to 31 dates.', 'Salvamento automático · De 1 até 31 datas.', 'Sauvegarde auto · De 1 à 31 dates.', 'Automatisch gespeichert · 1 bis 31 Tage.', '自动保存已开启 · 支持 1 至 31 个日期。', 'ऑटो-सेव चालू · 1 से 31 तारीखें।', 'الحفظ التلقائي مفعّل · من 1 إلى 31 تاريخًا.'],
  edSaved: ['✓ Guardado', '✓ Saved', '✓ Salvo', '✓ Enregistré', '✓ Gespeichert', '✓ 已保存', '✓ सेव हो गया', '✓ تم الحفظ'],
  edOccLbl: ['🎉 Ocasión', '🎉 Occasion', '🎉 Ocasião', '🎉 Occasion', '🎉 Anlass', '🎉 场合', '🎉 अवसर', '🎉 المناسبة'],
  edWrapLbl: ['🎀 Envoltorio 3D', '🎀 3D Gift Wrap', '🎀 Embrulho 3D', '🎀 Emballage 3D', '🎀 3D-Verpackung', '🎀 3D 包装', '🎀 3D रैप', '🎀 تغليف 3D'],
  wrapOptSobre: ['💌 Sobre lacrado', '💌 Wax-sealed Envelope', '💌 Envelope lacrado', '💌 Enveloppe scellée', '💌 Wachssiegel-Umschlag', '💌 火漆信封', '💌 सीलबंद लिफाफा', '💌 ظرف مختوم'],
  wrapOptCaja: ['🎁 Caja con lazo', '🎁 Ribbon Gift Box', '🎁 Caixa com laço', '🎁 Boîte à ruban', '🎁 Geschenkbox mit Schleife', '🎁 蝴蝶结礼盒', '🎁 रिबन बॉक्स', '🎁 صندوق بشريط'],
  wrapOptPuerta: ['🚪 Puerta mágica', '🚪 Magic Door', '🚪 Porta mágica', '🚪 Porte magique', '🚪 Magische Tür', '🚪 魔法门', '🚪 जादुई दरवाजा', '🚪 باب سحري'],
  edPalLbl: ['🎨 Paleta de colores', '🎨 Color Palette', '🎨 Paleta de cores', '🎨 Palette de couleurs', '🎨 Farbpalette', '🎨 配色方案', '🎨 कलर पैलेट', '🎨 لوحة الألوان'],
  btnPreviewWrap: ['👀 Probar animación del envoltorio', '👀 Preview 3D unwrap animation', '👀 Testar animação do embrulho', '👀 Tester l’animation d’ouverture', '👀 3D-Verpackung testen', '👀 预览 3D 拆礼物动画', '👀 रैप एनिमेशन देखें', '👀 معاينة حركة فتح الهدية'],
  lblWhoFor: ['¿Para quién es? *', 'Recipient name *', 'Para quem é? *', 'Pour qui ? *', 'Für wen? *', '收礼人姓名 *', 'किसके लिए है? *', 'لمن الهدية؟ *'],
  lblYourName: ['Tu nombre *', 'Your name *', 'Seu nome *', 'Votre prénom *', 'Dein Name *', '您的名字 *', 'आपका नाम *', 'اسمك *'],
  lblDatesRange: ['📅 Fechas * (1 hasta 31 fechas)', '📅 Dates * (1 to 31 dates)', '📅 Datas * (1 até 31 datas)', '📅 Dates * (1 à 31 dates)', '📅 Zeitraum * (1 bis 31 Tage)', '📅 日期 *（1 至 31 天）', '📅 तारीखें * (1 से 31)', '📅 التواريخ * (1 إلى 31)'],
  edPickDoorLbl: ['Elige la puerta que quieres editar (1 al {n})', 'Pick a door to edit (1 to {n})', 'Escolha a porta para editar (1 a {n})', 'Choisissez la porte à modifier (1 à {n})', 'Wähle ein Türchen zum Bearbeiten (1 bis {n})', '选择要编辑的门（1 至 {n}）', 'एडिट करने के लिए दरवाजा चुनें (1 से {n})', 'اختر الباب لتعديله (1 إلى {n})'],
  lblSurpriseType: ['Tipo de sorpresa', 'Surprise type', 'Tipo de surpresa', 'Type de surprise', 'Art der Überraschung', '惊喜类型', 'सरप्राइज का प्रकार', 'نوع المفاجأة'],
  edFieldTitle: ['Título', 'Title / Headline', 'Título', 'Titre', 'Titel', '标题', 'शीर्षक', 'العنوان'],
  edFieldBody: ['Mensaje o dedicatoria', 'Message / Note', 'Mensagem ou dedicatória', 'Message ou dédicace', 'Nachricht / Widmung', '内容或寄语', 'संदेश', 'الرسالة أو الإهداء'],
  optLetter: ['💌 Carta / Mensaje', '💌 Letter / Message', '💌 Carta / Mensagem', '💌 Lettre / Message', '💌 Brief / Nachricht', '💌 信件 / 留言', '💌 पत्र / संदेश', '💌 رسالة'],
  optVoucher: ['🎟️ Vale descargable', '🎟️ Downloadable Voucher', '🎟️ Vale para baixar', '🎟️ Bon téléchargeable', '🎟️ Gutschein zum Laden', '🎟️ 可下载礼券', '🎟️ वाउचर', '🎟️ قسيمة قابلة للتنزيل'],
  optPhoto: ['📸 Foto especial', '📸 Special Photo', '📸 Foto especial', '📸 Photo spéciale', '📸 Besonderes Foto', '📸 专属照片', '📸 खास फोटो', '📸 صورة خاصة'],
  optVideo: ['🎬 Video', '🎬 Video', '🎬 Vídeo', '🎬 Vidéo', '🎬 Video', '🎬 视频', '🎬 वीडियो', '🎬 فيديو'],
  optVoice: ['🎙️ Nota de voz', '🎙️ Voice Note', '🎙️ Nota de voz', '🎙️ Note vocale', '🎙️ Sprachnotiz', '🎙️ 语音留言', '🎙️ वॉयस नोट', '🎙️ رسالة صوتية'],
  optSong: ['🎵 Canción (Spotify / Audio)', '🎵 Song (Spotify / Audio)', '🎵 Música (Spotify / Áudio)', '🎵 Chanson (Spotify / Audio)', '🎵 Lied (Spotify / Audio)', '🎵 歌曲 (Spotify / 音频)', '🎵 गाना (Spotify / ऑडियो)', '🎵 أغنية (Spotify / صوت)'],
  lblSpotify: ['🟢 Link de Spotify', '🟢 Spotify Link', '🟢 Link do Spotify', '🟢 Lien Spotify', '🟢 Spotify-Link', '🟢 Spotify 链接', '🟢 Spotify लिंक', '🟢 رابط Spotify'],
  lblUploadPhoto: ['📸 Subir foto', '📸 Upload photo', '📸 Enviar foto', '📸 Importer photo', '📸 Foto hochladen', '📸 上传照片', '📸 फोटो अपलोड करें', '📸 رفع صورة'],
  lblUploadVideo: ['🎬 Enlace YouTube / MP4 o archivo', '🎬 YouTube / MP4 URL or file', '🎬 Link YouTube / MP4 ou arquivo', '🎬 Lien YouTube / MP4 ou fichier', '🎬 YouTube / MP4-Link oder Datei', '🎬 YouTube 链接或本地视频', '🎬 YouTube लिंक या वीडियो फाइल', '🎬 رابط YouTube أو ملف فيديو'],
  btnRecord: ['🎙️ Grabar voz', '🎙️ Record voice', '🎙️ Gravar voz', '🎙️ Enregistrer voix', '🎙️ Stimme aufnehmen', '🎙️ 录制语音', '🎙️ आवाज़ रिकॉर्ड करें', '🎙️ تسجيل صوتي'],
  lblAudioReady: ['Audio listo', 'Audio ready', 'Áudio pronto', 'Audio prêt', 'Audio bereit', '音频已就绪', 'ऑडियो तैयार', 'الصوت جاهज'],
  btnSeePreview: ['👀 Ver cómo queda mi calendario', '👀 Preview my calendar', '👀 Ver como fica meu calendário', '👀 Voir mon calendrier', '👀 Kalender-Vorschau ansehen', '👀 预览我的日历效果', '👀 कैलेंडर प्रीव्यू देखें', '👀 معاينة تقويمي'],
  btnActivateSend: ['🎁 Activar y Enviar Regalo', '🎁 Activate & Send Gift', '🎁 Ativar e Enviar Presente', '🎁 Activer et Envoyer', '🎁 Aktivieren & Senden', '🎁 激活并发送礼物', '🎁 एक्टिवेट करें और भेजें', '🎁 تفعيل وإرسال الهدية'],

  // Paywall Modal (Nequi / Llave Bre-B & PayPal ONLY)
  pwTitle: ['🎁 Activa y envía tu regalo', '🎁 Activate & send your gift', '🎁 Ative e envie seu presente', '🎁 Activez et envoyez votre cadeau', '🎁 Geschenk aktivieren & senden', '🎁 激活并发送你的礼物', '🎁 अपना तोहफा एक्टिवेट करें और भेजें', '🎁 فعّل هديتك وأرسلها'],
  pwSummaryLine: ['Para {r} · {n} fechas · Pedido #{id}', 'For {r} · {n} dates · Order #{id}', 'Para {r} · {n} datas · Pedido #{id}', 'Pour {r} · {n} dates · Commande #{id}', 'Für {r} · {n} Tage · Bestellung #{id}', '致 {r} · {n} 个日期 · 订单 #{id}', '{r} के लिए · {n} तारीखें · ऑर्डर #{id}', 'إلى {r} · {n} تاريخًا · طلب #{id}'],
  pwPlan1: ['1 Calendario', '1 Calendar', '1 Calendário', '1 Calendrier', '1 Kalender', '1 个日历', '1 कैलेंडर', 'تقويم واحد'],
  pwPlan2: ['Pack x2 Ahorro', '2-Pack Bundle', 'Pacote x2 Economia', 'Pack x2 Économie', '2er-Sparpaket', '双份特惠装', 'पैक x2 बचत', 'باقة تقويمين'],
  pwTabNequi: ['📲 Nequi / Llave Bre-B', '📲 Nequi / Bre-B Key', '📲 Nequi / Chave Bre-B', '📲 Nequi / Clé Bre-B', '📲 Nequi / Bre-B', '📲 Nequi / Bre-B', '📲 Nequi / Bre-B', '📲 Nequi / Bre-B'],
  pwTabPaypal: ['🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)', '🌎 PayPal (USD)'],
  pwStep1Nequi: [
    '1. Transfiere desde Nequi o cualquier banco con Llave Bre-B',
    '1. Transfer in Colombia via Nequi or Bre-B Key (any bank)',
    '1. Transfira via Nequi ou Chave Bre-B (qualquer banco)',
    '1. Transférez via Nequi ou Clé Bre-B (Colombie)',
    '1. Überweise per Nequi oder Bre-B-Schlüssel',
    '1. 通过 Nequi 或 Bre-B 密钥转账',
    '1. Nequi या Bre-B Key से ट्रांसफर करें',
    '1. حوّل عبر Nequi أو مفتاح Bre-B'
  ],
  btnCopyKey: ['Copiar llave', 'Copy key', 'Copiar chave', 'Copier clé', 'Kopieren', '复制号码', 'कॉपी करें', 'نسخ الرقم'],
  pwStep1Paypal: [
    '1. Realiza el pago seguro en PayPal por',
    '1. Complete your secure PayPal payment of',
    '1. Realize o pagamento seguro no PayPal de',
    '1. Effectuez le paiement sécurisé sur PayPal de',
    '1. Bezahle sicher per PayPal in Höhe von',
    '1. 请通过 PayPal 完成安全付款：',
    '1. PayPal पर सुरक्षित भुगतान करें:',
    '1. أتمم الدفع الآمن عبر PayPal بقيمة'
  ],
  btnOpenPaypal: ['🌎 Abrir PayPal (@UnDetallitoRegalo)', '🌎 Open PayPal (@UnDetallitoRegalo)', '🌎 Abrir PayPal (@UnDetallitoRegalo)', '🌎 Ouvrir PayPal (@UnDetallitoRegalo)', '🌎 PayPal öffnen (@UnDetallitoRegalo)', '🌎 打开 PayPal (@UnDetallitoRegalo)', '🌎 PayPal खोलें (@UnDetallitoRegalo)', '🌎 فتح PayPal (@UnDetallitoRegalo)'],
  pwStep2Title: ['⚡ 2. Recibe tu código único automáticamente', '⚡ 2. Get your single-use code automatically', '⚡ 2. Receba seu código único automaticamente', '⚡ 2. Recevez votre code unique automatiquement', '⚡ 2. Einmalcode automatisch erhalten', '⚡ 2. 自动获取一次性激活码', '⚡ 2. तुरंत अपना यूनिक कोड पाएं', '⚡ 2. احصل على رمزك الفريد تلقائيًا'],
  pwStep2Sub: [
    'Adjunta la captura del comprobante y deja tu WhatsApp o correo para entregarte tu código de un solo uso al instante:',
    'Attach your payment screenshot and enter your WhatsApp or email to get your single-use code right on screen:',
    'Anexe o comprovante e deixe seu WhatsApp ou e-mail para receber seu código de uso único na hora:',
    'Joignez la capture du reçu et indiquez votre WhatsApp ou e-mail pour obtenir immédiatement votre code unique :',
    'Lade den Zahlungsbeleg hoch und gib WhatsApp oder E-Mail ein – dein Einmalcode erscheint sofort:',
    '上传付款成功截图并填写 WhatsApp 或邮箱，系统将立即为您生成专属激活码：',
    'पेमेंट स्क्रीनशॉट अपलोड करें और अपना WhatsApp या ईमेल लिखें, कोड तुरंत दिखेगा:',
    'أرفق لقطة إيصال الدفع وأدخل رقم واتساب أو بريدك للحصول على الرمز فورًا:'
  ],
  phBuyerContact: ['Tu teléfono WhatsApp o correo electrónico *', 'Your WhatsApp phone or email address *', 'Seu WhatsApp ou e-mail *', 'Votre WhatsApp ou adresse e-mail *', 'Deine WhatsApp-Nummer oder E-Mail *', '您的 WhatsApp 号码或电子邮箱 *', 'आपका WhatsApp नंबर या ईमेल *', 'رقم واتساب أو بريدك الإلكتروني *'],
  btnVerifyGen: ['⚡ Verificar comprobante y generar código', '⚡ Verify receipt & generate code', '⚡ Verificar comprovante e gerar código', '⚡ Vérifier le reçu et générer le code', '⚡ Beleg prüfen & Code erstellen', '⚡ 验证截图并生成激活码', '⚡ रसीद जांचें और कोड पाएं', '⚡ التحقق من الإيصال وإنشاء الرمز'],
  pwVerifiedTag: ['🎉 ¡PAGO VERIFICADO! TU CÓDIGO DE 1 SOLO USO:', '🎉 PAYMENT VERIFIED! YOUR SINGLE-USE CODE:', '🎉 PAGAMENTO VERIFICADO! SEU CÓDIGO ÚNICO:', '🎉 PAIEMENT VÉRIFIÉ ! VOTRE CODE UNIQUE :', '🎉 ZAHLUNG BESTÄTIGT! DEIN EINMALCODE:', '🎉 付款已验证！您的一次性激活码：', '🎉 भुगतान सत्यापित! आपका यूनिक कोड:', '🎉 تم تأكيد الدفع! رمزك لمرة واحدة:'],
  btnUseCodeNow: ['🔓 Usar este código y enviar mi regalo ahora', '🔓 Use this code & send my gift now', '🔓 Usar este código e enviar presente agora', '🔓 Utiliser ce code et envoyer mon cadeau', '🔓 Code jetzt nutzen & Geschenk teilen', '🔓 立即使用此激活码并发送礼物', '🔓 अभी यह कोड इस्तेमाल करें और तोहफा भेजें', '🔓 استخدم هذا الرمز وأرسل هديتي الآن'],
  btnSaveCodeWa: ['📲 Guardarme este código en mi WhatsApp', '📲 Save this code to my WhatsApp', '📲 Salvar este código no meu WhatsApp', '📲 Sauvegarder ce code sur mon WhatsApp', '📲 Code in meinem WhatsApp speichern', '📲 将激活码保存到我的 WhatsApp', '📲 यह कोड मेरे WhatsApp पर सेव करें', '📲 حفظ الرمز في واتساب الخاص بي'],
  pwHaveCode: ['🔑 ¿Ya tienes un código sin usar? Ingrésalo aquí:', '🔑 Already have an unused code? Enter it here:', '🔑 Já tem um código sem uso? Digite aqui:', '🔑 Vous avez déjà un code non utilisé ? Entrez-le ici :', '🔑 Hast du schon einen ungenutzten Code? Hier eingeben:', '🔑 已有未使用的激活码？在此输入：', '🔑 क्या आपके पास पहले से कोड है? यहाँ डालें:', '🔑 هل لديك رمز غير مستخدم؟ أدخله هنا:'],
  btnActivateCode: ['🔓 Activar', '🔓 Activate', '🔓 Ativar', '🔓 Activer', '🔓 Aktivieren', '🔓 激活', '🔓 एक्टिवेट', '🔓 تفعيل'],

  // Share & Reminder Modals
  shareTitle: ['🎁 ¡Tu regalo está listo!', '🎁 Your gift is ready!', '🎁 Seu presente está pronto!', '🎁 Votre cadeau est prêt !', '🎁 Dein Geschenk ist bereit!', '🎁 你的专属礼物已就绪！', '🎁 आपका तोहफा तैयार है!', '🎁 هديتك جاهزة!'],
  shareSub: ['Copia el enlace permanente o envíaselo directo por WhatsApp.', 'Copy the permanent link or send it directly via WhatsApp.', 'Copie o link permanente ou envie direto pelo WhatsApp.', 'Copiez le lien permanent ou envoyez-le sur WhatsApp.', 'Kopiere den permanenten Link oder sende ihn per WhatsApp.', '复制永久链接，或直接通过 WhatsApp 发送给对方。', 'स्थायी लिंक कॉपी करें या सीधे WhatsApp पर भेजें।', 'انسخ الرابط الدائم أو أرسله مباشرة عبر واتساب.'],
  shareLinkLbl: ['Enlace único del regalo', 'Unique gift link', 'Link único do presente', 'Lien unique du cadeau', 'Einzigartiger Geschenk-Link', '专属礼物链接', 'यूनिक गिफ्ट लिंक', 'رابط الهدية الفريد'],
  btnCopy: ['🔗 Copiar', '🔗 Copy', '🔗 Copiar', '🔗 Copier', '🔗 Kopieren', '🔗 复制', '🔗 कॉपी', '🔗 نسخ'],
  shareMsgLbl: ['Mensaje para acompañar el link', 'Message to send with your link', 'Mensagem para acompanhar o link', 'Message accompagnant le lien', 'Nachricht zum Link', '附带祝福语', 'लिंक के साथ संदेश', 'رسالة مرفقة مع الرابط'],
  btnSendWa: ['📲 Enviar a mi persona especial', '📲 Send via WhatsApp', '📲 Enviar no WhatsApp', '📲 Envoyer sur WhatsApp', '📲 Per WhatsApp senden', '📲 通过 WhatsApp 发送', '📲 WhatsApp पर भेजें', '📲 إرسال عبر واتساب'],
  btnPreviewRec: ['👀 Ver cómo lo recibirá', '👀 Preview recipient view', '👀 Ver como a pessoa vai receber', '👀 Voir l’aperçu destinataire', '👀 Empfänger-Ansicht testen', '👀 预览收礼人看到的画面', '👀 देखें उन्हें कैसा दिखेगा', '👀 معاينة كيف سيستلمها'],
  remTitle: ['⏰ Recordatorio Diario', '⏰ Daily Reminder', '⏰ Lembrete Diário', '⏰ Rappel Quotidien', '⏰ Tägliche Erinnerung', '⏰ 每日提醒', '⏰ दैनिक रिमाइंडर', '⏰ تذكير يومي'],
  remTimeLbl: ['Hora cada mañana', 'Morning reminder time', 'Horário toda manhã', 'Heure chaque matin', 'Uhrzeit jeden Morgen', '每天提醒时间', 'हर सुबह का समय', 'وقت التذكير كل صباح'],
  remWebBtn: ['🔔 Activar notificación', '🔔 Enable browser notification', '🔔 Ativar notificação', '🔔 Activer notification', '🔔 Benachrichtigung aktivieren', '🔔 开启浏览器通知', '🔔 नोटिफिकेशन चालू करें', '🔔 تفعيل الإشعارات'],
  remPhoneBtn: ['📱 Agregar alarma al celular', '📱 Add to phone calendar', '📱 Adicionar alarme no celular', '📱 Ajouter au calendrier mobile', '📱 Zum Handy-Kalender hinzufügen', '📱 添加到手机日历闹钟', '📱 फोन कैलेंडर में जोड़ें', '📱 إضافة منبه للهاتف']
};

function detectInitialLang() {
  const params = new URLSearchParams(window.location.search);
  const qLang = (params.get('lang') || '').toLowerCase();
  if (LANG_ORDER.includes(qLang)) return qLang;
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANG_ORDER.includes(saved)) return saved;
  } catch (e) {}
  const nav = (navigator.language || 'es').slice(0, 2).toLowerCase();
  return LANG_ORDER.includes(nav) ? nav : 'es';
}

let activeLang = detectInitialLang();
window.getActiveLang = function () { return activeLang; };

window.t = function (key, vars) {
  const tuple = TUPLE_DICT[key];
  if (!tuple) return key;
  const idx = Math.max(0, LANG_ORDER.indexOf(activeLang));
  let str = tuple[idx] || tuple[0] || '';
  if (vars && typeof vars === 'object') {
    Object.keys(vars).forEach((k) => {
      str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]);
    });
  }
  return str;
};

window.getLocalizedSupportMessage = function () {
  return window.t('supportWaMsg');
};

function applyLanguage(langCode, userTriggered) {
  const lang = LANG_ORDER.includes(langCode) ? langCode : 'es';
  activeLang = lang;
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) {}

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (TUPLE_DICT[key]) el.textContent = window.t(key);
  });

  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    const key = el.getAttribute('data-i18n-html');
    if (TUPLE_DICT[key]) el.innerHTML = window.t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (TUPLE_DICT[key]) el.setAttribute('placeholder', window.t(key));
  });

  document.querySelectorAll('.lang-select-control').forEach((sel) => {
    if (sel.value !== lang) sel.value = lang;
  });

  if (userTriggered && typeof renderCommercialPricing === 'function') {
    currentCurrency = lang === 'es' ? 'COP' : 'USD';
    if (activePayMethod) {
      activePayMethod = lang === 'es' ? 'nequi_daviplata' : 'paypal';
    }
  }

  // Re-render all dynamic views/modals so popups reflect the chosen language immediately
  if (typeof renderCommercialPricing === 'function') renderCommercialPricing();
  if (typeof renderHeader === 'function') renderHeader();
  if (typeof renderBentoGrid === 'function') renderBentoGrid();
  if (typeof syncDateRangeSummaryUI === 'function') syncDateRangeSummaryUI();
  if (typeof syncEditorStyleControls === 'function') syncEditorStyleControls();
  if (typeof refreshLandingPaletteI18n === 'function') refreshLandingPaletteI18n();
  const wizModal = document.getElementById('wizardModal');
  if (wizModal && wizModal.classList.contains('open') && typeof renderWizardStep === 'function') {
    renderWizardStep();
  }
  const pwModal = document.getElementById('paywallModal');
  if (pwModal && pwModal.classList.contains('open') && typeof refreshPaywallTexts === 'function') {
    refreshPaywallTexts();
  }
  const myCalsModal = document.getElementById('myCalendarsModal');
  if (myCalsModal && myCalsModal.classList.contains('open') && typeof window.renderMyCalendarsModal === 'function') {
    window.renderMyCalendarsModal();
  }
  const unwrapEl = document.getElementById('unwrapOverlay');
  if (unwrapEl && !unwrapEl.classList.contains('hidden') && typeof render3dWrapArt === 'function') {
    render3dWrapArt(appData.wrap || 'sobre', appData.recipient || 'Valentina', appData.sender || 'Sebastián');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const supportBtn = document.getElementById('floatingWaSupportBtn');
  if (typeof isRecipientViewMode === 'function' && isRecipientViewMode()) {
    if (supportBtn) supportBtn.classList.add('hidden');
  }

  document.querySelectorAll('.lang-select-control').forEach((sel) => {
    sel.addEventListener('change', (e) => applyLanguage(e.target.value, true));
  });

  if (supportBtn) {
    supportBtn.addEventListener('click', () => {
      if (typeof openSupportWhatsApp === 'function') openSupportWhatsApp();
    });
  }

  applyLanguage(activeLang, activeLang !== 'es');
});
