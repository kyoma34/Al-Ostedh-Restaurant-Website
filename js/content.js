/* ==========================================================================
   Al-Ostedh — all site text in French, English and Arabic + the menu.
   Edit this file to change wording, dishes or prices; no HTML changes needed.
   ========================================================================== */

/* Opening hours (as listed on Google Maps) — drives the live "Open now / Closed" badge, Tunis time. */
window.OSTEDH_HOURS = { open: '11:01', close: '02:01' };

/* Delivery partners */
window.OSTEDH_GLOVO_URL = 'https://glovoapp.com/fr/tn/tunis/stores/el-ostedh-tis';
window.OSTEDH_PRESTO = {
  web: 'https://www.presto.app',
  android: 'https://play.google.com/store/apps/details?id=com.prestoeat',
  ios: 'https://apps.apple.com/sa/app/presto/id1541482521'
};

window.OSTEDH_I18N = {
  fr: {
    'meta.title': "Al-Ostedh · Street food à Tunis — Tacos, Burgers, Pizzas, Makloub",
    'meta.desc': "Al-Ostedh (الأستاذ), restauration rapide au 25 Avenue Mongi Slim, Tunis. Tacos, burgers, sandwichs, pizzas et makloubs préparés à la minute, ouvert tous les jours de 11:01 à 02:01. Livraison Glovo et Presto, à emporter.",
    'skip': "Aller au contenu",
    'brand.home': "Al-Ostedh — accueil",
    'nav.label': "Navigation principale",
    'nav.footer': "Liens du pied de page",
    'nav.toggle': "Ouvrir le menu",
    'nav.toggleClose': "Fermer le menu",
    'nav.menu': "Menu",
    'nav.story': "Notre histoire",
    'nav.gallery': "Galerie",
    'nav.visit': "Nous trouver",
    'nav.order': "Commander",
    'quick.label': "Actions rapides",

    'status.open': "Ouvert maintenant",
    'status.closed': "Fermé · ouvre à {open}",

    'hero.eyebrow': "Restauration rapide · Tunis",
    'hero.title': 'La street food <span class="script">du</span> Maître',
    'hero.lead': "Tacos, burgers, sandwichs, pizzas et makloubs préparés à la minute, au cœur de Tunis. Généreux, bien chauds, et servis jusqu'à 02:01 du matin.",
    'hero.order': "Commander",
    'hero.menu': "Voir le menu",
    'hero.stamp': "Ouvert jusqu'à 02:01 !",

    'cats.title': "Nos spécialités",

    'story.kicker': "Notre histoire",
    'story.title': 'Le coin <span class="script">du</span> quartier',
    'story.p1': "Sur l'Avenue Mongi Slim, Al-Ostedh — « le Maître » — c'est la petite adresse où l'on passe pour un tacos bien garni après les cours, un burger entre amis ou un makloub à minuit.",
    'story.p2': "Ici, pas de chichis : du pain chaud, des sauces maison, des portions généreuses et une cuisine ouverte tard dans la nuit. Le Maître ne rigole pas avec le goût.",
    'fact1.t': "Jusqu'à 02:01", 'fact1.s': "tous les soirs",
    'fact2.t': "20–30 DT", 'fact2.s': "par personne",
    'fact3.t': "3 façons", 'fact3.s': "sur place · à emporter · livraison",
    'story.card': 'Servi <span class="script">bien chaud</span> à Tunis',
    'tl1.t': "Notre adresse", 'tl1.s': "25 Av. Mongi Slim",
    'tl2.t': "Sur place", 'tl2.s': "Petit, vivant, convivial",
    'tl3.t': "À emporter", 'tl3.s': "Prêt en quelques minutes",
    'tl4.t': "Livraison", 'tl4.s': "Glovo & Presto",

    'menu.kicker': "Le menu",
    'menu.title': 'Servi généreux, fait <span class="script">minute</span>',
    'menu.lead': "Tout est préparé à la commande, avec la sauce secrète El Ostedh. Prix en dinars tunisiens.",
    'menu.tabs': "Catégories du menu",
    'menu.glovo': "Commander sur Glovo",
    'menu.presto': "Commander sur Presto",
    'menu.new': "Nouveau",
    'size.m': "Medium", 'size.b': "Big", 'size.x': "Big Max",
    'menu.signature': "Signature",
    'currency': "DT",

    'order.kicker': "Commander",
    'order.title': 'Une envie ? <span class="script">On arrive.</span>',
    'order.lead': "Livraison avec Glovo ou Presto, à emporter en un coup de fil, ou sur place si vous trouvez une chaise !",
    'o1.t': "Livraison", 'o1.s': "Commandez sur Glovo ou Presto, livré bien chaud chez vous.", 'o1.b': "Glovo", 'o1.b2': "Presto", 'o1.app': "Appli Presto :",
    'o2.t': "À emporter", 'o2.s': "Vous appelez, on prépare, vous passez récupérer.",
    'o3.t': "Sur place", 'o3.s': "25 Avenue Mongi Slim, Tunis. Ouvert tous les jours de 11:01 à 02:01.", 'o3.b': "Itinéraire",

    'gallery.kicker': "Galerie",
    'gallery.title': 'La vie <span class="script">chez</span> le Maître',
    'g0': "Notre façade, Av. Mongi Slim",
    'g0.alt': "La façade illuminée d'Al-Ostedh la nuit, avec l'enseigne Tacos, Burger, Sandwichs, Pizza",
    'g1': "Le tacos du Maître",
    'g1.alt': "Pile de tacos nappés de sauce fromagère, tenue d'une main gantée",
    'g11': "Burger sous le logo",
    'g11.alt': "Burger au bœuf et frites devant le logo lumineux d'Al-Ostedh",
    'g2': "Burgers, pizza & wrap",
    'g2.alt': "Deux burgers, une pizza et un wrap grillé sur des planches en bois",
    'g3.alt': "Pizza pepperoni et pizza au thon et olives sortant du four",
    'g6': "Grillé minute, devant l'enseigne",
    'g6.alt': "Sandwich grillé tenu devant l'enseigne lumineuse d'Al-Ostedh",
    'g7': "La table du Maître",
    'g7.alt': "Burger, paninis grillés, frites et pizzas sur des plateaux au logo Al-Ostedh",
    'g8': "Frites & tenders maison",
    'g8.alt': "Cornet de frites au logo Al-Ostedh et tenders de poulet croustillants",
    'g9': "Panini, frites & sauce maison",
    'g9.alt': "Panini grillé coupé en deux avec frites et sauce maison",
    'g10': "Le makloub, bien garni",
    'g10.alt': "Makloub grillé coupé en deux, garni de frites et de salade",
    'g3': "Tout droit sorti du four",
    'g4': "Le makloub de minuit",
    'g5': "En route avec Glovo & Presto",
    'social.t': "Suivre Al Ostedh",
    'social.s': "Nouveautés, offres et coulisses de la cuisine.",

    'visit.kicker': "Nous trouver",
    'visit.title': 'Passez <span class="script">nous voir</span>',
    'visit.addr': "Adresse", 'visit.addrv': "25 Avenue Mongi Slim, Tunis",
    'visit.hours': "Horaires", 'visit.hoursv': "Tous les jours · 11:01 – 02:01",
    'visit.phone': "Téléphone",
    'visit.svc': "Services", 'visit.svcv': "Sur place · À emporter · Livraison",
    'visit.dir': "Itinéraire", 'visit.call': "Appeler",
    'visit.map': "Carte : Al-Ostedh, 25 Avenue Mongi Slim, Tunis",

    'footer.copy': "© 2026 Al-Ostedh — Restauration rapide, Tunis."
  },

  en: {
    'meta.title': "Al-Ostedh · Street food in Tunis — Tacos, Burgers, Pizza, Makloub",
    'meta.desc': "Al-Ostedh (الأستاذ), fast food at 25 Avenue Mongi Slim, Tunis. Tacos, burgers, sandwiches, pizza and makloub made to order, open every day 11:01 – 02:01. Glovo and Presto delivery, takeaway.",
    'skip': "Skip to content",
    'brand.home': "Al-Ostedh — home",
    'nav.label': "Main navigation",
    'nav.footer': "Footer links",
    'nav.toggle': "Open menu",
    'nav.toggleClose': "Close menu",
    'nav.menu': "Menu",
    'nav.story': "Our story",
    'nav.gallery': "Gallery",
    'nav.visit': "Find us",
    'nav.order': "Order now",
    'quick.label': "Quick actions",

    'status.open': "Open now",
    'status.closed': "Closed · opens at {open}",

    'hero.eyebrow': "Fast food · Tunis",
    'hero.title': 'Street food, <span class="script">by the</span> Master',
    'hero.lead': "Tacos, burgers, sandwiches, pizza and makloub made to order in the heart of Tunis. Generous, piping hot, and served until 02:01 a.m.",
    'hero.order': "Order now",
    'hero.menu': "See the menu",
    'hero.stamp': "Open till 02:01!",

    'cats.title': "Our specialities",

    'story.kicker': "Our story",
    'story.title': 'Your neighbourhood <span class="script">corner</span>',
    'story.p1': "On Avenue Mongi Slim, Al-Ostedh — “the Master” — is the little spot people drop by for a loaded tacos after class, a burger with friends or a makloub at midnight.",
    'story.p2': "No fuss here: warm bread, house sauces, generous portions and a kitchen that stays open late. The Master doesn't joke about flavour.",
    'fact1.t': "Until 02:01", 'fact1.s': "every night",
    'fact2.t': "20–30 DT", 'fact2.s': "per person",
    'fact3.t': "3 ways", 'fact3.s': "dine in · takeaway · delivery",
    'story.card': 'Served <span class="script">hot</span> in Tunis',
    'tl1.t': "Our address", 'tl1.s': "25 Av. Mongi Slim",
    'tl2.t': "Dine in", 'tl2.s': "Small, lively, friendly",
    'tl3.t': "Takeaway", 'tl3.s': "Ready in minutes",
    'tl4.t': "Delivery", 'tl4.s': "Glovo & Presto",

    'menu.kicker': "The menu",
    'menu.title': 'Served generous, made <span class="script">to order</span>',
    'menu.lead': "Everything is cooked when you order, with the El Ostedh secret sauce. Prices in Tunisian dinars.",
    'menu.tabs': "Menu categories",
    'menu.glovo': "Order on Glovo",
    'menu.presto': "Order on Presto",
    'menu.new': "New",
    'size.m': "Medium", 'size.b': "Big", 'size.x': "Big Max",
    'menu.signature': "Signature",
    'currency': "DT",

    'order.kicker': "Order",
    'order.title': 'Hungry? <span class="script">We’re on it.</span>',
    'order.lead': "Delivery with Glovo or Presto, takeaway with one phone call, or dine in if you can grab a seat!",
    'o1.t': "Delivery", 'o1.s': "Order on Glovo or Presto, delivered hot to your door.", 'o1.b': "Glovo", 'o1.b2': "Presto", 'o1.app': "Presto app:",
    'o2.t': "Takeaway", 'o2.s': "You call, we cook, you pick it up.",
    'o3.t': "Dine in", 'o3.s': "25 Avenue Mongi Slim, Tunis. Open every day 11:01 – 02:01.", 'o3.b': "Directions",

    'gallery.kicker': "Gallery",
    'gallery.title': 'Life <span class="script">at</span> the Master’s',
    'g0': "Our storefront, Av. Mongi Slim",
    'g0.alt': "Al-Ostedh's illuminated storefront at night, with the Tacos, Burger, Sandwiches, Pizza sign",
    'g1': "The Master's tacos",
    'g1.alt': "A stack of tacos dripping with cheese sauce, held by a gloved hand",
    'g11': "A burger under the logo",
    'g11.alt': "Beef burger and fries in front of Al-Ostedh's illuminated logo",
    'g2': "Burgers, pizza & wrap",
    'g2.alt': "Two burgers, a pizza and a grilled wrap on wooden boards",
    'g3.alt': "A pepperoni pizza and a tuna and olive pizza fresh from the oven",
    'g6': "Grilled to order, under the sign",
    'g6.alt': "A grilled sandwich held up in front of Al-Ostedh's illuminated sign",
    'g7': "The Master's table",
    'g7.alt': "Burger, grilled paninis, fries and pizzas on Al-Ostedh logo trays",
    'g8': "Fries & crispy tenders",
    'g8.alt': "Al-Ostedh logo fries cone with crispy chicken tenders",
    'g9': "Panini, fries & house sauce",
    'g9.alt': "Grilled panini cut in half with fries and house sauce",
    'g10': "Makloub, fully loaded",
    'g10.alt': "Grilled makloub cut in half, filled with fries and salad",
    'g3': "Fresh out of the oven",
    'g4': "The midnight makloub",
    'g5': "On the way with Glovo & Presto",
    'social.t': "Follow Al Ostedh",
    'social.s': "New dishes, deals and behind-the-scenes.",

    'visit.kicker': "Find us",
    'visit.title': 'Come <span class="script">say hi</span>',
    'visit.addr': "Address", 'visit.addrv': "25 Avenue Mongi Slim, Tunis",
    'visit.hours': "Hours", 'visit.hoursv': "Every day · 11:01 – 02:01",
    'visit.phone': "Phone",
    'visit.svc': "Services", 'visit.svcv': "Dine in · Takeaway · Delivery",
    'visit.dir': "Directions", 'visit.call': "Call",
    'visit.map': "Map: Al-Ostedh, 25 Avenue Mongi Slim, Tunis",

    'footer.copy': "© 2026 Al-Ostedh — Fast food, Tunis."
  },

  ar: {
    'meta.title': "الأستاذ · أكلة الشارع في تونس — تاكوس، برجر، بيتزا، مقلوب",
    'meta.desc': "مطعم الأستاذ للأكلة السريعة، 25 شارع منجي سليم، تونس. تاكوس، برجر، سندويتشات، بيتزا ومقلوب تُحضَّر عند الطلب، مفتوح كل يوم من 11:01 إلى 02:01. توصيل عبر Glovo وPresto وطلبات سفري.",
    'skip': "انتقل إلى المحتوى",
    'brand.home': "الأستاذ — الصفحة الرئيسية",
    'nav.label': "التنقل الرئيسي",
    'nav.footer': "روابط أسفل الصفحة",
    'nav.toggle': "افتح القائمة",
    'nav.toggleClose': "أغلق القائمة",
    'nav.menu': "القائمة",
    'nav.story': "حكايتنا",
    'nav.gallery': "المعرض",
    'nav.visit': "موقعنا",
    'nav.order': "اطلب الآن",
    'quick.label': "إجراءات سريعة",

    'status.open': "مفتوح الآن",
    'status.closed': "مغلق · يفتح على {open}",

    'hero.eyebrow': "أكلة سريعة · تونس",
    'hero.title': 'ماكلة الشارع <span class="script">على طريقة</span> الأستاذ',
    'hero.lead': "تاكوس، برجر، سندويتشات، بيتزا ومقلوب تُحضَّر عند الطلب في قلب تونس. كميات سخية، ساخنة، وحتى الساعة 02:01 صباحًا.",
    'hero.order': "اطلب الآن",
    'hero.menu': "اكتشف القائمة",
    'hero.stamp': "مفتوح حتى 02:01!",

    'cats.title': "أطباقنا",

    'story.kicker': "حكايتنا",
    'story.title': 'ركن <span class="script">الحومة</span>',
    'story.p1': "في شارع منجي سليم، الأستاذ هو العنوان الصغير الذي تقصده لتاكوس محشو بعد الدراسة، أو برجر مع الأصحاب، أو مقلوب في منتصف الليل.",
    'story.p2': "هنا بلا تكلّف: خبز ساخن، صلصات من صنع الدار، كميات سخية ومطبخ مفتوح حتى وقت متأخر من الليل. الأستاذ لا يمزح مع المذاق.",
    'fact1.t': "حتى 02:01", 'fact1.s': "كل ليلة",
    'fact2.t': "20–30 د.ت", 'fact2.s': "للشخص الواحد",
    'fact3.t': "3 طرق", 'fact3.s': "في المحل · سفري · توصيل",
    'story.card': 'يُقدَّم <span class="script">ساخنًا</span> في تونس',
    'tl1.t': "عنواننا", 'tl1.s': "25 شارع منجي سليم",
    'tl2.t': "في المحل", 'tl2.s': "صغير، حيوي وودود",
    'tl3.t': "سفري", 'tl3.s': "جاهز في دقائق",
    'tl4.t': "توصيل", 'tl4.s': "Glovo وPresto",

    'menu.kicker': "القائمة",
    'menu.title': 'بكميات سخية، ومحضّر <span class="script">عند الطلب</span>',
    'menu.lead': "كل شيء يُحضَّر عند الطلب، مع صلصة الأستاذ السرية. الأسعار بالدينار التونسي.",
    'menu.tabs': "أصناف القائمة",
    'menu.glovo': "اطلب عبر Glovo",
    'menu.presto': "اطلب عبر Presto",
    'menu.new': "جديد",
    'size.m': "متوسطة", 'size.b': "كبيرة", 'size.x': "كبيرة ماكس",
    'menu.signature': "خاص الأستاذ",
    'currency': "د.ت",

    'order.kicker': "اطلب",
    'order.title': 'جعت؟ <span class="script">نحن قادمون.</span>',
    'order.lead': "توصيل عبر Glovo أو Presto، سفري بمكالمة واحدة، أو في المحل إن وجدت كرسيًا!",
    'o1.t': "توصيل", 'o1.s': "اطلب عبر Glovo أو Presto ويصلك ساخنًا إلى باب الدار.", 'o1.b': "Glovo", 'o1.b2': "Presto", 'o1.app': "تطبيق Presto:",
    'o2.t': "سفري", 'o2.s': "تتصل، نحضّر، وتمرّ لتأخذ طلبك.",
    'o3.t': "في المحل", 'o3.s': "25 شارع منجي سليم، تونس. مفتوح كل يوم من 11:01 إلى 02:01.", 'o3.b': "الاتجاهات",

    'gallery.kicker': "المعرض",
    'gallery.title': 'الحياة <span class="script">عند</span> الأستاذ',
    'g0': "واجهتنا في شارع منجي سليم",
    'g0.alt': "واجهة مطعم الأستاذ المضيئة ليلًا مع لافتة تاكوس، برجر، سندويتش، بيتزا",
    'g1': "تاكوس الأستاذ",
    'g1.alt': "كومة تاكوس مغطاة بصلصة الجبن في يد بقفاز",
    'g11': "برجر تحت الشعار",
    'g11.alt': "برجر لحم وبطاطا أمام شعار الأستاذ المضيء",
    'g2': "برجر، بيتزا وراب",
    'g2.alt': "برجران وبيتزا وراب مشوي على ألواح خشبية",
    'g3.alt': "بيتزا بيبروني وبيتزا تن وزيتون خارجة من الفرن",
    'g6': "مشوي في اللحظة تحت اللافتة",
    'g6.alt': "سندويتش مشوي أمام لافتة الأستاذ المضيئة",
    'g7': "مائدة الأستاذ",
    'g7.alt': "برجر وبانيني مشوي وبطاطا وبيتزا على صواني بشعار الأستاذ",
    'g8': "بطاطا وتندرز مقرمشة",
    'g8.alt': "كورني بطاطا بشعار الأستاذ مع قطع دجاج مقرمشة",
    'g9': "بانيني، بطاطا وصلصة الدار",
    'g9.alt': "بانيني مشوي مقطوع نصفين مع بطاطا وصلصة منزلية",
    'g10': "المقلوب، محشو على الآخر",
    'g10.alt': "مقلوب مشوي مقطوع نصفين محشو بالبطاطا والسلطة",
    'g3': "خارجة من الفرن توّا",
    'g4': "مقلوب نصّ الليل",
    'g5': "في الطريق مع Glovo وPresto",
    'social.t': "تابع الأستاذ",
    'social.s': "الجديد، العروض وكواليس المطبخ.",

    'visit.kicker': "موقعنا",
    'visit.title': 'مرّ <span class="script">علينا</span>',
    'visit.addr': "العنوان", 'visit.addrv': "25 شارع منجي سليم، تونس",
    'visit.hours': "أوقات العمل", 'visit.hoursv': "كل يوم · 11:01 – 02:01",
    'visit.phone': "الهاتف",
    'visit.svc': "الخدمات", 'visit.svcv': "في المحل · سفري · توصيل",
    'visit.dir': "الاتجاهات", 'visit.call': "اتصل",
    'visit.map': "خريطة: مطعم الأستاذ، 25 شارع منجي سليم، تونس",

    'footer.copy': "© 2026 الأستاذ — أكلة سريعة، تونس."
  }
};

