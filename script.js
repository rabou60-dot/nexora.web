/* =====================================================
   nexoraweb — Main Script
   ===================================================== */

/* ── Translations ─────────────────────────────────────── */
const T = {
  ar: {
    dir: 'rtl', lang: 'ar',
    'page-title':     'nexoraweb — خدمات رقمية احترافية',
    'nav-services':   'الخدمات',
    'nav-about':      'من نحن',
    'nav-blog':       'المدونة',
    'nav-payment':    'الدفع',
    'nav-contact':    '<i class="fab fa-whatsapp"></i> تواصل معنا',
    'hero-badge':     '🚀 خدمات رقمية احترافية من المغرب',
    'hero-title-1':   'هل تريد تنمية مشروعك؟',
    'hero-title-2':   'نحن هنا لمساعدتك!',
    'hero-sub':       'موقع إلكتروني، فيديو إعلاني، تطبيق بسيط أو استشارة — مهما كانت حاجتك، لدينا الحل بسعر مناسب',
    'hero-cta-main':  'ابدأ الآن عبر واتساب',
    'hero-cta-sec':   'اكتشف خدماتنا',
    'stat-projects':  'مشروع منجز',
    'stat-clients':   'عميل راضٍ',
    'stat-years':     'سنوات خبرة',
    'tick-site':      'موقع إلكتروني احترافي',
    'tick-site-p':    'ابتداءً من 299 درهم',
    'tick-video':     'فيديو إعلاني',
    'tick-video-p':   'ابتداءً من 99 درهم',
    'tick-app':       'تطبيق إدارة',
    'tick-app-p':     'السعر حسب المشروع',
    'tick-assoc':     'الجمعيات',
    'tick-assoc-p':   'موقع من 99 درهم فقط',
    'sec-services-tag':   'خدماتنا',
    'sec-services-title': 'ماذا نقدم لك؟',
    'sec-services-sub':   'كل خدمة مصممة لتحقيق أفضل نتيجة بسعر يناسبك',
    'badge-popular':  '⭐ الأكثر طلباً',
    's1-title':  'موقع إلكتروني احترافي',
    's1-desc':   'موقع أنيق وسريع ومتوافق مع الهاتف — يجعل عملاءك يجدونك على الإنترنت بسهولة',
    's1f1': 'متوافق مع الهاتف والحاسوب', 's1f2': 'واتساب مدمج', 's1f3': 'تحسين محركات البحث', 's1f4': 'تسليم سريع',
    's2-title':  'فيديو إعلاني احترافي',
    's2-desc':   'فيديو قصير وجذاب يُعرّف بمشروعك ويجلب لك عملاء جدد عبر واتساب ووسائل التواصل',
    's2f1': 'سيناريو + مونتاج', 's2f2': 'موسيقى احترافية', 's2f3': 'مناسب لوسائل التواصل', 's2f4': 'تعديلات مجانية',
    's3-title':  'تطبيقات مخصصة لكل المشاريع',
    's3-desc':   'نبنيك تطبيق إدارة مخصص بالضبط لطبيعة عملك — وكالة كراء، مطعم، صيدلية، جيستيون دو ستوك وأكثر. موبايل أو ويندوز',
    's3f1': '🚗 وكالة كراء | 🍽️ مطعم', 's3f2': '💊 صيدلية / باراصيدلية', 's3f3': '📦 جيستيون دو ستوك', 's3f4': '🖥️ موبايل + سطح المكتب',
    's4-title':  'استشارة رقمية',
    's4-desc':   'لا تعرف من أين تبدأ؟ تواصل معنا — نحلل مشروعك ونضع لك خارطة طريق واضحة. التقييم الأول مجاناً',
    's4f1': 'تحليل مشروعك', 's4f2': 'اقتراحات عملية', 's4f3': 'خارطة طريق رقمية', 's4f4': 'التقييم الأول مجاناً',
    'from': 'ابتداءً من', 'dh': 'درهم',
    'price-custom': 'السعر حسب المشروع', 'price-free': 'مجاناً', 'price-free-sub': 'التقييم الأول',
    'cta-order': 'اطلب الآن عبر واتساب', 'cta-discuss': 'ناقشنا عبر واتساب', 'cta-free': 'ابدأ مجاناً الآن',
    'strip-title': 'هل تريد فيديو إعلانياً لمشروعك؟',
    'strip-sub':   'ابدأ من 99 درهم فقط — سريع وجذاب',
    'strip-cta':   'اطلب الآن',
    'assoc-tag': 'عرض خاص', 'assoc-title': 'للجمعيات ذات الطابع الاجتماعي',
    'assoc-desc': 'إذا كانت جمعيتك تخدم الصالح العام — تعليم، بيئة، إدماج اجتماعي أو غيره — يوجد عرض خاص لكم: <strong>موقع إلكتروني كامل ابتداءً من 99 درهم فقط.</strong> لأن العمل الاجتماعي يستحق دعماً حقيقياً.',
    'assoc-cta': 'تواصل معنا لمعرفة المزيد',
    'about-tag': 'من نحن', 'about-title': 'من نحن؟',
    'about-p1': 'نحن شباب مغاربة لدينا خبرة في مجال الإعلاميات. هدفنا مساعدة الأشخاص الذين يبدؤون مشاريعهم ويريدون تطويرها، وكذلك شباب أصحاب الأعمال الحرة.',
    'about-p2': 'هل توجد شركات كبيرة في السوق؟ نعم! لكن ما يميزنا: <strong>نتعامل معك بصدق</strong>، نفهم احتياجاتك، ونقدم لك جودة عالية بسعر مناسب.',
    'about-p3': 'ركزنا كثيراً على الجودة في الخدمة مع سعر مناسب جداً. لأن الرقمنة ليست حكراً على الكبار — كل مشروع يستحق وجوداً رقمياً.',
    'val1': 'جودة عالية', 'val2': 'أسعار مناسبة', 'val3': 'ثقة وصدق', 'val4': 'تسليم سريع',
    'about-cta': 'تواصل معنا الآن',
    'blog-tag': 'المدونة', 'blog-title': 'من عالم التكنولوجيا',
    'blog-sub': 'مقالات مفيدة تساعدك على فهم الرقمنة وكيفية استخدامها في مشروعك',
    'cat-web': 'الويب', 'cat-video': 'الفيديو', 'cat-startup': 'ريادة الأعمال',
    'b1-title': 'ما هو الموقع الإلكتروني؟ ولماذا يحتاجه مشروعك؟',
    'b1-excerpt': 'في عالمنا اليوم، الوجود على الإنترنت ليس رفاهية — إنه ضرورة. موقع إلكتروني جيد يمنح مشروعك المصداقية...',
    'b2-title': 'الفيديو الإعلاني: سلاحك السري لزيادة مبيعاتك',
    'b2-excerpt': 'تُظهر الدراسات أن الفيديو يزيد التفاعل بنسبة 80٪. لأن الناس يحبون المشاهدة أكثر من القراءة...',
    'b3-title': 'الحلول الرقمية للمشاريع الصغيرة — من أين تبدأ؟',
    'b3-excerpt': 'صاحب مشروع صغير؟ لست بحاجة لإنفاق الكثير لتكون حاضراً على الإنترنت. توجد حلول ذكية تناسب كل ميزانية...',
    'read-more': 'اقرأ المزيد',
    'pay-tag': 'الدفع', 'pay-title': 'طرق الدفع المتاحة', 'pay-sub': 'اختر الطريقة الأنسب لك',
    'pay-bank': 'تحويل بنكي', 'pay-cash': 'نقداً', 'pay-intl': 'تحويل دولي', 'pay-online': 'دفع إلكتروني',
    'support-tag': 'ادعم المشروع', 'support-title': 'معنا تنمو، ومعنا تخدم الخير',
    'invest-title': 'استثمر معنا',
    'invest-desc': 'تؤمن بمشروعنا وتريد أن تكون جزءاً منه؟ يمكنك دعم نمو المشروع والاستفادة من جزء من الأرباح.',
    'charity-title': 'جزء من الأرباح للخير',
    'charity-desc': 'نؤمن بأن النجاح الحقيقي هو ما يخدم الناس. لذا، جزء من أرباحنا يذهب لأعمال خيرية إنسانية وبيئية.',
    'support-cta': 'تواصل معنا للمزيد من المعلومات',
    'contact-tag': 'تواصل معنا', 'contact-title': 'نحن هنا للاستماع إليك',
    'contact-sub': 'أي سؤال أو فكرة أو مشروع — تواصل معنا عبر واتساب وسنرد في أقرب وقت',
    'contact-cta': 'ابدأ محادثة عبر واتساب', 'contact-note': '⚡ متوسط وقت الرد: أقل من ساعة',
    'footer-tag': 'خدمات رقمية — جودة عالية بسعر مناسب',
    'f-nav': 'التنقل', 'f-services': 'الخدمات', 'f-support': 'ادعم المشروع', 'f-contact': 'تواصل',
    'f-location': 'بلفاع شتوكة آيت باها 🇲🇦', 'f-copy': '© 2025 nexoraweb — جميع الحقوق محفوظة',
    'f-charity': '💚 جزء من الأرباح يذهب لأعمال خيرية', 'wa-tip': 'تواصل معنا الآن!',
    // Contact form
    'contact-or': 'أو تواصل مباشرة',
    'contact-email-lbl': 'البريد الإلكتروني', 'contact-location-lbl': 'الموقع',
    'contact-hours-lbl': 'ساعات الرد', 'contact-hours': '9 صباحاً — 10 مساءً',
    'form-name': 'الاسم الكامل', 'form-name-ph': 'اسمك الكامل',
    'form-phone': 'الهاتف / واتساب', 'form-phone-ph': '0XXXXXXXXX',
    'form-service': 'الخدمة المطلوبة',
    'form-message': 'رسالتك', 'form-msg-ph': 'صف مشروعك أو سؤالك...',
    'form-send': 'أرسل الرسالة', 'form-sending': 'جار الإرسال...',
    'form-subject': 'رسالة جديدة من موقع nexoraweb',
    'form-success': '✅ وصلتنا رسالتك! غادي نتواصلو معاك في أقرب وقت.',
    'form-error':   '❌ كاين مشكل. حاول مرة أخرى أو تواصل على واتساب.',
    // Service 5
    's5-title': 'تصميم وتصوير للسوشيال ميديا',
    's5-desc':  'محتوى بصري احترافي لصفحاتك — بوستات، ستوريز، ريلز، وتصوير المنتجات. كل ما تحتاجه لجذب الانتباه',
    's5f1': 'بوستات + ستوريز مصممة', 's5f2': 'ريلز وفيديوهات قصيرة', 's5f3': 'تصوير احترافي للمنتجات', 's5f4': 'باقات شهرية متاحة',
    // Portfolio
    'port-tag': 'أعمالنا', 'port-title': 'أمثلة من مشاريعنا', 'port-sub': 'نماذج حقيقية من الأعمال التي أنجزناها لعملائنا',
    'port-tab-web': '🌐 مواقع', 'port-tab-video': '🎬 فيديو وسوشيال', 'port-tab-app': '📱 تطبيقات', 'port-tab-consult': '💡 استشارات',
    'port-cta': 'عرض التفاصيل',
    'port-cat-commerce': 'موقع تجاري', 'port-cat-service': 'موقع خدمات', 'port-cat-assoc': 'موقع جمعية',
    'port-p1-name': 'متجر إلكتروني — صاحب منتوج', 'port-p1-desc': 'موقع كامل مع صفحة المنتجات وزر واتساب مباشر',
    'port-p2-name': 'موقع خدمات مهنية', 'port-p2-desc': 'موقع احترافي لعرض الخدمات مع نموذج تواصل',
    'port-p3-name': 'موقع جمعية اجتماعية', 'port-p3-desc': 'موقع بسيط وواضح يعرّف بأنشطة الجمعية',
    'port-cat-promo': 'فيديو إشهاري', 'port-cat-social': 'سوشيال ميديا', 'port-cat-reels': 'ريلز',
    'port-v1-name': 'فيديو إعلاني — منتوج محلي', 'port-v1-desc': 'فيديو 30 ثانية لمنتوج غذائي مع موسيقى وخطوط',
    'port-v2-name': 'تصاميم إنستغرام — مشروع أزياء', 'port-v2-desc': 'باقة بوستات وستوريز شهرية بهوية بصرية موحدة',
    'port-v3-name': 'ريلز إعلانية — مطعم', 'port-v3-desc': 'سلسلة ريلز قصيرة لعروض المطعم الأسبوعية',
    'port-cat-app': 'تطبيق إدارة', 'port-cat-mgmt': 'تطبيق إدارة', 'port-cat-shop': 'تطبيق إدارة', 'port-cat-desktop': 'برنامج سطح المكتب',
    'apps-banner-title': 'نصنع تطبيقات إدارة احترافية لجميع أنواع المشاريع',
    'apps-banner-desc': 'سواء كان مشروعك صغيراً أو متوسطاً، نبني لك تطبيقاً يناسب طبيعة عملك تماماً — جوال أو سطح مكتب.',
    'apps-label-mobile': 'تطبيقات الجوال', 'apps-label-desktop': 'تطبيقات سطح المكتب',
    'port-a1-name': 'تطبيق وكالة كراء السيارات', 'port-a1-desc': 'إدارة السيارات، الحجوزات، والعملاء من مكان واحد',
    'port-a2-name': 'تطبيق إدارة الصيدلية', 'port-a2-desc': 'متابعة المخزون، المبيعات، والوصفات الطبية بسهولة',
    'port-a3-name': 'تطبيق مركز البصريات', 'port-a3-desc': 'إدارة المواعيد، الطلبات، وإطارات النظارات',
    'port-d1-name': 'نظام إدارة المطعم', 'port-d1-desc': 'إدارة الطلبات، الطاولات، والمبيعات في الوقت الفعلي',
    'port-d2-name': 'نظام إدارة المدرسة / المعهد', 'port-d2-desc': 'تلاميذ، معلمون، حضور، نقط، ورسوم — كل شيء في مكان واحد',
    'port-d3-name': 'نظام إدارة المخزون والمبيعات', 'port-d3-desc': 'مراقبة المخزون، الفواتير، والمبيعات اليومية بدقة',
    'port-cat-strategy': 'استراتيجية رقمية', 'port-cat-seo': 'تحسين محركات البحث', 'port-cat-audit': 'تدقيق رقمي',
    'port-c1-name': 'خارطة طريق رقمية — مشروع ناشئ', 'port-c1-desc': 'تحليل شامل واقتراح أولويات الحضور الرقمي',
    'port-c2-name': 'استشارة سيو — موقع خدمات', 'port-c2-desc': 'تحليل وضع الموقع وتقديم توصيات لتحسين الظهور',
    'port-c3-name': 'تدقيق حسابات السوشيال ميديا', 'port-c3-desc': 'تقييم أداء الصفحات واقتراح خطة تحسين شهرية',
    // New blog
    'cat-social': 'السوشيال ميديا', 'cat-app': 'التطبيقات', 'cat-strategy': 'الاستراتيجية',
    'b4-title': 'السوشيال ميديا: كيفاش تستثمر فيها باش تكبر مشروعك؟',
    'b4-excerpt': 'إنستغرام، فيسبوك، تيك توك — أين يكون جمهورك، يجب أن تكون أنت. لكن المحتوى العشوائي لا يجلب نتائج. الاحترافية هي الفارق...',
    'b5-title': 'تطبيق خاص بمشروعك: رفاهية أم ضرورة في 2025؟',
    'b5-excerpt': 'كثيرون يعتقدون أن التطبيق مكلف وغير ضروري. لكن في عالم يعمل كل شيء فيه بالهاتف، تطبيق بسيط يحدث فارقاً كبيراً في تجربة العميل...',
    'b6-title': 'كيف تختار الخدمة الرقمية المناسبة لمشروعك؟',
    'b6-excerpt': 'موقع؟ فيديو؟ تطبيق؟ سوشيال ميديا؟ ليس كل مشروع يحتاج كل شيء في نفس الوقت. في هذا المقال نشرح كيف تبدأ بالأولويات الصحيحة...',
  },

  fr: {
    dir: 'ltr', lang: 'fr',
    'page-title':     'nexoraweb — Services Numériques Professionnels',
    'nav-services':   'Services',
    'nav-about':      'À propos',
    'nav-blog':       'Blog',
    'nav-payment':    'Paiement',
    'nav-contact':    '<i class="fab fa-whatsapp"></i> Nous contacter',
    'hero-badge':     '🚀 Services numériques professionnels du Maroc',
    'hero-title-1':   'Vous voulez développer votre projet ?',
    'hero-title-2':   'Nous sommes là pour vous aider !',
    'hero-sub':       'Site web, vidéo promotionnelle, application simple ou consultation — quelle que soit votre besoin, nous avons la solution à un prix abordable',
    'hero-cta-main':  'Commencer sur WhatsApp',
    'hero-cta-sec':   'Voir nos services',
    'stat-projects':  'Projets réalisés',
    'stat-clients':   'Clients satisfaits',
    'stat-years':     'Années d\'expérience',
    'tick-site':      'Site web professionnel',
    'tick-site-p':    'À partir de 299 dh',
    'tick-video':     'Vidéo promotionnelle',
    'tick-video-p':   'À partir de 99 dh',
    'tick-app':       'Application de gestion',
    'tick-app-p':     'Prix selon le projet',
    'tick-assoc':     'Associations',
    'tick-assoc-p':   'Site à partir de 99 dh seulement',
    'sec-services-tag':   'Nos services',
    'sec-services-title': 'Que vous proposons-nous ?',
    'sec-services-sub':   'Chaque service est conçu pour vous donner le meilleur résultat au prix qui vous convient',
    'badge-popular':  '⭐ Le plus demandé',
    's1-title':  'Site web professionnel',
    's1-desc':   'Un site élégant, rapide et responsive — pour que vos clients vous trouvent facilement en ligne',
    's1f1': 'Responsive (mobile + tablette)', 's1f2': 'WhatsApp intégré', 's1f3': 'SEO de base', 's1f4': 'Livraison rapide',
    's2-title':  'Vidéo promotionnelle professionnelle',
    's2-desc':   'Une courte vidéo percutante qui présente votre projet et attire de nouveaux clients',
    's2f1': 'Scénario + montage', 's2f2': 'Musique professionnelle', 's2f3': 'Adapté aux réseaux sociaux', 's2f4': 'Révisions gratuites',
    's3-title':  'Applications sur mesure pour tous les secteurs',
    's3-desc':   'Nous créons votre application de gestion — agence de location, restaurant, pharmacie, gestion de stock et plus. Mobile ou Windows',
    's3f1': '🚗 Location voiture | 🍽️ Restaurant', 's3f2': '💊 Pharmacie / Parapharmacie', 's3f3': '📦 Gestion de stock', 's3f4': '🖥️ Mobile + Bureau',
    's4-title':  'Consultation numérique',
    's4-desc':   'Vous ne savez pas par où commencer ? Contactez-nous — nous analysons votre projet. Premier bilan gratuit',
    's4f1': 'Analyse de votre projet', 's4f2': 'Suggestions pratiques', 's4f3': 'Feuille de route numérique', 's4f4': 'Premier bilan gratuit',
    'from': 'À partir de', 'dh': 'Dh',
    'price-custom': 'Prix selon le projet', 'price-free': 'Gratuit', 'price-free-sub': 'Premier bilan',
    'cta-order': 'Commander sur WhatsApp', 'cta-discuss': 'Discuter sur WhatsApp', 'cta-free': 'Commencer gratuitement',
    'strip-title': 'Vous voulez une vidéo promotionnelle ?',
    'strip-sub': 'Commencez à partir de 99 dh seulement',
    'strip-cta': 'Commander maintenant',
    'assoc-tag': 'Offre spéciale', 'assoc-title': 'Pour les associations à caractère social',
    'assoc-desc': 'Si votre association œuvre pour le bien commun — éducation, environnement, inclusion sociale — il y a une offre spéciale pour vous : <strong>site web complet à partir de 99 dh seulement.</strong> Parce que le travail social mérite un vrai soutien.',
    'assoc-cta': 'Contactez-nous pour en savoir plus',
    'about-tag': 'À propos', 'about-title': 'Qui sommes-nous ?',
    'about-p1': 'Nous sommes de jeunes Marocains avec une expérience dans le domaine informatique. Notre objectif est d\'aider ceux qui démarrent et veulent développer leur projet, ainsi que les jeunes entrepreneurs.',
    'about-p2': 'Il existe de grandes entreprises sur le marché, oui ! Mais ce qui nous distingue : <strong>nous vous traitons honnêtement</strong>, nous comprenons vos besoins et vous offrons une qualité élevée à un prix abordable.',
    'about-p3': 'Nous mettons l\'accent sur la qualité du service avec un prix très accessible. Parce que la numérisation n\'est pas réservée aux grands — chaque projet mérite une présence numérique.',
    'val1': 'Haute qualité', 'val2': 'Prix abordables', 'val3': 'Confiance & honnêteté', 'val4': 'Livraison rapide',
    'about-cta': 'Nous contacter maintenant',
    'blog-tag': 'Blog', 'blog-title': 'Du monde de la technologie',
    'blog-sub': 'Articles utiles pour comprendre le numérique et comment l\'utiliser pour votre projet',
    'cat-web': 'Web', 'cat-video': 'Vidéo', 'cat-startup': 'Startup',
    'b1-title': 'C\'est quoi un site web ? Et pourquoi votre projet en a besoin ?',
    'b1-excerpt': 'Dans le monde d\'aujourd\'hui, la présence en ligne n\'est pas un luxe — c\'est une nécessité. Un bon site web donne de la crédibilité à votre projet...',
    'b2-title': 'Vidéo promotionnelle : votre arme secrète pour augmenter vos ventes',
    'b2-excerpt': 'Les études montrent que la vidéo augmente l\'engagement de 80%. Les gens préfèrent regarder que lire, et une bonne vidéo reste dans les mémoires...',
    'b3-title': 'Solutions numériques pour les petits projets — par où commencer ?',
    'b3-excerpt': 'Vous avez un petit projet ? Vous n\'avez pas besoin de dépenser beaucoup pour être présent en ligne. Il existe des solutions intelligentes pour tous les budgets...',
    'read-more': 'Lire la suite',
    'pay-tag': 'Paiement', 'pay-title': 'Moyens de paiement disponibles', 'pay-sub': 'Choisissez la méthode qui vous convient',
    'pay-bank': 'Virement bancaire', 'pay-cash': 'Espèces', 'pay-intl': 'Virement international', 'pay-online': 'Paiement en ligne',
    'support-tag': 'Soutenir le projet', 'support-title': 'Avec nous vous grandissez, avec nous vous faites le bien',
    'invest-title': 'Investissez avec nous',
    'invest-desc': 'Vous croyez en notre projet et vous voulez en faire partie ? Vous pouvez soutenir sa croissance et profiter d\'une part des bénéfices.',
    'charity-title': 'Une partie des bénéfices pour la charité',
    'charity-desc': 'Nous croyons que le vrai succès est celui qui sert les gens. C\'est pourquoi une partie de nos bénéfices va à des œuvres caritatives humanitaires et environnementales.',
    'support-cta': 'Nous contacter pour plus d\'informations',
    'contact-tag': 'Contact', 'contact-title': 'Nous sommes prêts à vous écouter',
    'contact-sub': 'Une question, une idée ou un projet — contactez-nous sur WhatsApp et nous répondrons le plus vite possible',
    'contact-cta': 'Démarrer une conversation WhatsApp', 'contact-note': '⚡ Temps de réponse moyen : moins d\'une heure',
    'footer-tag': 'Services numériques — Haute qualité, prix abordable',
    'f-nav': 'Navigation', 'f-services': 'Services', 'f-support': 'Soutenir', 'f-contact': 'Contact',
    'f-location': 'Belfaa Chtouka Ait Baha 🇲🇦', 'f-copy': '© 2025 nexoraweb — Tous droits réservés',
    'f-charity': '💚 Une partie des bénéfices va à des œuvres caritatives', 'wa-tip': 'Contactez-nous maintenant !',
    'contact-or': 'Ou contactez-nous directement',
    'contact-email-lbl': 'E-mail', 'contact-location-lbl': 'Localisation',
    'contact-hours-lbl': 'Heures de réponse', 'contact-hours': '9h — 22h',
    'form-name': 'Nom complet', 'form-name-ph': 'Votre nom complet',
    'form-phone': 'Téléphone / WhatsApp', 'form-phone-ph': '0XXXXXXXXX',
    'form-service': 'Service demandé',
    'form-message': 'Votre message', 'form-msg-ph': 'Décrivez votre projet ou votre question...',
    'form-send': 'Envoyer le message', 'form-sending': 'Envoi en cours...',
    'form-subject': 'Nouveau message depuis nexoraweb',
    'form-success': '✅ Message reçu ! Nous vous contacterons très bientôt.',
    'form-error':   '❌ Une erreur s\'est produite. Réessayez ou contactez-nous sur WhatsApp.',
    's5-title': 'Design & Photo pour réseaux sociaux',
    's5-desc':  'Contenu visuel professionnel pour vos pages — posts, stories, reels, et photo produit. Tout ce qu\'il faut pour capter l\'attention',
    's5f1': 'Posts + stories designés', 's5f2': 'Reels et courtes vidéos', 's5f3': 'Photo produit professionnelle', 's5f4': 'Forfaits mensuels disponibles',
    'port-tag': 'Nos réalisations', 'port-title': 'Exemples de nos projets', 'port-sub': 'Exemples réels de travaux réalisés pour nos clients',
    'port-tab-web': '🌐 Sites web', 'port-tab-video': '🎬 Vidéo & Social', 'port-tab-app': '📱 Applications', 'port-tab-consult': '💡 Consultations',
    'port-cta': 'Voir les détails',
    'port-cat-commerce': 'Site e-commerce', 'port-cat-service': 'Site de services', 'port-cat-assoc': 'Site associatif',
    'port-p1-name': 'Boutique en ligne — vendeur local', 'port-p1-desc': 'Site complet avec page produits et bouton WhatsApp direct',
    'port-p2-name': 'Site de services professionnels', 'port-p2-desc': 'Site pro pour présenter des services avec formulaire de contact',
    'port-p3-name': 'Site d\'une association sociale', 'port-p3-desc': 'Site simple et clair qui présente les activités de l\'association',
    'port-cat-promo': 'Vidéo promotionnelle', 'port-cat-social': 'Réseaux sociaux', 'port-cat-reels': 'Reels',
    'port-v1-name': 'Vidéo pub — produit local', 'port-v1-desc': 'Vidéo 30s pour un produit alimentaire avec musique et textes',
    'port-v2-name': 'Designs Instagram — marque de mode', 'port-v2-desc': 'Pack de posts et stories mensuels avec identité visuelle cohérente',
    'port-v3-name': 'Reels pub — restaurant', 'port-v3-desc': 'Série de courts reels pour les offres hebdomadaires du restaurant',
    'port-cat-app': 'App de gestion', 'port-cat-mgmt': 'App de gestion', 'port-cat-shop': 'App de gestion', 'port-cat-desktop': 'Logiciel bureau',
    'apps-banner-title': 'Nous créons des applications de gestion professionnelles pour tous types de projets',
    'apps-banner-desc': 'Que votre projet soit petit ou moyen, nous créons une application adaptée à votre activité — mobile ou bureau.',
    'apps-label-mobile': 'Applications mobiles', 'apps-label-desktop': 'Applications bureau (Desktop)',
    'port-a1-name': 'App agence de location de voitures', 'port-a1-desc': 'Gestion des véhicules, réservations et clients en un seul endroit',
    'port-a2-name': 'App gestion de pharmacie', 'port-a2-desc': 'Suivi du stock, des ventes et des ordonnances facilement',
    'port-a3-name': 'App centre optique', 'port-a3-desc': 'Gestion des rendez-vous, commandes et montures de lunettes',
    'port-d1-name': 'Système de gestion restaurant', 'port-d1-desc': 'Gestion des commandes, tables et ventes en temps réel',
    'port-d2-name': 'Système gestion école / institut', 'port-d2-desc': 'Élèves, enseignants, présence, notes et frais — tout en un',
    'port-d3-name': 'Système gestion stock et ventes', 'port-d3-desc': 'Surveillance du stock, factures et ventes quotidiennes avec précision',
    'port-cat-strategy': 'Stratégie digitale', 'port-cat-seo': 'Référencement', 'port-cat-audit': 'Audit digital',
    'port-c1-name': 'Feuille de route digitale — startup', 'port-c1-desc': 'Analyse complète et proposition de priorités pour la présence digitale',
    'port-c2-name': 'Consultation SEO — site de services', 'port-c2-desc': 'Analyse du site et recommandations pour améliorer la visibilité',
    'port-c3-name': 'Audit réseaux sociaux', 'port-c3-desc': 'Évaluation des performances des pages et proposition d\'un plan d\'amélioration',
    'cat-social': 'Réseaux sociaux', 'cat-app': 'Applications', 'cat-strategy': 'Stratégie',
    'b4-title': 'Réseaux sociaux : comment les utiliser pour développer votre projet ?',
    'b4-excerpt': 'Instagram, Facebook, TikTok — là où est votre audience, vous devez être. Mais le contenu aléatoire ne donne pas de résultats. Le professionnalisme fait la différence...',
    'b5-title': 'Une application pour votre projet : luxe ou nécessité en 2025 ?',
    'b5-excerpt': 'Beaucoup pensent qu\'une application est chère et inutile. Mais dans un monde qui fonctionne avec le téléphone, une simple appli change vraiment l\'expérience client...',
    'b6-title': 'Comment choisir le bon service digital pour votre projet ?',
    'b6-excerpt': 'Site ? Vidéo ? App ? Réseaux sociaux ? Tous les projets n\'ont pas besoin de tout en même temps. On vous explique comment commencer par les bonnes priorités...',
  },

  en: {
    dir: 'ltr', lang: 'en',
    'page-title':     'nexoraweb — Professional Digital Services',
    'nav-services':   'Services',
    'nav-about':      'About',
    'nav-blog':       'Blog',
    'nav-payment':    'Payment',
    'nav-contact':    '<i class="fab fa-whatsapp"></i> Contact Us',
    'hero-badge':     '🚀 Professional Digital Services from Morocco',
    'hero-title-1':   'Want to grow your project?',
    'hero-title-2':   'We\'re here to help you!',
    'hero-sub':       'Website, promo video, simple app, or consultation — whatever you need, we have the solution at an affordable price',
    'hero-cta-main':  'Start now on WhatsApp',
    'hero-cta-sec':   'View our services',
    'stat-projects':  'Projects done',
    'stat-clients':   'Happy clients',
    'stat-years':     'Years of experience',
    'tick-site':      'Professional website',
    'tick-site-p':    'From 299 Dh',
    'tick-video':     'Promo video',
    'tick-video-p':   'From 99 Dh',
    'tick-app':       'Management app',
    'tick-app-p':     'Price per project',
    'tick-assoc':     'Associations',
    'tick-assoc-p':   'Site from 99 Dh only',
    'sec-services-tag':   'Our Services',
    'sec-services-title': 'What do we offer?',
    'sec-services-sub':   'Each service is designed to deliver the best result at a price that suits you',
    'badge-popular':  '⭐ Most requested',
    's1-title':  'Professional Website',
    's1-desc':   'A polished, fast, mobile-friendly site — so clients find you online and contact you easily',
    's1f1': 'Responsive (mobile + tablet)', 's1f2': 'WhatsApp integrated', 's1f3': 'Basic SEO', 's1f4': 'Fast delivery',
    's2-title':  'Professional Promo Video',
    's2-desc':   'A short, eye-catching video that showcases your project and attracts new clients on WhatsApp and social media',
    's2f1': 'Script + editing', 's2f2': 'Professional music', 's2f3': 'Social media ready', 's2f4': 'Free revisions',
    's3-title':  'Custom Apps for Every Business',
    's3-desc':   'We build a management app tailored exactly to your business — car rental, restaurant, pharmacy, stock management and more. Mobile or Windows',
    's3f1': '🚗 Car rental | 🍽️ Restaurant', 's3f2': '💊 Pharmacy / Parapharmacy', 's3f3': '📦 Stock management', 's3f4': '🖥️ Mobile + Desktop',
    's4-title':  'Digital Consultation',
    's4-desc':   'Don\'t know where to start? Contact us — we\'ll analyse your project and give you a clear roadmap. First assessment is free',
    's4f1': 'Project analysis', 's4f2': 'Practical suggestions', 's4f3': 'Digital roadmap', 's4f4': 'First assessment free',
    'from': 'From', 'dh': 'Dh',
    'price-custom': 'Price per project', 'price-free': 'Free', 'price-free-sub': 'First assessment',
    'cta-order': 'Order now on WhatsApp', 'cta-discuss': 'Discuss on WhatsApp', 'cta-free': 'Start for free now',
    'strip-title': 'Want a promo video for your project?',
    'strip-sub': 'Start from just 99 Dh — fast & engaging',
    'strip-cta': 'Order now',
    'assoc-tag': 'Special offer', 'assoc-title': 'For social-purpose associations',
    'assoc-desc': 'If your association serves the public good — education, environment, social inclusion — there\'s a special offer for you: <strong>a complete website from just 99 Dh.</strong> Because social work deserves real support.',
    'assoc-cta': 'Contact us to find out more',
    'about-tag': 'About us', 'about-title': 'Who are we?',
    'about-p1': 'We are young Moroccans with expertise in IT. Our goal is to help people starting out and looking to grow their projects, as well as young freelancers.',
    'about-p2': 'Yes, big companies exist in the market! But what sets us apart: <strong>we deal with you honestly</strong>, we understand your needs, and we deliver high quality at a price that suits you — not just those with big budgets.',
    'about-p3': 'We focus heavily on service quality with very affordable pricing. Because digital presence isn\'t just for big players — every project deserves it.',
    'val1': 'High quality', 'val2': 'Affordable prices', 'val3': 'Trust & honesty', 'val4': 'Fast delivery',
    'about-cta': 'Contact us now',
    'blog-tag': 'Blog', 'blog-title': 'From the tech world',
    'blog-sub': 'Helpful articles to understand digital tools and how to use them for your project',
    'cat-web': 'Web', 'cat-video': 'Video', 'cat-startup': 'Startup',
    'b1-title': 'What is a website? And why does your project need one?',
    'b1-excerpt': 'In today\'s world, being online isn\'t a luxury — it\'s a necessity. A great website gives your project credibility and lets new clients find you easily...',
    'b2-title': 'Promo video: your secret weapon to boost sales',
    'b2-excerpt': 'Studies show that video increases engagement by 80%. People prefer watching over reading, and a great video sticks in the mind...',
    'b3-title': 'Digital solutions for small projects — where to start?',
    'b3-excerpt': 'Have a small project? You don\'t need to spend a lot to be present online. There are smart solutions for every budget...',
    'read-more': 'Read more',
    'pay-tag': 'Payment', 'pay-title': 'Available payment methods', 'pay-sub': 'Choose the method that suits you',
    'pay-bank': 'Bank transfer', 'pay-cash': 'Cash', 'pay-intl': 'International transfer', 'pay-online': 'Online payment',
    'support-tag': 'Support the project', 'support-title': 'Grow with us, do good with us',
    'invest-title': 'Invest with us',
    'invest-desc': 'Believe in our project and want to be part of it? You can support its growth and benefit from a share of profits. Let\'s grow together.',
    'charity-title': 'Part of profits go to charity',
    'charity-desc': 'We believe real success is what serves people. That\'s why part of our profits go to humanitarian and environmental charitable work. If you support us, you contribute to this too.',
    'support-cta': 'Contact us for more information',
    'contact-tag': 'Contact us', 'contact-title': 'We\'re ready to listen',
    'contact-sub': 'Any question, idea or project — message us on WhatsApp and we\'ll get back to you fast',
    'contact-cta': 'Start a WhatsApp conversation', 'contact-note': '⚡ Average response time: under 1 hour',
    'footer-tag': 'Digital services — High quality at affordable prices',
    'f-nav': 'Navigation', 'f-services': 'Services', 'f-support': 'Support us', 'f-contact': 'Contact',
    'f-location': 'Belfaa Chtouka Ait Baha 🇲🇦', 'f-copy': '© 2025 nexoraweb — All rights reserved',
    'f-charity': '💚 Part of profits go to charitable causes', 'wa-tip': 'Contact us now!',
    'contact-or': 'Or contact us directly',
    'contact-email-lbl': 'Email', 'contact-location-lbl': 'Location',
    'contact-hours-lbl': 'Response hours', 'contact-hours': '9am — 10pm',
    'form-name': 'Full name', 'form-name-ph': 'Your full name',
    'form-phone': 'Phone / WhatsApp', 'form-phone-ph': '0XXXXXXXXX',
    'form-service': 'Required service',
    'form-message': 'Your message', 'form-msg-ph': 'Describe your project or question...',
    'form-send': 'Send message', 'form-sending': 'Sending...',
    'form-subject': 'New message from nexoraweb website',
    'form-success': '✅ Message received! We\'ll get back to you very soon.',
    'form-error':   '❌ Something went wrong. Try again or contact us on WhatsApp.',
    's5-title': 'Social Media Design & Photography',
    's5-desc':  'Professional visual content for your pages — posts, stories, reels, and product photography. Everything you need to grab attention',
    's5f1': 'Designed posts + stories', 's5f2': 'Reels & short videos', 's5f3': 'Professional product photography', 's5f4': 'Monthly packages available',
    'port-tag': 'Our work', 'port-title': 'Project examples', 'port-sub': 'Real examples of work we\'ve delivered for our clients',
    'port-tab-web': '🌐 Websites', 'port-tab-video': '🎬 Video & Social', 'port-tab-app': '📱 Apps', 'port-tab-consult': '💡 Consulting',
    'port-cta': 'View details',
    'port-cat-commerce': 'E-commerce site', 'port-cat-service': 'Services site', 'port-cat-assoc': 'Association site',
    'port-p1-name': 'Online store — local vendor', 'port-p1-desc': 'Full site with product page and direct WhatsApp button',
    'port-p2-name': 'Professional services site', 'port-p2-desc': 'Professional site to present services with a contact form',
    'port-p3-name': 'Social association site', 'port-p3-desc': 'Simple and clear site presenting the association\'s activities',
    'port-cat-promo': 'Promo video', 'port-cat-social': 'Social media', 'port-cat-reels': 'Reels',
    'port-v1-name': 'Ad video — local product', 'port-v1-desc': '30s video for a food product with music and text overlays',
    'port-v2-name': 'Instagram designs — fashion brand', 'port-v2-desc': 'Monthly posts and stories pack with consistent visual identity',
    'port-v3-name': 'Ad reels — restaurant', 'port-v3-desc': 'Series of short reels for the restaurant\'s weekly offers',
    'port-cat-app': 'Management app', 'port-cat-mgmt': 'Management app', 'port-cat-shop': 'Management app', 'port-cat-desktop': 'Desktop software',
    'apps-banner-title': 'We build professional management apps for all types of businesses',
    'apps-banner-desc': 'Whether your project is small or medium, we build an app tailored to your activity — mobile or desktop.',
    'apps-label-mobile': 'Mobile applications', 'apps-label-desktop': 'Desktop applications',
    'port-a1-name': 'Car rental agency app', 'port-a1-desc': 'Manage vehicles, bookings and clients all in one place',
    'port-a2-name': 'Pharmacy management app', 'port-a2-desc': 'Track stock, sales and prescriptions with ease',
    'port-a3-name': 'Optical center app', 'port-a3-desc': 'Manage appointments, orders and eyeglass frames',
    'port-d1-name': 'Restaurant management system', 'port-d1-desc': 'Manage orders, tables and sales in real time',
    'port-d2-name': 'School / institute management system', 'port-d2-desc': 'Students, teachers, attendance, grades and fees — all in one place',
    'port-d3-name': 'Stock and sales management system', 'port-d3-desc': 'Monitor stock levels, invoices and daily sales accurately',
    'port-cat-strategy': 'Digital strategy', 'port-cat-seo': 'SEO', 'port-cat-audit': 'Digital audit',
    'port-c1-name': 'Digital roadmap — startup', 'port-c1-desc': 'Full analysis and suggested digital presence priorities',
    'port-c2-name': 'SEO consultation — services site', 'port-c2-desc': 'Site analysis and recommendations to improve visibility',
    'port-c3-name': 'Social media account audit', 'port-c3-desc': 'Page performance evaluation and monthly improvement plan',
    'cat-social': 'Social Media', 'cat-app': 'Apps', 'cat-strategy': 'Strategy',
    'b4-title': 'Social media: how to use it to grow your project?',
    'b4-excerpt': 'Instagram, Facebook, TikTok — where your audience is, you need to be. But random content doesn\'t get results. Professionalism is the difference...',
    'b5-title': 'A custom app for your project: luxury or necessity in 2025?',
    'b5-excerpt': 'Many think an app is expensive and unnecessary. But in a world where everything runs on phones, a simple app makes a big difference in client experience...',
    'b6-title': 'How to choose the right digital service for your project?',
    'b6-excerpt': 'Website? Video? App? Social media? Not every project needs everything at once. We explain how to start with the right priorities...',
  }
};

