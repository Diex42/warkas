import { ArrowRight, type LucideIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface CommonCTAProps {
  title: string;
  description: string;
  image?: string;
  secondBtnText: string;
  secondBtnLink: string;
  SecondBtnIcon?: LucideIcon;
}

function CommonCTA({ 
  title, 
  description, 
  secondBtnText, 
  secondBtnLink, 
  SecondBtnIcon = ArrowRight 
}: CommonCTAProps) {
  const { t } = useLanguage();
  
  return (
    <section className="w-full py-24 bg-main-yellow text-main-black relative overflow-hidden border-t-4 border-black">
      
      {/* Dekoratif Arka Plan */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" 
           style={{ 
             backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 10px)', 
             backgroundSize: '20px 20px' 
           }}>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-around gap-12">
          
          {/* SOL TARAF: METİN ALANI */}
          <div className="max-w-3xl text-center lg:text-left flex-1">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-black leading-tight text-black mb-6 uppercase">
              <span className="block">{title}</span>
            </h2>
            <p className="text-lg md:text-xl font-text font-medium text-black/80 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              {description}
            </p>
          </div>

          {/* SAĞ TARAF: BUTON GRUBU */}
          <div className="flex flex-col gap-5 w-full sm:w-96 shrink-0">
            
            {/* 1. BUTON (SABİT): TEKLİF AL */}
            <Link 
              to="/contact" 
              className="group w-full h-20 bg-black text-white rounded-xl flex items-center justify-center gap-8 px-6 shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex flex-col items-start">
                <span className="text-[10px] text-gray-400 font-text uppercase tracking-widest">{t.homeCta.btn1sub}</span>
                <span className="font-heading font-bold text-xl tracking-wider uppercase">{t.homeCta.btn2main}</span>
              </div>
              <div className="bg-white/20 p-2.5 rounded-full group-hover:bg-main-yellow group-hover:text-black transition-all duration-300 group-hover:translate-x-6">
                <ArrowRight size={24}/>
              </div>
            </Link>

            {/* 2. BUTON (DEĞİŞKEN) */}
            <Link 
              to={secondBtnLink} 
              className="group w-full h-20 border-2 border-black text-black rounded-xl flex items-center justify-center gap-8 px-6 hover:bg-black hover:text-white transition-all duration-300"
            >
              <span className="font-heading font-bold text-lg tracking-wider uppercase">{secondBtnText}</span>
              <SecondBtnIcon size={24} className="group-hover:scale-110 transition-transform" />
            </Link>

          </div>

        </div>
      </div>
    </section>
  );
}

export default CommonCTA;