import { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare} from 'lucide-react';
import { FiInstagram, FiLinkedin, FiFacebook } from "react-icons/fi";
import { TbBrandTiktok } from "react-icons/tb";
import lowbed3 from '../assets/contact_lowbed_3.png';
import { useLanguage } from '../context/LanguageContext';

const navLinks = [
  { id: 'instagram', name: 'Instagram', icon: FiInstagram, href: 'https://www.instagram.com/warkastrailer/' },
  { id: 'linkedin', name: 'LinkedIn', icon: FiLinkedin, href: 'https://www.linkedin.com/in/warkas-trailer-883413385/?originalSubdomain=tr' },
  { id: 'facebook', name: 'Facebook', icon: FiFacebook, href: 'https://www.facebook.com/p/Warkas-trailer-100090938402834/' },
  { id: 'tiktok', name: 'TikTok', icon: TbBrandTiktok, href: 'https://www.tiktok.com/@warkastreyler' },
];

function ContactFixed() {
  const { t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Scroll Dinleyicisi
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 150) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tırın Konumunu Belirleyen Fonksiyon
  const getTranslateClass = () => {
    if (isOpen) return 'translate-x-0';
    if (!isScrolled) return '-translate-x-[81%]';
    return '-translate-x-[150%]';
  };

  return (
    <>
      {/* Arka Plan Karartma */}
      <div
        className={`fixed inset-0 z-[998] bg-black/60 backdrop-blur-sm transition-opacity duration-500 ease-in-out ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setIsOpen(false)}
      ></div>

      {/*Scrollda gelen İletişim Kutusu*/}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed left-0 top-1/2 z-[9990] -translate-y-1/2 bg-main-yellow text-black shadow-2xl rounded-r-lg border-y border-r border-white/20 transform transition-all duration-500 ease-out flex flex-col items-center py-4 px-1 gap-3 hover:pl-3 hover:bg-yellow-400 ${isScrolled && !isOpen ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 pointer-events-none'
          }`}
      >
        <MessageSquare size={20} className="animate-pulse" />
        <span className="text-xs font-bold tracking-widest [writing-mode:vertical-rl] rotate-180 uppercase">
          {t.contactFixed.title}
        </span>
      </button>

      {/*Kayan Tır*/}
      <section
        className={`fixed left-0 top-1/2 z-[9999] flex -translate-y-1/2 transition-transform duration-700 cubic-bezier(0.34, 1.56, 0.64, 1) ${getTranslateClass()}`}
      >
        <div className="relative group cursor-pointer" onClick={() => !isOpen && setIsOpen(true)}>

          {/* --- Tır Görseli --- */}
          <img
            src={lowbed3}
            alt="Warkas İletişim Aracı"
            className="h-35 md:h-35 lg:h-35 w-auto object-contain drop-shadow-2xl"
          />

          {/*Fardan çıkan ışık animasyonu*/}
          {!isOpen && !isScrolled && (
            <div className="absolute top-[80%] left-[99%] -translate-y-1/2 z-[-1] pointer-events-none">

              {/* Işık huzmesi */}
              <div
                className="w-[200px] md:w-[100px] h-[80px] md:h-[80px] bg-gradient-to-r from-yellow-200/50 via-yellow-100/10 to-transparent blur-md md:blur-xl animate-flash-4s origin-left"
                style={{
                  clipPath: 'polygon(0% 44%, 100% 0%, 100% 100%, 0% 56%)'
                }}
              ></div>

              {/* Işık kaynağı (Nokta) */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 md:w-8 md:h-8 bg-white rounded-full blur-[8px] opacity-80 animate-flash-4s"></div>

            </div>
          )}

          {/* --- İletişim Bilgileri (Dorse Üzerinde Konumlandırma) --- */}
          <div
            className={`absolute left-[5%] top-[25%] h-[30%] w-[78%] flex items-center justify-between px-2 md:px-6 transition-opacity duration-500 ${isOpen ? 'opacity-100 delay-300' : 'opacity-0 pointer-events-none'
              }`}
          >

            {/* SOL KISIM: Telefon & Mail & Adres */}
            <div className="flex flex-col justify-center gap-1 md:gap-2 text-white/95 w-[60%]">

              {/* Telefon */}
              <a href="tel:+903325028536" className="flex items-center gap-2 group hover:translate-x-1 transition-transform">
                <div className="p-1.5 bg-main-yellow rounded-full text-black shrink-0">
                  <Phone size={12} className="md:w-3.5 md:h-3.5" />
                </div>
                <span className="text-[9px] md:text-[13px] font-bold tracking-wider hover:text-main-yellow transition-colors truncate">
                  +90 332 502 85 36
                </span>
              </a>

              {/* Mail */}
              <a href="mailto:info@warkas.com" className="flex items-center gap-2 group hover:translate-x-1 transition-transform">
                <div className="p-1.5 bg-main-yellow rounded-full text-black shrink-0">
                  <Mail size={12} className="md:w-3.5 md:h-3.5" />
                </div>
                <span className="text-[9px] md:text-[13px] font-bold tracking-wider hover:text-main-yellow transition-colors truncate">
                  info@warkas.com
                </span>
              </a>

              {/* Konum */}
              <div className="flex items-center gap-2 mt-1 opacity-80">
                <MapPin size={12} className="md:w-3.5 md:h-3.5 text-main-yellow ml-1" />
                <span className="text-[8px] md:text-[13px] font-medium tracking-widest uppercase">{t.common.address}</span>
              </div>
            </div>

            {/* AYRAÇ */}
            <div className="w-[1px] h-12 md:h-20 bg-gradient-to-b from-transparent via-white/40 to-transparent mx-1 md:mx-2 shrink-0"></div>

            {/* SAĞ KISIM: Sosyal Medya */}
            <div className="flex flex-wrap justify-end content-center gap-1.5 md:gap-2 w-[70%] -translate-y-5">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={link.name}
                  className="w-9 h-9 md:w-9 md:h-9 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-md md:rounded-lg border border-white/10 text-white hover:bg-main-yellow hover:text-black hover:scale-110 transition-all duration-300 shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <link.icon size={12} className="w-4 h-4 md:w-4 md:h-4" />
                </a>
              ))}
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default ContactFixed;