/* ── Apply Language ───────────────────────────────────────── */
function applyLang(lang) {
  const t = T[lang];
  if (!t) return;

  const root = document.getElementById('html-root');
  root.setAttribute('dir', t.dir);
  root.setAttribute('lang', t.lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (t[key] !== undefined) el.placeholder = t[key];
  });

  // Hidden input values (e.g. email subject)
  document.querySelectorAll('[data-i18n-val]').forEach(el => {
    const key = el.getAttribute('data-i18n-val');
    if (t[key] !== undefined) el.value = t[key];
  });

  if (t['page-title']) document.title = t['page-title'];

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('digipro-lang', lang);
}

/* ── Header scroll shadow ─────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ── Mobile menu ──────────────────────────────────────────── */
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});
nav.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});

/* ── Back to top ──────────────────────────────────────────── */
const backTop = document.getElementById('back-top');
window.addEventListener('scroll', () => {
  backTop.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ── Animated counters ────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 1600;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 16);
}

/* ── Intersection Observer ────────────────────────────────── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('aos-visible');

    // counters
    entry.target.querySelectorAll('.counter').forEach(c => {
      if (!c.dataset.counted) {
        c.dataset.counted = '1';
        animateCounter(c);
      }
    });
    observer.unobserve(entry.target);
  });
}, { threshold: 0.1 });

document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));

// Hero section counters trigger on load
const heroSection = document.getElementById('hero');
if (heroSection) {
  const heroObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.counter').forEach(c => {
        if (!c.dataset.counted) {
          c.dataset.counted = '1';
          animateCounter(c);
        }
      });
      heroObs.disconnect();
    }
  }, { threshold: 0.3 });
  heroObs.observe(heroSection);
}

/* ── Active nav on scroll ─────────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const h   = sec.offsetHeight;
    const id  = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (link) link.classList.toggle('active-nav', scrollY >= top && scrollY < top + h);
  });
}, { passive: true });

/* ── Contact form submission ──────────────────────────────── */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn  = document.getElementById('form-submit');
  const fb   = document.getElementById('form-feedback');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const lang = localStorage.getItem('digipro-lang') || 'ar';
    const t = T[lang] || T['ar'];

    btn.classList.add('loading');
    btn.querySelector('span').textContent = t['form-sending'] || '...';
    fb.className = 'form-feedback';
    fb.textContent = '';

    try {
      const res = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      });
      if (res.ok) {
        fb.textContent = t['form-success'];
        fb.className = 'form-feedback success';
        form.reset();
      } else {
        throw new Error();
      }
    } catch {
      fb.textContent = t['form-error'];
      fb.className = 'form-feedback error';
    } finally {
      btn.classList.remove('loading');
      btn.querySelector('span').textContent = t['form-send'];
    }
  });
}