/* --------------------------------------------------------------------------
   MENU — from the restaurant's menus (Dec 2026).
   Item fields:
     n      name   { fr, en, ar }
     d      description { fr, en, ar }            (optional)
     p      price in DT                            (optional — no price shown if missing)
     sizes  [Medium, Big, Big Max] prices in DT    (pizzas; null = no price)
     badge  'sig' (house signature) or 'new' (Nouveau)
   -------------------------------------------------------------------------- */
(function () {
  function L(fr, en, ar) { return { fr: fr, en: en, ar: ar }; }

  // Special Escalope base recipe (+ optional extra ingredient)
  function esc(extra) {
    var x = extra || L('', '', '');
    return L(
      'Escalope de dinde grillée, oignons sautés, poivrons sautés, mozzarella' + (x.fr ? ', ' + x.fr : '') + ', sauce secrète El Ostedh, sauce spicy, frites.',
      'Grilled turkey escalope, sautéed onions and peppers, mozzarella' + (x.en ? ', ' + x.en : '') + ', El Ostedh secret sauce, spicy sauce, fries.',
      'إسكالوب ديك رومي مشوي، بصل وفلفل مُشوّحان، موزاريلا' + (x.ar ? '، ' + x.ar : '') + '، صلصة الأستاذ السرية، صلصة حارة، بطاطا مقلية.'
    );
  }
  var SUPP = L(
    'pepperoni, steak haché de dinde, gruyère, raclette, mozzarella, cheddar irlandais',
    'pepperoni, minced turkey steak, gruyère, raclette, mozzarella, Irish cheddar',
    'بيبروني، ستيك ديك رومي مفروم، غرويير، راكليت، موزاريلا، شيدر إيرلندي'
  );
  function pizza(sauce, topping) {
    return L(sauce.fr + ', 6 fromages, ' + topping.fr + '.', sauce.en + ', 6 cheeses, ' + topping.en + '.', sauce.ar + '، 6 أجبان، ' + topping.ar + '.');
  }
  var CHOICE = L('Sauce au choix', 'Sauce of your choice', 'صلصة من اختيارك');
  var ROSEE = L('Sauce rosée', 'Rosée sauce', 'صلصة روزي');
  var PIZZA_PRICES = [21.5, 29.5, 36];

  window.OSTEDH_MENU = [
    {
      id: 'sandwichs', draw: 'd-sandwich', photo: 'assets/photos/sandwich.webp',
      name: L('Sandwichs', 'Sandwiches', 'سندويتشات'),
      tag: L(
        'La Special Escalope et toutes ses déclinaisons, avec la sauce secrète El Ostedh.',
        'The Special Escalope and all its variations, with the El Ostedh secret sauce.',
        'سبيسيال إسكالوب بكل أنواعه، مع صلصة الأستاذ السرية.'
      ),
      items: [
        { p: 9.5, badge: 'sig', n: L('Special Escalope', 'Special Escalope', 'سبيسيال إسكالوب'), d: esc() },
        { p: 11, n: L('Special Escalope Pepperoni', 'Special Escalope Pepperoni', 'سبيسيال إسكالوب بيبروني'), d: esc(L('pepperoni', 'pepperoni', 'بيبروني')) },
        { p: 11, n: L('Special Escalope Mozzarella', 'Special Escalope Mozzarella', 'سبيسيال إسكالوب موزاريلا'), d: esc() },
        { p: 11, n: L('Special Escalope Cheddar Irlandais', 'Special Escalope Irish Cheddar', 'سبيسيال إسكالوب شيدر إيرلندي'), d: esc(L('cheddar irlandais', 'Irish cheddar', 'شيدر إيرلندي')) },
        { p: 11, n: L('Special Escalope Raclette', 'Special Escalope Raclette', 'سبيسيال إسكالوب راكليت'), d: esc(L('raclette', 'raclette', 'راكليت')) },
        { p: 11, n: L('Special Escalope Gruyère', 'Special Escalope Gruyère', 'سبيسيال إسكالوب غرويير'), d: esc(L('gruyère', 'gruyère', 'غرويير')) },
        { p: 10.5, n: L('Sandwich Crispy Chicken', 'Crispy Chicken Sandwich', 'سندويتش كريسبي تشيكن'), d: L(
          'Crispy chicken, oignons sautés, poivrons sautés, sauce secrète El Ostedh, sauce spicy, frites.',
          'Crispy chicken, sautéed onions and peppers, El Ostedh secret sauce, spicy sauce, fries.',
          'دجاج كريسبي، بصل وفلفل مُشوّحان، صلصة الأستاذ السرية، صلصة حارة، بطاطا مقلية.') },
        { n: L('Special Escalope Steak haché dinde', 'Special Escalope Turkey Steak', 'سبيسيال إسكالوب ستيك ديك رومي'), d: esc(L('steak haché de dinde', 'minced turkey steak', 'ستيك ديك رومي مفروم')) },
        { p: 15.5, n: L('Sandwich Balls', 'Balls Sandwich', 'سندويتش بولز'), d: L(
          'Balls, oignons sautés, poivrons sautés, mozzarella, sauce secrète El Ostedh, sauce spicy, frites.',
          'Chicken balls, sautéed onions and peppers, mozzarella, El Ostedh secret sauce, spicy sauce, fries.',
          'بولز، بصل وفلفل مُشوّحان، موزاريلا، صلصة الأستاذ السرية، صلصة حارة، بطاطا مقلية.') },
        { n: L('Mixironi', 'Mixironi', 'ميكسيروني'), d: L(
          'Special Escalope + 2 suppléments au choix : ' + SUPP.fr + '.',
          'Special Escalope + 2 extras of your choice: ' + SUPP.en + '.',
          'سبيسيال إسكالوب + إضافتان من اختيارك: ' + SUPP.ar + '.') },
        { n: L('Mixironi Max', 'Mixironi Max', 'ميكسيروني ماكس'), d: L(
          'Special Escalope + 3 suppléments au choix : ' + SUPP.fr + '.',
          'Special Escalope + 3 extras of your choice: ' + SUPP.en + '.',
          'سبيسيال إسكالوب + 3 إضافات من اختيارك: ' + SUPP.ar + '.') },
        { n: L('Special Escalope 4 Fromages', 'Special Escalope 4 Cheeses', 'سبيسيال إسكالوب 4 أجبان'), d: L(
          'Fromage gouda, primo sale, bastardo et gruyère.',
          'Gouda, primo sale, bastardo and gruyère cheese.',
          'جبن غودا، بريمو سالي، باستاردو وغرويير.') },
        { n: L('Special Escalope Grana Padano', 'Special Escalope Grana Padano', 'سبيسيال إسكالوب غرانا بادانو'), d: L(
          'Grana padano, mozzarella, cheddar irlandais.',
          'Grana padano, mozzarella, Irish cheddar.',
          'غرانا بادانو، موزاريلا، شيدر إيرلندي.') },
        { n: L('Special Escalope Balls', 'Special Escalope Balls', 'سبيسيال إسكالوب بولز'), d: L(
          'Balls, mozzarella, grana padano.',
          'Chicken balls, mozzarella, grana padano.',
          'بولز، موزاريلا، غرانا بادانو.') },
        { n: L('Supplément sauce fromage', 'Extra cheese sauce', 'إضافة صلصة الجبن') }
      ]
    },
    {
      id: 'pizzas', draw: 'd-pizza', sized: true, photo: 'assets/photos/menu-pizza.webp',
      name: L('Pizzas', 'Pizza', 'بيتزا'),
      tag: L(
        '6 fromages minimum, en Medium, Big ou Big Max.',
        'At least 6 cheeses, in Medium, Big or Big Max.',
        '6 أجبان على الأقل، بحجم متوسط أو كبير أو كبير ماكس.'
      ),
      items: [
        { sizes: PIZZA_PRICES, badge: 'new', n: L('Pizza Pesto Jambon', 'Pesto Ham Pizza', 'بيتزا بيستو جامبون'), d: pizza(L('Sauce pesto', 'Pesto sauce', 'صلصة بيستو'), L('jambon', 'ham', 'جامبون')) },
        { sizes: PIZZA_PRICES, n: L('Pizza Pepperoni', 'Pepperoni Pizza', 'بيتزا بيبروني'), d: pizza(CHOICE, L('pepperoni', 'pepperoni', 'بيبروني')) },
        { sizes: PIZZA_PRICES, n: L('Pizza Crispy Chicken', 'Crispy Chicken Pizza', 'بيتزا كريسبي تشيكن'), d: pizza(CHOICE, L('crispy chicken', 'crispy chicken', 'دجاج مقرمش')) },
        { sizes: PIZZA_PRICES, n: L('Pizza Thon', 'Tuna Pizza', 'بيتزا تن'), d: pizza(CHOICE, L('thon', 'tuna', 'تن')) },
        { sizes: PIZZA_PRICES, n: L('Pizza Jambon', 'Ham Pizza', 'بيتزا جامبون'), d: pizza(CHOICE, L('jambon', 'ham', 'جامبون')) },
        { sizes: PIZZA_PRICES, badge: 'new', n: L('Pizza Full Cheese (Sauce Fromagère)', 'Full Cheese Pizza (Cheese Sauce)', 'بيتزا فول تشيز (صلصة الجبن)'), d: L('Sauce fromagère Al Ostedh, 7 fromages.', 'Al Ostedh cheese sauce, 7 cheeses.', 'صلصة جبن الأستاذ، 7 أجبان.') },
        { badge: 'new', n: L('Pizza Balls', 'Balls Pizza', 'بيتزا بولز'), d: L('Sauce Al Ostedh, 6 fromages, balls.', 'Al Ostedh sauce, 6 cheeses, chicken balls.', 'صلصة الأستاذ، 6 أجبان، بولز.') },
        { badge: 'new', n: L('Pizza Rosée Jambon fumé', 'Rosée Smoked Ham Pizza', 'بيتزا روزي جامبون مدخّن'), d: pizza(ROSEE, L('jambon fumé', 'smoked ham', 'جامبون مدخّن')) },
        { badge: 'new', n: L('Pizza Rosée Thon', 'Rosée Tuna Pizza', 'بيتزا روزي تن'), d: pizza(ROSEE, L('thon', 'tuna', 'تن')) },
        { badge: 'new', n: L('Pizza Rosée Pepperoni', 'Rosée Pepperoni Pizza', 'بيتزا روزي بيبروني'), d: pizza(ROSEE, L('pepperoni', 'pepperoni', 'بيبروني')) },
        { n: L('Pizza Mixironi Pepperoni', 'Mixironi Pepperoni Pizza', 'بيتزا ميكسيروني بيبروني'), d: L('Sauce spicy Al Ostedh, 4 fromages, cheddar, gruyère, pepperoni.', 'Al Ostedh spicy sauce, 4 cheeses, cheddar, gruyère, pepperoni.', 'صلصة الأستاذ الحارة، 4 أجبان، شيدر، غرويير، بيبروني.') },
        { n: L('Pizza Mixironi Jambon fumé', 'Mixironi Smoked Ham Pizza', 'بيتزا ميكسيروني جامبون مدخّن'), d: L('Sauce spicy Al Ostedh, 4 fromages, cheddar, gruyère, jambon fumé.', 'Al Ostedh spicy sauce, 4 cheeses, cheddar, gruyère, smoked ham.', 'صلصة الأستاذ الحارة، 4 أجبان، شيدر، غرويير، جامبون مدخّن.') }
      ]
    },
    {
      id: 'burgers', draw: 'd-burger', photo: 'assets/photos/menu-burger.webp',
      name: L('Burgers', 'Burgers', 'برجر'),
      tag: L(
        'Bœuf ou crispy chicken, oignon caramélisé, sauce burger — servis avec frites.',
        'Beef or crispy chicken, caramelised onion, burger sauce — served with fries.',
        'لحم بقري أو دجاج كريسبي، بصل مكرمل، صلصة برجر — مع بطاطا مقلية.'
      ),
      items: [
        { p: 14.9, n: L('Burger Classic Crispy', 'Classic Crispy Burger', 'برجر كلاسيك كريسبي'), d: L(
          'Crispy chicken, laitue, sauce burger, cheddar, oignon caramélisé, frites.',
          'Crispy chicken, lettuce, burger sauce, cheddar, caramelised onion, fries.',
          'دجاج كريسبي، خس، صلصة برجر، شيدر، بصل مكرمل، بطاطا مقلية.') },
        { p: 18.5, n: L('Classic Burger', 'Classic Burger', 'كلاسيك برجر'), d: L(
          '150 g de steak haché de bœuf, cheddar, laitue, oignon caramélisé, sauce burger, frites.',
          '150 g beef patty, cheddar, lettuce, caramelised onion, burger sauce, fries.',
          '150 غ لحم بقري مفروم، شيدر، خس، بصل مكرمل، صلصة برجر، بطاطا مقلية.') },
        { p: 18.9, n: L('Burger Double Crispy', 'Double Crispy Burger', 'برجر دبل كريسبي'), d: L(
          'Double crispy chicken, laitue, sauce burger, cheddar, oignon caramélisé, frites.',
          'Double crispy chicken, lettuce, burger sauce, cheddar, caramelised onion, fries.',
          'دجاج كريسبي مضاعف، خس، صلصة برجر، شيدر، بصل مكرمل، بطاطا مقلية.') },
        { p: 22, n: L('Mushroom Beef', 'Mushroom Beef', 'ماشروم بيف'), d: L(
          '150 g de steak haché de bœuf, laitue, oignon caramélisé, sauce burger, cheddar, sauce champignons à la crème, frites.',
          '150 g beef patty, lettuce, caramelised onion, burger sauce, cheddar, creamy mushroom sauce, fries.',
          '150 غ لحم بقري مفروم، خس، بصل مكرمل، صلصة برجر، شيدر، صلصة فطر بالكريمة، بطاطا مقلية.') },
        { p: 23, n: L('Truffe Burger Beef', 'Truffle Beef Burger', 'برجر بيف بالترفل'), d: L(
          '150 g de steak haché de bœuf, sauce truffe, laitue, oignon caramélisé, sauce burger, cheddar, frites.',
          '150 g beef patty, truffle sauce, lettuce, caramelised onion, burger sauce, cheddar, fries.',
          '150 غ لحم بقري مفروم، صلصة الترفل، خس، بصل مكرمل، صلصة برجر، شيدر، بطاطا مقلية.') },
        { p: 28.5, n: L('Burger Double Beef', 'Double Beef Burger', 'برجر دبل بيف'), d: L(
          '300 g de steak haché de bœuf, cheddar, laitue, oignon caramélisé, sauce burger, frites.',
          '300 g beef patty, cheddar, lettuce, caramelised onion, burger sauce, fries.',
          '300 غ لحم بقري مفروم، شيدر، خس، بصل مكرمل، صلصة برجر، بطاطا مقلية.') }
      ]
    },
    {
      id: 'tacos', draw: 'd-taco', photo: 'assets/photos/menu-tacos.webp',
      name: L('Tacos', 'Tacos', 'تاكوس'),
      tag: L('Pain tacos grillé, sauce fromagère et frites à l\u2019intérieur.', 'Grilled tacos wrap with cheese sauce and fries inside.', 'خبز تاكوس مشوي مع صلصة الجبن والبطاطا في الداخل.'),
      items: [
        { p: 14.9, n: L('Tacos Crispy', 'Crispy Tacos', 'تاكوس كريسبي'), d: L(
          'Pain tacos, sauce fromagère, crispy chicken, frites, sauce Arena.',
          'Tacos wrap, cheese sauce, crispy chicken, fries, Arena sauce.',
          'خبز تاكوس، صلصة الجبن، دجاج كريسبي، بطاطا مقلية، صلصة أرينا.') },
        { p: 14.9, n: L('Tacos Escalope à la crème', 'Creamy Escalope Tacos', 'تاكوس إسكالوب بالكريمة'), d: L(
          'Pain tacos, sauce fromagère, escalope à la crème, frites, sauce Arena.',
          'Tacos wrap, cheese sauce, creamy escalope, fries, Arena sauce.',
          'خبز تاكوس، صلصة الجبن، إسكالوب بالكريمة، بطاطا مقلية، صلصة أرينا.') }
      ]
    },
    {
      id: 'makloub', draw: 'd-makloub', photo: 'assets/photos/menu-makloub-real.webp',
      name: L('Makloub', 'Makloub', 'مقلوب'),
      tag: L('Le classique tunisien, version 4 fromages et crème fraîche.', 'The Tunisian classic, with 4 cheeses and crème fraîche.', 'الكلاسيكي التونسي بأربعة أجبان وكريمة طازجة.'),
      items: [
        { p: 15.5, n: L('Makloub 4 Fromages Escalope à la crème', 'Four Cheese Makloub, Creamy Escalope', 'مقلوب 4 أجبان إسكالوب بالكريمة'), d: L(
          'Crème fraîche, escalope à la crème, 4 fromages, sauce Arena, harissa, laitue, tomate, oignons.',
          'Crème fraîche, creamy escalope, 4 cheeses, Arena sauce, harissa, lettuce, tomato, onions.',
          'كريمة طازجة، إسكالوب بالكريمة، 4 أجبان، صلصة أرينا، هريسة، خس، طماطم، بصل.') },
        { p: 15.5, n: L('Makloub 4 Fromages Escalope Crispy', 'Four Cheese Makloub, Crispy Escalope', 'مقلوب 4 أجبان إسكالوب كريسبي'), d: L(
          'Crème fraîche, escalope crispy, 4 fromages, sauce Arena, harissa, laitue, tomate, oignons.',
          'Crème fraîche, crispy escalope, 4 cheeses, Arena sauce, harissa, lettuce, tomato, onions.',
          'كريمة طازجة، إسكالوب كريسبي، 4 أجبان، صلصة أرينا، هريسة، خس، طماطم، بصل.') }
      ]
    },
    {
      id: 'extras', draw: 'd-fries', photo: 'assets/photos/menu-box-fries.webp',
      name: L('Box & Boissons', 'Box & Drinks', 'بوكس ومشروبات'),
      tag: L('Pour partager — et de quoi se rafraîchir.', 'To share — and something cold to drink.', 'للمشاركة — ومشروب بارد.'),
      items: [
        { p: 19.5, n: L('Box Cornet', 'Box Cornet', 'بوكس كورني'), d: L(
          'Cornet 6 fromages, frites, sauce spicy, 4 balls de poulet ou chicken tenders.',
          '6-cheese cone, fries, spicy sauce, 4 chicken balls or chicken tenders.',
          'كورني 6 أجبان، بطاطا مقلية، صلصة حارة، 4 بولز دجاج أو تشيكن تندرز.') },
        { p: 3, n: L('Raoua Cerise & Framboise', 'Raoua Cherry & Raspberry', 'رواء كرز وتوت'), d: L('Boisson gazeuse.', 'Soft drink.', 'مشروب غازي.') },
        { p: 3, n: L('Raoua Lime Grenadine', 'Raoua Lime Grenadine', 'رواء ليم وغرونادين'), d: L('Boisson gazeuse.', 'Soft drink.', 'مشروب غازي.') },
        { p: 2, n: L('Eau minérale 50 cl', 'Mineral water 50 cl', 'ماء معدني 50 cl') }
      ]
    }
  ];
})();
