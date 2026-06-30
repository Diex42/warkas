import { Globe, Users, TrendingUp, Award, CheckCircle2, type LucideIcon} from 'lucide-react';
import CountUp from 'react-countup';
import { useLanguage } from '../../context/LanguageContext';

interface StatItem {
  id: number;
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
}

function HomeStats() {
  const { t } = useLanguage();
  
  const statsData: StatItem[] = [
    { 
      id: 1, 
      icon: Globe, 
      value: 25, 
      suffix: "+", 
      label: t.homeStats.stats1 
    },
    { 
      id: 2, 
      icon: Award, 
      value: 15, 
      suffix: "", 
      label: t.homeStats.stats2 
    },
    { 
      id: 3, 
      icon: Users, 
      value: 1200, 
      suffix: "+", 
      label: t.homeStats.stats3 
    },
    { 
      id: 4, 
      icon: TrendingUp, 
      value: 5000, 
      suffix: " m²", 
      label: t.homeStats.stats4 
    },
  ];

  const marqueeItems = [
    t.homeStats.marque1, "•", t.homeStats.marque2, "•",
    t.homeStats.marque3, "•", t.homeStats.marque4, "•",
    t.homeStats.marque5, "•"
  ];

  return (
    <section className="relative w-full bg-black text-white py-0 flex flex-col z-20">
      
      {/*kayan şerit*/}
      <div className="w-full bg-main-yellow overflow-hidden py-4 border-y border-yellow-600/50 shadow-[0_0_20px_rgba(255,193,7,0.3)] relative z-30">
        <div className="flex whitespace-nowrap animate-marquee">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-8 mx-4 items-center">
              {marqueeItems.map((item, index) => (
                <span key={index} className="text-black font-heading font-black text-sm md:text-lg tracking-wider flex items-center gap-4">
                  {item === "•" ? <CheckCircle2 size={18} className="text-black/50" /> : item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/*İstatistik*/}
      <div className="relative py-24 container mx-auto px-6">
        
        {/* Arka Plan Efekti */}
        <div className="absolute inset-0 opacity-20 pointer-events-none">
           <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0 100 L100 0 L100 100 Z" fill="url(#grad1)" />
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#333" />
                  <stop offset="100%" stopColor="#000" />
                </linearGradient>
              </defs>
           </svg>
           <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        </div>

        {/* GRID ALANI */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
          {statsData.map((stat) => (
            <div 
              key={stat.id} 
              className="flex flex-col items-center text-center group"
            >
              {/* İKON */}
              <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 group-hover:bg-main-yellow group-hover:text-black transition-all duration-500 shadow-[0_0_15px_rgba(255,255,255,0.1)] group-hover:shadow-[0_0_25px_rgba(255,193,7,0.6)]">
                <stat.icon size={32} />
              </div>

              {/* SAYI */}
              <h3 className="text-5xl font-heading font-bold text-white mb-2 group-hover:text-main-yellow transition-colors tabular-nums flex items-center justify-center gap-1">
                <CountUp 
                  start={0}
                  end={stat.value}
                  duration={2.5}     
                  separator="."      
                  enableScrollSpy={true} 
                  scrollSpyOnce={true}  
                />
                <span>{stat.suffix}</span>
              </h3>

              {/* ETİKET */}
              <p className="text-gray-400 font-text tracking-widest text-sm uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HomeStats;