/* ── Portfolio tabs ───────────────────────────────────────── */
function initPortfolioTabs() {
  document.querySelectorAll('.port-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.port-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.port-grid').forEach(g => g.classList.remove('active'));
      tab.classList.add('active');
      const target = document.getElementById(tab.dataset.tab);
      if (target) {
        target.classList.add('active');
        target.querySelectorAll('[data-aos]').forEach(el => {
          el.classList.remove('aos-visible');
          setTimeout(() => el.classList.add('aos-visible'), 50);
        });
      }
    });
  });
}

/* ── Live viewer counter ──────────────────────────────────── */
function initViewerCounter() {
  const el = document.getElementById('live-count');
  if (!el) return;
  function next() {
    const cur = parseInt(el.textContent, 10) || 4;
    const delta = Math.random() > 0.5 ? 1 : -1;
    const val = Math.max(1, Math.min(8, cur + delta * (Math.random() > 0.6 ? 2 : 1)));
    el.textContent = val;
    setTimeout(next, 18000 + Math.random() * 22000);
  }
  el.textContent = Math.floor(Math.random() * 8) + 1;
  setTimeout(next, 20000 + Math.random() * 15000);
}

/* ── Blog modal ───────────────────────────────────────────── */
const blogData = {
  1: {
    cat: 'الويب',
    title: 'أش هو الموقع الإليكتروني؟ وعلاش تحتاجو مشروعك؟',
    body: `<p>في عالمنا اليوم، الوجود على النت ماشي رفاهية — هو ضرورة. موقع إليكتروني مزيان كيعطي مشداقية لمشروعك، كيخلي كليانتك يثقو فيك أكثر، وكيفتح ليك أبواب جديدة للوصول لجمهور أوسع.</p>
    <p>الموقع الإليكتروني هو بمثابة الواجهة الرقمية الخاصة بيك. هو المكان لي كيقدر الناس يتعرفو فيه على خدماتك أو منتوجاتك، يتواصلو معاك، ويأخذو فكرة واضحة على هويتك وعلاش تقدم. على عكس السوشيال ميديا، الموقع كيعطيك تحكم كامل في المحتوى والشكل وطريقة عرض المعلومات ديالك.</p>
    <p>وجود موقع إليكتروني كيساعد مشروعك يخدم 24 ساعة في اليوم، 7 أيام في الأسبوع. حتى ملي تكون غير متصل، يمكن للزوار يتصفحو خدماتك، يقراو معلوماتك، وربما يتخذو قرار الشراء أو التواصل معاك. هذا معناه فرص أكبر بلا مجهود إضافي مستمر.</p>
    <p>كذلك الموقع كيعطيك ميزة التميز عن المنافسين. بزاف مشاريع صغيرة ما كتهتمش بإنشاء موقع احترافي، وهنا كتجي فرصتك تبرز وتظهر بشكل أكثر جدية وتنظيم.</p>
    <p>ولا تنسا أن الموقع الإليكتروني كيعزز من حضورك في محركات البحث مثل Google، مما كيساعد الكليانات المحتملين يلقاوك بسهولة.</p>`
  },
  2: {
    cat: 'الفيديو',
    title: 'الفيديو الإشهاري: سلاحك السري باش تزيد مبيعاتك',
    body: `<p>الدراسات كتوضح بلي الفيديو كيزيد التفاعل بنسبة 80٪. لأن الناس تحب تشوف أكثر ما تقرأ، وكيفضلو المحتوى السريع والواضح لي كيوصل الفكرة في ثوانٍ قليلة.</p>
    <p>الفيديو الإشهاري ماشي غير وسيلة عرض، بل هو أداة قوية للتأثير والإقناع. من خلال فيديو قصير، يمكنك تشرح خدمتك، تعرض منتوجك، وتبني علاقة مباشرة مع جمهورك. الصورة المتحركة مع الصوت كتخلق تجربة أكثر فاعلية، وكتخلي الرسالة تبقى في بال المشاهد لمدة أطول.</p>
    <p>كذلك الفيديو كيساعد على تبسيط الأفكار المعقدة. بدل كتابة شرح طويل، يمكنك تقدم نفس الفكرة بطريقة مرئية وسهلة الفهم، مما كيزيد من فرص تفاعل المستخدم واتخاذه قرار الشراء.</p>
    <p>من أبرز مزايا الفيديو أيضاً أنه قابل للمشاركة بشكل كبير، خاصة على منصات مثل Instagram وTikTok، حيث يمكن لفيديو واحد يوصل لآلاف الناس في وقت قصير.</p>
    <p><strong>باش تحقق أحسن النتائج، خصنا الفيديو:</strong></p>
    <ul style="margin:.5rem 0 1rem 1.5rem;line-height:2">
      <li>قصير وجذاب من أول ثوانٍ</li>
      <li>واضح الرسالة</li>
      <li>عالي الجودة من حيث الصورة والصوت</li>
      <li>يحتوي على دعوة لاتخاذ إجراء (Call to Action)</li>
    </ul>`
  },
  3: {
    cat: 'الستارتاب',
    title: 'الحلول الرقمية للمشاريع الصغيرة — من أين تبدأ؟',
    body: `<p>صاحب مشروع صغير، مش محتاج تصرف الكثير باش تكون حاضر على النت. كاينين حلول ذكية تناسب ميزانيتك، وتنطلق بداية مزيانة بلا تعقيد أو تكاليف كبيرة.</p>
    <p>أولى خطوة في بناء حضور أساسي واضح هو إنشاء موقع إليكتروني بسيط يعرض خدماتك أو منتوجاتك، معلومات التواصل، ولمحة عن مشروعك.</p>
    <p>بعد ذلك، كيجي دور السوشيال ميديا. التواجد على منصات مثل Instagram وFacebook كيساعدك توصل لجمهورك وتتفاعل معاه بشكل مباشر. السر هنا ماشي غير في التواجد، بل في نشر محتوى مميز وجذاب بشكل منتظم.</p>
    <p>من الحلول المهمة أيضاً: الهوية البصرية. شعار بسيط، ألوان متناسقة، وطريقة عرض موحدة كتعطي الطابع الاحترافي حتى إذا كان مشروعك صغير. هاد التفاصيل الصغيرة كتصنع فرق كبير في نظر الكليانات.</p>
    <p>ولا تنسا قوة المحتوى. كتابة منشورات جيدة، تصوير فيديوهات قصيرة، أو مشاركة تجارب الكليانات يمكن يعزز ثقة الناس بيك.</p>
    <p><strong>الخلاصة:</strong> النجاح الرقمي ما يعتمدش على حجم الميزانية، بل على حسن التخطيط والاستمرارية. ابدأ بما هو متاح، وطور مشروعك مع الوقت.</p>`
  },
  4: {
    cat: 'السوشيال ميديا',
    title: 'السوشيال ميديا: كيفاش تستثمر فيها باش تكبر مشروعك؟',
    body: `<p>Instagram، Facebook، TikTok — فين يكون جمهورك، خصك تكون أنت. لكن مجرد التواجد ما يكفيش، المحتوى العشوائي ما كيجيبش نتائج حقيقية. الاحترافية هي الفارق بين حساب عادي وحساب لمشروع ناجح.</p>
    <p>السوشيال ميديا اليوم ماشي غير مكان للترفيه، بل هي أداة قوية للتسويق وبناء العلامة التجارية. أي مشروع صغير يقدر يكبر بسرعة إذا عرف كيفاش يستغلها بطريقة صحيحة.</p>
    <p>أولى خطوة هو تحديد الهدف: واش بغيت تزيد المبيعات؟ تبني جمهور؟ تعرف الناس بالخدمة ديالك؟ من بعد الهدف، كتتجه لمرحلة إنشاء محتوى واضح وموجه.</p>
    <p><strong>المحتوى هو الملك. يمكن يكون:</strong></p>
    <ul style="margin:.5rem 0 1rem 1.5rem;line-height:2">
      <li>صور احترافية للمنتوجات</li>
      <li>فيديوهات قصيرة تبرز الخدمة</li>
      <li>نصائح مرتبطة بمجالك</li>
    </ul>
    <p>كذلك التفاعل مع الجمهور ضروري جداً. الرد على التعليقات، الرسائل، وطرح الأسئلة كيبني علاقة ثقة مع المتابعين، ويحولهم من مجرد مشاهدين لكليانات محتملين.</p>
    <p>ولا تنسا الإعلانات المدفوعة، حيث حتى بميزانية صغيرة، تقدر توصل لعدد كبير من الناس المستهدفين بدقة.</p>`
  },
  5: {
    cat: 'التطبيقات',
    title: 'تطبيق خاص بمشروعك: رفاهية ولا ضرورة في 2025؟',
    body: `<p>كثيرون كيعتقدو بلي التطبيق يمكن يكون غير ضروري. لكن في عالم كلشي كيخدم تقريباً بالهاتف، التطبيق أصبح أداة قوية يمكن تغير طريقة تواصلك مع كليانتك بشكل جذري.</p>
    <p>في 2025، الهاتف هو الوسيلة الأولى لي كيعتمد عليها الناس للشراء، البحث، والتفاعل مع العلامات التجارية. لذلك، وجود تطبيق خاص بمشروعك لم يعد مجرد رفاهية، بل أصبح خطوة استراتيجية قوية للبناء في المنافسة.</p>
    <p>التطبيق كيمنح مشروعك تجربة استخدام أسرع وأسهل. بدل الدخول لموقع إليكتروني في كل مرة، يمكن للكليان يوصل لخدماتك بضغطة واحدة فقط. هاد البساطة في الوصول كتزيد من فرص التفاعل والشراء.</p>
    <p>كذلك التطبيق كيساعدك تبني علاقة أولى مع الكليانات من خلال الإشعارات الفورية (Push Notifications)، لي كتمكنك من إرسال عروض، تحديثات، أو أخبار مهمة مباشرة لهاتف المستخدم.</p>
    <p>حتى المشاريع الصغيرة اليوم يمكنها تستافد من حلول بسيطة وبتقنية معقولة، مثل التطبيقات الخفيفة أو تطبيقات الويب التقدمية (PWA)، لي كتعطي تجربة مشابهة للتطبيق التقليدي بلا تكلفة كبيرة.</p>
    <p><strong>في النهاية، السؤال ما عادش: هل أحتاج تطبيقاً؟ بل أصبح: كيفاش نستخدم التطبيق نطور مشروعي ونزيد نجاحه.</strong></p>`
  },
  6: {
    cat: 'الاستراتيجية',
    title: 'كيفاش تختار الخدمة الرقمية المناسبة لمشروعك؟',
    body: `<p>موقع، فيديو، تطبيق، سوشيال ميديا — مش كل مشروع يحتاج كلشي في نفس الوقت. وهذه من أكثر الأخطاء لي كيوقع فيها أصحاب المشاريع في البداية: محاولة بناء كل شيء دفعة واحدة بدون خطة واضحة.</p>
    <p>السر الحقيقي هو اختيار الأولويات الصحيحة حسب مرحلة مشروعك وميزانيتك وأهدافك.</p>
    <p><strong>أولاً، حدد الهدف دائماً:</strong></p>
    <ul style="margin:.5rem 0 1rem 1.5rem;line-height:2">
      <li>واش بغيت تزيد المبيعات؟</li>
      <li>ولا تبني جمهور؟</li>
      <li>ولا تعرف الناس بالخدمة ديالك؟</li>
    </ul>
    <p>إذا كنت في البداية، غالباً أحسن خطوة هي إنشاء أساس بسيط مثل موقع إليكتروني أو صفحة تعريفية. وجودك على النت عبر موقع كيعطيك مصداقية ويخلي الناس تعرف مشروعك بسرعة.</p>
    <p>بعد ذلك، كيجي دور المحتوى الرئيسي. الفيديوهات الإشهارية كتساعدك توصل رسالتك بسرعة وتزيد التفاعل، خصوصاً على منصات مثل TikTok وInstagram.</p>
    <p>أما تطبيق خاص بالمشروع، فهو خطوة متقدمة أكثر. ما تحتاجوش في البداية إلا إذا كان مشروعك يعتمد على طلبات متكررة أو خدمة مميزة.</p>
    <p><strong>القاعدة الذهبية:</strong> ابدأ بالأهم، ثم طورها تدريجياً. ركز على واحدة أو اثنتين وأحقق فيهما نتائج جيدة، ثم وسع حضورك الرقمي.</p>`
  }
};

function openBlogModal(id) {
  const art = blogData[id];
  if (!art) return;
  const overlay = document.getElementById('blog-modal-overlay');
  const content = document.getElementById('blog-modal-content');
  content.innerHTML = `
    <span class="bm-cat">${art.cat}</span>
    <h2>${art.title}</h2>
    ${art.body}
    <div class="bm-cta">
      <a href="https://wa.me/212772396582" target="_blank" class="btn btn-wa">
        <i class="fab fa-whatsapp"></i> تواصل معانا دابا
      </a>
    </div>`;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeBlogModal() {
  document.getElementById('blog-modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

/* ── Init ─────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('digipro-lang') || 'ar';
  applyLang(saved);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => applyLang(btn.dataset.lang));
  });

  initPortfolioTabs();
  initContactForm();
  initViewerCounter();
});
