/* Lingue delle presentazioni: una sola regola per tutti i motori.
   - 9 lingue: it, en, fr, es, bn, ary, ar, zh, wo. La lingua scelta vale per tutte le lezioni.
   - Ogni lezione può avere lingue/<lingua>.json (dichiarati in data-lingue): { "testo italiano": "traduzione" }. La chiave è il testo italiano
     esatto della lezione: se il testo cambia, la vecchia traduzione non compare più e torna l'italiano.
   - Il pannello T e le domande chiedono la traduzione con Lingue.t(); didascalie, dettagli e glossari sono tradotti
     direttamente nella pagina. Ciò che non è tradotto resta in italiano: mai testi inventati o misti nella stessa frase.
   - Copertura e chiavi: node verifiche/traduzioni.mjs. Va caricato prima di domande.js e del motore. */
(function () {
  'use strict';
  var d = document;
  var ELENCO = [['it', 'Italiano'], ['en', 'English'], ['fr', 'Français'], ['es', 'Español'], ['bn', 'বাংলা'], ['ary', 'الدارجة'], ['ar', 'العربية'], ['zh', '中文'], ['wo', 'Wolof']];
  var RTL = {ar: 1, ary: 1}, CHIAVI = ['lez-lang', 'prei-lang', 'egi-lang'];
  /* en e fr compaiono solo nelle lezioni che hanno già il file: <script src="…/lingue.js" data-lingue="en,fr,bn"> */
  var FILE = ((d.currentScript && d.currentScript.dataset.lingue) || '').split(',').filter(Boolean);
  ELENCO = ELENCO.filter(function (x) { return (x[0] !== 'en' && x[0] !== 'fr') || FILE.indexOf(x[0]) >= 0; });
  var ok = function (l) { return ELENCO.some(function (x) { return x[0] === l; }); };
  var lang = 'it', dati = {it: {}}, attesa = {};
  try { for (var i = 0; i < CHIAVI.length; i++) { var v = localStorage.getItem(CHIAVI[i]); if (ok(v)) { lang = v; break; } } } catch (e) {}
  var salva = function () { try { CHIAVI.forEach(function (k) { localStorage.setItem(k, lang); }); } catch (e) {} };
  if (lang !== 'it') salva();

  /* parole dell'interfaccia uguali in tutte le lezioni e formule ricorrenti (pagine del libro, ritorno a una slide), nello stesso ordine
     dell'italiano. «{}» è una parte variabile: un numero, una data o un altro testo, che si traduce a sua volta.
     Anche i file delle lezioni possono avere chiavi con «{}» (elencate in verifiche/traduzioni-composte.json). */
  var COMUNI = {}, CHIAVE = 'Libro|Storia|Opere|Popoli|Sul libro non c’è|Non c’è sul libro|Non c\'è sul libro|Apri in una nuova scheda ↗|Prova tu|Risposta|Domanda|Capitolo|opera o evento|→ viaggi \u00a0 ✝ dove morì (secondo la tradizione)|Vai alla slide →|Indice|Chiudi|Fine|Inizia|Avanti|Prima|Seconda|Terza|Risultati|Ricomincia|Testo|Tocca o pizzica per ingrandire, trascina per spostare.|Questa slide non ha testo.|Traduzione non disponibile. Riprova cambiando lingua.|Questa scheda è ancora vuota.|Tocca la pagina per ingrandirla: si allarga a tutto schermo e puoi leggerla muovendo il puntatore.|Libro, pagina {}.|Libro di testo, pagina {}.|Questa slide corrisponde alla pagina {} del libro. Tocca la pagina per ingrandire e leggere.|↩ Torna alla slide {} · {}|Riprendi dalla slide {} · {}|Caricamento… {}|Modello 3D: {}|→ {}|· {}|Risultati · {}|Capitolo {}|Domanda {}|Libro, pag. {}|Libro, p. {}|Libro, pp. {}|pag. {}|circa {}|{} circa'.split('|');
  var PAROLE = {
    en: 'Book|History|Works|Peoples|Not in the book|Not in the book|Not in the book|Open in a new tab ↗|Try it yourself|Answer|Question|Chapter|work or event|→ journeys \u00a0 ✝ where he died (according to tradition)|Go to the slide →|Index|Close|End|Start|Next|First year|Second year|Third year|Results|Start again|Text|Tap or pinch to zoom in, drag to move.|This slide has no text.|Translation not available. Try changing the language again.|This card is still empty.|Tap the page to enlarge it: it fills the screen and you can read it by moving the pointer.|Book, page {}.|Textbook, page {}.|This slide matches page {} of the book. Tap the page to enlarge and read it.|↩ Back to slide {} · {}|Continue from slide {} · {}|Loading… {}|3D model: {}|→ {}|· {}|Results · {}|Chapter {}|Question {}|Book, p. {}|Book, p. {}|Book, pp. {}|p. {}|about {}|about {}',
    fr: 'Livre|Histoire|Œuvres|Peuples|Pas dans le livre|Pas dans le livre|Pas dans le livre|Ouvrir dans un nouvel onglet ↗|À toi d’essayer|Réponse|Question|Chapitre|œuvre ou événement|→ voyages \u00a0 ✝ où il mourut (selon la tradition)|Aller à la diapositive →|Sommaire|Fermer|Fin|Commencer|Suivant|1re année|2e année|3e année|Résultats|Recommencer|Texte|Touche ou pince pour agrandir, fais glisser pour déplacer.|Cette diapositive n’a pas de texte.|Traduction non disponible. Réessaie en changeant de langue.|Cette fiche est encore vide.|Touche la page pour l’agrandir : elle remplit l’écran et tu peux la lire en déplaçant le pointeur.|Livre, page {}.|Manuel, page {}.|Cette diapositive correspond à la page {} du livre. Touche la page pour l’agrandir et la lire.|↩ Revenir à la diapositive {} · {}|Reprendre à la diapositive {} · {}|Chargement… {}|Modèle 3D : {}|→ {}|· {}|Résultats · {}|Chapitre {}|Question {}|Livre, p. {}|Livre, p. {}|Livre, p. {}|p. {}|vers {}|vers {}',
    es: 'Libro|Historia|Obras|Pueblos|No está en el libro|No está en el libro|No está en el libro|Abrir en una pestaña nueva ↗|Prueba tú|Respuesta|Pregunta|Capítulo|obra o acontecimiento|→ viajes \u00a0 ✝ dónde murió (según la tradición)|Ir a la diapositiva →|Índice|Cerrar|Fin|Empezar|Siguiente|1.º curso|2.º curso|3.º curso|Resultados|Volver a empezar|Texto|Toca o pellizca para ampliar, arrastra para mover.|Esta diapositiva no tiene texto.|Traducción no disponible. Prueba a cambiar de idioma otra vez.|Esta ficha todavía está vacía.|Toca la página para ampliarla: ocupa toda la pantalla y puedes leerla moviendo el puntero.|Libro, página {}.|Libro de texto, página {}.|Esta diapositiva corresponde a la página {} del libro. Toca la página para ampliarla y leerla.|↩ Volver a la diapositiva {} · {}|Continuar desde la diapositiva {} · {}|Cargando… {}|Modelo 3D: {}|→ {}|· {}|Resultados · {}|Capítulo {}|Pregunta {}|Libro, pág. {}|Libro, pág. {}|Libro, págs. {}|pág. {}|hacia {}|hacia {}',
    bn: 'বই|ইতিহাস|শিল্পকর্ম|জনগোষ্ঠী|বইতে নেই|বইতে নেই|বইতে নেই|নতুন ট্যাবে খোলো ↗|নিজে চেষ্টা করো|উত্তর|প্রশ্ন|অধ্যায়|শিল্পকর্ম বা ঘটনা|→ যাত্রা \u00a0 ✝ যেখানে তাঁর মৃত্যু হয় (প্রচলিত বিশ্বাস অনুযায়ী)|স্লাইডে যাও →|সূচিপত্র|বন্ধ করো|শেষ|শুরু করো|পরবর্তী|প্রথম বর্ষ|দ্বিতীয় বর্ষ|তৃতীয় বর্ষ|ফলাফল|আবার শুরু করো|লেখা|বড় করতে ছোঁও বা দুই আঙুল ছড়াও, সরাতে টেনে নাও।|এই স্লাইডে কোনো লেখা নেই।|অনুবাদ পাওয়া যাচ্ছে না। ভাষা বদলে আবার চেষ্টা করো।|এই কার্ডটি এখনও খালি।|পাতাটি বড় করতে ছোঁও: এটি পুরো পর্দা জুড়ে আসে, পয়েন্টার সরিয়ে পড়তে পারো।|বই, পৃষ্ঠা {}।|পাঠ্যবই, পৃষ্ঠা {}।|এই স্লাইডটি বইয়ের {} নম্বর পৃষ্ঠার সঙ্গে মেলে। বড় করে পড়তে পাতাটি ছোঁও।|↩ স্লাইড {}-এ ফিরে যাও · {}|স্লাইড {} থেকে আবার শুরু করো · {}|লোড হচ্ছে… {}|৩ডি মডেল: {}|→ {}|· {}|ফলাফল · {}|অধ্যায় {}|প্রশ্ন {}|বই, পৃ. {}|বই, পৃ. {}|বই, পৃ. {}|পৃ. {}|আনুমানিক {}|আনুমানিক {}',
    ary: 'الكتاب|التاريخ|الأعمال|الشعوب|ما كاينش فالكتاب|ما كاينش فالكتاب|ما كاينش فالكتاب|حلّ فصفحة جديدة ↗|جرّب نتا|الجواب|السؤال|الفصل|عمل فني ولا حدث|→ الأسفار \u00a0 ✝ فين مات (على حساب التقليد)|سير للشريحة →|الفهرس|سدّ|النهاية|بدا|اللي من بعد|العام الأول|العام الثاني|العام الثالث|النتائج|عاود من الأول|النص|قيس ولا وسّع بصبعانك باش تكبّر، وجرّ باش تحرّك.|هاد الشريحة ما فيهاش نص.|الترجمة ما كايناش. عاود جرّب وبدّل اللغة.|هاد البطاقة باقي خاوية.|قيس الصفحة باش تكبّرها: كتعمّر الشاشة كاملة وتقدر تقراها وانت كتحرّك المؤشر.|الكتاب، الصفحة {}.|الكتاب المدرسي، الصفحة {}.|هاد الشريحة كتوافق الصفحة {} من الكتاب. قيس الصفحة باش تكبّرها وتقراها.|↩ رجع للشريحة {} · {}|كمّل من الشريحة {} · {}|كيتحمّل… {}|نموذج ثلاثي الأبعاد: {}|→ {}|· {}|النتائج · {}|الفصل {}|السؤال {}|الكتاب، ص. {}|الكتاب، ص. {}|الكتاب، ص. {}|ص. {}|حوالي {}|حوالي {}',
    ar: 'الكتاب|التاريخ|الأعمال|الشعوب|غير موجود في الكتاب|غير موجود في الكتاب|غير موجود في الكتاب|افتح في علامة تبويب جديدة ↗|جرّب بنفسك|الجواب|السؤال|الفصل|عمل فني أو حدث|→ الرحلات \u00a0 ✝ مكان وفاته (بحسب التقليد)|اذهب إلى الشريحة →|الفهرس|إغلاق|النهاية|ابدأ|التالي|السنة الأولى|السنة الثانية|السنة الثالثة|النتائج|ابدأ من جديد|النص|المس أو باعد بإصبعيك للتكبير، واسحب للتحريك.|هذه الشريحة لا تحتوي على نص.|الترجمة غير متاحة. حاول مرة أخرى بتغيير اللغة.|هذه البطاقة لا تزال فارغة.|المس الصفحة لتكبيرها: تملأ الشاشة كلها ويمكنك قراءتها بتحريك المؤشر.|الكتاب، الصفحة {}.|الكتاب المدرسي، الصفحة {}.|تقابل هذه الشريحة الصفحة {} من الكتاب. المس الصفحة لتكبيرها وقراءتها.|↩ عُد إلى الشريحة {} · {}|تابع من الشريحة {} · {}|جارٍ التحميل… {}|نموذج ثلاثي الأبعاد: {}|→ {}|· {}|النتائج · {}|الفصل {}|السؤال {}|الكتاب، ص. {}|الكتاب، ص. {}|الكتاب، ص. {}|ص. {}|نحو {}|نحو {}',
    zh: '课本|历史|作品|民族|课本中没有|课本中没有|课本中没有|在新标签页中打开 ↗|你来试试|答案|问题|章|作品或事件|→ 旅程 \u00a0 ✝ 去世地点（据传统说法）|前往幻灯片 →|目录|关闭|结束|开始|下一步|一年级|二年级|三年级|结果|重新开始|文字|点按或双指张开可放大，拖动可移动。|这张幻灯片没有文字。|暂无翻译。请切换语言再试一次。|这张卡片还是空的。|点按书页即可放大：它会铺满屏幕，移动指针就能阅读。|课本，第{}页。|教科书，第{}页。|这张幻灯片对应课本第{}页。点按书页可放大阅读。|↩ 返回第{}张幻灯片 · {}|从第{}张幻灯片继续 · {}|加载中… {}|三维模型：{}|→ {}|· {}|结果 · {}|第{}章|问题{}|课本，第{}页|课本，第{}页|课本，第{}页|第{}页|约{}|约{}',
    wo: 'Téere|Taarix|Liggéey yi|Xeet yi|Nekkul ci téere bi|Nekkul ci téere bi|Nekkul ci téere bi|Ubbi ko ci xët wu bees ↗|Jéemal yow|Tontu|Laaj|Pàcc|liggéey walla xew-xew|→ tukki yi \u00a0 ✝ fi mu faatoo (ni ko aada waxee)|Demal ci slide bi →|Tëralin|Tëjal|Jeex|Tàmbalil|Topp|At mu njëkk|Ñaareelu at|Ñetteelu at|Njariñ yi|Tàmbaliwaat|Mbind mi|Bësal walla yaatalal ak say baaraam ngir màggal, diril ngir toxal.|Slide bii amul mbind.|Tekki bi amul. Jéemaatal, soppi làkk wi.|Kàrt bii deful dara ba tey.|Bësal xët wi ngir màggal ko: dafay fees ekraŋ bi, nga mën koo jàng ci yëngal pointeur bi.|Téere, xët {}.|Téere lekkool, xët {}.|Slide bii mooy xët {} ci téere bi. Bësal xët wi ngir màggal ko te jàng ko.|↩ Dellul ci slide {} · {}|Tàmbaliwaatal ci slide {} · {}|Mu ngi yeb… {}|Modeelu 3D: {}|→ {}|· {}|Njariñ yi · {}|Pàcc {}|Laaj {}|Téere, x. {}|Téere, x. {}|Téere, x. {}|x. {}|lu jege {}|lu jege {}'
  };
  Object.keys(PAROLE).forEach(function (l) { COMUNI[l] = {}; PAROLE[l].split('|').forEach(function (x, i) { COMUNI[l][CHIAVE[i]] = x; }); });
  /* linee del tempo, mappe, modelli 3D e guida: [it, en, fr, es, bn, ary, ar, zh, wo] */
  [
    ["Tutto", "All", "Tout", "Todo", "সব", "كلشي", "الكل", "全部", "Lépp"],
    ["Tutta la mappa", "Whole map", "Toute la carte", "Todo el mapa", "পুরো মানচিত্র", "الخريطة كاملة", "الخريطة كاملة", "整张地图", "Kàrt gi yépp"],
    ["Rimetti a posto", "Reset", "Remettre en place", "Volver a colocar", "আগের জায়গায় রাখো", "رجّعها لبلاصتها", "أعد إلى المكان", "放回原位", "Delloo ko fa mu nekkoon"],
    ["Caricamento…", "Loading…", "Chargement…", "Cargando…", "লোড হচ্ছে…", "كيتحمّل…", "جارٍ التحميل…", "加载中…", "Mu ngi yeb…"],
    ["Riprova", "Try again", "Réessayer", "Reintentar", "আবার চেষ্টা করো", "عاود جرّب", "حاول مرة أخرى", "重试", "Jéemaatal"],
    ["Il modello non si è caricato. Controlla la connessione.", "The model did not load. Check the connection.", "Le modèle ne s’est pas chargé. Vérifie la connexion.", "El modelo no se ha cargado. Comprueba la conexión.", "মডেলটি লোড হয়নি। ইন্টারনেট সংযোগ দেখো।", "المجسّم ما تحمّلش. شوف الكونيكسيون.", "لم يتم تحميل المجسّم. تحقق من الاتصال.", "模型没有加载成功。请检查网络连接。", "Model bi yebuwul. Saytul connexion bi."],
    ["Avvicina", "Zoom in", "Rapprocher", "Acercar", "কাছে আনো", "قرّب", "تقريب", "放大", "Jegeel"],
    ["Allontana", "Zoom out", "Éloigner", "Alejar", "দূরে নাও", "بعّد", "إبعاد", "缩小", "Soreel"],
    ["Torcia", "Torch", "Lampe torche", "Linterna", "টর্চ", "الضو", "مصباح", "手电筒", "Làmpu loxo"],
    ["Salta", "Skip", "Passer", "Saltar", "বাদ দাও", "دوز", "تخطَّ", "跳过", "Jéggi"],
    ["Esci", "Leave", "Sortir", "Salir", "বেরিয়ে যাও", "خرج", "اخرج", "离开", "Génn"],
    ["Fatto", "Done", "C’est fait", "Hecho", "হয়ে গেছে", "صافي", "تم", "完成", "Jeex na"],
    ["Passo", "Step", "Étape", "Paso", "ধাপ", "الخطوة", "الخطوة", "步骤", "Jéego"],
    ["Chiudi la guida", "Close the guide", "Fermer le guide", "Cerrar la guía", "নির্দেশিকা বন্ধ করো", "سدّ الدليل", "أغلق الدليل", "关闭指南", "Tëj gindi gi"],
    ["Resto qui", "Stay here", "Je reste ici", "Me quedo aquí", "এখানেই থাকি", "غادي نبقى هنا", "سأبقى هنا", "留在这里", "Dama des fii"],
    ["Torna alla guida", "Back to the guide", "Retour au guide", "Volver a la guía", "নির্দেশিকায় ফিরে যাও", "رجع للدليل", "العودة إلى الدليل", "返回指南", "Dellu ci gindi gi"],
    ["← Torna alla galleria", "← Back to the gallery", "← Retour à la galerie", "← Volver a la galería", "← গ্যালারিতে ফিরে যাও", "← رجع للمعرض", "← العودة إلى المعرض", "← 返回展厅", "← Dellu ci galëri bi"],
    ["Fai comparire il testo: tocca la T.", "Show the text: tap the T.", "Fais apparaître le texte : touche le T.", "Haz aparecer el texto: toca la T.", "লেখা দেখাও: T-তে চাপ দাও।", "بيّن النص: ضغط على T.", "أظهر النص: المس الحرف T.", "显示文字:点一下 T。", "Wone mbind mi: laalal T."],
    ["Scegli la lingua in cui vuoi leggere.", "Choose the language you want to read in.", "Choisis la langue dans laquelle tu veux lire.", "Elige el idioma en el que quieres leer.", "যে ভাষায় পড়তে চাও সেটি বেছে নাও।", "ختار اللغة اللي بغيتي تقرا بيها.", "اختر اللغة التي تريد القراءة بها.", "选择你想阅读的语言。", "Tànnal làkk wi nga bëgg a jàng."],
    ["Vai avanti di qualche slide.", "Move forward a few slides.", "Avance de quelques diapositives.", "Avanza algunas diapositivas.", "কয়েকটি স্লাইড এগিয়ে যাও।", "زيد شي شرائح لقدام.", "تقدّم بضع شرائح.", "往后翻几张幻灯片。", "Demal ci kanam ay slide."],
    ["Ora esci dalla lezione, come se avessi finito per oggi.", "Now leave the lesson, as if you had finished for today.", "Maintenant quitte la leçon, comme si tu avais fini pour aujourd’hui.", "Ahora sal de la lección, como si hubieras terminado por hoy.", "এবার পাঠ থেকে বেরিয়ে যাও, যেন আজকের মতো শেষ।", "دابا خرج من الدرس، بحال إلا ساليتي اليوم.", "اخرج الآن من الدرس، كأنك انتهيت لهذا اليوم.", "现在离开这一课,就像今天学完了一样。", "Léegi génnal ci njàngale mi, ni ku jeexal tey."],
    ["Sei tornato. Tocca «Riprendi» in alto: riparti da dove eri rimasto.", "You are back. Tap “Continue” at the top: you start again from where you stopped.", "Te revoilà. Touche « Reprendre » en haut : tu repars d’où tu t’étais arrêté.", "Has vuelto. Toca «Continuar» arriba: sigues desde donde lo dejaste.", "তুমি ফিরে এসেছ। উপরে «চালিয়ে যাও»-এ চাপ দাও: যেখানে থেমেছিলে সেখান থেকে শুরু হবে।", "رجعتي. ضغط على «كمّل» الفوق: غادي تبدا منين وقفتي.", "لقد عدت. المس «متابعة» في الأعلى: تبدأ من حيث توقفت.", "你回来了。点上方的“继续”:从上次停下的地方开始。", "Dellusi nga. Laalal «Wéyal» ci kaw: dangay tàmbali fi nga taxaw woon."],
    ["Hai provato tutto. Puoi restare qui oppure tornare alla guida.", "You have tried everything. You can stay here or go back to the guide.", "Tu as tout essayé. Tu peux rester ici ou revenir au guide.", "Lo has probado todo. Puedes quedarte aquí o volver a la guía.", "তুমি সব চেষ্টা করেছ। এখানে থাকতে পারো বা নির্দেশিকায় ফিরতে পারো।", "جربتي كلشي. تقدر تبقى هنا ولا ترجع للدليل.", "لقد جربت كل شيء. يمكنك البقاء هنا أو العودة إلى الدليل.", "你都试过了。可以留在这里,也可以回到指南。", "Jéem nga lépp. Mën nga des fii walla nga dellu ci gindi gi."],
    ["Dal Geometrico all’Ellenismo", "From Geometric to Hellenistic", "Du géométrique à l’hellénisme", "Del Geométrico al Helenismo", "জ্যামিতিক যুগ থেকে হেলেনিস্টিক যুগ", "من الهندسي للهيلينستي", "من الهندسي إلى الهلنستي", "从几何时期到希腊化时期", "Li dale ci Géométrique ba Hellénisme"],
    ["Dal 300 al 500", "From 300 to 500", "De 300 à 500", "Del 300 al 500", "৩০০ থেকে ৫০০", "من 300 حتى 500", "من 300 إلى 500", "300 年至 500 年", "Li dale 300 ba 500"],
    ["Dal 500 all’810", "From 500 to 810", "De 500 à 810", "Del 500 al 810", "৫০০ থেকে ৮১০", "من 500 حتى 810", "من 500 إلى 810", "500 年至 810 年", "Li dale 500 ba 810"],
    ["Il Nuovo Mondo", "The New World", "Le Nouveau Monde", "El Nuevo Mundo", "নতুন বিশ্ব", "العالم الجديد", "العالم الجديد", "新大陆", "Àdduna bu bees bi"],
    ["I Medici cacciati da Firenze", "The Medici driven out of Florence", "Les Médicis chassés de Florence", "Los Médici expulsados de Florencia", "মেদিচিরা ফ্লোরেন্স থেকে বিতাড়িত", "آل ميديتشي تجراو عليهم من فلورنسا", "طرد آل ميديشي من فلورنسا", "美第奇家族被逐出佛罗伦萨", "Dàq nañu Medici yi Florence"],
    ["Giulio II papa", "Julius II pope", "Jules II pape", "Julio II papa", "দ্বিতীয় জুলিয়াস পোপ", "يوليوس الثاني بابا", "يوليوس الثاني بابا", "尤利乌斯二世任教皇", "Jules II, Pàap"],
    ["La sconfitta di Venezia", "The defeat of Venice", "La défaite de Venise", "La derrota de Venecia", "ভেনিসের পরাজয়", "هزيمة البندقية", "هزيمة البندقية", "威尼斯战败", "Venise ñàkk na"],
    ["La Riforma protestante", "The Protestant Reformation", "La Réforme protestante", "La Reforma protestante", "প্রোটেস্ট্যান্ট সংস্কার", "الإصلاح البروتستانتي", "الإصلاح البروتستانتي", "宗教改革", "Réforme protestante bi"],
    ["Il Sacco di Roma", "The Sack of Rome", "Le sac de Rome", "El saco de Roma", "রোম লুণ্ঠন", "نهب روما", "نهب روما", "罗马之劫", "Sàccug Rome"],
    ["Lo scisma anglicano", "The Anglican schism", "Le schisme anglican", "El cisma anglicano", "অ্যাংলিকান বিভেদ", "الانشقاق الأنجليكاني", "الانشقاق الأنجليكاني", "英国国教分离", "Xàjjalikoo anglican"],
    ["Il Concilio di Trento", "The Council of Trent", "Le concile de Trente", "El Concilio de Trento", "ট্রেন্টের ধর্মসভা", "مجمع ترينتو", "مجمع ترنت", "特伦托大公会议", "Ndajem Trento"],
    ["La Controriforma", "The Counter-Reformation", "La Contre-Réforme", "La Contrarreforma", "প্রতি-সংস্কার", "الإصلاح المضاد", "الإصلاح المضاد", "反宗教改革", "Contre-Réforme bi"],
    ["La battaglia di Lepanto", "The Battle of Lepanto", "La bataille de Lépante", "La batalla de Lepanto", "লেপান্তোর যুদ্ধ", "معركة ليبانتو", "معركة ليبانتو", "勒班陀战役", "Xareb Lepanto"],
    ["L’Invincibile Armata", "The Spanish Armada", "L’Invincible Armada", "La Armada Invencible", "অজেয় আর্মাডা", "الأرمادا اللي ما كتغلبش", "الأرمادا التي لا تُقهر", "无敌舰队", "Armada bi kenn mënul"],
    ["Paolo Veronese", "Paolo Veronese", "Véronèse", "Paolo Veronés", "পাওলো ভেরোনেজে", "باولو فيرونيزي", "باولو فيرونيزي", "委罗内塞", "Paolo Veronese"],
    ["Tiziano", "Titian", "Titien", "Tiziano", "তিৎসিয়ানো", "تيتسيانو", "تيتيان", "提香", "Tiziano"],
    ["L’aratro", "The plough", "La charrue", "El arado", "লাঙল", "المحراث", "المحراث", "犁", "Ngóone bi"],
    ["Hammurabi", "Hammurabi", "Hammurabi", "Hammurabi", "হাম্মুরাবি", "حمورابي", "حمورابي", "汉谟拉比", "Hammurabi"],
    ["Dur-Sharrukin", "Dur-Sharrukin", "Dour-Sharroukin", "Dur-Sharrukin", "দুর-শাররুকিন", "دور شروكين", "دور شروكين", "杜尔舍鲁金", "Dur-Sharrukin"],
    ["Alessandro Magno", "Alexander the Great", "Alexandre le Grand", "Alejandro Magno", "মহামতি আলেকজান্ডার", "الإسكندر الأكبر", "الإسكندر الأكبر", "亚历山大大帝", "Alexandre le Grand"],
    ["Babilonesi e Assiri", "Babylonians and Assyrians", "Babyloniens et Assyriens", "Babilonios y asirios", "ব্যাবিলনীয় ও আসিরীয়", "البابليين والآشوريين", "البابليون والآشوريون", "巴比伦人与亚述人", "Babylonien yi ak Assyrien yi"],
    ["Mezzaluna fertile", "Fertile Crescent", "Croissant fertile", "Creciente Fértil", "উর্বর অর্ধচন্দ্র", "الهلال الخصيب", "الهلال الخصيب", "新月沃地", "Croissant fertile bi"],
    ["La scrittura", "Writing", "L’écriture", "La escritura", "লিখন", "الكتابة", "الكتابة", "文字", "Mbind mi"],
    ["ELAM", "ELAM", "ÉLAM", "ELAM", "এলাম", "عيلام", "عيلام", "埃兰", "ELAM"]
  ].forEach(function (r) { ['en', 'fr', 'es', 'bn', 'ary', 'ar', 'zh', 'wo'].forEach(function (l, i) { if (COMUNI[l]) COMUNI[l][r[0]] = r[i + 1]; }); });
  COMUNI.fr['Caravaggio (1571-1610)'] = 'Le Caravage (1571-1610)'; COMUNI.fr['Bernini (1598-1680)'] = 'Le Bernin (1598-1680)';
  /* anni prima e dopo Cristo: testo messo prima e dopo il numero */
  var AC = {en: ['', ' BC'], fr: ['', ' av. J.-C.'], es: ['', ' a. C.'], bn: ['খ্রিস্টপূর্ব ', ''], ary: ['', ' ق.م'], ar: ['', ' ق.م'], zh: ['公元前', '年'], wo: ['', ' balaa J.-C.']};
  var DC = {en: ['AD ', ''], fr: ['', ' apr. J.-C.'], es: ['', ' d. C.'], bn: ['', ' খ্রিস্টাব্দ'], ary: ['', ' م'], ar: ['', ' م'], zh: ['公元', '年'], wo: ['', ' ginnaaw J.-C.']};
  var modelli = {};
  function forme(D) { /* le chiavi con «{}» diventano espressioni regolari, prima quelle che cominciano con un testo, poi le più lunghe */
    return Object.keys(D).filter(function (k) { return k.indexOf('{}') >= 0; }).sort(function (a, b) { return (a.indexOf('{}') === 0) - (b.indexOf('{}') === 0) || b.length - a.length; }).map(function (k) {
      return [new RegExp('^' + k.split('{}').map(function (x) { return x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('(.+?)') + '$'), D[k]];
    });
  }
  function parte(x, l) { var r = cerca(x, l); return r != null ? r : /[A-Za-z\u00c0-\u024f]{2}/.test(x) ? null : x; }
  function componi(k, l, F) {
    for (var i = 0; i < F.length; i++) {
      var m = F[i][0].exec(k); if (!m) continue;
      var p = m.slice(1).map(function (x) { return parte(x, l); }), n = 0; if (p.indexOf(null) >= 0) continue;
      return F[i][1].replace(/\{\}/g, function () { return p[n++]; });
    }
    return null;
  }
  function regola(k, l) {
    var C = COMUNI[l], m; if (!C) return null;
    if (k.indexOf('\n') >= 0) { /* più righe nello stesso testo: si traducono solo se ci sono tutte */
      var R = k.split(/(\n+)/).map(function (x) { return x.trim() ? parte(x, l) : x; }); return R.indexOf(null) >= 0 ? null : R.join('');
    }
    if (k.length > 400) return null;
    if (Object.prototype.hasOwnProperty.call(C, k)) return C[k];
    if (/^\d[\d.]*(-\d+)? [ad]\.C\.( [–—-] \d[\d.]*(-\d+)? [ad]\.C\.)?$/.test(k)) return k.replace(/([\d.-]+) ([ad])\.C\./g, function (_, n, q) { var a = (q === 'a' ? AC : DC)[l]; return a[0] + n + a[1]; });
    if ((m = /^(\d+\. |• |— )(.+)$/.exec(k)) || (m = /^()(.+?)( \(?\d{4}[–-]\d{4}\)?)$/.exec(k))) { if ((k = cerca(m[2], l)) != null) return m[1] + k + (m[3] || ''); k = m[0]; }
    if ((m = /^(.+?) (\d+ [ad]\.C\. – \d+ [ad]\.C\.)$/.exec(k)) && cerca(m[1], l) != null) return cerca(m[1], l) + ' ' + regola(m[2], l);
    var P = modelli['·' + l] = modelli['·' + l] || forme(C), D = dati[l], Q = !D ? [] : modelli[l] && modelli[l][0] === D ? modelli[l][1] : (modelli[l] = [D, forme(D)])[1];
    m = componi(k, l, Q); return m != null ? m : componi(k, l, P);
  }
  /* le formule valgono solo dove la lezione è tradotta in quella lingua */
  function cerca(x, l) { var D = dati[l], k = String(x).trim(); if (!D) return null; return Object.prototype.hasOwnProperty.call(D, k) ? D[k] : regola(k, l); }
  var t = function (x, l) { if (x == null) return x; var r = cerca(x, l || lang); return r == null ? x : r; };
  var ha = function (x, l) { return x != null && cerca(x, l || lang) != null; };

  /* testi già nella pagina: si ricorda l'italiano di ogni nodo per poterlo ripristinare */
  var FUORI = '#tl,#tp,#qp,#qb,.langs,script,style,textarea,input,#fontiFoglio,#fontiTasto,[data-nolingue]';
  var nodi = new Map(), blocchi = new Map(), occupato = false;
  function segna(p) { if (!(p instanceof SVGElement) && !blocchi.has(p)) { blocchi.set(p, [p.getAttribute('lang'), p.getAttribute('dir')]); p.lang = lang; if (RTL[lang]) p.dir = 'rtl'; } }
  /* didascalie divise in due, <b>Autore,</b> resto: si traduce la frase intera e si divide allo stesso modo */
  function divisa(b) {
    var r = b.nextSibling, n = b.firstChild; if (!n || n.nodeType !== 3 || b.childNodes.length !== 1 || !r || r.nodeType !== 3 || nodi.has(n) || nodi.has(r)) return false;
    var k = (n.data + r.data).trim(); if (!r.data.trim() || !ha(k)) return false;
    var x = t(k), m = /[,:.](?=[ \n])|[،，、：。]/.exec(x), i = m ? m.index + 1 : x.length;
    nodi.set(n, n.data); nodi.set(r, r.data); n.data = x.slice(0, i); r.data = x.slice(i); segna(b.parentElement); return true;
  }
  /* i grandi titoli delle copertine sono scritti lettera per lettera: si ricompongono, si traducono e si ridividono.
     Arabo e bengalese restano a parole intere, perché le lettere si legano tra loro. */
  var titoli = new Map(), maiuscole = {};
  function titolo(h) {
    if (titoli.has(h) || !h.querySelector('span[style*="--i"]')) return;
    var c = [].slice.call(h.childNodes), cls = h.children[0].className, sep = cls === 'ln' ? '\n' : cls ? ' ' : '', M = maiuscole[lang];
    if (!M) { M = maiuscole[lang] = {}; for (var k in dati[lang]) M[k.toUpperCase()] = dati[lang][k]; }
    var it = [].map.call(h.children, function (x) { return x.textContent; }).join(sep).replace(/\u00a0/g, ' ').trim(), tr = M[it.toUpperCase()]; if (tr == null) return;
    var intere = lang === 'bn' || RTL[lang], j = 0, lunga = function (x) { return Math.max.apply(null, x.split(cls === 'ln' ? '\n' : /\s+/).map(function (w) { return w.length; })); };
    titoli.set(h, [c, h.getAttribute('lang'), h.getAttribute('dir')]);
    var r = Math.min(1, lunga(it) / lunga(tr)), pezzo = function (x) { var s = d.createElement('span'); s.style.setProperty('--i', j++); s.textContent = x === ' ' ? '\u00a0' : x; return s; };
    h.textContent = ''; h.lang = lang; if (RTL[lang]) h.dir = 'rtl';
    (cls === 'ln' ? tr.split('\n') : tr.replace(/\n/g, ' ').replace(/ ([?!:;»])/g, '\u00a0$1').split(' ')).forEach(function (w, i) {
      var p = d.createElement('span'); p.className = cls || 'cw'; if (!cls) p.style.display = 'inline-block'; if (r < 1) p.style.fontSize = r.toFixed(3) + 'em';
      (intere ? [w] : Array.from(w)).forEach(function (x) { p.appendChild(pezzo(x)); });
      if (i && cls !== 'ln' && cls !== 'cw') h.appendChild(d.createTextNode(cls ? ' ' : '\u00a0 ')); h.appendChild(p);
    });
  }
  function nodo(n) {
    if (n.nodeType === 3) {
      if (nodi.has(n) || !n.parentElement || n.parentElement.closest(FUORI)) return;
      var b = n.parentElement.tagName === 'B' ? n.parentElement : n.previousSibling;
      if (b && b.tagName === 'B' && divisa(b)) return;
      var it = n.data, k = it.trim(); if (!k || !ha(k)) return;
      nodi.set(n, it); n.data = it.replace(k, function () { return t(k); });
      segna(n.parentElement);
      return;
    }
    if (n.nodeType !== 1 && n.nodeType !== 11) return;
    if (n.nodeType === 1 && n.closest(FUORI)) return;
    if (n.tagName === 'H1') titolo(n); else n.querySelectorAll('h1').forEach(titolo);
    var w = d.createTreeWalker(n, 4), L = [], x; while ((x = w.nextNode())) L.push(x); L.forEach(nodo);
  }
  function ripristina() {
    nodi.forEach(function (it, n) { n.data = it; }); nodi.clear();
    titoli.forEach(function (a, h) { h.replaceChildren.apply(h, a[0]); ['lang', 'dir'].forEach(function (k, i) { if (a[i + 1] == null) h.removeAttribute(k); else h.setAttribute(k, a[i + 1]); }); }); titoli.clear();
    blocchi.forEach(function (a, p) { ['lang', 'dir'].forEach(function (k, i) { if (a[i] == null) p.removeAttribute(k); else p.setAttribute(k, a[i]); }); }); blocchi.clear();
  }
  function pagina() { if (!d.body) return; occupato = true; try { ripristina(); if (lang !== 'it' && dati[lang]) nodo(d.body); } finally { oss.takeRecords(); occupato = false; } }
  var oss = new MutationObserver(function (ms) {
    if (occupato || lang === 'it' || !dati[lang]) return; occupato = true;
    try {
      ms.forEach(function (m) {
        if (m.type === 'characterData') { nodi.delete(m.target); nodo(m.target); } else m.addedNodes.forEach(nodo);
      });
      if (nodi.size > 3000) nodi.forEach(function (it, n) { if (!n.isConnected) nodi.delete(n); });
      if (blocchi.size > 3000) blocchi.forEach(function (a, p) { if (!p.isConnected) blocchi.delete(p); });
    } finally { oss.takeRecords(); occupato = false; }
  });

  /* il file della lingua si scarica solo quando serve; se non c'è, la lezione resta com'è */
  function carica(l) {
    if (dati[l]) return Promise.resolve();
    if (FILE.indexOf(l) < 0) { dati[l] = {}; return Promise.resolve(); }
    return attesa[l] = attesa[l] || fetch('lingue/' + l + '.json').then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (j) {
        if (l === 'fr') for (var k in j) j[k] = j[k].replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0'); /* la punteggiatura francese non va a capo da sola */
        dati[l] = j;
      }, function () { delete attesa[l]; });
  }
  function applica() {
    var l = lang; pagina();
    /* setTimeout: se la lingua è già caricata, l'avviso arriverebbe a metà del tocco, prima che lezione e domande abbiano letto
       la scelta; il pannello T si ridisegnava e tornava la lingua precedente (Sumeri, Etruschi, Cinquecento). */
    carica(l).then(function () { setTimeout(function () { if (l !== lang) return; pagina(); d.dispatchEvent(new CustomEvent('lingue', {detail: l})); }, 0); });
  }
  function scegli(l) { if (!ok(l) || l === lang) return; lang = l; salva(); applica(); }

  d.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('#tl [data-l],#tp [data-l],#qp [data-ql]'); if (b) scegli(b.dataset.l || b.dataset.ql); }, true);
  function avvio() { oss.observe(d.body, {childList: true, subtree: true, characterData: true}); if (lang !== 'it') applica(); }
  window.Lingue = {elenco: ELENCO, RTL: RTL, t: t, ha: ha, scegli: scegli, carica: carica, get lingua() { return lang; }};
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', avvio); else avvio();
})();
