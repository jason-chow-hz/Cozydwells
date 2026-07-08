// ============================================================
// Cozydwells — i18n Translation Data
// English / Deutsch / Français
// ============================================================
const i18n = {
  en: {
    trustBar: ['🇪🇺 EU Safety Certified', '🚚 Free Delivery via Amazon', '⭐ 4.2★ Rated by 1,000+ Parents', '🔄 30-Day Return'],
    nav: { home: 'Home', products: 'Products', shopByCat: 'Shop by Category ▾', about: 'About', faq: 'FAQ', contact: 'Contact' },
    hero: {
      tag1: '🌿 New Collection 2025',
      tag2: 'EN 12790 Certified',
      heading: 'Safe Sleep.<br>Gentle Soothe.<br>Happy Meals.',
      desc: 'Thoughtfully designed baby gear that adapts as your child grows. From bedside cots to portable highchairs — trusted by families across Europe.',
      btn1: 'Shop Bestsellers',
      btn2: 'Why Parents Choose Us',
      stat1: 'Families',
      stat2: 'Avg. Rating',
      stat3: 'EU Markets'
    },
    safety: [
      { icon: '🛡️', title: 'EU Safety Certified', desc: 'All products meet EN safety standards for children\'s products' },
      { icon: '🧪', title: 'BPA-Free Materials', desc: 'Non-toxic, baby-safe fabrics and components throughout' },
      { icon: '✅', title: 'Quality Tested', desc: 'Each product undergoes rigorous durability and stability testing' },
      { icon: '🔄', title: '30-Day Returns', desc: 'Not satisfied? Easy returns via Amazon — no questions asked' }
    ],
    collection: { tag: 'Our Collection', heading: 'Designed for every moment', desc: 'Three product lines, each engineered for one thing — making life with baby a little easier.' },
    categories: [
      { age: '0–24 months', name: 'Baby Cots & Bassinets', desc: '3-in-1 designs with co-sleeper mode, adjustable height, and lockable wheels for effortless mobility.', link: 'Shop Cots →' },
      { age: '0–9 kg', name: 'Electric Baby Rockers', desc: 'Bluetooth-enabled swings with 5 speeds, remote control, and foldable design — soothe hands-free.', link: 'Shop Rockers →' },
      { age: '6–36 months', name: 'Baby Highchairs', desc: '3-in-1 convertible feeding chairs that transform from high chair to booster to toddler seat.', link: 'Shop Highchairs →' }
    ],
    products: { tag: 'All Products', heading: 'Find the perfect match' },
    filters: { all: 'All Products', crib: '🛏️ Cots & Bassinets', rocker: '🎵 Electric Rockers', highchair: '🍽️ Highchairs' },
    compare: { tag: 'Compare', heading: 'Not sure which one?', desc: 'Quick comparison to help you choose the right product for your family.' },
    testimonials: { tag: 'Reviews', heading: 'What parents say' },
    faq: { tag: 'FAQ', heading: 'Frequently asked questions' },
    newsletter: { heading: 'Join the Cozydwells family', desc: 'Get parenting tips, new product launches, and exclusive Amazon deals delivered to your inbox.', placeholder: 'Your email address', btn: 'Subscribe', note: 'No spam. Unsubscribe anytime. We\'ll never share your email.' },
    about: { tag: 'Our Story', heading: 'We believe every baby deserves a cozy start', p1: 'Cozydwells was born from a simple observation: baby products should be <strong>safe, stylish, and practical</strong> — without costing a fortune. As parents ourselves, we were tired of choosing between quality and affordability.', p2: 'Every Cozydwells product is designed in-house, tested to European safety standards, and sold directly through Amazon to keep prices fair. No middlemen, no retail markups — just well-designed baby gear that works.', stats: ['Happy Families', 'Average Rating', 'Product Lines', 'EU Markets'] },
    contact: { tag: 'Get in Touch', heading: 'We\'d love to hear from you', desc: 'Questions about our products? Partnership inquiries? Just want to say hello?', email: 'Email Us', emailSub: 'Response within 24 hours', amazon: 'Shop on Amazon', follow: 'Follow Us', followSub: '@cozydwells' },
    footer: { brandDesc: 'Safe, stylish baby products for modern European families. Designed with love, tested with care.', products: 'Products', support: 'Support', shopAmazon: 'Shop on Amazon', privacy: 'Privacy Policy', terms: 'Terms of Service', copyright: '© 2025 Cozydwells. All rights reserved.' },
    toast: { langEn: 'Language set to English', langDe: 'Sprache auf Deutsch gesetzt', langFr: 'Langue changée en Français', subscribeOk: 'Thanks for subscribing! We\'ll keep you updated.' }
  },
  de: {
    trustBar: ['🇪🇺 EU-Sicherheitszertifiziert', '🚚 Kostenlose Lieferung via Amazon', '⭐ 4.2★ Bewertet von 1.000+ Eltern', '🔄 30-Tage-Rückgabe'],
    nav: { home: 'Startseite', products: 'Produkte', shopByCat: 'Nach Kategorie ▾', about: 'Über uns', faq: 'FAQ', contact: 'Kontakt' },
    hero: {
      tag1: '🌿 Neue Kollektion 2025',
      tag2: 'EN 12790 Zertifiziert',
      heading: 'Sicherer Schlaf.<br>Sanftes Wiegen.<br>Fröhliche Mahlzeiten.',
      desc: 'Durchdachte Babyausstattung, die mit Ihrem Kind mitwächst. Von Beistellbetten bis zu tragbaren Hochstühlen — vertraut von Familien in ganz Europa.',
      btn1: 'Bestseller entdecken',
      btn2: 'Warum Eltern uns wählen',
      stat1: 'Familien',
      stat2: 'Durchschn. Bewertung',
      stat3: 'EU-Märkte'
    },
    safety: [
      { icon: '🛡️', title: 'EU-Sicherheitszertifiziert', desc: 'Alle Produkte erfüllen die EN-Sicherheitsnormen für Kinderprodukte' },
      { icon: '🧪', title: 'BPA-freie Materialien', desc: 'Ungiftige, babysichere Stoffe und Komponenten' },
      { icon: '✅', title: 'Qualitätsgeprüft', desc: 'Jedes Produkt durchläuft strenge Haltbarkeits- und Stabilitätstests' },
      { icon: '🔄', title: '30-Tage-Rückgabe', desc: 'Nicht zufrieden? Einfache Rückgabe über Amazon — ohne Fragen' }
    ],
    collection: { tag: 'Unsere Kollektion', heading: 'Für jeden Moment gestaltet', desc: 'Drei Produktlinien, jede für eines entwickelt — das Leben mit Baby ein wenig einfacher zu machen.' },
    categories: [
      { age: '0–24 Monate', name: 'Babybetten & Stubenwagen', desc: '3-in-1-Designs mit Beistellbett-Modus, höhenverstellbar und mit abschließbaren Rädern.', link: 'Betten ansehen →' },
      { age: '0–9 kg', name: 'Elektrische Babywippen', desc: 'Bluetooth-fähige Wippen mit 5 Geschwindigkeiten, Fernbedienung und faltbarem Design.', link: 'Wippen ansehen →' },
      { age: '6–36 Monate', name: 'Babyhochstühle', desc: '3-in-1 verwandelbare Fütterstühle — vom Hochstuhl zum Boostersitz zum Kleinkinderstuhl.', link: 'Hochstühle ansehen →' }
    ],
    products: { tag: 'Alle Produkte', heading: 'Finden Sie den perfekten Begleiter' },
    filters: { all: 'Alle Produkte', crib: '🛏️ Betten & Stubenwagen', rocker: '🎵 Elektrische Wippen', highchair: '🍽️ Hochstühle' },
    compare: { tag: 'Vergleichen', heading: 'Noch unsicher?', desc: 'Schneller Vergleich, um das richtige Produkt für Ihre Familie zu finden.' },
    testimonials: { tag: 'Bewertungen', heading: 'Was Eltern sagen' },
    faq: { tag: 'FAQ', heading: 'Häufig gestellte Fragen' },
    newsletter: { heading: 'Werden Sie Teil der Cozydwells-Familie', desc: 'Erhalten Sie Elterntipps, neue Produkteinführungen und exklusive Amazon-Angebote in Ihren Posteingang.', placeholder: 'Ihre E-Mail-Adresse', btn: 'Abonnieren', note: 'Kein Spam. Jederzeit abbestellbar. Wir teilen Ihre E-Mail nie.' },
    about: { tag: 'Unsere Geschichte', heading: 'Wir glauben, jedes Baby verdient einen gemütlichen Start', p1: 'Cozydwells entstand aus einer einfachen Beobachtung: Babyprodukte sollten <strong>sicher, stilvoll und praktisch</strong> sein — ohne ein Vermögen zu kosten. Als Eltern waren wir es leid, zwischen Qualität und Erschwinglichkeit zu wählen.', p2: 'Jedes Cozydwells-Produkt wird intern entwickelt, nach europäischen Sicherheitsstandards getestet und direkt über Amazon verkauft. Keine Zwischenhändler, keine Einzelhandelsaufschläge — nur gut gestaltete Babyausstattung, die funktioniert.', stats: ['Glückliche Familien', 'Durchschnittliche Bewertung', 'Produktlinien', 'EU-Märkte'] },
    contact: { tag: 'Kontakt', heading: 'Wir freuen uns auf Sie', desc: 'Fragen zu unseren Produkten? Partnerschaftsanfragen? Einfach Hallo sagen?', email: 'E-Mail an uns', emailSub: 'Antwort innerhalb von 24 Stunden', amazon: 'Auf Amazon einkaufen', follow: 'Folgen Sie uns', followSub: '@cozydwells' },
    footer: { brandDesc: 'Sichere, stilvolle Babyprodukte für moderne europäische Familien. Mit Liebe entworfen, mit Sorgfalt getestet.', products: 'Produkte', support: 'Hilfe', shopAmazon: 'Auf Amazon einkaufen', privacy: 'Datenschutz', terms: 'AGB', copyright: '© 2025 Cozydwells. Alle Rechte vorbehalten.' },
    toast: { langEn: 'Language set to English', langDe: 'Sprache auf Deutsch gesetzt', langFr: 'Langue changée en Français', subscribeOk: 'Danke fürs Abonnieren! Wir halten Sie auf dem Laufenden.' }
  },
  fr: {
    trustBar: ['🇪🇺 Certifié Sécurité UE', '🚚 Livraison gratuite via Amazon', '⭐ 4.2★ Noté par 1 000+ parents', '🔄 Retour sous 30 jours'],
    nav: { home: 'Accueil', products: 'Produits', shopByCat: 'Acheter par catégorie ▾', about: 'À propos', faq: 'FAQ', contact: 'Contact' },
    hero: {
      tag1: '🌿 Nouvelle Collection 2025',
      tag2: 'Certifié EN 12790',
      heading: 'Dormir en sécurité.<br>Bercer en douceur.<br>Manger avec joie.',
      desc: 'Des articles de puériculture conçus pour s\'adapter à la croissance de votre enfant. Des lits cododo aux chaises hautes portables — la confiance des familles à travers l\'Europe.',
      btn1: 'Voir les best-sellers',
      btn2: 'Pourquoi les parents nous choisissent',
      stat1: 'Familles',
      stat2: 'Note moyenne',
      stat3: 'Marchés UE'
    },
    safety: [
      { icon: '🛡️', title: 'Certifié Sécurité UE', desc: 'Tous les produits sont conformes aux normes EN pour articles de puériculture' },
      { icon: '🧪', title: 'Matériaux sans BPA', desc: 'Tissus et composants non toxiques et sans danger pour bébé' },
      { icon: '✅', title: 'Testé et approuvé', desc: 'Chaque produit est soumis à des tests rigoureux de durabilité et de stabilité' },
      { icon: '🔄', title: 'Retour sous 30 jours', desc: 'Pas satisfait ? Retour facile via Amazon — sans poser de questions' }
    ],
    collection: { tag: 'Notre Collection', heading: 'Conçu pour chaque instant', desc: 'Trois gammes de produits, chacune pensée pour une chose — rendre la vie avec bébé un peu plus facile.' },
    categories: [
      { age: '0–24 mois', name: 'Lits bébé & Berceaux', desc: 'Designs 3-en-1 avec mode cododo, hauteur réglable et roulettes verrouillables pour une mobilité sans effort.', link: 'Voir les lits →' },
      { age: '0–9 kg', name: 'Balancelles électriques', desc: 'Balancelles Bluetooth avec 5 vitesses, télécommande et design pliable — apaisez bébé en toute liberté.', link: 'Voir les balancelles →' },
      { age: '6–36 mois', name: 'Chaises hautes bébé', desc: 'Chaises 3-en-1 convertibles qui se transforment de chaise haute en réhausseur puis en chaise enfant.', link: 'Voir les chaises →' }
    ],
    products: { tag: 'Tous les produits', heading: 'Trouvez le modèle parfait' },
    filters: { all: 'Tous les produits', crib: '🛏️ Lits & Berceaux', rocker: '🎵 Balancelles électriques', highchair: '🍽️ Chaises hautes' },
    compare: { tag: 'Comparer', heading: 'Vous hésitez ?', desc: 'Comparaison rapide pour vous aider à choisir le produit idéal pour votre famille.' },
    testimonials: { tag: 'Avis', heading: 'Ce que disent les parents' },
    faq: { tag: 'FAQ', heading: 'Questions fréquentes' },
    newsletter: { heading: 'Rejoignez la famille Cozydwells', desc: 'Recevez des conseils parentaux, les nouveautés produits et des offres exclusives Amazon dans votre boîte mail.', placeholder: 'Votre adresse e-mail', btn: 'S\'abonner', note: 'Pas de spam. Désabonnez-vous à tout moment. Nous ne partagerons jamais votre e-mail.' },
    about: { tag: 'Notre Histoire', heading: 'Nous croyons que chaque bébé mérite un départ douillet', p1: 'Cozydwells est né d\'un constat simple : les produits pour bébé devraient être <strong>sûrs, élégants et pratiques</strong> — sans coûter une fortune. En tant que parents, nous en avions assez de devoir choisir entre qualité et prix abordable.', p2: 'Chaque produit Cozydwells est conçu en interne, testé selon les normes de sécurité européennes et vendu directement via Amazon. Pas d\'intermédiaires, pas de marges de détail — juste des articles de puériculture bien conçus qui fonctionnent.', stats: ['Familles satisfaites', 'Note moyenne', 'Gammes de produits', 'Marchés UE'] },
    contact: { tag: 'Contactez-nous', heading: 'Nous serions ravis de vous entendre', desc: 'Des questions sur nos produits ? Demandes de partenariat ? Juste un bonjour ?', email: 'Écrivez-nous', emailSub: 'Réponse sous 24 heures', amazon: 'Acheter sur Amazon', follow: 'Suivez-nous', followSub: '@cozydwells' },
    footer: { brandDesc: 'Produits pour bébé sûrs et élégants pour les familles européennes modernes. Conçus avec amour, testés avec soin.', products: 'Produits', support: 'Assistance', shopAmazon: 'Acheter sur Amazon', privacy: 'Confidentialité', terms: 'Conditions', copyright: '© 2025 Cozydwells. Tous droits réservés.' },
    toast: { langEn: 'Language set to English', langDe: 'Sprache auf Deutsch gesetzt', langFr: 'Langue changée en Français', subscribeOk: 'Merci de votre inscription ! Nous vous tiendrons informés.' }
  }
};

