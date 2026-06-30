import { MapPin, Navigation, ExternalLink } from 'lucide-react';
import logo from '../../assets/warkas_trailer_logo-beyaz.png'
import { useLanguage } from '../../context/LanguageContext';

function ContactMap(){
  const { t } = useLanguage();
  
  // Verdiğin IFRAME linki
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d6289.7439470174495!2d32.634867!3d37.980117!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d091c5560d4819%3A0x4319bfae282275e2!2sWarkas%20Trailer!5e0!3m2!1str!2str!4v1765189941166!5m2!1str!2str";

  return (
    <div className="relative w-full h-[500px] md:h-[600px] bg-[#050505] overflow-hidden border-t border-white/10 group">
      
      {/* 1. HARİTA */}
      <iframe 
        src={mapSrc}
        width="100%" 
        height="100%" 
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
       
        className="w-full h-full filter grayscale invert-[0.93] contrast-[1.2] opacity-100 hover:opacity-100 transition-opacity duration-700"
      ></iframe>

      {/* 2. ATMOSFERİK KATMANLAR */}
      {/* Hafif sarı ton (Marka rengi) */}
      <div className="absolute inset-0 bg-main-yellow/5 pointer-events-none mix-blend-overlay"></div>
      
      {/* Vinyet (Kenar Karartma) - Haritanın kenarlarındaki detayları gizler */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#050505_100%)] pointer-events-none"></div>

      <img src={logo} alt="" className='absolute w-30 top-[37%] left-[49%]' />

      {/* 3. BİLGİ KARTI */}
      <div className="hidden md:block absolute top-6 left-4 md:top-12 md:left-12 max-w-[90%] md:max-w-sm w-full z-10">
        <div className="bg-[#0a0a0a]/90 backdrop-blur-xl border border-white/10 border-l-4 border-l-main-yellow p-6 md:p-8 rounded-r-xl shadow-2xl relative overflow-hidden group/card">
           
           <div className="absolute top-0 right-0 w-20 h-20 bg-main-yellow/20 rounded-full filter blur-[40px]"></div>

           <div className="flex items-center gap-3 mb-5 relative z-10">
              <div className="p-3 bg-main-yellow/10 rounded-lg text-main-yellow animate-bounce-slow">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-white font-heading text-lg md:text-xl tracking-wider">{t.contactMap.title}</h3>
                <span className="text-xs text-gray-400 font-bold tracking-widest">{t.contactMap.subtitle}</span>
              </div>
           </div>

           <div className="space-y-4 mb-8 relative z-10">
             <p className="text-gray-400 text-sm leading-relaxed font-medium">
               {t.contactMap.addressLine1} <br/>
               {t.contactMap.addressLine2} <br/>
               <span className="text-white font-bold">{t.contactMap.addressLine3}</span>
             </p>
           </div>

           <a 
             href="https://maps.app.goo.gl/LM3yJ17gCoScvHNS6" 
             target="_blank" 
             rel="noreferrer"
             className="flex items-center justify-center gap-3 w-full bg-white text-black font-heading font-bold py-4 rounded-lg hover:bg-main-yellow transition-all duration-300 text-xs tracking-widest group/btn shadow-lg"
           >
             <Navigation size={16} className="group-hover/btn:-translate-x-1 transition-transform" />
             {t.contactMap.getDirections}
             <ExternalLink size={14} className="opacity-50" />
           </a>

        </div>
      </div>

    </div>
  );
};

export default ContactMap;

