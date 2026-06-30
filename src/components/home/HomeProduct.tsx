import { ArrowRight, ChevronRight, Truck, Anchor, Layers, Box, Settings, type LucideIcon } from 'lucide-react';
import damper from '../../assets/trailer_damper_logolu.png'
import lowbed from '../../assets/trailer_lowbed_logolu.png'
import konteyner from '../../assets/trailer_konteyner.png'
import platform from '../../assets/trailer_platformrömork.png'
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

interface ProductParams {
  id: number;
  filterId: string; // Ürünler sayfasındaki ID'lerle eşleşmesi için
  title: string;
  subtitle: string;
  desc: string;
  image: string;
  features: string[];
  icon: LucideIcon;
}

function HomeProduct() {
  const { t } = useLanguage();

  const categories: ProductParams[] = [
    {
      id: 1,
      filterId: 'damper', // ProductShowcase'deki ID ile aynı
      title: t.homeProduct.damperTitle,
      subtitle: t.homeProduct.damperSubtitle,
      desc: t.homeProduct.damperDesc,
      image: damper,
      features: [t.homeProduct.features.havuz, t.homeProduct.features.akordiyon, t.homeProduct.features.hafif],
      icon: Truck
    },
    {
      id: 2,
      filterId: 'lowbed', // ProductShowcase'deki ID ile aynı
      title: t.homeProduct.lowbedTitle,
      subtitle: t.homeProduct.lowbedSubtitle,
      desc: t.homeProduct.lowbedDesc,
      image: lowbed,
      features: [t.homeProduct.features.dingil28, t.homeProduct.features.uzayabilir, t.homeProduct.features.tamDusuk],
      icon: Settings
    },
    {
      id: 3,
      filterId: 'container', // ProductShowcase'deki ID ile aynı
      title: t.homeProduct.containerTitle,
      subtitle: t.homeProduct.containerSubtitle,
      desc: t.homeProduct.containerDesc,
      image: konteyner,
      features: [t.homeProduct.features.highCube, t.homeProduct.features.kilcik, t.homeProduct.features.isoTank],
      icon: Anchor
    },
    {
      id: 4,
      filterId: 'platform', // ProductShowcase'deki ID ile aynı
      title: t.homeProduct.platformTitle,
      subtitle: t.homeProduct.platformSubtitle,
      desc: t.homeProduct.platformDesc,
      image: platform,
      features: [t.homeProduct.features.dingil36, t.homeProduct.features.havuzluDuz, t.homeProduct.features.tenteli],
      icon: Layers
    }
  ];

  return (
    <section className="relative w-full py-24 bg-gray-50 text-main-black">

      {/* DEKORATİF ARKA PLAN DESENİ */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
      </div>

      {/* BAŞLIK ALANI */}
      <div className="container mx-auto px-6 mb-16 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm mb-4">
          <Box size={16} className="text-main-yellow" />
          <span className="text-xs font-text font-black tracking-widest text-gray-500 uppercase">
            {t.homeProduct.badge}
          </span>
        </div>
        <h2 className="text-4xl md:text-5xl font-heading  text-gray-900 mb-4">
          {t.homeProduct.title1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-main-yellow to-yellow-600">{t.homeProduct.title2}</span>
        </h2>
        <p className="max-w-2xl mx-auto text-gray-500 font-text text-lg">
          {t.homeProduct.desc}
        </p>
      </div>

      {/* GRID YAPISI */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {categories.map((item) => (
            // DÜZELTME: div yerine Link kullanıldı
            <Link
              to={`/product?category=${item.filterId}`}
              key={item.id}
              className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_40px_rgba(253,185,42,0.15)] transition-all duration-500 border border-gray-100 flex flex-col h-full cursor-pointer"
            >

              {/* Resim Alanı */}
              <div className="h-70 overflow-hidden relative bg-gray-200">
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 z-10 transition-colors duration-500"></div>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-bottom transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Kategori İkonu */}
                <div className="absolute bottom-4 left-4 z-20 bg-white p-2 rounded-lg shadow-md text-main-yellow">
                  <item.icon size={24} />
                </div>
              </div>

              {/* İçerik Alanı */}
              <div className="p-6 flex flex-col flex-grow relative">
                {/* Üst Çizgi Animasyonu */}
                <div className="absolute top-0 left-0 w-0 h-1 bg-main-yellow group-hover:w-full transition-all duration-500 ease-in-out"></div>

                <span className="text-xs font-text font-bold text-yellow-600 uppercase tracking-wider mb-2">{item.subtitle}</span>
                <h3 className="text-2xl font-heading mb-3 text-gray-900 group-hover:text-main-yellow transition-colors">
                  {item.title}
                </h3>

                <p className="text-gray-500 font-text text-sm mb-6 leading-relaxed line-clamp-3">
                  {item.desc}
                </p>

                {/* Alt Özellikler (Tagler) */}
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {item.features.map((feature, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-600 text-[10px] font-text font-bold px-2 py-1 rounded border border-gray-200 uppercase">
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Buton */}
                <div className="w-full flex items-center justify-between text-sm font-text font-bold uppercase tracking-wider text-gray-800 bg-gray-50 group-hover:bg-main-yellow group-hover:text-black py-3 px-4 rounded transition-all duration-300 group/btn">
                  {t.common.examine}
                  <ArrowRight size={16} className="transform group-hover/btn:translate-x-1 transition-transform" />
                </div>
              </div>

            </Link>
          ))}

        </div>

        {/* Tüm Ürünler Linki */}
        <div className="mt-16 text-center">
          <Link to={'/product'} className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded font-heading  hover:bg-main-yellow hover:text-black transition-all duration-300 shadow-xl group ">
            {t.homeProduct.seeAll}
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

      </div>
    </section>
  );
};

export default HomeProduct;