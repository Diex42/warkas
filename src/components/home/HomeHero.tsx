import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import { blogData } from '../../data/blogData';

function HomeHero() {
  const { t, locale } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter top 5 news
  const newsItems = blogData.filter(item => item.type === 'news').slice(0, 5);

  useEffect(() => {
    if (newsItems.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsItems.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [newsItems.length]);

  if (newsItems.length === 0) return null;

  const currentItem = newsItems[currentIndex];

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center px-[10%]">

      {/* Arkaplan Efekt */}
      <div className='absolute w-full h-full bg-black/40 z-10'></div>

      {/* Arkaplan Görsel */}
      <AnimatePresence mode='wait'>
        <motion.div
          key={`img-${currentIndex}`}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className='absolute w-full h-full z-0'
        >
          <img src={currentItem.thumbnail} alt="" className='w-full h-full object-cover z-0' />
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode='wait'>
        <motion.div
          key={`content-${currentIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className='z-20 flex flex-col items-center justify-center gap-6 px-4 max-w-5xl text-center'
        >
          <h1 className='text-[clamp(1.5rem,0.923rem+1.846vw,3rem)] text-white font-bold tracking-wide font-heading drop-shadow-lg'>
            {currentItem.title[locale]}
          </h1>

          <p className='text-[clamp(1rem,0.538rem+1.538vw,1.4rem)] font-text text-gray-100 font-light drop-shadow-md max-w-3xl line-clamp-3'>
            {typeof currentItem.content === 'string'
              ? currentItem.content
              : currentItem.content?.[locale]
            }
          </p>

          <Link
            to={`/blog?newsId=${currentItem.id}`}
            className="mt-6 bg-main-yellow text-white px-8 py-4 text-sm md:text-base font-bold tracking-widest hover:bg-main-yellow hover:text-black transition-colors duration-300 uppercase shadow-xl"
          >
            {t.hero.button}
          </Link>

        </motion.div>
      </AnimatePresence>

      {/* Slider Dots */}
      <div className="absolute bottom-10 z-30 flex gap-2">
        {newsItems.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 transition-all duration-300 ${idx === currentIndex ? 'w-8 bg-red-600' : 'w-3 bg-white/70 hover:bg-white'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

export default HomeHero;