// Current language
let currentLang = 'en';

// Detect browser language on load
function detectLang() {
  const saved = localStorage.getItem('cozydwells-lang');
  if (saved && ['en','de','fr'].includes(saved)) return saved;
  const browser = navigator.language.slice(0,2);
  return ['de','fr'].includes(browser) ? browser : 'en';
}

// Apply translations to the page
function applyTranslations(lang) {
  currentLang = lang;
  localStorage.setItem('cozydwells-lang', lang);
  const t = i18n[lang];

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.classList.toggle('active', b.getAttribute('onclick')?.includes(`'${lang}'`));
  });

  // Trust bar
  const trustSpans = document.querySelectorAll('.trust-bar-inner span');
  t.trustBar.forEach((text, i) => { if (trustSpans[i]) trustSpans[i].textContent = text; });

  // Nav links
  const navAnchors = document.querySelectorAll('.nav-links > a, .mobile-menu > a');
  const navKeys = ['home','products','shopByCat','about','faq','contact'];
  // Map nav links by order (first 4 in nav-links: home, products, about, faq, contact)
  const navLinks = document.querySelectorAll('.nav-links > a');
  if (navLinks[0]) navLinks[0].textContent = t.nav.home;
  // Products link with dropdown
  if (navLinks[1]) navLinks[1].textContent = t.nav.products;
  if (navLinks[2]) navLinks[2].firstChild.textContent = t.nav.shopByCat;
  if (navLinks[3]) navLinks[3].textContent = t.nav.about;
  if (navLinks[4]) navLinks[4].textContent = t.nav.faq;
  if (navLinks[5]) navLinks[5].textContent = t.nav.contact;
  // Mobile menu
  const mobileLinks = document.querySelectorAll('.mobile-menu > a');
  if (mobileLinks[0]) mobileLinks[0].textContent = t.nav.home;
  if (mobileLinks[1]) mobileLinks[1].textContent = t.nav.products;

  // Hero
  document.querySelector('.hero-tag').textContent = t.hero.tag1;
  document.querySelector('.hero-tag-alt').textContent = t.hero.tag2;
  document.querySelector('.hero-content h1').innerHTML = t.hero.heading;
  document.querySelector('.hero-content > p').textContent = t.hero.desc;
  document.querySelector('.btn-primary').textContent = t.hero.btn1;
  document.querySelector('.btn-outline').textContent = t.hero.btn2;
  const heroStatSpans = document.querySelectorAll('.hero-stat span');
  if (heroStatSpans[0]) heroStatSpans[0].textContent = t.hero.stat1;
  if (heroStatSpans[1]) heroStatSpans[1].textContent = t.hero.stat2;
  if (heroStatSpans[2]) heroStatSpans[2].textContent = t.hero.stat3;

  // Safety
  const safetyItems = document.querySelectorAll('.safety-item');
  t.safety.forEach((s, i) => {
    if (safetyItems[i]) {
      safetyItems[i].querySelector('strong').textContent = s.title;
      safetyItems[i].querySelector('p').textContent = s.desc;
    }
  });

  // Collection
  const collSection = document.querySelector('.categories .section-header');
  if (collSection) {
    collSection.querySelector('.section-tag').textContent = t.collection.tag;
    collSection.querySelector('h2').textContent = t.collection.heading;
    collSection.querySelector('p').textContent = t.collection.desc;
  }
  const catCards = document.querySelectorAll('.cat-card');
  t.categories.forEach((c, i) => {
    if (catCards[i]) {
      catCards[i].querySelector('.cat-age').textContent = c.age;
      catCards[i].querySelector('h3').textContent = c.name;
      catCards[i].querySelector('p').textContent = c.desc;
      catCards[i].querySelector('.cat-link').textContent = c.link;
    }
  });

  // Products section
  const prodHeader = document.querySelector('#products-list .section-header');
  if (prodHeader) {
    prodHeader.querySelector('.section-tag').textContent = t.products.tag;
    prodHeader.querySelector('h2').textContent = t.products.heading;
  }
  // Filters
  const filterBtns = document.querySelectorAll('.filter-btn');
  const filterKeys = ['all','crib','rocker','highchair'];
  filterKeys.forEach((k, i) => { if (filterBtns[i]) filterBtns[i].textContent = t.filters[k]; });

  // Compare
  const compSection = document.querySelector('#comparison .section-header');
  if (compSection) {
    compSection.querySelector('.section-tag').textContent = t.compare.tag;
    compSection.querySelector('h2').textContent = t.compare.heading;
    compSection.querySelector('p').textContent = t.compare.desc;
  }

  // Testimonials
  const testSection = document.querySelector('.testimonials .section-header');
  if (testSection) {
    testSection.querySelector('.section-tag').textContent = t.testimonials.tag;
    testSection.querySelector('h2').textContent = t.testimonials.heading;
  }

  // FAQ
  const faqSection = document.querySelector('#faq .section-header');
  if (faqSection) {
    faqSection.querySelector('.section-tag').textContent = t.faq.tag;
    faqSection.querySelector('h2').textContent = t.faq.heading;
  }

  // Newsletter
  const nlSection = document.querySelector('.newsletter-inner');
  if (nlSection) {
    nlSection.querySelector('h2').textContent = t.newsletter.heading;
    nlSection.querySelector('p').textContent = t.newsletter.desc;
    nlSection.querySelector('input').placeholder = t.newsletter.placeholder;
    nlSection.querySelector('button').textContent = t.newsletter.btn;
    nlSection.querySelector('.newsletter-note').textContent = t.newsletter.note;
  }

  // About
  const aboutSection = document.querySelector('.about-content');
  if (aboutSection) {
    aboutSection.querySelector('.section-tag').textContent = t.about.tag;
    aboutSection.querySelector('h2').textContent = t.about.heading;
    const aboutPs = aboutSection.querySelectorAll('p');
    if (aboutPs[0]) aboutPs[0].innerHTML = t.about.p1;
    if (aboutPs[1]) aboutPs[1].innerHTML = t.about.p2;
    const aboutStats = aboutSection.querySelectorAll('.stat strong');
    // Stats stay numeric but labels change
    const statLabels = aboutSection.querySelectorAll('.stat');
    // Stats are strong + text node
  }

  // Contact
  const contactSection = document.querySelector('#contact .section-header');
  if (contactSection) {
    contactSection.querySelector('.section-tag').textContent = t.contact.tag;
    contactSection.querySelector('h2').textContent = t.contact.heading;
    contactSection.querySelector('p').textContent = t.contact.desc;
  }
  const contactCards = document.querySelectorAll('.contact-card');
  if (contactCards[0]) {
    contactCards[0].querySelector('h3').textContent = t.contact.email;
    contactCards[0].querySelector('.contact-sub').textContent = t.contact.emailSub;
  }
  if (contactCards[1]) {
    contactCards[1].querySelector('h3').textContent = t.contact.amazon;
  }
  if (contactCards[2]) {
    contactCards[2].querySelector('h3').textContent = t.contact.follow;
    contactCards[2].querySelector('.contact-sub').textContent = t.contact.followSub;
  }

  // Footer
  const footerBrand = document.querySelector('.footer-brand p');
  if (footerBrand) footerBrand.textContent = t.footer.brandDesc;
  const footerCols = document.querySelectorAll('.footer-links > div');
  if (footerCols[0]) footerCols[0].querySelector('h4').textContent = t.footer.products;
  if (footerCols[1]) footerCols[1].querySelector('h4').textContent = t.footer.support;
  if (footerCols[2]) footerCols[2].querySelector('h4').textContent = t.footer.shopAmazon;

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Re-render products (badges and labels)
  const activeFilter = document.querySelector('.filter-btn.active');
  const filter = activeFilter ? activeFilter.getAttribute('onclick').match(/'(.*?)'/)?.[1] || 'all' : 'all';
  renderProducts(filter);
}

// Override switchLang to use translations
const originalSwitchLang = switchLang;
switchLang = function(lang) {
  applyTranslations(lang);
  showToast(i18n[lang].toast[`lang${lang === 'en' ? 'En' : lang === 'de' ? 'De' : 'Fr'}`]);
};

// Override newsletter toast
const originalHandleNewsletter = handleNewsletter;
handleNewsletter = function(e) {
  e.preventDefault();
  const input = e.target.querySelector('input');
  showToast(i18n[currentLang].toast.subscribeOk);
  input.value = '';
};

// Init language on load
(function() {
  // Check URL path for language
  const pathMatch = window.location.pathname.match(/^\/(en|de|fr)\//);
  const pathLang = pathMatch ? pathMatch[1] : null;
  const saved = localStorage.getItem('cozydwells-lang');
  const browser = navigator.language.slice(0,2);
  const browserLang = ['de','fr'].includes(browser) ? browser : 'en';
  
  const lang = pathLang || saved || browserLang;
  applyTranslations(lang);
})();
