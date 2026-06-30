import { useRef, useEffect } from 'react';
import arfesan from '../../assets/arfesan_logo.png'
import bpw from '../../assets/bpw-logo.png'
import bridgestone from '../../assets/Bridgestone_logo.png'
import hidromas from '../../assets/hidromas-logo.png'
import lassa from '../../assets/Lassa-Logo.png'
import osmankoc from '../../assets/osmankoç_logo.png'
import saf from '../../assets/saf_logo.png'
import ssab from '../../assets/SSAB_logo.png'
import { useLanguage } from '../../context/LanguageContext';

const references = [
  { id: 1, name: "Arfesan", src: arfesan },
  { id: 2, name: "BPW", src: bpw }, 
  { id: 3, name: "Bridgestone", src: bridgestone  },
  { id: 4, name: "Hidromas", src: hidromas  },
  { id: 5, name: "Lassa", src: lassa },
  { id: 6, name: "Osman Koç", src: osmankoc  },
  { id: 7, name: "SAF", src: saf  }, 
  { id: 8, name: "SSAB", src: ssab },
];

function HomeReferences ()  {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  
  // Sürükleme (drag) işlemleri için state ve referanslar
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const isHovered = useRef(false);

  useEffect(() => {
    const slider = scrollRef.current;
    if (!slider) return;

    let animationId: number;

    const scroll = () => {
      // Sürüklenmiyor veya üzerine gelinmediyse otomatik çok yavaş kaydır
      if (!isDragging.current && !isHovered.current) {
        slider.scrollLeft += 0.5; // Hız ciddi oranda düşürüldü
        
        // 3 set render ediliyor. 1 set geçildiğinde başa sar
        if (slider.scrollLeft >= slider.scrollWidth / 3) {
          slider.scrollLeft -= slider.scrollWidth / 3;
        }
      }
      animationId = requestAnimationFrame(scroll);
    };

    animationId = requestAnimationFrame(scroll);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    if (scrollRef.current) {
      startX.current = e.pageX - scrollRef.current.offsetLeft;
      scrollLeft.current = scrollRef.current.scrollLeft;
    }
  };

  const handleMouseLeave = () => {
    isDragging.current = false;
    isHovered.current = false;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !scrollRef.current) return;
    e.preventDefault();
    
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // Sürükleme hızı çarpanı
    let newScrollLeft = scrollLeft.current - walk;

    const oneSetWidth = scrollRef.current.scrollWidth / 3;

    // Sonsuz döngü için sınır kontrolü (sağa ve sola sürüklerken)
    if (newScrollLeft <= 0) {
       newScrollLeft += oneSetWidth;
       // Kesintisiz sürükleme hissi için başlangıç noktalarını da kaydır
       startX.current = e.pageX - scrollRef.current.offsetLeft;
       scrollLeft.current = newScrollLeft;
    } else if (newScrollLeft >= oneSetWidth * 2) {
       newScrollLeft -= oneSetWidth;
       startX.current = e.pageX - scrollRef.current.offsetLeft;
       scrollLeft.current = newScrollLeft;
    }

    scrollRef.current.scrollLeft = newScrollLeft;
  };

  const handleMouseEnter = () => {
    isHovered.current = true;
  };

  return (
    <section className="py-16 bg-white border-b border-gray-100 relative">
      
      <div className="container mx-auto px-6 mb-10 text-center">
        <span className="text-main-yellow font-heading text-xs tracking-widest uppercase mb-2 block">
          {t.homeReferences.badge}
        </span>
        <h3 className="text-2xl md:text-3xl font-heading text-gray-800">
          {t.homeReferences.title}
        </h3>
      </div>

      {/* MARQUEE ALANI */}
      <div className="relative w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-128px),transparent_100%)]">
        
        {/* Slider Container */}
        <div 
          ref={scrollRef}
          className="flex w-full overflow-x-auto scrollbar-none cursor-grab active:cursor-grabbing"
          style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
        >
          <div className="flex w-max">
            {/* Sonsuz döngü için diziyi üç kere render ediyoruz */}
            {[...references, ...references, ...references].map((logo, index) => (
              <div 
                key={index} 
                className="mx-8 md:mx-10 flex p-7 items-center justify-center h-28 w-32 md:w-40 group select-none"
                onDragStart={(e) => e.preventDefault()}
              >
                <img 
                  src={logo.src} 
                  alt={logo.name} 
                  className="object-cover gray-logo pointer-events-none select-none"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
};

export default HomeReferences;