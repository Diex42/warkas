// src/data/blogData.ts

export type MediaType = 'news' | 'photo' | 'video';

export type MultiLangString = {
  tr: string;
  en: string;
  de: string;
  fr: string;
  es: string;
  ru: string;
  ar: string;
};

export interface BlogItem {
  id: number;
  type: MediaType;
  title: MultiLangString;
  date: MultiLangString;
  thumbnail: string;
  content?: MultiLangString | string;
}

export const blogData: BlogItem[] = [
  // --- HABERLER ---
  {
    id: 1,
    type: 'news',
    title: {
      tr: "Avrupa'ya Dev İhracat: 50 Adet Lowbed Yola Çıktı",
      en: "Giant Export to Europe: 50 Lowbeds Hit the Road",
      de: "Riesiger Export nach Europa: 50 Tieflader auf dem Weg",
      fr: "Exportation Géante vers l'Europe: 50 Surbaissés en Route",
      es: "Exportación Gigante a Europa: 50 Camas Bajas en Camino",
      ru: "Гигантский экспорт в Европу: 50 тралов в пути",
      ar: "تصدير ضخم إلى أوروبا: 50 مقطورة منخفضة على الطريق"
    },
    date: {
      tr: "15 Kasım 2024",
      en: "November 15, 2024",
      de: "15. November 2024",
      fr: "15 Novembre 2024",
      es: "15 de Noviembre de 2024",
      ru: "15 Ноября 2024",
      ar: "15 نوفمبر 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop",
    content: {
      tr: "Warkas Trailer olarak Avrupa pazarındaki gücümüzü artırıyoruz. Almanya ve Hollanda'ya gerçekleştirdiğimiz 50 adetlik Lowbed teslimatı...",
      en: "As Warkas Trailer, we are increasing our power in the European market. Our delivery of 50 Lowbeds to Germany and the Netherlands...",
      de: "Als Warkas Trailer bauen wir unsere Stärke auf dem europäischen Markt aus. Unsere Lieferung von 50 Tiefladern nach Deutschland und in die Niederlande...",
      fr: "En tant que Warkas Trailer, nous augmentons notre puissance sur le marché européen. Notre livraison de 50 surbaissés à l'Allemagne et aux Pays-Bas...",
      es: "Como Warkas Trailer, estamos aumentando nuestro poder en el mercado europeo. Nuestra entrega de 50 camas bajas a Alemania y los Países Bajos...",
      ru: "Как Warkas Trailer, мы увеличиваем нашу мощь на европейском рынке. Наша поставка 50 тралов в Германию и Нидерланды...",
      ar: "بصفتنا Warkas Trailer ، نقوم بزيادة قوتنا في السوق الأوروبية. تسليمنا لـ 50 مقطورة منخفضة إلى ألمانيا وهولندا..."
    }
  },
  {
    id: 2,
    type: 'news',
    title: {
      tr: "Konya 5. OSB'deki Yeni Fabrikamız Faaliyete Geçti",
      en: "Our New Factory in Konya 5th OIZ is Operational",
      de: "Unsere neue Fabrik in der 5. OIZ von Konya ist in Betrieb",
      fr: "Notre Nouvelle Usine dans la 5ème ZOI de Konya est Opérationnelle",
      es: "Nuestra Nueva Fábrica en la 5ta ZOI de Konya está Operativa",
      ru: "Наша новая фабрика в 5-й ОПЗ Коньи введена в эксплуатацию",
      ar: "مصنعنا الجديد في المنطقة الصناعية المنظمة الخامسة في قونية قيد التشغيل"
    },
    date: {
      tr: "02 Ekim 2024",
      en: "October 02, 2024",
      de: "02. Oktober 2024",
      fr: "02 Octobre 2024",
      es: "02 de Octubre de 2024",
      ru: "02 Октября 2024",
      ar: "02 أكتوبر 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1974&auto=format&fit=crop",
    content: {
      tr: "Üretim kapasitemizi iki katına çıkaran yeni tesisimiz, son teknoloji otomasyon sistemleri ile donatıldı.",
      en: "Our new facility, which doubled our production capacity, is equipped with state-of-the-art automation systems.",
      de: "Unsere neue Anlage, die unsere Produktionskapazität verdoppelt hat, ist mit modernsten Automatisierungssystemen ausgestattet.",
      fr: "Notre nouvelle installation, qui a doublé notre capacité de production, est équipée de systèmes d'automatisation de pointe.",
      es: "Nuestra nueva instalación, que duplicó nuestra capacidad de producción, está equipada con sistemas de automatización de última generación.",
      ru: "Наш новый объект, удвоивший производственные мощности, оснащен современными системами автоматизации.",
      ar: "تم تجهيز منشأتنا الجديدة ، التي ضاعفت طاقتنا الإنتاجية ، بأحدث أنظمة الأتمتة."
    }
  },

  // --- FOTOĞRAFLAR ---
  {
    id: 3,
    type: 'photo',
    title: {
      tr: "8 Dingilli Lowbed - Saha Testi",
      en: "8-Axle Lowbed - Field Test",
      de: "8-Achs-Tieflader - Feldtest",
      fr: "Surbaissé à 8 Essieux - Test sur le Terrain",
      es: "Cama Baja de 8 Ejes - Prueba de Campo",
      ru: "8-осный трал - Полевые испытания",
      ar: "مقطورة منخفضة بـ 8 محاور - اختبار ميداني"
    },
    date: {
      tr: "20 Ekim 2024",
      en: "October 20, 2024",
      de: "20. Oktober 2024",
      fr: "20 Octobre 2024",
      es: "20 de Octubre de 2024",
      ru: "20 Октября 2024",
      ar: "20 أكتوبر 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 4,
    type: 'photo',
    title: {
      tr: "Damper Grubu Üretim Bandı",
      en: "Tipper Group Production Line",
      de: "Kipper-Gruppe Produktionslinie",
      fr: "Ligne de Production du Groupe Benne",
      es: "Línea de Producción del Grupo Volquete",
      ru: "Производственная линия группы самосвалов",
      ar: "خط إنتاج مجموعة القلابات"
    },
    date: {
      tr: "10 Eylül 2024",
      en: "September 10, 2024",
      de: "10. September 2024",
      fr: "10 Septembre 2024",
      es: "10 de Septiembre de 2024",
      ru: "10 Сентября 2024",
      ar: "10 سبتمبر 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 5,
    type: 'photo',
    title: {
      tr: "Teslimat Töreni",
      en: "Delivery Ceremony",
      de: "Übergabezeremonie",
      fr: "Cérémonie de Livraison",
      es: "Ceremonia de Entrega",
      ru: "Церемония доставки",
      ar: "حفل التسليم"
    },
    date: {
      tr: "05 Ağustos 2024",
      en: "August 05, 2024",
      de: "05. August 2024",
      fr: "05 Août 2024",
      es: "05 de Agosto de 2024",
      ru: "05 Августа 2024",
      ar: "05 أغسطس 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1605218427360-36390f855a29?q=80&w=1974&auto=format&fit=crop",
  },

  // --- VİDEOLAR ---
  {
    id: 6,
    type: 'video',
    title: {
      tr: "Warkas Tanıtım Filmi 2024",
      en: "Warkas Promotional Film 2024",
      de: "Warkas Werbefilm 2024",
      fr: "Film Promotionnel Warkas 2024",
      es: "Video Promocional Warkas 2024",
      ru: "Рекламный фильм Warkas 2024",
      ar: "فيلم ترويجي لـ Warkas 2024"
    },
    date: {
      tr: "01 Ocak 2024",
      en: "January 01, 2024",
      de: "01. Januar 2024",
      fr: "01 Janvier 2024",
      es: "01 de Enero de 2024",
      ru: "01 Января 2024",
      ar: "01 يناير 2024"
    },
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2070&auto=format&fit=crop",
    content: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 7,
    type: 'video',
    title: {
      tr: "Akordiyon Damper Çalışma Prensibi",
      en: "Accordion Tipper Working Principle",
      de: "Akkordeon-Kipper Arbeitsprinzip",
      fr: "Principe de Fonctionnement de la Benne Accordéon",
      es: "Principio de Funcionamiento del Volquete Acordeón",
      ru: "Принцип работы самосвала-гармошки",
      ar: "مبدأ عمل القلاب الأكورديون"
    },
    date: {
      tr: "12 Aralık 2023",
      en: "December 12, 2023",
      de: "12. Dezember 2023",
      fr: "12 Décembre 2023",
      es: "12 de Diciembre de 2023",
      ru: "12 Декабря 2023",
      ar: "12 ديسمبر 2023"
    },
    thumbnail: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=2070&auto=format&fit=crop",
    content: "https://www.youtube.com/embed/dQw4w9WgXcQ"
  },
  {
    id: 8,
    type: 'news',
    title: {
      tr: "Uluslararası Treyler Fuarı'nda Yerimizi Alıyoruz",
      en: "We Are Taking Our Place at the International Trailer Fair",
      de: "Wir nehmen unseren Platz auf der Internationalen Trailer-Messe ein",
      fr: "Nous prenons notre place au Salon international de la remorque",
      es: "Tomamos nuestro lugar en la Feria Internacional de Remolques",
      ru: "Мы занимаем свое место на Международной выставке прицепов",
      ar: "نأخذ مكاننا في المعرض الدولي للمقطورات"
    },
    date: {
      tr: "12 Eylül 2025",
      en: "September 12, 2025",
      de: "12. September 2025",
      fr: "12 Septembre 2025",
      es: "12 de Septiembre de 2025",
      ru: "12 Сентября 2025",
      ar: "12 سبتمبر 2025"
    },
    thumbnail: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
    content: {
      tr: "Sektörün kalbinin attığı Avrupa'nın en büyük lojistik fuarına katılıyoruz. En yeni teknolojiye sahip treyler modellerimizi ve inovatif çözümlerimizi sergileyeceğimiz...",
      en: "We are participating in Europe's largest logistics fair, where the heart of the sector beats. We will exhibit our trailer models with the latest technology and innovative solutions...",
      de: "Wir nehmen an Europas größter Logistikmesse teil, auf der das Herz der Branche schlägt. Wir werden unsere Trailer-Modelle mit neuester Technologie und innovativen Lösungen ausstellen...",
      fr: "Nous participons au plus grand salon de la logistique d'Europe, où bat le cœur du secteur. Nous y exposerons nos modèles de remorques dotés des dernières technologies...",
      es: "Participamos en la feria de logística más grande de Europa, donde late el corazón del sector. Exhibiremos nuestros modelos de remolques con la última tecnología...",
      ru: "Мы принимаем участие в крупнейшей в Европе логистической выставке, где бьется сердце сектора. Мы представим наши модели прицепов с новейшими технологиями...",
      ar: "نشارك في أكبر معرض لوجستي في أوروبا حيث ينبض قلب القطاع. سنعرض طرازات المقطورات لدينا بأحدث التقنيات والحلول المبتكرة..."
    }
  },
  {
    id: 9,
    type: 'news',
    title: {
      tr: "Global Lojistik Devi X Markası ile Dev Anlaşma",
      en: "Giant Agreement with Global Logistics Giant Brand X",
      de: "Riesen-Vereinbarung mit dem globalen Logistik-Riesen Marke X",
      fr: "Accord Géant avec le Géant Mondial de la Logistique Marque X",
      es: "Gran Acuerdo con el Gigante Global de la Logística Marca X",
      ru: "Гигантское соглашение с мировым логистическим гигантом брендом X",
      ar: "اتفاقية ضخمة مع عملاق اللوجستيات العالمي العلامة التجارية X"
    },
    date: {
      tr: "24 Ekim 2025",
      en: "October 24, 2025",
      de: "24. Oktober 2025",
      fr: "24 Octobre 2025",
      es: "24 de Octubre de 2025",
      ru: "24 Октября 2025",
      ar: "24 أكتوبر 2025"
    },
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
    content: {
      tr: "Warkas Trailer olarak, küresel lojistik sektörünün öncülerinden X markası ile stratejik bir iş birliği anlaşmasına imza attık. Bu ortaklık kapsamında...",
      en: "As Warkas Trailer, we have signed a strategic cooperation agreement with Brand X, one of the pioneers of the global logistics industry. Within the scope of this partnership...",
      de: "Als Warkas Trailer haben wir eine strategische Kooperationsvereinbarung mit der Marke X, einem der Pioniere der globalen Logistikbranche, unterzeichnet. Im Rahmen dieser Partnerschaft...",
      fr: "En tant que Warkas Trailer, nous avons signé un accord de coopération stratégique avec la marque X, l'un des pionniers de l'industrie logistique mondiale. Dans le cadre de ce partenariat...",
      es: "Como Warkas Trailer, hemos firmado un acuerdo de cooperación estratégica con la marca X, uno de los pioneros de la industria logística global. En el marco de esta alianza...",
      ru: "Как Warkas Trailer, мы подписали соглашение о стратегическом сотрудничестве с брендом X, одним из пионеров мировой логистической индустрии. В рамках этого партнерства...",
      ar: "بصفتنا Warkas Trailer ، وقعنا اتفاقية تعاون استراتيجي مع العلامة التجارية X، أحد رواد صناعة اللوجستيات العالمية. وفي إطار هذه الشراكة..."
    }
  },
  {
    id: 10,
    type: 'news',
    title: {
      tr: "Kuzey Afrika ve Orta Doğu Pazarına Dev İhracat",
      en: "Giant Export to North Africa and Middle East Market",
      de: "Riesiger Export in den nordafrikanischen und nahöstlichen Markt",
      fr: "Exportation Géante vers le Marché de l'Afrique du Nord et du Moyen-Orient",
      es: "Exportación Gigante al Mercado de África del Norte y Medio Oriente",
      ru: "Гигантский экспорт на рынок Северной Африки и Ближнего Востока",
      ar: "تصدير ضخم إلى سوق شمال إفريقيا والشرق الأوسط"
    },
    date: {
      tr: "5 Aralık 2025",
      en: "December 5, 2025",
      de: "5. Dezember 2025",
      fr: "5 Décembre 2025",
      es: "5 de Diciembre de 2025",
      ru: "5 Декабря 2025",
      ar: "5 ديسمبر 2025"
    },
    thumbnail: "https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop",
    content: {
      tr: "Üretim gücümüzü sınırların ötesine taşımaya devam ediyoruz. Kuzey Afrika ve Orta Doğu bölgesine gerçekleştirdiğimiz dev treyler filosu sevkiyatıyla...",
      en: "We continue to carry our production power beyond borders. With our giant trailer fleet shipment to the North Africa and Middle East region...",
      de: "Wir tragen unsere Produktionskraft weiterhin über Grenzen hinweg. Mit unserer riesigen Trailer-Flottenlieferung in die Region Nordafrika und Nahost...",
      fr: "Nous continuons à porter notre puissance de production au-delà des frontières. Avec notre livraison géante de flotte de remorques vers la région de l'Afrique du Nord...",
      es: "Continuamos llevando nuestro poder de producción más allá de las fronteras. Con nuestro envío gigante de flota de remolques a la región de África del Norte...",
      ru: "Мы продолжаем выводить наши производственные мощности за пределы границ. Благодаря нашей гигантской отгрузке парка прицепов в регион Северной Африки...",
      ar: "نستمر في نقل قوتنا الإنتاجية إلى ما وراء الحدود. ومن خلال شحنة أسطول المقطورات الضخمة التي قمنا بها إلى منطقة شمال إفريقيا والشرق الأوسط..."
    }
  },
];