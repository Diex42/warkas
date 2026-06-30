import { Cpu, ShieldCheck, Leaf, ArrowRight, Zap, Combine } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

function HomeCorporate () {
  const { t } = useLanguage();

  const features = [
    {
      id: 1,
      icon: ShieldCheck,
      title: t.homeCorporate.f1Title,
      desc: t.homeCorporate.f1Desc 
    },
    {
      id: 2,
      icon: Cpu,
      title: t.homeCorporate.f2Title,
      desc: t.homeCorporate.f2Desc 
    },
    {
      id: 3,
      icon: Leaf,
      title: t.homeCorporate.f3Title,
      desc: t.homeCorporate.f3Desc 
    },
    {
      id: 4,
      icon: Combine,
      title: t.homeCorporate.f4Title,
      desc: t.homeCorporate.f4Desc 
    }
  ];

  return (
    <section className="relative w-full py-24 bg-[#111] overflow-hidden">
      
      {/* ARKA PLAN EFEKTLERİ */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-main-yellow/5 to-transparent pointer-events-none"></div>
      {/* Grid Desen */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">

          {/* SOL TARAFI*/}
          <div className="w-full lg:w-1/2">
            
            {/* Üst Başlık */}
            <div className="flex items-center gap-2 mb-4">
              <span className="w-12 h-[2px] bg-main-yellow"></span>
              <span className="text-main-yellow font-heading text-sm tracking-widest uppercase">
                {t.homeCorporate.badge}
              </span>
            </div>

            {/* Ana Başlık */}
            <h2 className="text-4xl md:text-5xl font-heading text-white mb-6 leading-tight">
              {t.homeCorporate.title1} <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">{t.homeCorporate.title2}</span> {t.homeCorporate.title3}
            </h2>

            {/* Açıklama Metni*/}
            <p className="text-gray-300 font-text text-lg mb-8 leading-relaxed">
              {t.homeCorporate.desc}
            </p>

            {/* Özellik Grid'i */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {features.map((item) => (
                <div key={item.id} className="flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-main-yellow/50 transition-colors group">
                  <div className="mt-1">
                    <div className="w-10 h-10 rounded-lg bg-main-yellow/10 text-main-yellow flex items-center justify-center group-hover:bg-main-yellow group-hover:text-black transition-all">
                      <item.icon size={20} />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-white font-heading text-sm mb-1">{item.title}</h4>
                    <p className="text-gray-300 text-xs font-text leading-snug">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Buton */}
            <button className="group flex items-center gap-3 px-8 py-4 bg-transparent border border-main-yellow text-main-yellow font-heading rounded hover:bg-main-yellow hover:text-black transition-all duration-300">
              <Link to={'/about'} className='flex flex-row gap-3 items-center'>
                {t.homeCorporate.btn}
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </button>
          </div>

          {/* SAĞ TARAF: GÖRSEL KOMPOZİSYON */}
          <div className="w-full lg:w-1/2 relative">
            
            {/* Ana Görsel Çerçevesi */}
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl shadow-main-yellow/10">
              {/* Buraya 'argeBg' veya temsili bir mühendislik/kaynak resmi gelecek */}
              {/* Placeholder kullanıyorum, kendi resminle değiştir */}
              <div className="aspect-[4/3] bg-gray-800 relative group">
                 <img 
                    src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                    alt="Warkas Ar-Ge" 
                    className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-all duration-700 scale-105 group-hover:scale-100"
                 />
                 {/* Resim Üzeri Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              </div>

              {/* Yüzen Kart (Floating Card) */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md border border-white/10 p-6 rounded-xl transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                  <div className="flex items-center gap-4">
                   <div className="p-3 bg-main-yellow rounded-full text-black">
                      <Zap size={24} fill="black" />
                   </div>
                   <div>
                      <h5 className="text-white font-heading text-md md:text-lg">{t.homeCorporate.cardTitle}</h5>
                      <p className="text-gray-400 text-xs md:text-sm font-text">{t.homeCorporate.cardDesc}</p>
                   </div>
                </div>
              </div>
            </div>

            {/* Dekoratif Arka Plan Çizgileri */}
            <div className="absolute -top-10 -right-10 w-40 h-40 border-[20px] border-white/5 rounded-full -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 border-[2px] border-main-yellow/20 rounded-full -z-10 border-dashed animate-spin-slow"></div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default HomeCorporate;