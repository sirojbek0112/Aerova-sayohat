export type Language = 'uz' | 'en' | 'de';

export const LANGUAGE_META: Record<Language, { code: string; label: string }> = {
  uz: { code: 'UZ', label: 'O‘zbekcha' },
  en: { code: 'EN', label: 'English' },
  de: { code: 'DE', label: 'Deutsch' },
};

export interface Translations {
  nav: {
    home: string;
    flights: string;
    destinations: string;
    hotels: string;
    packages: string;
    worldMap: string;
    bookJourney: string;
    account: string;
    planner: string;
    visa: string;
    bookings: string;
    wishlist: string;
    profile: string;
    admin: string;
    login: string;
    register: string;
    about: string;
    contact: string;
    faq: string;
    exploreGroup: string;
    accountGroup: string;
    switchToLight: string;
    switchToDark: string;
  };
  footer: {
    tagline: string;
    demoNote: string;
    lightMode: string;
    darkMode: string;
    discover: string;
    bookPlan: string;
    account: string;
    company: string;
    demoBadge: string;
    rights: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    exploreBtn: string;
    bookBtn: string;
    statsStrip: string;
  };
  search: {
    roundTrip: string;
    oneWay: string;
    demoNote: string;
    from: string;
    to: string;
    departure: string;
    returnDate: string;
    cabinGuests: string;
    economy: string;
    premium: string;
    business: string;
    first: string;
    popularHubs: string;
    searchFlights: string;
  };
  home: {
    s1Kicker: string;
    s1Title: string;
    s1Link: string;
    sampleFrom: string;
    s2Kicker: string;
    s2Title: string;
    s2Body: string;
    openGuide: string;
    searchFlights: string;
    launchMap: string;
    visaLookup: string;
    s3Kicker: string;
    s3Title: string;
    s3Link: string;
    details: string;
    days: string;
    fromLabel: string;
    sampleSuffix: string;
    s4Kicker: string;
    s4Title: string;
    s4Link: string;
    guestScore: string;
    perNight: string;
    ctaTitle: string;
    ctaBody: string;
    ctaPlanner: string;
    ctaAbout: string;
  };
  pages: {
    destinationsKicker: string;
    destinationsTitle: string;
    destinationsSubtitle: string;
    searchCityPlaceholder: string;
    featuredFirst: string;
    lowestFlight: string;
    alphabetical: string;
    allRegions: string;
    flightsKicker: string;
    flightsTitle: string;
    flightsDemo: string;
    filters: string;
    showAllRoutes: string;
    stops: string;
    any: string;
    direct: string;
    oneStop: string;
    maxFare: string;
    refundableOnly: string;
    showingFlights: string;
    compare: string;
    selectBtn: string;
    hotelsKicker: string;
    hotelsTitle: string;
    hotelsDemo: string;
    hotelsPlaceholder: string;
    packagesKicker: string;
    packagesTitle: string;
    packagesDemo: string;
    viewItinerary: string;
    hideItinerary: string;
    requestPackage: string;
    mapKicker: string;
    mapTitle: string;
    mapHint: string;
    openDestGuide: string;
    plannerKicker: string;
    plannerTitle: string;
    newTripPlan: string;
    visaKicker: string;
    visaTitle: string;
    bookingsKicker: string;
    bookingsTitle: string;
    wishlistKicker: string;
    wishlistTitle: string;
    aboutKicker: string;
    aboutTitle: string;
    contactKicker: string;
    contactTitle: string;
    faqKicker: string;
    faqTitle: string;
    adminKicker: string;
    adminTitle: string;
    languageLabel: string;
  };
  globe: {
    hideControls: string;
    showControls: string;
    pauseSpin: string;
    autoRotate: string;
    hideRoutes: string;
    showRoutes: string;
    resetView: string;
    hint: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  uz: {
    nav: {
      home: 'Bosh sahifa',
      flights: 'Reyslar',
      destinations: 'Manzillar',
      hotels: 'Mehmonxonalar',
      packages: 'Turlar',
      worldMap: 'Dunyo xaritasi',
      bookJourney: 'Bron qilish',
      account: 'Kabinet',
      planner: 'Sayohat rejasi',
      visa: 'Viza ma’lumotlari',
      bookings: 'Buyurtmalarim',
      wishlist: 'Tanlanganlar',
      profile: 'Profil',
      admin: 'Admin panel',
      login: 'Kirish',
      register: 'Ro‘yxatdan o‘tish',
      about: 'Biz haqimizda',
      contact: 'Aloqa',
      faq: 'Savol-javob',
      exploreGroup: 'Kashf qilish',
      accountGroup: 'Hisob va kompaniya',
      switchToLight: 'Yorug‘ rejimga o‘tish',
      switchToDark: 'Tungi rejimga o‘tish',
    },
    footer: {
      tagline:
        'Sizning Sayohatingiz. Sizning Dunyoingiz. Sizning Hikoyangiz. Saralangan xalqaro manzillar, reyslarni solishtirish, hashamatli mehmonxonalar va interaktiv 3D xarita.',
      demoNote:
        'Demo eslatmasi: Narxlar, jadvallar va bron jarayonlari namuna ma’lumotlari asosida ishlaydi. Haqiqiy to‘lov yoki jonli bron amalga oshirilmaydi.',
      lightMode: 'Yorug‘ rejim',
      darkMode: 'Tungi rejim',
      discover: 'Kashf qilish',
      bookPlan: 'Bron va reja',
      account: 'Hisob',
      company: 'Kompaniya',
      demoBadge: 'Interaktiv demo · Namuna ma’lumotlar',
      rights: 'AEROVA Xalqaro sayohat platformasi.',
    },
    hero: {
      eyebrow: 'Sizning Sayohatingiz · Sizning Dunyoingiz · Sizning Hikoyangiz',
      headline: 'Dunyo sizni kutmoqda.',
      subtitle:
        'Ajoyib manzillarni kashf eting. Unutilmas sayohatlarni his qiling. Dunyoni AEROVA bilan o‘rganing.',
      exploreBtn: 'Manzillarni ko‘rish',
      bookBtn: 'Sayohatni bron qilish',
      statsStrip: '12 ta saralangan global manzil · Interaktiv 3D parvoz yo‘nalishlari · Shaxsiy marshrutlar',
    },
    search: {
      roundTrip: 'Borish-qaytish',
      oneWay: 'Bir tomonga',
      demoNote: 'Demo jadval · Faqat namuna tariflar',
      from: 'Qayerdan',
      to: 'Qayerga',
      departure: 'Ketish sanasi',
      returnDate: 'Qaytish sanasi',
      cabinGuests: 'Klass va yo‘lovchilar',
      economy: 'Ekonom',
      premium: 'Premium',
      business: 'Biznes',
      first: 'Birinchi klass',
      popularHubs: 'Mashhur yo‘nalishlar:',
      searchFlights: 'Reys qidirish',
    },
    home: {
      s1Kicker: '01. Saralangan atlas',
      s1Title: 'Mashhur manzillar',
      s1Link: 'Barcha 12 manzilni ko‘rish',
      sampleFrom: 'Namuna reyslar',
      s2Kicker: '02. Global yo‘nalishlar',
      s2Title: 'Marshrutni jonli globusda chizing.',
      s2Body:
        'O‘n ikkita xalqaro xabni bog‘lovchi parvoz yo‘llarini ko‘rish uchun interaktiv 3D Yer sharini aylantiring. Mavsum, narx va tavsiyalar uchun istalgan belgini bosing.',
      openGuide: 'Qo‘llanmani ochish',
      searchFlights: 'Reyslarni qidirish',
      launchMap: 'To‘liq xaritani ochish',
      visaLookup: 'Viza tekshiruvi',
      s3Kicker: '03. Maxsus sayohatlar',
      s3Title: 'Ko‘p kunlik tur paketlar',
      s3Link: 'Barcha paketlarni ko‘rish',
      details: 'Batafsil',
      days: 'kun',
      fromLabel: 'Boshlang‘ich narx',
      sampleSuffix: '(namuna)',
      s4Kicker: '04. Dam olish maskanlari',
      s4Title: 'Saralangan hashamatli mehmonxonalar',
      s4Link: 'Barcha mehmonxonalar',
      guestScore: 'bahosi',
      perNight: 'kechasi',
      ctaTitle: 'Butun sayohatingizni bitta qulay maydonda rejalashtiring.',
      ctaBody:
        'Interaktiv Sayohat rejalashtiruvchisida reyslar, mehmonxonalar, kunlik tadbirlar, byudjet va viza ro‘yxatini birlashtiring.',
      ctaPlanner: 'Rejalashtiruvchini ochish',
      ctaAbout: 'AEROVA haqida',
    },
    pages: {
      destinationsKicker: 'Global atlas',
      destinationsTitle: 'Saralangan manzillar',
      destinationsSubtitle:
        'Me’moriy go‘zalligi, qulay mavsumi va o‘zgacha muhiti uchun tanlangan o‘n ikkita shahar, tog‘ vodiysi va orol maskanlari.',
      searchCityPlaceholder: 'Shahar yoki mamlakat qidirish...',
      featuredFirst: 'Avval mashhurlari',
      lowestFlight: 'Eng arzon namuna reys',
      alphabetical: 'Alifbo bo‘yicha',
      allRegions: 'Barchasi',
      flightsKicker: 'Global avia qidiruv',
      flightsTitle: 'Reyslarni qidirish va solishtirish',
      flightsDemo:
        'Demo rejim: Namuna jadvallar va taxminiy narxlar ko‘rsatilmoqda. Haqiqiy chipta bron qilinmaydi.',
      filters: 'Filtrlar',
      showAllRoutes: 'Barcha yo‘nalishlar',
      stops: 'To‘xtashlar',
      any: 'Istalgan',
      direct: 'To‘g‘ri',
      oneStop: '1+ to‘xtash',
      maxFare: 'Maksimal narx',
      refundableOnly: 'Faqat qaytariladigan namuna tariflar',
      showingFlights: 'ko‘rsatilmoqda',
      compare: 'Solishtirish',
      selectBtn: 'Tanlash',
      hotelsKicker: 'Maskanlar va syuitlar',
      hotelsTitle: 'Hashamatli mehmonxonalar',
      hotelsDemo: 'Namuna kunlik narxlar bilan demo to‘plam. Jonli mavjudlik tashqi API orqali ulanadi.',
      hotelsPlaceholder: 'Shahar, mamlakat yoki mehmonxona...',
      packagesKicker: 'Saralangan to‘plamlar',
      packagesTitle: 'Tur paketlar',
      packagesDemo: 'Kunma-kun dasturga ega kichik guruh va shaxsiy namuna sayohatlar.',
      viewItinerary: 'Dasturni ko‘rish',
      hideItinerary: 'Dasturni yopish',
      requestPackage: 'Paketni so‘rash',
      mapKicker: 'Interaktiv 3D atlas',
      mapTitle: 'Dunyo xaritasini o‘rganing',
      mapHint:
        'Aylantirish uchun torting, yaqinlashtirish uchun skroll qiling va kamerani yo‘naltirish uchun istalgan shaharni tanlang.',
      openDestGuide: 'Manzil qo‘llanmasini ochish',
      plannerKicker: 'Marshrut studiyasi',
      plannerTitle: 'Sayohat rejasi',
      newTripPlan: 'Yangi sayohat rejasi',
      visaKicker: 'Kirish va hujjatlar',
      visaTitle: 'Viza ma’lumotlari',
      bookingsKicker: 'Shaxsiy kabinet',
      bookingsTitle: 'Mening buyurtmalarim',
      wishlistKicker: 'Saqlangan to‘plam',
      wishlistTitle: 'Tanlanganlar ro‘yxati',
      aboutKicker: 'Bizning falsafa',
      aboutTitle: 'Sokin me’morchilik kabi yaratilgan sayohat.',
      contactKicker: 'Global konsyerj xizmati',
      contactTitle: 'Biz bilan bog‘laning',
      faqKicker: 'Yordam markazi',
      faqTitle: 'Ko‘p beriladigan savollar',
      adminKicker: 'Boshqaruv paneli (Demo)',
      adminTitle: 'AEROVA boshqaruvi',
      languageLabel: 'Til',
    },
    globe: {
      hideControls: 'Boshqaruvni yashirish',
      showControls: 'Boshqaruvni ko‘rsatish',
      pauseSpin: 'To‘xtatish',
      autoRotate: 'Aylantirish',
      hideRoutes: 'Yo‘llarni yashirish',
      showRoutes: 'Yo‘llarni ko‘rsatish',
      resetView: 'Asl holat',
      hint: 'Aylantirish uchun torting · Istalgan belgini bosing',
    },
  },
  en: {
    nav: {
      home: 'Home',
      flights: 'Flights',
      destinations: 'Destinations',
      hotels: 'Hotels',
      packages: 'Packages',
      worldMap: 'World Map',
      bookJourney: 'Book Journey',
      account: 'Account',
      planner: 'Trip Planner',
      visa: 'Visa Information',
      bookings: 'My Bookings',
      wishlist: 'Wishlist',
      profile: 'User Profile',
      admin: 'Admin Dashboard',
      login: 'Sign In',
      register: 'Create Account',
      about: 'About Us',
      contact: 'Contact',
      faq: 'FAQ',
      exploreGroup: 'Explore',
      accountGroup: 'Account & Company',
      switchToLight: 'Switch to Light Mode',
      switchToDark: 'Switch to Dark Mode',
    },
    footer: {
      tagline:
        'Your Journey. Your World. Your Story. Curated global destinations, flight search, luxury stays, and interactive route exploration.',
      demoNote:
        'Demo disclosure: Prices, schedules, availability, and reservation workflows use local sample data. No live bookings or real payments are processed.',
      lightMode: 'Light Mode',
      darkMode: 'Dark Mode',
      discover: 'Discover',
      bookPlan: 'Book & Plan',
      account: 'Account',
      company: 'Company',
      demoBadge: 'Interactive Demo · Sample Data Only',
      rights: 'AEROVA International Travel Platform.',
    },
    hero: {
      eyebrow: 'Your Journey · Your World · Your Story',
      headline: 'The world is waiting for you.',
      subtitle:
        'Discover extraordinary destinations. Experience unforgettable journeys. Explore the world with AEROVA.',
      exploreBtn: 'Explore Destinations',
      bookBtn: 'Book Your Journey',
      statsStrip: '12 curated global destinations · Interactive 3D flight routes · Tailored itineraries',
    },
    search: {
      roundTrip: 'Round Trip',
      oneWay: 'One Way',
      demoNote: 'Demo schedule · Indicative sample fares only',
      from: 'From',
      to: 'To',
      departure: 'Departure',
      returnDate: 'Return',
      cabinGuests: 'Cabin & Guests',
      economy: 'Economy',
      premium: 'Premium',
      business: 'Business',
      first: 'First',
      popularHubs: 'Popular hubs:',
      searchFlights: 'Search Flights',
    },
    home: {
      s1Kicker: '01. Curated Atlas',
      s1Title: 'Signature destinations',
      s1Link: 'View all 12 destinations',
      sampleFrom: 'Sample flights from',
      s2Kicker: '02. Global Corridors',
      s2Title: 'Chart your route across a living globe.',
      s2Body:
        'Spin our interactive 3D Earth to explore major aviation arcs linking twelve international hubs. Click any beacon to inspect seasonal timing, indicative airfares, and tailored itineraries.',
      openGuide: 'Open guide',
      searchFlights: 'Search flights',
      launchMap: 'Launch Full World Map',
      visaLookup: 'Visa Lookup',
      s3Kicker: '03. Signature Journeys',
      s3Title: 'Multi-day tour collections',
      s3Link: 'Browse all packages',
      details: 'Details',
      days: 'days',
      fromLabel: 'From',
      sampleSuffix: '(sample)',
      s4Kicker: '04. Sanctuaries & Suites',
      s4Title: 'Handpicked luxury hotels',
      s4Link: 'Explore all stays',
      guestScore: 'guest score',
      perNight: 'night',
      ctaTitle: 'Plan your entire itinerary in one quiet workspace.',
      ctaBody:
        'Combine flights, hotels, daily experiences, budget tracking, and visa checklists inside our interactive Trip Planner.',
      ctaPlanner: 'Open Trip Planner',
      ctaAbout: 'About AEROVA',
    },
    pages: {
      destinationsKicker: 'Global Atlas',
      destinationsTitle: 'Curated destinations',
      destinationsSubtitle:
        'Twelve remarkable cities, alpine valleys, and island sanctuaries chosen for architectural beauty, seasonal clarity, and unforgettable atmosphere.',
      searchCityPlaceholder: 'Search city or country...',
      featuredFirst: 'Featured First',
      lowestFlight: 'Lowest Sample Flight',
      alphabetical: 'Alphabetical',
      allRegions: 'All',
      flightsKicker: 'Global Aviation Search',
      flightsTitle: 'Search & compare flights',
      flightsDemo:
        'Demo Mode: Sample schedules and indicative fares are shown for evaluation. No live airline inventory or card charges are connected.',
      filters: 'Filters',
      showAllRoutes: 'Show All Routes',
      stops: 'Stops',
      any: 'Any',
      direct: 'Direct',
      oneStop: '1+ Stop',
      maxFare: 'Max fare / guest',
      refundableOnly: 'Refundable sample fares only',
      showingFlights: 'sample flights shown',
      compare: 'Compare',
      selectBtn: 'Select',
      hotelsKicker: 'Sanctuaries & Residences',
      hotelsTitle: 'Curated luxury hotels',
      hotelsDemo: 'Demo collection with indicative nightly rates. Live availability requires hospitality API integration.',
      hotelsPlaceholder: 'Search by city, country, or hotel name...',
      packagesKicker: 'Signature Collections',
      packagesTitle: 'Curated tour packages',
      packagesDemo: 'Small-group and private sample itineraries with day-by-day plans.',
      viewItinerary: 'View Itinerary',
      hideItinerary: 'Hide Itinerary',
      requestPackage: 'Request Package',
      mapKicker: 'Interactive 3D Atlas',
      mapTitle: 'Explore the world map',
      mapHint:
        'Drag to orbit, scroll to zoom, and select any glowing beacon or city below to smoothly glide the camera to that region.',
      openDestGuide: 'Open Destination Guide',
      plannerKicker: 'Itinerary Studio',
      plannerTitle: 'Trip planner',
      newTripPlan: 'New Trip Plan',
      visaKicker: 'Entry & Documentation',
      visaTitle: 'Visa information',
      bookingsKicker: 'Personal Dashboard',
      bookingsTitle: 'My bookings',
      wishlistKicker: 'Saved Collection',
      wishlistTitle: 'Your wishlist',
      aboutKicker: 'Our Philosophy',
      aboutTitle: 'Travel crafted as quiet architecture.',
      contactKicker: 'Global Concierge Desk',
      contactTitle: 'Get in touch',
      faqKicker: 'Help Center',
      faqTitle: 'Frequently asked questions',
      adminKicker: 'Administration Console (Demo Data)',
      adminTitle: 'AEROVA Operations',
      languageLabel: 'Language',
    },
    globe: {
      hideControls: 'Hide Controls',
      showControls: 'Show Controls',
      pauseSpin: 'Pause Spin',
      autoRotate: 'Auto Rotate',
      hideRoutes: 'Hide Flight Arcs',
      showRoutes: 'Show Flight Arcs',
      resetView: 'Reset View',
      hint: 'Drag to orbit · Click any gold or cyan pin',
    },
  },
  de: {
    nav: {
      home: 'Startseite',
      flights: 'Flüge',
      destinations: 'Reiseziele',
      hotels: 'Hotels',
      packages: 'Pakete',
      worldMap: 'Weltkarte',
      bookJourney: 'Reise buchen',
      account: 'Konto',
      planner: 'Reiseplaner',
      visa: 'Visainformationen',
      bookings: 'Meine Buchungen',
      wishlist: 'Wunschliste',
      profile: 'Benutzerprofil',
      admin: 'Admin-Bereich',
      login: 'Anmelden',
      register: 'Registrieren',
      about: 'Über uns',
      contact: 'Kontakt',
      faq: 'FAQ',
      exploreGroup: 'Entdecken',
      accountGroup: 'Konto & Unternehmen',
      switchToLight: 'Zum hellen Modus',
      switchToDark: 'Zum dunklen Modus',
    },
    footer: {
      tagline:
        'Ihre Reise. Ihre Welt. Ihre Geschichte. Kuratierte Reiseziele, Flugsuche, Luxushotels und interaktive Routenplanung.',
      demoNote:
        'Demo-Hinweis: Preise, Flugpläne und Buchungsabläufe nutzen lokale Beispieldaten. Es erfolgen keine echten Buchungen oder Zahlungen.',
      lightMode: 'Heller Modus',
      darkMode: 'Dunkler Modus',
      discover: 'Entdecken',
      bookPlan: 'Buchen & Planen',
      account: 'Konto',
      company: 'Unternehmen',
      demoBadge: 'Interaktive Demo · Nur Beispieldaten',
      rights: 'AEROVA Internationale Reiseplattform.',
    },
    hero: {
      eyebrow: 'Ihre Reise · Ihre Welt · Ihre Geschichte',
      headline: 'Die Welt wartet auf Sie.',
      subtitle:
        'Entdecken Sie außergewöhnliche Reiseziele. Erleben Sie unvergessliche Reisen. Erkunden Sie die Welt mit AEROVA.',
      exploreBtn: 'Reiseziele entdecken',
      bookBtn: 'Reise buchen',
      statsStrip: '12 kuratierte Weltziele · Interaktive 3D-Flugrouten · Maßgeschneiderte Pläne',
    },
    search: {
      roundTrip: 'Hin & Rückflug',
      oneWay: 'Nur Hinflug',
      demoNote: 'Demo-Flugplan · Unverbindliche Beispielpreise',
      from: 'Von',
      to: 'Nach',
      departure: 'Abflug',
      returnDate: 'Rückflug',
      cabinGuests: 'Klasse & Gäste',
      economy: 'Economy',
      premium: 'Premium',
      business: 'Business',
      first: 'First',
      popularHubs: 'Beliebte Routen:',
      searchFlights: 'Flüge suchen',
    },
    home: {
      s1Kicker: '01. Kuratierter Atlas',
      s1Title: 'Ausgewählte Reiseziele',
      s1Link: 'Alle 12 Reiseziele ansehen',
      sampleFrom: 'Beispielflüge ab',
      s2Kicker: '02. Globale Korridore',
      s2Title: 'Planen Sie Ihre Route auf einem lebendigen Globus.',
      s2Body:
        'Drehen Sie unsere interaktive 3D-Erde, um die wichtigsten Flugrouten zwischen zwölf internationalen Metropolen zu entdecken. Klicken Sie auf einen Marker für Saisons und Beispieltarife.',
      openGuide: 'Reiseführer öffnen',
      searchFlights: 'Flüge suchen',
      launchMap: 'Weltkarte öffnen',
      visaLookup: 'Visaprüfung',
      s3Kicker: '03. Besondere Reisen',
      s3Title: 'Mehrtägige Reisepakete',
      s3Link: 'Alle Pakete ansehen',
      details: 'Details',
      days: 'Tage',
      fromLabel: 'Ab',
      sampleSuffix: '(Beispiel)',
      s4Kicker: '04. Refugien & Suiten',
      s4Title: 'Handverlesene Luxushotels',
      s4Link: 'Alle Unterkünfte',
      guestScore: 'Bewertung',
      perNight: 'Nacht',
      ctaTitle: 'Planen Sie Ihre gesamte Reise in einem ruhigen Bereich.',
      ctaBody:
        'Kombinieren Sie Flüge, Hotels, Tagesaktivitäten, Budgets und Visachecklisten in unserem interaktiven Reiseplaner.',
      ctaPlanner: 'Reiseplaner öffnen',
      ctaAbout: 'Über AEROVA',
    },
    pages: {
      destinationsKicker: 'Globaler Atlas',
      destinationsTitle: 'Kuratierte Reiseziele',
      destinationsSubtitle:
        'Zwölf besondere Städte, Alpentäler und Inselrefugien – ausgewählt wegen ihrer Architektur, Saisonqualität und Atmosphäre.',
      searchCityPlaceholder: 'Stadt oder Land suchen...',
      featuredFirst: 'Empfohlen zuerst',
      lowestFlight: 'Günstigster Beispielflug',
      alphabetical: 'Alphabetisch',
      allRegions: 'Alle',
      flightsKicker: 'Globale Flugsuche',
      flightsTitle: 'Flüge suchen & vergleichen',
      flightsDemo:
        'Demo-Modus: Beispielpläne und Richtpreise werden zur Ansicht gezeigt. Keine Live-Buchung oder Kartenzahlung.',
      filters: 'Filter',
      showAllRoutes: 'Alle Routen zeigen',
      stops: 'Stopps',
      any: 'Alle',
      direct: 'Direkt',
      oneStop: '1+ Stopp',
      maxFare: 'Max. Preis / Gast',
      refundableOnly: 'Nur erstattbare Beispieltarife',
      showingFlights: 'Beispielflüge',
      compare: 'Vergleichen',
      selectBtn: 'Auswählen',
      hotelsKicker: 'Refugien & Residenzen',
      hotelsTitle: 'Kuratierte Luxushotels',
      hotelsDemo: 'Demo-Auswahl mit Richtpreisen pro Nacht. Live-Verfügbarkeiten erfordern eine Hotel-API.',
      hotelsPlaceholder: 'Nach Stadt, Land oder Hotel suchen...',
      packagesKicker: 'Signatur-Kollektionen',
      packagesTitle: 'Kuratierte Reisepakete',
      packagesDemo: 'Kleingruppen- und Privatreisen mit Tagesprogramm als Beispiel.',
      viewItinerary: 'Reiseverlauf zeigen',
      hideItinerary: 'Reiseverlauf ausblenden',
      requestPackage: 'Paket anfragen',
      mapKicker: 'Interaktiver 3D-Atlas',
      mapTitle: 'Weltkarte entdecken',
      mapHint:
        'Ziehen Sie zum Drehen, scrollen Sie zum Zoomen und wählen Sie eine Stadt, um die Kamera sanft dorthin zu bewegen.',
      openDestGuide: 'Reiseführer öffnen',
      plannerKicker: 'Routenstudio',
      plannerTitle: 'Reiseplaner',
      newTripPlan: 'Neuer Reiseplan',
      visaKicker: 'Einreise & Dokumente',
      visaTitle: 'Visainformationen',
      bookingsKicker: 'Persönliches Dashboard',
      bookingsTitle: 'Meine Buchungen',
      wishlistKicker: 'Gespeicherte Auswahl',
      wishlistTitle: 'Ihre Wunschliste',
      aboutKicker: 'Unsere Philosophie',
      aboutTitle: 'Reisen gestaltet wie ruhige Architektur.',
      contactKicker: 'Globaler Concierge',
      contactTitle: 'Kontakt aufnehmen',
      faqKicker: 'Hilfe-Center',
      faqTitle: 'Häufig gestellte Fragen',
      adminKicker: 'Verwaltungskonsole (Demo)',
      adminTitle: 'AEROVA Betrieb',
      languageLabel: 'Sprache',
    },
    globe: {
      hideControls: 'Steuerung ausblenden',
      showControls: 'Steuerung anzeigen',
      pauseSpin: 'Anhalten',
      autoRotate: 'Drehen',
      hideRoutes: 'Routen ausblenden',
      showRoutes: 'Routen anzeigen',
      resetView: 'Zurücksetzen',
      hint: 'Ziehen zum Drehen · Marker anklicken',
    },
  },
};
