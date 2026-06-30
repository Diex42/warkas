import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Image as ImageIcon, FileText, X, Calendar } from 'lucide-react';
import { blogData, type BlogItem, type MediaType } from '../../data/blogData';
import { useLanguage } from '../../context/LanguageContext';

const filters: { id: MediaType | 'all' }[] = [
  { id: 'all' },
  { id: 'news' },
  { id: 'photo' },
  { id: 'video' },
];

function BlogMediaWall(){
  const { t, locale } = useLanguage();
  const [searchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<MediaType | 'all'>('all');
  const [selectedItem, setSelectedItem] = useState<BlogItem | null>(null);

  useEffect(() => {
    const newsId = searchParams.get('newsId');
    if (newsId) {
      const item = blogData.find(b => b.id === Number(newsId));
      if (item) {
        setSelectedItem(item);
      }
    }
  }, [searchParams]);

  const filteredData = activeFilter === 'all' 
    ? blogData 
    : blogData.filter(item => item.type === activeFilter);

  return (
    <section className="bg-[#080808] min-h-screen py-20 px-4 md:px-6 font-text">
      
      {/* 1. ÜST KISIM & FİLTRELER (DÜZELTİLDİ) */}
      <div className="container mx-auto mb-10 border-b border-white/10 pb-6">
        
        {/* Mobilde alt alta (col), Masaüstünde yan yana (row) */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
          
          {/* Başlık Alanı */}
          <div className="w-full lg:w-auto">
            <span className="text-main-yellow text-[10px] md:text-xs font-bold tracking-[0.3em] block mb-2">{t.blogMediaWall.badge}</span>
            <h2 className="text-3xl md:text-4xl font-heading text-white leading-tight">{t.blogMediaWall.title}</h2>
          </div>

          {/* Filtre Butonları - MOBİLDE YANA KAYDIRMALI */}
          {/* overflow-x-auto: Mobilde yana kaydırmayı açar */}
          {/* whitespace-nowrap: Butonların alt satıra düşmesini engeller */}
          <div className="w-full lg:w-auto overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0 lg:pb-0 scrollbar-hide">
            <div className="flex gap-2 min-w-max">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-5 py-2 md:px-6 rounded-full text-[10px] md:text-xs font-bold transition-all duration-300 border border-transparent ${
                    activeFilter === filter.id 
                      ? 'bg-main-yellow text-black' 
                      : 'bg-white/5 text-gray-400 border-white/5 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {t.blogMediaWall.filters[filter.id]}
                </button>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* 2. MEDYA GRID */}
      <div className="container mx-auto">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredData.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`
                  group relative rounded-xl overflow-hidden cursor-pointer border border-white/5 bg-[#111]
                  ${item.type === 'news' ? 'md:col-span-2' : ''}
                  h-64 md:h-72 hover:border-main-yellow/50 transition-colors duration-300
                `}
              >
                <img 
                  src={item.thumbnail} 
                  alt={item.title[locale]} 
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-110 transition-all duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>

                <div className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white border border-white/10">
                   {item.type === 'video' && <Play size={14} className="ml-0.5" />}
                   {item.type === 'photo' && <ImageIcon size={14} />}
                   {item.type === 'news' && <FileText size={14} />}
                </div>

                <div className="absolute bottom-0 left-0 p-5 md:p-6 w-full">
                   <div className="flex items-center gap-2 text-main-yellow text-[10px] font-bold tracking-wider mb-2">
                      <Calendar size={12} /> {item.date[locale]}
                   </div>
                   <h3 className="text-white font-heading text-lg md:text-xl leading-tight group-hover:text-main-yellow transition-colors line-clamp-2">
                     {item.title[locale]}
                   </h3>
                   
                   {item.type === 'news' && (
                     <p className="text-gray-400 text-sm mt-2 line-clamp-1 hidden md:block">
                        {(typeof item.content === 'string' ? item.content : item.content?.[locale])?.substring(0, 100)}...
                     </p>
                   )}

                   {item.type === 'video' && (
                     <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-main-yellow/90 rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl scale-0 group-hover:scale-100">
                        <Play size={20} fill="currentColor" />
                     </div>
                   )}
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 3. MODAL (AYNI KALDI) */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedItem(null)}
          >
            <button className="absolute top-4 right-4 md:top-6 md:right-6 text-white/50 hover:text-white transition-colors bg-white/10 p-2 rounded-full z-50">
              <X size={24}  />
            </button>

            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-[#1a1a1a] rounded-2xl overflow-hidden max-w-5xl w-full max-h-[85vh] flex flex-col relative shadow-2xl border border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              
              {selectedItem.type === 'video' && (
                <div className="aspect-video w-full bg-black">
                  <iframe 
                    width="100%" 
                    height="100%" 
                    src={typeof selectedItem.content === 'string' ? selectedItem.content : selectedItem.content?.[locale]} 
                    title={selectedItem.title[locale]} 
                    frameBorder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowFullScreen
                  ></iframe>
                </div>
              )}

              {selectedItem.type === 'photo' && (
                <div className="w-full h-full max-h-[70vh] md:max-h-[80vh] bg-black flex items-center justify-center">
                   <img src={selectedItem.thumbnail} alt={selectedItem.title[locale]} className="max-h-full max-w-full object-contain" />
                </div>
              )}

              {selectedItem.type === 'news' && (
                <div className="flex flex-col md:flex-row h-full overflow-y-auto">
                   <div className="w-full md:w-1/2 h-48 md:h-auto shrink-0">
                      <img src={selectedItem.thumbnail} alt={selectedItem.title[locale]} className="w-full h-full object-cover" />
                   </div>
                   <div className="w-full md:w-1/2 p-6 md:p-8">
                      <span className="text-main-yellow text-xs font-bold tracking-widest">{selectedItem.date[locale]}</span>
                      <h3 className="text-2xl md:text-3xl font-heading text-white mt-2 mb-6">{selectedItem.title[locale]}</h3>
                      <div className="text-gray-300 leading-relaxed space-y-4 text-sm md:text-base">
                         <p>{typeof selectedItem.content === 'string' ? selectedItem.content : selectedItem.content?.[locale]}</p>
                         <p>{t.blogMediaWall.newsContent}</p>
                      </div>
                   </div>
                </div>
              )}

              {selectedItem.type !== 'news' && (
                <div className="p-4 md:p-6 bg-[#1a1a1a] border-t border-white/5">
                   <h3 className="text-lg md:text-xl font-heading text-white">{selectedItem.title[locale]}</h3>
                   <span className="text-gray-500 text-xs md:text-sm">{selectedItem.date[locale]}</span>
                </div>
              )}

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default BlogMediaWall;