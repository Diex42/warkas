import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Building2, Globe2, Truck, Rocket, type LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../context/LanguageContext';

interface Timeline {
    year: string,
    title: string,
    description: string,
    icon: LucideIcon,
}

function AboutTimeline() {
    const { t } = useLanguage();

    const timelineData: Timeline[] = [
        {
            year: "2009",
            title: t.aboutTimeline.t1Title,
            description: t.aboutTimeline.t1Desc,
            icon: Truck,
        },
        {
            year: "2014",
            title: t.aboutTimeline.t2Title,
            description: t.aboutTimeline.t2Desc,
            icon: Building2,
        },
        {
            year: "2019",
            title: t.aboutTimeline.t3Title,
            description: t.aboutTimeline.t3Desc,
            icon: Globe2,
        },
        {
            year: "2024",
            title: t.aboutTimeline.t4Title,
            description: t.aboutTimeline.t4Desc,
            icon: Rocket,
        }
    ];

    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"]
    })

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    const truckTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const unsubscribe = scrollYProgress.on("change", (latest) => {
            const newIndex = Math.min(
                Math.floor(latest * timelineData.length),
                timelineData.length - 1
            );
            setActiveIndex(newIndex);
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    return (
        <section ref={containerRef} className='relative py-16 bg-gray-50 overflow-hidden'>

            {/* Arka Plan Deseni */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '30px 30px' }}>
            </div>

            {/* Başlık */}
            <div className='text-center mb-12 relative z-10'>
                <span className="text-main-yellow font-heading text-[10px] md:text-xs tracking-[0.3em] uppercase block mb-2 font-bold">
                    {t.aboutTimeline.badge}
                </span>
                <h3 className='text-3xl md:text-4xl font-heading text-gray-900'>
                    {t.aboutTimeline.title1} <span className="text-gray-500">{t.aboutTimeline.title2}</span>
                </h3>
            </div>

            <div className='container mx-auto flex justify-center relative px-4 z-10'>
                
                {/* MERKEZ ÇİZGİSİ */}
                <div className='absolute left-6 md:left-1/2 border-l-2 border-dashed border-gray-300 h-full transition-all duration-300 md:-translate-x-[1px]'></div> 
                
                {/* HAREKET EDEN TIR İKONU */}
                <motion.div 
                    className='absolute left-6 md:left-1/2 -translate-x-1/2 bg-main-yellow border-4 border-white rounded-full p-2 z-20 shadow-lg'
                    style={{ top: truckTop }}
                >
                    <Truck className='w-5 h-5 text-black fill-current' />
                </motion.div>
                
                {/* KARTLAR LİSTESİ */}
                <div className='flex flex-col w-full md:max-w-4xl gap-8 py-6'>
                    {timelineData.map((item, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <div
                                key={index}
                                className={`flex flex-col relative pl-14 md:pl-0 ${index % 2 === 0 ? 'md:items-start' : 'md:items-end'}`}
                            >
                                {/* KART TASARIMI */}
                                <motion.div
                                    // DÜZELTME BURADA YAPILDI:
                                    // 1. 'transition-all' kaldırıldı.
                                    // 2. Sadece renklerin ve gölgenin CSS ile değişmesi sağlandı (transition-colors transition-shadow).
                                    // 3. Boyut ve opaklık tamamen Framer Motion'a bırakıldı.
                                    className={`
                                        border w-full md:max-w-sm p-6 rounded-xl relative
                                        transition-colors transition-shadow duration-500
                                        ${isActive 
                                            ? 'border-main-yellow bg-white shadow-xl shadow-yellow-500/10' 
                                            : 'border-gray-200 bg-white hover:border-gray-300 shadow-sm'
                                        }
                                        ${index % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}
                                    `}
                                    // Framer Motion Ayarları
                                    animate={{
                                        scale: isActive ? 1.02 : 1,
                                        opacity: isActive ? 1 : 0.6
                                    }}
                                    transition={{
                                        duration: 0.4, // Geçiş süresi CSS ile senkronize
                                        ease: "easeInOut"
                                    }}
                                >
                                    {/* Bağlantı Oku */}
                                    <div className={`hidden md:block absolute top-6 w-3 h-3 bg-white border-t border-r transform rotate-45 transition-colors duration-500
                                        ${isActive ? 'border-main-yellow' : 'border-gray-200'}
                                        ${index % 2 === 0 
                                            ? '-right-[7px] border-l-0 border-b-0' 
                                            : '-left-[7px] border-t-0 border-r-0 border-l border-b' 
                                        }
                                    `}></div>

                                    {/* Yıl ve İkon */}
                                    <div className="flex items-center justify-between mb-2">
                                        <span className={`font-heading text-2xl font-bold transition-colors duration-500 ${isActive ? 'text-main-yellow' : 'text-gray-400'}`}>
                                            {item.year}
                                        </span>
                                        <div className={`p-1.5 rounded-lg transition-colors duration-500 ${isActive ? 'bg-main-yellow/10 text-main-yellow' : 'bg-gray-100 text-gray-400'}`}>
                                           <item.icon size={18} />
                                        </div>
                                    </div>

                                    {/* Başlık ve Açıklama */}
                                    <h4 className={`font-heading text-lg mb-1 transition-colors duration-500 ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                                        {item.title}
                                    </h4>
                                    <p className="text-sm text-gray-500 font-text leading-relaxed">
                                        {item.description}
                                    </p>

                                </motion.div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    )
}

export default AboutTimeline;