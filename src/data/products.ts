// Görselleri buraya import ediyoruz
import damperImg from '../assets/trailer_damper_logolu.png'
import lowbedImg from '../assets/trailer_lowbed_logolu.png';
import containerImg from '../assets/trailer_konteyner.png';
import platformImg from '../assets/trailer_platformrömork.png';

export type MultiLangString = {
  tr: string; en: string; de: string; fr: string; es: string; ru: string; ar: string;
};

export interface Category {
  id: string;
  name: MultiLangString;
  image?: string;
}

export const categories: Category[] = [
  {
    id: "tum",
    name: { tr: "Tüm Ürünler", en: "All Products", de: "Alle Produkte", fr: "Tous les Produits", es: "Todos los Productos", ru: "Все Продукты", ar: "جميع المنتجات" }
  },
  {
    id: "damper",
    name: { tr: "Damper Yarı Römork", en: "Tipper Semi-Trailer", de: "Kipper-Sattelauflieger", fr: "Semi-remorque Benne", es: "Semirremolque Volquete", ru: "Самосвальный Полуприцеп", ar: "نصف مقطورة قلاب" },
    image: damperImg
  },
  {
    id: "lowbed",
    name: { tr: "Lowbed Yarı Römork", en: "Lowbed Semi-Trailer", de: "Tieflader-Auflieger", fr: "Semi-remorque Lowbed", es: "Semirremolque Lowbed", ru: "Низкорамный Полуприцеп", ar: "نصف مقطورة لوبد" },
    image: lowbedImg
  },
  {
    id: "konteyner",
    name: { tr: "Konteyner Taşıyıcı", en: "Container Chassis", de: "Containerchassis", fr: "Porte-Conteneur", es: "Portacontenedor", ru: "Контейнеровоз", ar: "ناقلة الحاويات" },
    image: containerImg
  },
  {
    id: "platform",
    name: { tr: "Platform Yarı Römork", en: "Platform Semi-Trailer", de: "Pritsche-Auflieger", fr: "Semi-remorque Plateau", es: "Semirremolque Plataforma", ru: "Бортовой Полуприцеп", ar: "نصف مقطورة مسطحة" },
    image: platformImg
  },
  {
    id: "ozel",
    name: { tr: "Özel Ürün Grubu", en: "Special Product Group", de: "Spezialprodukte", fr: "Produits Spéciaux", es: "Productos Especiales", ru: "Специальные Продукты", ar: "مجموعة منتجات خاصة" }
  }
] as const;

export type CategoryId = typeof categories[number]['id'];

export interface Product {
  id: string;
  categoryId: CategoryId;
  title: MultiLangString;
  image: string;
  shortDesc: MultiLangString;
  specs: {
    chassis: MultiLangString;
    axle: MultiLangString;
    suspension: MultiLangString;
    brake: MultiLangString;
    electric: MultiLangString;
    tyre: MultiLangString;
    paint?: MultiLangString;
    extras?: MultiLangString;
  };
}

