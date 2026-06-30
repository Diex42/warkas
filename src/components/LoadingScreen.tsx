import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import trailerImg from '../assets/WarkasDamper.webp';
import { useLanguage } from '../context/LanguageContext';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LoadingScreen = ({ onLoadingComplete }: LoadingScreenProps) => {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  const DURATION = 3500;

  useEffect(() => {
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsedTime = Date.now() - startTime;
      const newProgress = Math.min((elapsedTime / DURATION) * 100, 100);
      setProgress(newProgress);

      if (elapsedTime >= DURATION) {
        clearInterval(interval);
        setIsLoaded(true);
        setTimeout(() => onLoadingComplete(), 800);
      }
    }, 16);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <AnimatePresence>
      {!isLoaded && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[99999] bg-[#09090b] flex flex-col items-center justify-center overflow-hidden font-mono"
          exit={{ 
            y: '-100%', 
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          
          {/* --- KATMAN 1: ARKA PLAN --- */}
          <div className="absolute inset-0 z-0 pointer-events-none select-none">
            {/* Hafif Gradyan */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900 via-[#09090b] to-black opacity-80" />
            
            {/* Grid (Çok silik) */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
            
            {/* DEV LOGO YAZISI */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center items-center">
                <h1 className="text-[19vw] font-heading text-white/[0.04] tracking-tighter leading-none whitespace-nowrap">
                    WARKAS
                </h1>
            </div>
          </div>

          {/* --- KATMAN 2: GÖRSEL TARAMA (SCANNING) --- */}
          <div className="relative z-10 w-full max-w-[1200px] aspect-video flex justify-center items-center p-4">
            
            <div className="relative w-full h-full flex items-center justify-center">

              {/* A) TASLAK (Negative/Invert Görünüm) */}
              <img 
                src={trailerImg} 
                alt="Schematic" 
                className="absolute w-full h-full object-contain opacity-30"
                style={{ 
                   filter: 'invert(1) grayscale(1) brightness(0.5)',
                }}
              />
              
              {/* B) GERÇEK GÖRÜNTÜ (Renklenen kısım) */}
              <motion.div 
                className="absolute w-full h-full flex items-center justify-center"
                style={{
                  clipPath: `inset(0 ${100 - progress}% 0 0)`,
                }}
              >
                <img 
                  src={trailerImg} 
                  alt="Real Warkas" 
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* C) TARAYICI ÇİZGİ (Sarı Lazer) */}
              <div 
                className="absolute top-0 bottom-0 w-[2px] z-20"
                style={{ 
                   left: `${progress}%`,
                   backgroundColor: '#FDB929',
                   boxShadow: '0 0 15px rgba(253, 185, 41, 0.8)'
                }}
              >
                 {/* Lazer Parlaması */}
                 <div className="absolute top-0 bottom-0 -left-4 w-8 bg-[#FDB929]/10 blur-sm" />
              </div>

            </div>
          </div>

          {/* --- KATMAN 3: BASIC LOADING BAR (Minimal Footer) --- */}
          <div className="absolute bottom-20 w-full flex flex-col items-center z-30 px-6">
            <div className="w-full max-w-sm space-y-3">
               
               {/* Yüzde ve Yazı */}
               <div className="flex justify-between text-[11px] font-mono tracking-[0.2em] uppercase text-zinc-500">
                  <span>{t.loading.title}</span>
                  <span className="text-[#FDB929] font-bold">{Math.floor(progress)}%</span>
               </div>

               {/* Çubuk */}
               <div className="h-[2px] w-full bg-zinc-800 rounded-full overflow-hidden">
                 <motion.div 
                   className="h-full bg-[#FDB929] shadow-[0_0_10px_#FDB929]"
                   style={{ width: `${progress}%` }}
                 />
               </div>

            </div>
          </div>

        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;