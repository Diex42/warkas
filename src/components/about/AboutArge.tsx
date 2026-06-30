import { Cpu, Zap, Anchor, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

function AboutArge() {
  const { t } = useLanguage();
  
  const features = [
    {
      id: 1,
      position: "top-left",
      icon: Anchor, 
      title: t.aboutArge.f1Title,
      desc: t.aboutArge.f1Desc, 
    },
    {
      id: 2,
      position: "top-right",
      icon: Cpu, 
      title: t.aboutArge.f2Title,
      desc: t.aboutArge.f2Desc,      
    },
    {
      id: 3,
      position: "bottom-left",
      icon: Zap, 
      title: t.aboutArge.f3Title,
      desc: t.aboutArge.f3Desc,   
    },
    {
      id: 4,
      position: "bottom-right",
      icon: ShieldCheck, 
      title: t.aboutArge.f4Title,
      desc: t.aboutArge.f4Desc,    
    }
  ];

  return (
    <section className="py-12 bg-[#050505] text-white relative overflow-hidden">
      
      {/* Arka Plan*/}
      <div className="absolute inset-0 pointer-events-none opacity-20" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #333 1px, transparent 1px)', 
             backgroundSize: '30px 30px' 
           }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Başlık Alanı */}
        <div className="text-center mb-16 md:mb-32">
           <span className="text-main-yellow font-heading text-xs tracking-[0.4em] uppercase">{t.aboutArge.badge}</span>
           <h2 className="text-4xl md:text-5xl font-heading mt-4">{t.aboutArge.title}</h2>
        </div>

        {/* --- HUB TASARIMI (Masaüstü: Radyal / Mobil: Liste) --- */}
        <div className="relative flex flex-col items-center justify-center min-h-[500px]">

          {/* MERKEZİ ÇEKİRDEK (CORE) */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-white/10 items-center justify-center z-20 bg-[#050505]">
             {/* Dönen Dış Çemberler */}
             <div className="absolute inset-0 rounded-full border border-dashed border-white/20 animate-spin-slow"></div>
             <div className="absolute inset-4 rounded-full border border-white/5 animate-pulse"></div>
             
             {/* İçerik */}
             <div className="text-center">
                <div className="text-5xl font-heading font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-600">{t.aboutArge.center}</div>
                <div className="text-xs text-main-yellow tracking-widest mt-2 uppercase">{t.aboutArge.centerSub}</div>
             </div>

             {/* Glow Efekti */}
             <div className="absolute inset-0 bg-main-yellow/5 blur-3xl rounded-full -z-10"></div>
          </div>

          {/* ÖZELLİK KARTLARI (ETRAFA DAĞILIM) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8 lg:gap-x-96 lg:gap-y-32 w-full max-w-6xl">
            
            {features.map((item) => (
              <div 
                key={item.id} 
                className={`
                   relative group p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm 
                   hover:border-main-yellow/50 transition-all duration-500
                   ${/* Masaüstünde pozisyona göre hizalama */ ''}
                   ${item.position.includes('left') ? 'lg:text-right lg:items-end' : 'lg:text-left lg:items-start'}
                   flex flex-col
                `}
              >
                {/* Bağlantı Çizgileri (Sadece Masaüstü - LG) */}
                <div className={`hidden lg:block absolute w-24 h-[1px] bg-white/20 top-1/2 
                    ${item.position.includes('left') ? '-right-24 bg-gradient-to-r from-white/20 to-transparent' : '-left-24 bg-gradient-to-l from-white/20 to-transparent'}
                    group-hover:bg-main-yellow transition-colors duration-500
                `}></div>

                {/* İkon */}
                <div className={`mb-4 inline-flex p-3 rounded-lg bg-black border border-white/10 text-main-yellow shadow-lg shadow-yellow-500/10 group-hover:scale-110 transition-transform duration-300
                   ${item.position.includes('left') ? 'lg:ml-auto' : 'lg:mr-auto'}
                `}>
                  <item.icon size={24} />
                </div>

                {/* İçerik */}
                <h3 className="text-xl font-heading text-white mb-2 group-hover:text-main-yellow transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>

              </div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutArge;