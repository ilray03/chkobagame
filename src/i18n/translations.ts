export type Language = 'en' | 'fr' | 'ar';

export interface Translations {
  dir: 'ltr' | 'rtl';
  brand: string;
  tagline: string;
  navPlay: string;
  navDownload: string;
  navRules: string;
  heroTitle: string;
  heroSubtitle: string;
  playNow: string;
  downloadApp: string;
  mode1v1Bot: string;
  mode1v1BotDesc: string;
  mode2v2Bot: string;
  mode2v2BotDesc: string;
  modeLocal: string;
  modeLocalDesc: string;
  modeOnline: string;
  modeOnlineDesc: string;
  difficulty: string;
  easy: string;
  medium: string;
  hard: string;
  targetScore: string;
  points: string;
  startMatch: string;
  players1v1: string;
  teams2v2: string;
  yourTurn: string;
  waitingTurn: string;
  tableLabel: string;
  deckRemaining: string;
  roundLabel: string;
  teamA: string;
  teamB: string;
  youLabel: string;
  opponentLabel: string;
  chkobaBanner: string;
  hayyaBanner: string;
  selectCaptureHint: string;
  dropCardBtn: string;
  captureComboBtn: string;
  passDeviceTitle: string;
  passDeviceDesc: string;
  readyToPlay: string;
  roundSummaryTitle: string;
  matchWinnerTitle: string;
  nextRound: string;
  playAgain: string;
  backToLobby: string;
  carta: string;
  dinari: string;
  hayya: string;
  bermila: string;
  chkobas: string;
  totalRoundPts: string;
  tieNoPoints: string;
  soundSettings: string;
  soundOn: string;
  soundMuted: string;
  testSound: string;
  onlineTitle: string;
  createRoom: string;
  joinRoom: string;
  roomCodePlaceholder: string;
  yourName: string;
  copyCode: string;
  copied: string;
  waitingPlayers: string;
  fillWithBots: string;
  startOnlineMatch: string;
  leaveRoom: string;
  connected: string;
  connecting: string;
  downloadHeroTitle: string;
  downloadHeroSub: string;
  pwaTitle: string;
  pwaDesc: string;
  installPwaBtn: string;
  pwaInstalled: string;
  windowsTitle: string;
  windowsDesc: string;
  downloadExeBtn: string;
  androidTitle: string;
  androidDesc: string;
  downloadApkBtn: string;
  portableTitle: string;
  portableDesc: string;
  downloadPortableBtn: string;
  iosGuideTitle: string;
  iosGuideSteps: string[];
  rulesTitle: string;
  rulesSubtitle: string;
  suitsTitle: string;
  scoringTitle: string;
  rulesDeckDesc: string;
  rulesPlayDesc: string;
  rulesExactDesc: string;
  rulesSumDesc: string;
  rulesChkobaDesc: string;
  quickChat: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    dir: 'ltr',
    brand: 'Chkoba Café',
    tagline: 'Authentic Tunisian Card Game',
    navPlay: 'Play',
    navDownload: 'Download PC & Phone',
    navRules: 'Rules',
    heroTitle: 'Tunisian Chkoba, Anytime.',
    heroSubtitle:
      'Challenge Smart AI in 1v1 or 2v2, pass & play with friends on one screen, or create an instant online room code. Crisp sound effects & offline support.',
    playNow: 'Play Now',
    downloadApp: 'Download for PC & Phone',
    mode1v1Bot: '1v1 vs Bot',
    mode1v1BotDesc: 'Classic duel against adjustable Tunisian café AI.',
    mode2v2Bot: '2v2 vs Bots',
    mode2v2BotDesc: 'Team up with an AI partner against two AI rivals.',
    modeLocal: 'Local Pass & Play',
    modeLocalDesc: '1v1 or 2v2 on the same phone or PC with privacy screen.',
    modeOnline: 'Online with Friends',
    modeOnlineDesc: 'Host or join a 1v1 or 2v2 room code from any device.',
    difficulty: 'AI Level',
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    targetScore: 'Match Target',
    points: 'pts',
    startMatch: 'Start Match',
    players1v1: '1v1 Duel',
    teams2v2: '2v2 Teams',
    yourTurn: 'Your Turn — Pick a card',
    waitingTurn: 'Turn:',
    tableLabel: 'Table',
    deckRemaining: 'Deck',
    roundLabel: 'Round',
    teamA: 'Team A',
    teamB: 'Team B',
    youLabel: 'You',
    opponentLabel: 'Rival',
    chkobaBanner: 'CHKOBA! +1',
    hayyaBanner: 'EL HAYYA! (7 Dinari)',
    selectCaptureHint: 'Choose which cards to capture or tap a highlighted option:',
    dropCardBtn: 'Drop on Table',
    captureComboBtn: 'Capture',
    passDeviceTitle: 'Pass Device',
    passDeviceDesc: 'Hand the screen to:',
    readyToPlay: 'Reveal My Cards',
    roundSummaryTitle: 'Round Summary',
    matchWinnerTitle: 'Match Complete!',
    nextRound: 'Deal Next Round',
    playAgain: 'Play Again',
    backToLobby: 'Back to Lobby',
    carta: 'Carta (Most Cards)',
    dinari: 'Dinari (Most Coins)',
    hayya: 'El Hayya (7 Dinari)',
    bermila: 'El Bermila (7s & 6s)',
    chkobas: 'Chkobet (Sweeps)',
    totalRoundPts: 'Round Points',
    tieNoPoints: 'Tie (0)',
    soundSettings: 'Sound FX',
    soundOn: 'Sound On',
    soundMuted: 'Muted',
    testSound: 'Test Chkoba SFX',
    onlineTitle: 'Online Multiplayer Room',
    createRoom: 'Create Room',
    joinRoom: 'Join Room',
    roomCodePlaceholder: 'Enter 4-digit code (e.g. 4829)',
    yourName: 'Your Nickname',
    copyCode: 'Copy Code',
    copied: 'Copied!',
    waitingPlayers: 'Seated Players',
    fillWithBots: 'Empty seats can be filled with Bots when starting.',
    startOnlineMatch: 'Start Online Match',
    leaveRoom: 'Leave Room',
    connected: 'Connected',
    connecting: 'Connecting...',
    downloadHeroTitle: 'Play Chkoba on PC, Android & iPhone',
    downloadHeroSub:
      'Install instantly as an offline app (PWA), download the Windows desktop installer, Android APK, or single-file Offline Edition.',
    pwaTitle: 'Instant App Install (PC & Phone)',
    pwaDesc:
      'Works 100% offline with sound effects and zero app store wait. Supported on Chrome, Edge, Android, and iPhone Safari.',
    installPwaBtn: 'Install App Now',
    pwaInstalled: 'App Ready / Installed',
    windowsTitle: 'Windows PC Edition (.exe)',
    windowsDesc:
      'Native desktop window packaged with Electron. Download the latest release build from GitHub Releases.',
    downloadExeBtn: 'Download Windows (.exe)',
    androidTitle: 'Android Mobile (.apk)',
    androidDesc:
      'Native Android APK built via Capacitor & GitHub Actions for smooth full-screen touch play.',
    downloadApkBtn: 'Download Android (.apk)',
    portableTitle: 'Portable Offline HTML',
    portableDesc:
      'Single self-contained HTML file you can save on a USB drive, PC, or phone and open anytime without internet.',
    downloadPortableBtn: 'Download Offline HTML',
    iosGuideTitle: 'iPhone / iPad Quick Install',
    iosGuideSteps: [
      'Open this page in Safari on your iPhone or iPad.',
      'Tap the Share button at the bottom of Safari.',
      'Scroll down and tap "Add to Home Screen", then tap Add.',
    ],
    rulesTitle: 'How to Play Tunisian Chkoba',
    rulesSubtitle: 'Master the classic 40-card café game in 2 minutes.',
    suitsTitle: 'The 4 Traditional Suits',
    scoringTitle: 'Round Scoring (4 Base Points + Chkobet)',
    rulesDeckDesc:
      '40 cards total: 4 suits (Dinari, Kopa, Spada, Bastoni) numbered 1 to 10 (8 = Jack, 9 = Queen, 10 = King).',
    rulesPlayDesc:
      '4 cards start face-up on the table, and 3 cards are dealt to each player per deal.',
    rulesExactDesc:
      'Exact Match Priority: If a single card on the table has the same number as your card, you MUST capture that single card.',
    rulesSumDesc:
      'Sum Capture: Otherwise, capture 2 or more table cards whose numbers add up to your card. If no capture is possible, drop your card onto the table.',
    rulesChkobaDesc:
      'Chkoba Sweep: Clearing all remaining table cards (except on the final card of the round) scores +1 Chkoba point!',
    quickChat: 'Reactions',
  },
  fr: {
    dir: 'ltr',
    brand: 'Chkoba Café',
    tagline: 'Jeu de Cartes Tunisien Authentique',
    navPlay: 'Jouer',
    navDownload: 'Télécharger PC & Mobile',
    navRules: 'Règles',
    heroTitle: 'La Chkoba Tunisienne, Partout.',
    heroSubtitle:
      'Affrontez une IA intelligente en 1v1 ou 2v2, jouez à tour de rôle sur un seul écran ou en ligne avec un code de salon. Effets sonores inclus.',
    playNow: 'Jouer Maintenant',
    downloadApp: 'Télécharger PC & Téléphone',
    mode1v1Bot: '1v1 vs Bot',
    mode1v1BotDesc: 'Duel classique contre une IA réglable.',
    mode2v2Bot: '2v2 vs Bots',
    mode2v2BotDesc: 'Faites équipe avec un partenaire IA contre deux adversaires.',
    modeLocal: 'Local (Même Écran)',
    modeLocalDesc: '1v1 ou 2v2 sur le même appareil avec écran de confidentialité.',
    modeOnline: 'En Ligne (Amis)',
    modeOnlineDesc: 'Créez ou rejoignez un salon 1v1 ou 2v2 avec un code.',
    difficulty: 'Niveau IA',
    easy: 'Facile',
    medium: 'Moyen',
    hard: 'Difficile',
    targetScore: 'Score Cible',
    points: 'pts',
    startMatch: 'Lancer la Partie',
    players1v1: 'Duel 1v1',
    teams2v2: 'Équipes 2v2',
    yourTurn: 'Votre Tour — Choisissez une carte',
    waitingTurn: 'Tour :',
    tableLabel: 'Table',
    deckRemaining: 'Pioche',
    roundLabel: 'Manche',
    teamA: 'Équipe A',
    teamB: 'Équipe B',
    youLabel: 'Vous',
    opponentLabel: 'Adversaire',
    chkobaBanner: 'CHKOBA ! +1',
    hayyaBanner: 'EL HAYYA ! (7 Dinari)',
    selectCaptureHint: 'Choisissez la capture souhaitée :',
    dropCardBtn: 'Poser sur la table',
    captureComboBtn: 'Capturer',
    passDeviceTitle: 'Passez l’appareil',
    passDeviceDesc: 'Donnez l’écran à :',
    readyToPlay: 'Voir mes cartes',
    roundSummaryTitle: 'Bilan de la Manche',
    matchWinnerTitle: 'Fin de Partie !',
    nextRound: 'Manche Suivante',
    playAgain: 'Rejouer',
    backToLobby: 'Retour au Menu',
    carta: 'Carta (Plus de cartes)',
    dinari: 'Dinari (Plus de carreaux)',
    hayya: 'El Hayya (7 de Dinari)',
    bermila: 'El Bermila (7 & 6)',
    chkobas: 'Chkobet (Raffles)',
    totalRoundPts: 'Points de la Manche',
    tieNoPoints: 'Égalité (0)',
    soundSettings: 'Effets Sonores',
    soundOn: 'Son Activé',
    soundMuted: 'Muet',
    testSound: 'Tester le son Chkoba',
    onlineTitle: 'Salon Multijoueur En Ligne',
    createRoom: 'Créer un Salon',
    joinRoom: 'Rejoindre un Salon',
    roomCodePlaceholder: 'Code à 4 chiffres (ex: 4829)',
    yourName: 'Votre Pseudo',
    copyCode: 'Copier',
    copied: 'Copié !',
    waitingPlayers: 'Joueurs dans le salon',
    fillWithBots: 'Les places vides seront remplies par des Bots au lancement.',
    startOnlineMatch: 'Démarrer le Match',
    leaveRoom: 'Quitter le Salon',
    connected: 'Connecté',
    connecting: 'Connexion...',
    downloadHeroTitle: 'Téléchargez Chkoba sur PC, Android & iPhone',
    downloadHeroSub:
      'Installez l’application hors-ligne (PWA) en un clic, ou téléchargez la version Windows (.exe), Android (.apk) ou HTML portable.',
    pwaTitle: 'Installation Instantanée (PC & Mobile)',
    pwaDesc:
      'Fonctionne 100% hors-ligne avec effets sonores. Compatible Chrome, Edge, Android et Safari iOS.',
    installPwaBtn: 'Installer l’App',
    pwaInstalled: 'App Prête / Installée',
    windowsTitle: 'Édition Windows PC (.exe)',
    windowsDesc:
      'Application bureau native packagée avec Electron via GitHub Releases.',
    downloadExeBtn: 'Télécharger Windows (.exe)',
    androidTitle: 'Mobile Android (.apk)',
    androidDesc:
      'APK Android natif compilé avec Capacitor & GitHub Actions pour jouer en plein écran.',
    downloadApkBtn: 'Télécharger Android (.apk)',
    portableTitle: 'Version HTML Portable Hors-Ligne',
    portableDesc:
      'Un seul fichier HTML autonome à enregistrer sur PC ou téléphone, jouable sans internet.',
    downloadPortableBtn: 'Télécharger HTML Hors-Ligne',
    iosGuideTitle: 'Installation sur iPhone / iPad',
    iosGuideSteps: [
      'Ouvrez cette page dans Safari sur votre iPhone ou iPad.',
      'Appuyez sur le bouton Partager en bas de l’écran.',
      'Choisissez « Sur l’écran d’accueil » puis validez.',
    ],
    rulesTitle: 'Comment Jouer à la Chkoba',
    rulesSubtitle: 'Maîtrisez le jeu traditionnel tunisien à 40 cartes.',
    suitsTitle: 'Les 4 Familles Traditionnelles',
    scoringTitle: 'Décompte des Points',
    rulesDeckDesc:
      '40 cartes : 4 enseignes (Dinari, Kopa, Spada, Bastoni) numérotées de 1 à 10 (8 = Valet, 9 = Dame, 10 = Roi).',
    rulesPlayDesc:
      '4 cartes sont posées sur la table au départ, puis 3 cartes sont distribuées à chaque joueur.',
    rulesExactDesc:
      'Priorité à la valeur exacte : Si une carte sur la table a la même valeur que votre carte, vous devez prendre cette carte.',
    rulesSumDesc:
      'Capture par somme : Sinon, prenez 2 cartes ou plus dont la somme égale votre carte. Sinon, posez votre carte sur la table.',
    rulesChkobaDesc:
      'Chkoba : Vider entièrement la table (hors tout dernier pli de la manche) rapporte +1 point Chkoba !',
    quickChat: 'Réactions',
  },
  ar: {
    dir: 'rtl',
    brand: 'قهوة الشكبة',
    tagline: 'لعبة الشكبة التونسية الأصلية',
    navPlay: 'العب',
    navDownload: 'تحميل للكمبيوتر والهاتف',
    navRules: 'القوانين',
    heroTitle: 'الشكبة التونسية، في كل وقت.',
    heroSubtitle:
      'العب ضد الذكاء الاصطناعي (1 ضد 1 أو 2 ضد 2)، أو مع أصدقائك على نفس الجهاز أو أونلاين بكود الغرفة. مؤثرات صوتية كاملة وعمل بدون أنترنت.',
    playNow: 'ابدأ اللعب',
    downloadApp: 'تحميل للكمبيوتر والهاتف',
    mode1v1Bot: '1 ضد 1 مع البوت',
    mode1v1BotDesc: 'تحدي مباشر ضد ذكاء اصطناعي بمستويات مختلفة.',
    mode2v2Bot: '2 ضد 2 مع البوت',
    mode2v2BotDesc: 'فريقان: أنت وشريك بوت ضد خصمين.',
    modeLocal: 'لعب محلي (نفس الجهاز)',
    modeLocalDesc: '1 ضد 1 أو 2 ضد 2 على نفس الهاتف أو الكمبيوتر.',
    modeOnline: 'أونلاين مع الأصدقاء',
    modeOnlineDesc: 'أنشئ غرفة أو انضم برمز الغرفة من أي جهاز.',
    difficulty: 'مستوى الذكاء',
    easy: 'سهل',
    medium: 'متوسط',
    hard: 'صعب',
    targetScore: 'نقاط الفوز',
    points: 'نقطة',
    startMatch: 'ابدأ الطرح',
    players1v1: '1 ضد 1',
    teams2v2: 'فرق 2 ضد 2',
    yourTurn: 'دورك — اختر ورقة',
    waitingTurn: 'الدور:',
    tableLabel: 'الطاولة',
    deckRemaining: 'الباقي',
    roundLabel: 'الجولة',
    teamA: 'فريق أ',
    teamB: 'فريق ب',
    youLabel: 'أنت',
    opponentLabel: 'الخصم',
    chkobaBanner: 'شكبة! +1',
    hayyaBanner: 'الحية! (7 ديناري)',
    selectCaptureHint: 'اختر الأوراق التي تريد أخذها:',
    dropCardBtn: 'إلقاء على الطاولة',
    captureComboBtn: 'أخذ',
    passDeviceTitle: 'مرر الجهاز',
    passDeviceDesc: 'سلم الشاشة إلى:',
    readyToPlay: 'إظهار أوراقي',
    roundSummaryTitle: 'نتيجة الجولة',
    matchWinnerTitle: 'انتهت المباراة!',
    nextRound: 'الجولة التالية',
    playAgain: 'العب مجدداً',
    backToLobby: 'العودة للقائمة',
    carta: 'الكارطة (أكثر أوراق)',
    dinari: 'الديناري (أكثر ديناري)',
    hayya: 'الحية (7 ديناري)',
    bermila: 'البرميلة (السبعات والستات)',
    chkobas: 'الشكبات',
    totalRoundPts: 'نقاط الجولة',
    tieNoPoints: 'تعادل (0)',
    soundSettings: 'الصوت',
    soundOn: 'الصوت مفعل',
    soundMuted: 'صامت',
    testSound: 'تجربة صوت الشكبة',
    onlineTitle: 'غرفة اللعب أونلاين',
    createRoom: 'إنشاء غرفة',
    joinRoom: 'انضمام لغرفة',
    roomCodePlaceholder: 'أدخل رمز الغرفة (مثلاً 4829)',
    yourName: 'اسمك',
    copyCode: 'نسخ الرمز',
    copied: 'تم النسخ!',
    waitingPlayers: 'اللاعبون في الغرفة',
    fillWithBots: 'الأماكن الفارغة يمكن ملؤها بالبوت عند البدء.',
    startOnlineMatch: 'بدء المباراة',
    leaveRoom: 'مغادرة الغرفة',
    connected: 'متصل',
    connecting: 'جاري الاتصال...',
    downloadHeroTitle: 'حمّل الشكبة للكمبيوتر، الأندرويد والآيفون',
    downloadHeroSub:
      'ثبّت التطبيق مباشرة على جهازك للعمل بدون أنترنت، أو حمّل نسخة الويندوز والأندرويد أو ملف HTML المحمول.',
    pwaTitle: 'تثبيت فوري (كمبيوتر وهاتف)',
    pwaDesc:
      'يعمل 100% بدون أنترنت مع جميع المؤثرات الصوتية على Chrome و Edge والأندرويد والآيفون.',
    installPwaBtn: 'تثبيت التطبيق الآن',
    pwaInstalled: 'التطبيق جاهز / مثبّت',
    windowsTitle: 'نسخة ويندوز (.exe)',
    windowsDesc: 'تطبيق سطح مكتب كامل للويندوز عبر GitHub Releases.',
    downloadExeBtn: 'تحميل للويندوز (.exe)',
    androidTitle: 'تطبيق أندرويد (.apk)',
    androidDesc: 'ملف APK للأندرويد للعب بملء الشاشة باللمس.',
    downloadApkBtn: 'تحميل للأندرويد (.apk)',
    portableTitle: 'نسخة محمولة بدون أنترنت (HTML)',
    portableDesc: 'ملف واحد يعمل مباشرة على أي متصفح في الهاتف أو الكمبيوتر بدون أنترنت.',
    downloadPortableBtn: 'تحميل النسخة المحمولة',
    iosGuideTitle: 'التثبيت على آيفون / آيباد',
    iosGuideSteps: [
      'افتح هذه الصفحة عبر متصفح Safari.',
      'اضغط على زر المشاركة (Share) في الأسفل.',
      'اختر "إضافة إلى الشاشة الرئيسية" ثم اضغط إضافة.',
    ],
    rulesTitle: 'قوانين لعبة الشكبة التونسية',
    rulesSubtitle: 'تعلّم اللعبة التقليدية ذات 40 ورقة في دقيقتين.',
    suitsTitle: 'الأصناف الأربعة',
    scoringTitle: 'احتساب النقاط',
    rulesDeckDesc:
      '40 ورقة: 4 أصناف (ديناري، كوبا، سبادة، باستوني) من 1 إلى 10 (8 = فاليه، 9 = دام، 10 = روا).',
    rulesPlayDesc:
      'توضع 4 أوراق مكشوفة على الطاولة في البداية، ويتم توزيع 3 أوراق لكل لاعب في كل دورة.',
    rulesExactDesc:
      'أولوية المطابقة: إذا وجدت ورقة واحدة على الطاولة بنفس رقم ورقتك، يجب أخذ تلك الورقة.',
    rulesSumDesc:
      'أخذ المجموع: إذا لم توجد مطابقة، يمكنك أخذ ورقتين أو أكثر مجموعها يساوي ورقتك. وإلا تُرمى الورقة على الطاولة.',
    rulesChkobaDesc:
      'الشكبة: تنظيف الطاولة بالكامل (ما عدا آخر ورقة في الجولة) يمنحك +1 نقطة شكبة!',
    quickChat: 'تفاعلات',
  },
};