export const products: Product[] = [
  // --- A. DAMPER GRUBU ---
  {
    id: 'standart-havuz-damper',
    categoryId: 'damper',
    title: { tr: 'Standart Havuz Damper', en: 'Standard Pool Tipper', de: 'Standard Muldenkipper', fr: 'Benne Bassin Standard', es: 'Volquete de Piscina Estándar', ru: 'Стандартный Самосвал Бассейн', ar: 'قلاب حوض قياسي' },
    image: damperImg,
    shortDesc: { tr: 'Güçlendirilmiş I kesitli şasi ve Hardox gövde yapısı.', en: 'Reinforced I-beam chassis and Hardox body structure.', de: 'Verstärktes I-Träger-Chassis und Hardox-Karosseriestruktur.', fr: 'Châssis en I renforcé et structure de carrosserie Hardox.', es: 'Chasis de viga en I reforzado y estructura de carrocería Hardox.', ru: 'Усиленное шасси двутаврового сечения и кузов Hardox.', ar: 'هيكل مدعم بشعاع I وهيكل جسم Hardox.' },
    specs: {
      chassis: { tr: 'Güçlendirilmiş "I" kesitli şasi, 120x14mm lamalar ve 5mm S355 sac', en: 'Reinforced "I" beam chassis, 120x14mm flat bars and 5mm S355 steel', de: 'Verstärktes "I"-Träger-Chassis, 120x14mm Flachstähle und 5mm S355 Stahl', fr: 'Châssis en I renforcé, fers plats 120x14mm et acier S355 5mm', es: 'Chasis de viga en "I" reforzado, barras planas de 120x14mm y acero S355 de 5mm', ru: 'Усиленное шасси "I" сечения, полосы 120x14 мм и сталь S355 5 мм', ar: 'هيكل شعاع "I" مدعم، قضبان مسطحة 120x14 مم وصلب S355 5 مم' },
      axle: { tr: '3 x 12 Ton kapasiteli, ön ve orta dingil kaldırmalı', en: '3 x 12 Ton capacity, front and middle axle lifting', de: '3 x 12 Tonnen Kapazität, Vorder- und Mittelachslift', fr: 'Capacité de 3 x 12 Tonnes, levage essieu avant et milieu', es: 'Capacidad de 3 x 12 Toneladas, elevación de eje delantero y medio', ru: 'Грузоподъемность 3 x 12 тонн, подъем передней и средней оси', ar: 'سعة 3 × 12 طن ، رفع المحور الأمامي والأوسط' },
      suspension: { tr: 'Makaslı tip hava süspansiyonu', en: 'Leaf spring type air suspension', de: 'Blattfeder-Luftfederung', fr: 'Suspension pneumatique à ressorts à lames', es: 'Suspensión neumática tipo ballesta', ru: 'Пневмоподвеска рессорного типа', ar: 'تعليق هوائي بنوابض ورقية' },
      brake: { tr: '2S/2M EBS + RSS (Devrilme Önleyici) fren sistemi', en: '2S/2M EBS + RSS (Anti-Roll) brake system', de: '2S/2M EBS + RSS (Anti-Roll) Bremssystem', fr: 'Système de freinage 2S/2M EBS + RSS (Anti-retournement)', es: 'Sistema de frenos 2S/2M EBS + RSS (Antivuelco)', ru: 'Тормозная система 2S/2M EBS + RSS (Антиопрокидывание)', ar: 'نظام فرامل 2S/2M EBS + RSS (مانع للانقلاب)' },
      electric: { tr: '2x7 pimli SAE standart, LED aydınlatma seti', en: '2x7 pin SAE standard, LED lighting set', de: '2x7 Pin SAE-Standard, LED-Beleuchtungsset', fr: 'Norme SAE 2x7 broches, ensemble d\'éclairage LED', es: 'Estándar SAE de 2x7 pines, juego de iluminación LED', ru: 'Стандарт SAE 2x7 контактов, комплект светодиодного освещения', ar: 'معيار SAE 2x7 دبابيس، مجموعة إضاءة LED' },
      tyre: { tr: '385/65 R 22.5 (6+1 Adet)', en: '385/65 R 22.5 (6+1 Pcs)', de: '385/65 R 22.5 (6+1 Stk)', fr: '385/65 R 22.5 (6+1 Pcs)', es: '385/65 R 22.5 (6+1 Uds)', ru: '385/65 R 22.5 (6+1 Шт)', ar: '385/65 R 22.5 (6+1 قطع)' },
      extras: { tr: 'Tilt Alert, Safety Brake, Finisher Brake, Teleskopik Ayaklar', en: 'Tilt Alert, Safety Brake, Finisher Brake, Telescopic Legs', de: 'Neigungsalarm, Sicherheitsbremse, Fertigerbremse, Teleskopstützen', fr: 'Alerte d\'inclinaison, Frein de sécurité, Frein de finisseur, Béquilles télescopiques', es: 'Alerta de inclinación, Freno de seguridad, Freno de extendedora, Patas telescópicas', ru: 'Оповещение о наклоне, Аварийный тормоз, Тормоз асфальтоукладчика, Телескопические опоры', ar: 'تنبيه الميل ، فرامل الأمان ، فرامل الرصف ، الأرجل التلسكوبية' }
    }
  },
  {
    id: 'hafif-model-damper',
    categoryId: 'damper',
    title: { tr: 'Hafif Model Damper', en: 'Light Model Tipper', de: 'Leichtmodell-Kipper', fr: 'Benne Modèle Léger', es: 'Volquete Modelo Ligero', ru: 'Легкий Самосвал', ar: 'قلاب نموذج خفيف' },
    image: damperImg,
    shortDesc: { tr: 'Maksimum yük kapasitesi için hafifletilmiş gövde.', en: 'Lightened body for maximum load capacity.', de: 'Leichtere Karosserie für maximale Tragfähigkeit.', fr: 'Carrosserie allégée pour une capacité de charge maximale.', es: 'Carrocería aligerada para máxima capacidad de carga.', ru: 'Облегченный кузов для максимальной грузоподъемности.', ar: 'هيكل خفيف الوزن لأقصى سعة تحميل.' },
    specs: {
      chassis: { tr: 'Yüksek mukavemetli hafifletilmiş "I" kesitli şasi', en: 'High strength lightened "I" beam chassis', de: 'Hochfestes erleichtertes "I"-Träger-Chassis', fr: 'Châssis en "I" allégé à haute résistance', es: 'Chasis de viga en "I" aligerado de alta resistencia', ru: 'Высокопрочное облегченное шасси "I" сечения', ar: 'هيكل شعاع "I" خفيف الوزن عالي القوة' },
      axle: { tr: '3 x 12 Ton kapasiteli Özgül marka, dingil kaldırmalı', en: '3 x 12 Ton capacity Özgül brand, axle lifting', de: '3 x 12 Tonnen Kapazität Marke Özgül, Achslift', fr: 'Marque Özgül capacité 3 x 12 Tonnes, levage d\'essieu', es: 'Marca Özgül capacidad 3 x 12 Toneladas, elevación de eje', ru: 'Грузоподъемность 3 x 12 тонн марки Özgül, подъем оси', ar: 'سعة 3 × 12 طن علامة Özgül، رفع المحور' },
      suspension: { tr: 'Hava süspansiyonlu', en: 'Air suspended', de: 'Luftgefedert', fr: 'Suspension pneumatique', es: 'Suspensión neumática', ru: 'Пневмоподвеска', ar: 'تعليق هوائي' },
      brake: { tr: '2S/2M EBS + RSS fren sistemi', en: '2S/2M EBS + RSS brake system', de: '2S/2M EBS + RSS Bremssystem', fr: 'Système de freinage 2S/2M EBS + RSS', es: 'Sistema de frenos 2S/2M EBS + RSS', ru: 'Тормозная система 2S/2M EBS + RSS', ar: 'نظام فرامل 2S/2M EBS + RSS' },
      electric: { tr: 'LED aydınlatma, 2x7 pimli soket', en: 'LED lighting, 2x7 pin socket', de: 'LED-Beleuchtung, 2x7-Pin-Steckdose', fr: 'Éclairage LED, prise 2x7 broches', es: 'Iluminación LED, enchufe de 2x7 pines', ru: 'Светодиодное освещение, розетка 2x7 контактов', ar: 'إضاءة LED، مقبس 2x7 دبابيس' },
      tyre: { tr: '385/65 R 22.5 (6+1 Adet)', en: '385/65 R 22.5 (6+1 Pcs)', de: '385/65 R 22.5 (6+1 Stk)', fr: '385/65 R 22.5 (6+1 Pcs)', es: '385/65 R 22.5 (6+1 Uds)', ru: '385/65 R 22.5 (6+1 Шт)', ar: '385/65 R 22.5 (6+1 قطع)' },
      extras: { tr: 'Ağırlık avantajı sağlayan özel tasarım', en: 'Special design providing weight advantage', de: 'Spezielles Design mit Gewichtsvorteil', fr: 'Conception spéciale offrant un avantage de poids', es: 'Diseño especial que proporciona ventaja de peso', ru: 'Особый дизайн, обеспечивающий преимущество в весе', ar: 'تصميم خاص يوفر ميزة الوزن' }
    }
  },
  {
    id: 'akordiyon-tip-damper',
    categoryId: 'damper',
    title: { tr: 'Akordiyon Tip Damper', en: 'Accordion Type Tipper', de: 'Akkordeon-Kipper', fr: 'Benne Type Accordéon', es: 'Volquete Tipo Acordeón', ru: 'Самосвал Типа Гармошка', ar: 'قلاب نوع أكورديون' },
    image: damperImg,
    shortDesc: { tr: 'Hurda ve hacimli yükler için özel akordiyon tasarım.', en: 'Special accordion design for scrap and bulky loads.', de: 'Spezielles Akkordeon-Design für Schrott und sperrige Ladungen.', fr: 'Conception spéciale en accordéon pour la ferraille et les charges volumineuses.', es: 'Diseño especial de acordeón para chatarra y cargas voluminosas.', ru: 'Специальный дизайн гармошки для лома и объемных грузов.', ar: 'تصميم أكورديون خاص للخردة والأحمال الضخمة.' },
    specs: {
      chassis: { tr: 'Güçlendirilmiş şasi, S355 kalite sac', en: 'Reinforced chassis, S355 quality steel', de: 'Verstärktes Chassis, S355 Qualitätsstahl', fr: 'Châssis renforcé, acier de qualité S355', es: 'Chasis reforzado, acero de calidad S355', ru: 'Усиленное шасси, сталь качества S355', ar: 'هيكل مقوى، صلب عالي الجودة S355' },
      axle: { tr: '3 x 12 Ton kapasiteli', en: '3 x 12 Ton capacity', de: '3 x 12 Tonnen Kapazität', fr: 'Capacité de 3 x 12 Tonnes', es: 'Capacidad de 3 x 12 Toneladas', ru: 'Грузоподъемность 3 x 12 тонн', ar: 'سعة 3 × 12 طن' },
      suspension: { tr: 'Hava süspansiyonu', en: 'Air suspension', de: 'Luftfederung', fr: 'Suspension pneumatique', es: 'Suspensión neumática', ru: 'Пневмоподвеска', ar: 'تعليق هوائي' },
      brake: { tr: 'EBS + RSS fren sistemi', en: 'EBS + RSS brake system', de: 'EBS + RSS Bremssystem', fr: 'Système de freinage EBS + RSS', es: 'Sistema de frenos EBS + RSS', ru: 'Тормозная система EBS + RSS', ar: 'نظام فرامل EBS + RSS' },
      electric: { tr: 'Korunaklı LED aydınlatma', en: 'Protected LED lighting', de: 'Geschützte LED-Beleuchtung', fr: 'Éclairage LED protégé', es: 'Iluminación LED protegida', ru: 'Защищенное светодиодное освещение', ar: 'إضاءة محمية LED' },
      tyre: { tr: '385/65 R 22.5', en: '385/65 R 22.5', de: '385/65 R 22.5', fr: '385/65 R 22.5', es: '385/65 R 22.5', ru: '385/65 R 22.5', ar: '385/65 R 22.5' },
      extras: { tr: 'Yüksek hacim kapasitesi, dayanıklı yan duvarlar', en: 'High volume capacity, durable side walls', de: 'Hohes Volumen, strapazierfähige Seitenwände', fr: 'Grande capacité volumétrique, parois latérales durables', es: 'Alta capacidad de volumen, paredes laterales duraderas', ru: 'Высокая вместимость, прочные боковые стенки', ar: 'سعة حجم عالية ، جدران جانبية متينة' }
    }
  },
  {
    id: '4-dingil-havuz-damper',
    categoryId: 'damper',
    title: { tr: '4 Dingilli Havuz Damper', en: '4 Axle Pool Tipper', de: '4-Achs-Muldenkipper', fr: 'Benne Bassin 4 Essieux', es: 'Volquete de Piscina de 4 Ejes', ru: '4-Осный Самосвал Бассейн', ar: 'قلاب حوض 4 محاور' },
    image: damperImg,
    shortDesc: { tr: 'Ekstra tonaj ve denge için 4 dingilli çözüm.', en: '4-axle solution for extra tonnage and stability.', de: '4-Achs-Lösung für zusätzliche Tonnage und Stabilität.', fr: 'Solution à 4 essieux pour un tonnage et une stabilité supplémentaires.', es: 'Solución de 4 ejes para tonelaje y estabilidad adicionales.', ru: '4-осное решение для дополнительного тоннажа и устойчивости.', ar: 'حل بـ 4 محاور لحمولة إضافية واستقرار.' },
    specs: {
      chassis: { tr: '120x14mm lama ve S355 sac birleşimi şasi', en: '120x14mm flat bar and S355 steel combination chassis', de: '120x14mm Flachstahl und S355 Stahl Kombination Fahrgestell', fr: 'Châssis combiné fer plat 120x14mm et acier S355', es: 'Chasis combinado de barra plana de 120x14 mm y acero S355', ru: 'Шасси из комбинации полосы 120x14 мм и стали S355', ar: 'شاسيه مدمج بقضيب مسطح 120 × 14 مم وفولاذ S355' },
      axle: { tr: '4 x 12 Ton kapasiteli, Özgül marka', en: '4 x 12 Ton capacity, Özgül brand', de: '4 x 12 Tonnen Kapazität, Marke Özgül', fr: 'Capacité de 4 x 12 Tonnes, marque Özgül', es: 'Capacidad de 4 x 12 Toneladas, marca Özgül', ru: 'Грузоподъемность 4 x 12 тонн, марка Özgül', ar: 'سعة 4 × 12 طن ، ماركة أوزغول' },
      suspension: { tr: 'Makaslı tip hava süspansiyonu', en: 'Leaf spring type air suspension', de: 'Blattfeder-Luftfederung', fr: 'Suspension pneumatique à ressorts à lames', es: 'Suspensión neumática tipo ballesta', ru: 'Пневмоподвеска рессорного типа', ar: 'تعليق هوائي بنوابض ورقية' },
      brake: { tr: '2S/2M EBS + RSS fren sistemi', en: '2S/2M EBS + RSS brake system', de: '2S/2M EBS + RSS Bremssystem', fr: 'Système de freinage 2S/2M EBS + RSS', es: 'Sistema de frenos 2S/2M EBS + RSS', ru: 'Тормозная система 2S/2M EBS + RSS', ar: 'نظام فرامل 2S/2M EBS + RSS' },
      electric: { tr: 'SAE standartlarında LED aydınlatma', en: 'SAE standard LED lighting', de: 'SAE-Standard LED-Beleuchtung', fr: 'Éclairage LED norme SAE', es: 'Iluminación LED estándar SAE', ru: 'Светодиодное освещение по стандарту SAE', ar: 'إضاءة LED القياسية SAE' },
      tyre: { tr: '385/65 R 22.5 (8+1 Adet)', en: '385/65 R 22.5 (8+1 Pcs)', de: '385/65 R 22.5 (8+1 Stk)', fr: '385/65 R 22.5 (8+1 Pcs)', es: '385/65 R 22.5 (8+1 Uds)', ru: '385/65 R 22.5 (8+1 Шт)', ar: '385/65 R 22.5 (8+1 قطع)' },
      extras: { tr: 'Otomatik fren cırcırları, Devrilme uyarısı', en: 'Automatic brake adjusters, Rollover warning', de: 'Automatische Bremsnachsteller, Überschlagwarnung', fr: 'Régleurs de freins automatiques, Avertissement de renversement', es: 'Ajustadores de freno automáticos, Advertencia de vuelco', ru: 'Автоматические регуляторы тормозов, Предупреждение об опрокидывании', ar: 'ضابطات الفرامل الأوتوماتيكية، تحذير الانقلاب' }
    }
  },

  // --- B. LOWBED GRUBU ---
  {
    id: '2-dingil-lowbed',
    categoryId: 'lowbed',
    title: { tr: '2 Dingilli Lowbed', en: '2 Axle Lowbed', de: '2-Achs-Tieflader', fr: 'Surbaissé 2 Essieux', es: 'Cama Baja de 2 Ejes', ru: '2-Осный Трал', ar: '2 محور Lowbed' },
    image: lowbedImg,
    shortDesc: { tr: 'İş makineleri için kompakt ve çevik taşıma.', en: 'Compact and agile transport for construction equipment.', de: 'Kompakter und agiler Transport für Baumaschinen.', fr: 'Transport compact et agile pour les engins de chantier.', es: 'Transporte compacto y ágil para maquinaria de construcción.', ru: 'Компактная и маневренная перевозка строительной техники.', ar: 'نقل مدمج ورشيق لمعدات البناء.' },
    specs: {
      chassis: { tr: 'Güçlendirilmiş deve boyunlu şasi', en: 'Reinforced gooseneck chassis', de: 'Verstärktes Schwanenhals-Chassis', fr: 'Châssis en col de cygne renforcé', es: 'Chasis de cuello de cisne reforzado', ru: 'Усиленное шасси с гуськом', ar: 'هيكل معقوف مقوى' },
      axle: { tr: '2 x 9-12 Ton kapasiteli', en: '2 x 9-12 Ton capacity', de: '2 x 9-12 Tonnen Kapazität', fr: 'Capacité de 2 x 9-12 Tonnes', es: 'Capacidad de 2 x 9-12 Toneladas', ru: 'Грузоподъемность 2 x 9-12 тонн', ar: 'سعة 2 × 9-12 طن' },
      suspension: { tr: 'Hava veya hidrolik süspansiyon', en: 'Air or hydraulic suspension', de: 'Luft- oder Hydraulikfederung', fr: 'Suspension pneumatique ou hydraulique', es: 'Suspensión neumática o hidráulica', ru: 'Пневматическая или гидравлическая подвеска', ar: 'تعليق هوائي أو هيدروليكي' },
      brake: { tr: '4S/3M EBS fren sistemi', en: '4S/3M EBS brake system', de: '4S/3M EBS Bremssystem', fr: 'Système de freinage 4S/3M EBS', es: 'Sistema de frenos 4S/3M EBS', ru: 'Тормозная система 4S/3M EBS', ar: 'نظام فرامل 4S/3M EBS' },
      electric: { tr: '2x7 + 15 pimli komple set, Döner lamba', en: '2x7 + 15 pin complete set, Rotating beacon', de: '2x7 + 15 Pin Komplettset, Rundumleuchte', fr: 'Ensemble complet 2x7 + 15 broches, Gyrophare', es: 'Juego completo de 2x7 + 15 pines, Luz giratoria', ru: 'Полный комплект 2x7 + 15 контактов, Вращающийся маяк', ar: 'مجموعة كاملة 2x7 + 15 دبوس، مصباح دوار' },
      tyre: { tr: '245/70 R 17.5', en: '245/70 R 17.5', de: '245/70 R 17.5', fr: '245/70 R 17.5', es: '245/70 R 17.5', ru: '245/70 R 17.5', ar: '245/70 R 17.5' },
      extras: { tr: 'Hidrolik rampa, Yan genişleme kolları', en: 'Hydraulic ramp, Side extension brackets', de: 'Hydraulische Rampe, Seitenverlängerungshalterungen', fr: 'Rampe hydraulique, Supports d\'extension latérale', es: 'Rampa hidráulica, Soportes de extensión lateral', ru: 'Гидравлическая рампа, Боковые удлинители', ar: 'منحدر هيدروليكي، أقواس تمديد جانبية' }
    }
  },
  {
    id: 'tam-dusuk-lowbed',
    categoryId: 'lowbed',
    title: { tr: 'Tam Düşük Lowbed', en: 'Full Lowbed', de: 'Tiefbett-Auflieger', fr: 'Surbaissé Complet', es: 'Cama Baja Completa', ru: 'Полностью Низкорамный Трал', ar: 'Lowbed منخفض بالكامل' },
    image: lowbedImg,
    shortDesc: { tr: 'Yüksek gabarili yükler için minimum platform yüksekliği.', en: 'Minimum platform height for high gauge loads.', de: 'Minimale Plattformhöhe für hohe Ladungen.', fr: 'Hauteur de plate-forme minimale pour les charges hors gabarit.', es: 'Altura mínima de plataforma para cargas de gran gálibo.', ru: 'Минимальная высота платформы для негабаритных грузов.', ar: 'الحد الأدنى لارتفاع المنصة للأحمال العالية.' },
    specs: {
      chassis: { tr: 'Alt ve üst lama ile orta göbek sacı birleşimi', en: 'Lower and upper flat bar and center plate combination', de: 'Kombination aus unterem und oberem Flachstahl und Mittelblech', fr: 'Combinaison fer plat inférieur et supérieur et tôle centrale', es: 'Combinación de barra plana inferior y superior y placa central', ru: 'Комбинация нижней и верхней полосы и центральной пластины', ar: 'مزيج من الشريط المسطح السفلي والعلوي واللوحة المركزية' },
      axle: { tr: '3 x 12 Ton kampanalı', en: '3 x 12 Ton with drum brake', de: '3 x 12 Tonnen mit Trommelbremse', fr: '3 x 12 Tonnes avec frein à tambour', es: '3 x 12 Toneladas con freno de tambor', ru: '3 x 12 тонн с барабанным тормозом', ar: '3 × 12 طن بفرامل أسطوانية' },
      suspension: { tr: 'Hava süspansiyonu', en: 'Air suspension', de: 'Luftfederung', fr: 'Suspension pneumatique', es: 'Suspensión neumática', ru: 'Пневмоподвеска', ar: 'تعليق هوائي' },
      brake: { tr: '2S/2M EBS fren sistemi', en: '2S/2M EBS brake system', de: '2S/2M EBS Bremssystem', fr: 'Système de freinage 2S/2M EBS', es: 'Sistema de frenos 2S/2M EBS', ru: 'Тормозная система 2S/2M EBS', ar: 'نظام فرامل 2S/2M EBS' },
      electric: { tr: 'LED aydınlatma ve tepe lambası', en: 'LED lighting and beacon', de: 'LED-Beleuchtung und Rundumleuchte', fr: 'Éclairage LED et gyrophare', es: 'Iluminación LED y luz giratoria', ru: 'Светодиодное освещение и проблесковый маячок', ar: 'إضاءة LED ومصباح دوار' },
      tyre: { tr: '245/70 R 17.5 veya 235/75 R 17.5', en: '245/70 R 17.5 or 235/75 R 17.5', de: '245/70 R 17.5 oder 235/75 R 17.5', fr: '245/70 R 17.5 ou 235/75 R 17.5', es: '245/70 R 17.5 o 235/75 R 17.5', ru: '245/70 R 17.5 или 235/75 R 17.5', ar: '245/70 R 17.5 أو 235/75 R 17.5' },
      extras: { tr: 'Ayrılabilir deve boynu, Havuzlu platform', en: 'Detachable gooseneck, Pool platform', de: 'Abnehmbarer Schwanenhals, Poolplattform', fr: 'Col de cygne détachable, Plate-forme à bassin', es: 'Cuello de cisne desmontable, Plataforma de piscina', ru: 'Съемный гусек, Платформа-бассейн', ar: 'عنق معقوف قابل للفصل ، منصة حوض' }
    }
  },
  {
    id: '3-dingil-lowbed',
    categoryId: 'lowbed',
    title: { tr: '3 Dingilli Lowbed', en: '3 Axle Lowbed', de: '3-Achs-Tieflader', fr: 'Surbaissé 3 Essieux', es: 'Cama Baja de 3 Ejes', ru: '3-Осный Трал', ar: '3 محاور Lowbed' },
    image: lowbedImg,
    shortDesc: { tr: 'Standart ağır yük ve iş makinesi taşımacılığı.', en: 'Standard heavy load and construction equipment transport.', de: 'Standard Schwerlast- und Baumaschinentransport.', fr: 'Transport standard de charges lourdes et d\'engins de chantier.', es: 'Transporte estándar de carga pesada y maquinaria de construcción.', ru: 'Стандартная перевозка тяжеловесных грузов и строительной техники.', ar: 'النقل القياسي للأحمال الثقيلة ومعدات البناء.' },
    specs: {
      chassis: { tr: 'Güçlendirilmiş "I" kesitli şasi, Ahşap/Sac taban', en: 'Reinforced "I" beam chassis, Wood/Steel floor', de: 'Verstärktes "I"-Träger-Chassis, Holz-/Stahlboden', fr: 'Châssis en "I" renforcé, Plancher Bois/Acier', es: 'Chasis de viga en "I" reforzado, Piso de madera/acero', ru: 'Усиленное шасси "I" сечения, Деревянный/Стальной пол', ar: 'هيكل شعاع "I" مقوى، أرضية خشبية / فولاذية' },
      axle: { tr: '3 x 12 Ton kapasiteli, ön dingil kaldırma', en: '3 x 12 Ton capacity, front axle lifting', de: '3 x 12 Tonnen Kapazität, Vorderachslift', fr: 'Capacité de 3 x 12 Tonnes, levage essieu avant', es: 'Capacidad de 3 x 12 Toneladas, elevación de eje delantero', ru: 'Грузоподъемность 3 x 12 тонн, подъем передней оси', ar: 'سعة 3 × 12 طن، رفع المحور الأمامي' },
      suspension: { tr: 'Hava süspansiyonu', en: 'Air suspension', de: 'Luftfederung', fr: 'Suspension pneumatique', es: 'Suspensión neumática', ru: 'Пневмоподвеска', ar: 'تعليق هوائي' },
      brake: { tr: 'EBS fren sistemi', en: 'EBS brake system', de: 'EBS Bremssystem', fr: 'Système de freinage EBS', es: 'Sistema de frenos EBS', ru: 'Тормозная система EBS', ar: 'نظام فرامل EBS' },
      electric: { tr: 'SAE standartlarında tam set', en: 'Full set at SAE standards', de: 'Komplettset nach SAE-Standards', fr: 'Ensemble complet aux normes SAE', es: 'Juego completo según estándares SAE', ru: 'Полный комплект по стандартам SAE', ar: 'مجموعة كاملة بمعايير SAE' },
      tyre: { tr: '245/70 R 17.5', en: '245/70 R 17.5', de: '245/70 R 17.5', fr: '245/70 R 17.5', es: '245/70 R 17.5', ru: '245/70 R 17.5', ar: '245/70 R 17.5' },
      extras: { tr: 'Hidrolik arka rampalar, Genişleme kolları', en: 'Hydraulic rear ramps, Extension brackets', de: 'Hydraulische Heckrampen, Verlängerungshalterungen', fr: 'Rampes arrière hydrauliques, Supports d\'extension', es: 'Rampas traseras hidráulicas, Soportes de extensión', ru: 'Гидравлические задние аппарели, Удлинительные кронштейны', ar: 'منحدرات خلفية هيدروليكية، أقواس تمديد' }
    }
  },
  {
    id: '4-dingil-lowbed',
    categoryId: 'lowbed',
    title: { tr: '4 Dingilli Lowbed', en: '4 Axle Lowbed', de: '4-Achs-Tieflader', fr: 'Surbaissé 4 Essieux', es: 'Cama Baja de 4 Ejes', ru: '4-Осный Трал', ar: '4 محاور Lowbed' },
    image: lowbedImg,
    shortDesc: { tr: 'Ağır tonajlı yükler için 4 dingilli güç.', en: '4-axle power for heavy tonnage loads.', de: '4-Achs-Power für schwere Tonnagen.', fr: 'Puissance à 4 essieux pour charges de fort tonnage.', es: 'Potencia de 4 ejes para cargas de gran tonelaje.', ru: '4-осная мощь для большегрузных грузов.', ar: 'قوة 4 محاور للحمولات ذات الحمولة الثقيلة.' },
    specs: {
      chassis: { tr: 'Yüksek mukavemetli çelik şasi', en: 'High strength steel chassis', de: 'Hochfestes Stahlchassis', fr: 'Châssis en acier à haute résistance', es: 'Chasis de acero de alta resistencia', ru: 'Высокопрочное стальное шасси', ar: 'شاسيه من الصلب عالي القوة' },
      axle: { tr: '4 x 12 Ton kapasiteli', en: '4 x 12 Ton capacity', de: '4 x 12 Tonnen Kapazität', fr: 'Capacité de 4 x 12 Tonnes', es: 'Capacidad de 4 x 12 Toneladas', ru: 'Грузоподъемность 4 x 12 тонн', ar: 'سعة 4 × 12 طن' },
      suspension: { tr: 'Hava süspansiyonu', en: 'Air suspension', de: 'Luftfederung', fr: 'Suspension pneumatique', es: 'Suspensión neumática', ru: 'Пневмоподвеска', ar: 'تعليق هوائي' },
      brake: { tr: '4S/3M EBS fren sistemi', en: '4S/3M EBS brake system', de: '4S/3M EBS Bremssystem', fr: 'Système de freinage 4S/3M EBS', es: 'Sistema de frenos 4S/3M EBS', ru: 'Тормозная система 4S/3M EBS', ar: 'نظام فرامل 4S/3M EBS' },
      electric: { tr: 'LED yan ve arka aydınlatma', en: 'LED side and rear lighting', de: 'LED Seiten- und Heckbeleuchtung', fr: 'Éclairage latéral et arrière LED', es: 'Iluminación lateral y trasera LED', ru: 'Светодиодное боковое и заднее освещение', ar: 'إضاءة جانبية وخلفية LED' },
      tyre: { tr: '245/70 R 17.5', en: '245/70 R 17.5', de: '245/70 R 17.5', fr: '245/70 R 17.5', es: '245/70 R 17.5', ru: '245/70 R 17.5', ar: '245/70 R 17.5' },
      extras: { tr: 'Döner dingil opsiyonu, Hidrolik rampalar', en: 'Steering axle option, Hydraulic ramps', de: 'Lenkachsenoption, Hydraulische Rampen', fr: 'Option essieu suiveur, Rampes hydrauliques', es: 'Opción de eje direccional, Rampas hidráulicas', ru: 'Опция поворотной оси, Гидравлические аппарели', ar: 'خيار المحور الدوار، منحدرات هيدروليكية' }
    }
  },

  // --- C. KONTEYNER TAŞIYICI ---
  {
    id: 'high-cube-konteyner',
    categoryId: 'konteyner',
    title: { tr: 'High Cube Taşıyıcı', en: 'High Cube Carrier', de: 'High Cube Träger', fr: 'Porte-Conteneur High Cube', es: 'Portador High Cube', ru: 'Контейнеровоз High Cube', ar: 'حاملة حاويات High Cube' },
    image: containerImg,
    shortDesc: { tr: 'Hacimli konteyner taşımacılığı için optimize edilmiş şasi.', en: 'Optimized chassis for bulky container transport.', de: 'Optimiertes Chassis für den Transport voluminöser Container.', fr: 'Châssis optimisé pour le transport de conteneurs volumineux.', es: 'Chasis optimizado para transporte de contenedores voluminosos.', ru: 'Оптимизированное шасси для перевозки объемных контейнеров.', ar: 'شاسيه محسن لنقل الحاويات الضخمة.' },
    specs: {
      chassis: { tr: 'Deve boyunlu, yüksek mukavemetli şasi', en: 'Gooseneck, high strength chassis', de: 'Schwanenhals, hochfestes Chassis', fr: 'Col de cygne, châssis à haute résistance', es: 'Cuello de cisne, chasis de alta resistencia', ru: 'Гусек, высокопрочное шасси', ar: 'عنق معقوف، هيكل عالي القوة' },
      axle: { tr: '3 x 9 Ton disk frenli, ön kaldırmalı', en: '3 x 9 Ton disc brake, front lifting', de: '3 x 9 Tonnen Scheibenbremse, Frontlift', fr: 'Frein à disque 3 x 9 Tonnes, levage avant', es: 'Freno de disco de 3 x 9 Toneladas, elevación frontal', ru: '3 x 9 тонн дисковые тормоза, передний подъем', ar: 'فرامل قرصية 3 × 9 طن، رفع أمامي' },
      suspension: { tr: 'Körük ve amortisör destekli hava süspansiyonu', en: 'Bellows and shock absorber supported air suspension', de: 'Luftfederung mit Bälgen und Stoßdämpfern', fr: 'Suspension pneumatique supportée par des soufflets et des amortisseurs', es: 'Suspensión neumática soportada por fuelles y amortiguadores', ru: 'Пневмоподвеска на подушках с амортизаторами', ar: 'تعليق هوائي مدعوم بمنفاخ وممتص صدمات' },
      brake: { tr: '2S/2M EBS + RSS fren sistemi', en: '2S/2M EBS + RSS brake system', de: '2S/2M EBS + RSS Bremssystem', fr: 'Système de freinage 2S/2M EBS + RSS', es: 'Sistema de frenos 2S/2M EBS + RSS', ru: 'Тормозная система 2S/2M EBS + RSS', ar: 'نظام فرامل 2S/2M EBS + RSS' },
      electric: { tr: 'LED stop ve yan aydınlatmalar', en: 'LED stop and side lighting', de: 'LED-Brems- und Seitenbeleuchtung', fr: 'Feux stop et éclairages latéraux LED', es: 'Luces de freno y laterales LED', ru: 'Светодиодные стоп-сигналы и боковое освещение', ar: 'أضواء توقف وجانبية LED' },
      tyre: { tr: '385/55 R 22.5 (6+1 Adet)', en: '385/55 R 22.5 (6+1 Pcs)', de: '385/55 R 22.5 (6+1 Stk)', fr: '385/55 R 22.5 (6+1 Pcs)', es: '385/55 R 22.5 (6+1 Uds)', ru: '385/55 R 22.5 (6+1 Шт)', ar: '385/55 R 22.5 (6+1 قطع)' },
      extras: { tr: 'Konteyner kilitleri (Twist lock), Plastik çamurluklar', en: 'Container locks (Twist lock), Plastic mudguards', de: 'Containerverriegelungen (Twist Lock), Kunststoffkotflügel', fr: 'Verrous de conteneur (Twist lock), Garde-boue en plastique', es: 'Cierres de contenedor (Twist lock), Guardabarros de plástico', ru: 'Замки для контейнеров (Твистлок), Пластиковые брызговики', ar: 'أقفال الحاويات (تويست لوك)، حواجز طين بلاستيكية' }
    }
  },

  // --- D. PLATFORM RÖMORK ---
  {
    id: '3-dingil-platform',
    categoryId: 'platform',
    title: { tr: '3 Dingilli Platform', en: '3 Axle Platform', de: '3-Achs-Plattform', fr: 'Plate-forme 3 Essieux', es: 'Plataforma de 3 Ejes', ru: '3-Осная Платформа', ar: 'منصة بـ 3 محاور' },
    image: platformImg,
    shortDesc: { tr: 'Genel kargo, paletli yük ve açık taşımacılık.', en: 'General cargo, palletized load and open transport.', de: 'Stückgut, palettierte Ladung und offener Transport.', fr: 'Cargaison générale, chargement palettisé et transport ouvert.', es: 'Carga general, carga paletizada y transporte abierto.', ru: 'Генеральные грузы, паллетированные грузы и открытые перевозки.', ar: 'شحن عام، حمولة نقالة ونقل مفتوح.' },
    specs: {
      chassis: { tr: 'Platform tipi, yanları kapaklı/kapaksız opsiyonu', en: 'Platform type, option with/without side doors', de: 'Plattformtyp, Option mit/ohne Seitenklappen', fr: 'Type plate-forme, option avec/sans portes latérales', es: 'Tipo plataforma, opción con/sin puertas laterales', ru: 'Тип платформа, опция с/без боковых дверей', ar: 'نوع منصة، خيار بأبواب جانبية أو بدون' },
      axle: { tr: '3 x 12-16 Ton kapasiteli, ön kaldırmalı', en: '3 x 12-16 Ton capacity, front lifting', de: '3 x 12-16 Tonnen Kapazität, Frontlift', fr: 'Capacité de 3 x 12-16 Tonnes, levage avant', es: 'Capacidad de 3 x 12-16 Toneladas, elevación frontal', ru: 'Грузоподъемность 3 x 12-16 тонн, передний подъем', ar: 'سعة 3 × 12-16 طن، رفع أمامي' },
      suspension: { tr: 'Mekanik veya hava süspansiyonu', en: 'Mechanical or air suspension', de: 'Mechanische oder Luftfederung', fr: 'Suspension mécanique ou pneumatique', es: 'Suspensión mecánica o neumática', ru: 'Механическая или пневматическая подвеска', ar: 'تعليق ميكانيكي أو هوائي' },
      brake: { tr: 'EBS + RSS fren sistemi', en: 'EBS + RSS brake system', de: 'EBS + RSS Bremssystem', fr: 'Système de freinage EBS + RSS', es: 'Sistema de frenos EBS + RSS', ru: 'Тормозная система EBS + RSS', ar: 'نظام فرامل EBS + RSS' },
      electric: { tr: 'LED aydınlatma seti', en: 'LED lighting set', de: 'LED-Beleuchtungsset', fr: 'Ensemble d\'éclairage LED', es: 'Juego de iluminación LED', ru: 'Комплект светодиодного освещения', ar: 'مجموعة إضاءة LED' },
      tyre: { tr: '385/65 R 22.5', en: '385/65 R 22.5', de: '385/65 R 22.5', fr: '385/65 R 22.5', es: '385/65 R 22.5', ru: '385/65 R 22.5', ar: '385/65 R 22.5' },
      extras: { tr: 'Yan kapaklar, Bağlama halkaları, Malzeme dolabı', en: 'Side doors, Lashing rings, Tool box', de: 'Seitenklappen, Zurrringe, Werkzeugkasten', fr: 'Portes latérales, Anneaux d\'arrimage, Boîte à outils', es: 'Puertas laterales, Anillos de amarre, Caja de herramientas', ru: 'Боковые двери, Крепежные кольца, Ящик для инструментов', ar: 'أبواب جانبية، حلقات ربط، صندوق أدوات' }
    }
  }
];